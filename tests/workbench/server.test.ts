import { request as httpRequest } from 'node:http';
import { chmod, cp, mkdir, mkdtemp, readFile, readdir, realpath, rename, stat, symlink, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { afterEach, describe, expect, it, vi } from "vitest";
import { startWorkbench } from "../../src/workbench/server.js";
import { WorkbenchHistory } from "../../src/workbench/history.js";

const running: Array<Awaited<ReturnType<typeof startWorkbench>>> = [];
afterEach(async () => { for (const app of running.splice(0)) await app.close(); });
async function setup(cliPath = resolve("dist/cli/index.js")) {
  const base = await realpath(await mkdtemp(join(tmpdir(), "sync-gui-")));
  const root = join(base, "review"); await mkdir(join(root, "scripts"), {recursive: true});
  await writeFile(join(root, "SKILL.md"), "---\nname: review\ndescription: Review a change.\n---\n");
  const script = join(root, "scripts", "check.sh");
  await writeFile(script, "#!/bin/sh\nexit 47\n", {mode: 0o777}); await chmod(script, 0o777);
  const app = await startWorkbench({port: 0, stateDir: join(base, "state"), cliPath}); running.push(app);
  const html = await (await fetch(app.url)).text(); const token = html.match(/name="client" content="([a-f0-9]+)"/)![1];
  const api = async (action: string, body = {}) => {
    const response = await fetch(`${app.url}/api/${action}`, {method: "POST", headers: {"Content-Type": "application/json", "X-SkillSync-Client": token}, body: JSON.stringify(body)});
    return {status: response.status, data: await response.json()};
  };
  return {base, root, script, app, api, token};
}
describe("real CLI graphical workbench", () => {
  it("independently inspects two Skills through the shared verifier without changing selection or history", async () => {
    const { api, app, base, root } = await setup();
    const other = join(base, "other");
    await mkdir(other);
    await writeFile(join(other, "SKILL.md"), "---\nname: other\ndescription: An independent check.\n---\n");
    const expected = await api("operation");
    const [first, second] = await Promise.all([api("inspect", { path: root }), api("inspect", { path: other })]);
    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    expect(first.data.summary.total).toBeGreaterThan(0);
    expect(second.data.summary.total).toBeGreaterThan(0);
    expect(Object.keys(first.data).sort()).toEqual(["exitCode", "summary"]);
    expect((await api("inspect", { path: base })).status).toBe(400);
    const denied = await fetch(app.url + "/api/inspect", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path: root }),
    });
    expect(denied.status).toBe(403);
    expect((await api("operation")).data).toEqual(expected.data);
    expect((await api("history")).data.total).toBe(0);
  });

  it("checks retained repair originals and restores only to a new copy before verifying it", async () => {
    const { api, base, root, script } = await setup();
    await api('select', { path: root, kind: 'skill' });
    await api('verify'); const planned = await api('plan');
    expect((await api('apply', { id: planned.data.id, confirm: true })).status).toBe(200);
    const originalMode = (await stat(script)).mode & 0o777;
    const listed = await api('repair/list'); expect(listed.status).toBe(200);
    expect(listed.data.items).toHaveLength(1);
    const checked = await api('repair/check', { id: listed.data.items[0].id }); expect(checked.status).toBe(200);
    const copy = await api('repair/restore', { token: checked.data.token, confirm: true }); expect(copy.status).toBe(200);
    expect(copy.data.path.startsWith(join(base, 'state', 'recovery-copies'))).toBe(true);
    expect((await stat(script)).mode & 0o777).toBe(originalMode);
    expect((await stat(join(copy.data.path, 'scripts/check.sh'))).mode & 0o777).toBe(0o777);
    const verified = await api('repair/verify', { id: copy.data.id }); expect(verified.status).toBe(200);
    expect(verified.data.readOnly).toBe(true); expect(verified.data.report).toHaveProperty('issues');
    expect((await stat(script)).mode & 0o777).toBe(originalMode);
  });
  it('does not expose or restore another selected directory backup and rejects path-shaped IDs', async()=>{
    const {api,base,root}=await setup();await api('select',{path:root,kind:'skill'});await api('verify');const plan=await api('plan');await api('apply',{id:plan.data.id,confirm:true});
    const list=await api('repair/list'),id=list.data.items[0].id,checked=await api('repair/check',{id});
    const other=join(base,'other');await mkdir(other);await writeFile(join(other,'SKILL.md'),'---\nname: other\ndescription: Other.\n---\n');
    await api('select',{path:other,kind:'skill'});
    expect((await api('repair/list')).data.items).toEqual([]);
    expect((await api('repair/check',{id})).status).not.toBe(200);
    expect((await api('repair/restore',{token:checked.data.token,confirm:true})).status).not.toBe(200);
    expect((await api('repair/check',{id:'../outside'})).status).not.toBe(200);
    expect(await readdir(join(base,'state'))).not.toContain('recovery-copies');
  });
  it('invalidates a reviewed recovery on permission or content changes and never repeats an old confirmation',async()=>{
    const {api,root,script,base}=await setup();await api('select',{path:root,kind:'skill'});await api('verify');const plan=await api('plan');await api('apply',{id:plan.data.id,confirm:true});
    const id=(await api('repair/list')).data.items[0].id;
    const first=await api('repair/check',{id});await chmod(script,0o750);
    const stale=await api('repair/restore',{token:first.data.token,confirm:true});expect(stale.status).not.toBe(200);expect(stale.data.error).toContain('变化');
    const next=await api('repair/check',{id});await writeFile(join(root,'SKILL.md'),'later user edit\n');
    expect((await api('repair/restore',{token:next.data.token,confirm:true})).status).not.toBe(200);
    expect((await api('repair/restore',{token:next.data.token,confirm:true})).status).not.toBe(200);
    expect(await readFile(join(root,'SKILL.md'),'utf8')).toBe('later user edit\n');expect(await readdir(join(base,'state'))).not.toContain('recovery-copies');
  });
  it('reads legacy repair backups only with the matching scoped original plan',async()=>{
    const {api,base,root}=await setup();await api('select',{path:root,kind:'skill'});await api('verify');const plan=await api('plan');await api('apply',{id:plan.data.id,confirm:true});
    const id=(await api('repair/list')).data.items[0].id;
    const scope=join(base,'state','repair-backups',id,'scope.json');await rename(scope,scope+'.retained');
    const legacy=await api('repair/list');expect(legacy.data.items[0].legacy).toBe(true);
    expect((await api('repair/check',{id})).status).not.toBe(200);
    const checked=await api('repair/check',{id,planHistoryId:legacy.data.plans[0].id});expect(checked.status).toBe(200);
    const restored=await api('repair/restore',{token:checked.data.token,confirm:true});expect(restored.status).toBe(200);
    const state=await api('repair/status',{id:restored.data.id});expect(state.data.status).toBe('ready');expect(state.data.path).toBe(restored.data.path);
    expect((await api('repair/status',{id:restored.data.id})).data.path).toBe(restored.data.path);
    const operation=await api('operation');expect(operation.data.last.id).toBe(restored.data.id);expect(operation.data.last.kind).toBe('repair_restore');
  });
  it('bounds retained recovery copies without evicting prior completed material',async()=>{
    const {api,base,root}=await setup();await api('select',{path:root,kind:'skill'});await api('verify');const plan=await api('plan');await api('apply',{id:plan.data.id,confirm:true});
    const id=(await api('repair/list')).data.items[0].id,completed=[];
    for(let i=0;i<4;i++){const checked=await api('repair/check',{id});const restored=await api('repair/restore',{token:checked.data.token,confirm:true});expect(restored.status).toBe(200);completed.push(restored.data.id);}
    const checked=await api('repair/check',{id});const full=await api('repair/restore',{token:checked.data.token,confirm:true});expect(full.status).not.toBe(200);expect(full.data.error).toContain('4份');
    expect(await readdir(join(base,'state','recovery-copies'))).toHaveLength(4);for(const copyId of completed)expect((await api('repair/status',{id:copyId})).data.status).toBe('ready');
  });
  it("accepts an activated top-level page navigation while rejecting cross-site APIs and frames", async () => {
    const {app,token}=await setup();
    const get=(path:string,headers:Record<string,string>)=>new Promise<number>((resolve,reject)=>{const request=httpRequest(app.url+path,{headers},response=>{response.resume();response.on('end',()=>resolve(response.statusCode!));});request.on('error',reject);request.end();});
    const navigation={'sec-fetch-site':'cross-site','sec-fetch-mode':'navigate','sec-fetch-dest':'document','sec-fetch-user':'?1'};
    expect(await get('/',navigation)).toBe(200);
    expect(await get('/',{...navigation,'sec-fetch-dest':'iframe'})).toBe(403);
    expect(await get('/',{...navigation,'sec-fetch-user':'?0'})).toBe(403);
    expect(await get('/',{...navigation,origin:'https://untrusted.invalid'})).toBe(403);
    expect(await get('/api/history',navigation)).toBe(403);
    const write=await fetch(app.url+'/api/verify',{method:'POST',headers:{'Content-Type':'application/json','X-SkillSync-Client':token,'sec-fetch-site':'cross-site'},body:'{}'});
    expect(write.status).toBe(403);
  });

  it("fills a fixed example and exports saved JSON without another verification or mutation", async () => {
    const {api,base,root}=await setup();
    const example=await api("example");expect(example.status).toBe(200);expect(example.data.path).toContain(join("fixtures","product","trust-loop","review"));
    expect((await api("select",{path:example.data.path,kind:"skill"})).status).toBe(200);
    await api("select",{path:root,kind:"skill"});
    const verified=await api("verify");expect(verified.status).toBe(200);
    const filesBefore=(await readdir(join(base,"state"))).sort();
    const exported=await api("history/json",{id:verified.data.historyId});expect(exported.status).toBe(200);expect(exported.data.recordId).toBe(verified.data.historyId);expect(exported.data.report).toHaveProperty("issues");
    expect((await readdir(join(base,"state"))).sort()).toEqual(filesBefore);
    expect((await api("history/json",{id:"../outside"})).status).not.toBe(200);
  });

  it("compares saved verification evidence without commands, history writes or consuming the current plan", async () => {
    const {api,base,root,script}=await setup();
    await api("select",{path:root,kind:"skill"});
    const first=await api("verify"), planned=await api("plan");
    const folder=join(base,"state"), info=await stat(folder), history=new WorkbenchHistory(folder,`${info.dev}:${info.ino}`);
    const original=await history.read(first.data.historyId);
    const after=JSON.parse(original.output!);
    after.findings=after.findings.filter((row:{code:string})=>row.code!=="structure.invalid-script-mode");
    after.issues=after.issues.filter((row:{finding:{code:string}})=>row.finding.code!=="structure.invalid-script-mode");
    after.summary={total:after.findings.length,pass:0,warn:0,fail:0,unknown:0};
    for(const row of after.findings)after.summary[row.status]++;
    after.exitCode=0;
    const later=await history.append({kind:"verify",selection:original.record.selection,exitCode:0},JSON.stringify(after));
    const names=await readdir(folder), bytes=await Promise.all(names.map(name=>readFile(join(folder,name))));
    const pairs = await api("history", { comparableOnly: true });
    expect(pairs.status).toBe(200);
    expect(pairs.data.items.every((row: {previousId?: string}) => Boolean(row.previousId))).toBe(true);
    expect(pairs.data.total).toBe(later.createdAt === original.record.createdAt ? 0 : 1);
    expect((await api("history", { comparableOnly: "true" })).status).not.toBe(200);
    const archived=await history.list(0,{exitCode:0});
    if(later.createdAt!==original.record.createdAt){
      expect(archived.items.find(row=>row.id===later.id)).toMatchObject({previousId:original.record.id});
    }
    expect(JSON.stringify(archived)).not.toContain(original.record.selection.path);
    const compared=await api("history/compare",{beforeId:first.data.historyId,afterId:later.id});
    expect(compared.status).toBe(200);expect(compared.data.status).toBe("compared");
    expect(compared.data.counts.resolved).toBe(1);expect(compared.data.readOnly).toBe(true);
    expect(compared.data.execution).toBe("not-run");expect(JSON.stringify(compared.data)).not.toContain(base);
    expect(await readdir(folder)).toEqual(names);
    for(let i=0;i<names.length;i++)expect(await readFile(join(folder,names[i]))).toEqual(bytes[i]);
    expect((await stat(script)).mode&0o777).toBe(0o777);
    expect((await api("apply",{id:planned.data.id,confirm:true})).status).toBe(200);
  });

  it("never compares different selections, incomplete evidence or mutated bodies as empty successes", async () => {
    const {api,base,root}=await setup();await api("select",{path:root,kind:"skill"});
    const first=await api("verify"), folder=join(base,"state"), info=await stat(folder), history=new WorkbenchHistory(folder,`${info.dev}:${info.ino}`);
    const saved=await history.read(first.data.historyId), report=JSON.parse(saved.output!);
    const foreign=await history.append({kind:"verify",selection:{...saved.record.selection,identity:"9:9"},exitCode:0},"PRIVATE_INVALID_BODY");
    const different=await api("history/compare",{beforeId:first.data.historyId,afterId:foreign.id});
    expect(different.status).toBe(200);expect(different.data.reason).toBe("selection-changed");expect(different.data.counts).toBeUndefined();
    report.exitCode=2;
    const incomplete=await history.append({kind:"verify",selection:saved.record.selection,exitCode:2},JSON.stringify(report));
    const missing=await api("history/compare",{beforeId:first.data.historyId,afterId:incomplete.id});
    expect(missing.data.status).toBe("unavailable");expect(missing.data.counts).toBeUndefined();
    expect((await api("history/compare",{beforeId:"../private",afterId:incomplete.id})).status).toBe(400);
    expect((await api("history/compare",{beforeId:first.data.historyId,afterId:first.data.historyId})).status).toBe(400);
    await writeFile(join(folder,saved.record.dataFile!),"PRIVATE_TAMPERED_BODY");
    const tampered=await api("history/compare",{beforeId:first.data.historyId,afterId:incomplete.id});
    expect(tampered.status).toBe(400);expect(JSON.stringify(tampered.data)).not.toContain("PRIVATE_TAMPERED_BODY");
  });
  it("filters history metadata before paging without opening bodies or leaking parent paths", async () => {
    const {api, base} = await setup();
    const folder = join(base, "state"), info = await stat(folder);
    const history = new WorkbenchHistory(folder, `${info.dev}:${info.ino}`);
    const selection = {path:join(base,"private-parent","review-alpha"),identity:"1:2",kind:"skill" as const,delivery:false};
    for(let i=0;i<13;i++)await history.append({kind:"verify",selection,exitCode:1},"PRIVATE_REPORT_BODY");
    await history.append({kind:"verify",selection:{...selection,path:join(base,"review-beta")},exitCode:0},"PRIVATE_REPORT_BODY");
    await history.append({kind:"apply-intent",selection});
    await writeFile(join(folder,"ffffffff-ffff-4fff-8fff-ffffffffffff-history.json"),"broken metadata");
    const before = await readdir(folder);
    const page = await api("history",{query:"ALPHA",kind:"verify",exitCode:1,offset:12});
    expect(page.status).toBe(200);expect(page.data.total).toBe(13);expect(page.data.items).toHaveLength(1);
    expect(page.data.items[0].label).toBe("review-alpha");expect(page.data.unavailable).toBe(1);
    expect(JSON.stringify(page.data)).not.toContain(base);expect(JSON.stringify(page.data)).not.toContain("PRIVATE_REPORT_BODY");
    expect((await api("history",{query:"private-parent"})).data.total).toBe(0);
    expect((await api("history",{kind:"verify",exitCode:0})).data.total).toBe(1);
    expect((await api("history",{kind:"apply-intent",exitCode:0})).data.total).toBe(0);
    for(const filter of [{query:"x".repeat(129)},{query:"../private"},{kind:"rerun"},{exitCode:-1},{exitCode:"0"},{exitCode:5}]) {
      const denied=await api("history",filter);expect(denied.status).toBe(400);expect(JSON.stringify(denied.data)).not.toContain(base);
    }
    expect(await readdir(folder)).toEqual(before);
  });
  it.each(["plan", "apply"])("rejects an identical replacement directory during %s", async phase => {
    const launcher = join(await realpath(await mkdtemp(join(tmpdir(), "sync-root-swap-"))), "swap.cjs");
    const realCli = resolve("dist/cli/index.js");
    await writeFile(launcher, `
      const fs = require('node:fs');
      const {spawnSync} = require('node:child_process');
      const args = process.argv.slice(2);
      const phase = ${JSON.stringify(phase)};
      const apply = args.includes('--apply');
      function replace(root) {
        fs.renameSync(root, root + '-retained');
        fs.cpSync(root + '-retained', root, {recursive:true});
        fs.chmodSync(root + '/scripts/check.sh', 0o777);
      }
      if (phase === 'apply' && apply) {
        const plan = JSON.parse(fs.readFileSync(args[args.indexOf('--plan') + 1], 'utf8'));
        replace(plan.rootPath);
      }
      const result = spawnSync(process.execPath, [${JSON.stringify(realCli)}, ...args], {encoding:'utf8'});
      if (phase === 'plan' && args.includes('--plan') && !apply) {
        replace(JSON.parse(result.stdout).rootPath);
      }
      process.stdout.write(result.stdout || '');
      process.stderr.write(result.stderr || '');
      process.exitCode = result.status ?? 1;
    `);
    const {api, root, script} = await setup(launcher);
    const before = await readFile(script);
    await api("select", {path:root,kind:"skill"});
    expect((await api("verify")).status).toBe(200);
    const planned = await api("plan");
    const outcome = phase === "plan" ? planned : await api("apply", {id:planned.data.id, confirm:true});
    expect(outcome.status).toBe(400);
    expect(outcome.data.error).not.toContain(root);
    for (const path of [script, join(root + "-retained", "scripts/check.sh")]) {
      expect(await readFile(path)).toEqual(before);
      expect((await stat(path)).mode & 0o777).toBe(0o777);
    }
    expect((await api("apply", {id:planned.data.id,confirm:true})).status).toBe(400);
  });

  it("locates affected CSV records in an artifact report and its immutable history", async () => {
    const {api, base} = await setup();
    const fixture = join(base, "allocation-review");
    await cp(resolve("fixtures/product/tenant-reconciliation"), fixture, {recursive:true});
    await cp(join(fixture,"faults/shifted-allocations.csv"), join(fixture,"artifacts/allocations.csv"));
    expect((await api("select",{path:join(fixture,"artifacts"),kind:"artifacts",contract:join(fixture,"contract.json")})).status).toBe(200);
    const checked = await api("verify"); expect(checked.status).toBe(200);
    for (const html of [checked.data.html, (await api("history/open",{id:checked.data.historyId})).data.html]) {
      expect(html).toContain('data-source-records="1"');
      expect(html).toContain('data-target-records="1,3"');
      expect(html).toContain("不包含表头");
      for (const privateValue of [base,"ORG_A","ORG_B","ORDER_1"]) expect(html).not.toContain(privateValue);
    }
  });
  it("does not let initial history loading block selecting a directory", async () => {
    const {api, root} = await setup();
    let started!: () => void, release!: () => void;
    const listing = new Promise<void>(resolve => { started = resolve; });
    const pending = new Promise<void>(resolve => { release = resolve; });
    const list = WorkbenchHistory.prototype.list;
    const spy = vi.spyOn(WorkbenchHistory.prototype, "list").mockImplementation(async function(this: WorkbenchHistory, offset) {
      started(); await pending; return list.call(this, offset);
    });
    const history = api("history");
    try {
      await listing;
      expect((await api("select", {path:root,kind:"skill"})).status).toBe(200);
    } finally {
      release(); await history; spy.mockRestore();
    }
  });
  it("explains invalid selections without exposing local paths", async () => {
    const {api, base} = await setup();
    const missing = join(base, "missing-private-directory");
    const result = await api("select", {path: missing, kind: "skill"});
    expect(result.status).toBe(400);
    expect(result.data.error).toContain("不存在");
    expect(result.data.error).not.toContain(base);
    expect((await api("verify")).data.error).toBe("请先选择目录。");
  });
  it("reopens immutable history after restart, rechecks a baseline and never revives an old plan", async () => {
    const {root, script, api, base, app} = await setup();
    await api("select", {path: root, kind: "skill"});
    const before = await api("verify");
    expect(before.data.historyId).toMatch(/^[a-f0-9-]{36}$/);
    const planned = await api("plan");
    expect((await api("apply", {id:planned.data.id, confirm:true})).status).toBe(200);
    const after = await api("verify");
    expect(after.data.comparison.status).toBe("compared");
    expect(after.data.comparison.resolved).toBe(1);
    expect(after.data.comparison.added).toBe(0);
    const saved = (await readdir(join(base, "state"), {withFileTypes:true})).filter(entry => entry.isFile()).map(entry => entry.name);
    const contents = await Promise.all(saved.map(name => readFile(join(base,"state",name))));
    await app.close(); running.splice(running.indexOf(app), 1);
    const next = await startWorkbench({port:0, stateDir:join(base,"state"),cliPath:resolve("dist/cli/index.js")}); running.push(next);
    const page = await (await fetch(next.url)).text(); const nonce = page.match(/name="client" content="([a-f0-9]+)"/)![1];
    const post = async (action:string, body={}) => {
      const r = await fetch(next.url+"/api/"+action,{method:"POST",headers:{"Content-Type":"application/json","X-SkillSync-Client":nonce},body:JSON.stringify(body)});
      return {status:r.status, data:await r.json()};
    };
    const history = await post("history"); expect(history.status).toBe(200); expect(history.data.total).toBe(5);
    const opened = await post("history/open",{id:before.data.historyId});
    expect(opened.status).toBe(200); expect(opened.data.html).toContain("structure.invalid-script-mode");
    expect(opened.data.readOnly).toBe(true);
    expect((await post("apply",{id:planned.data.id,confirm:true})).status).toBe(400);
    expect((await post("verify")).status).toBe(400);
    expect((await post("select",{...opened.data.selection,baselineId:before.data.historyId})).status).toBe(200);
    const recheck = await post("verify"); expect(recheck.status).toBe(200); expect(recheck.data.comparison.resolved).toBeGreaterThan(0);
    const exported = await post("history/export",{id:recheck.data.historyId});
    expect(exported.status).toBe(200); expect(exported.data.html).not.toContain(root); expect(exported.data.html).not.toContain(script);
    expect(exported.data.html).toContain("本次不再出现");
    for(let i=0;i<saved.length;i++) expect(await readFile(join(base,"state",saved[i]))).toEqual(contents[i]);
  });
  it("keeps history readable when full, rejects replaced/missing evidence and untrusted history IDs", async () => {
    const {api,root,base} = await setup(); await api("select",{path:root,kind:"skill"});
    const report = await api("verify");
    expect((await api("history/open",{id:"../../outside"})).status).toBe(400);
    const files = await readdir(join(base,"state"));
    const dataFile = files.find(name=>name.endsWith("-data.json"))!;
    await rename(join(base,"state",dataFile),join(base,"evidence-original.json"));
    await symlink(join(base,"evidence-original.json"),join(base,"state",dataFile));
    expect((await api("history/open",{id:report.data.historyId})).status).toBe(400);
    const {api:other,root:otherRoot,base:otherBase}=await setup(); await other("select",{path:otherRoot,kind:"skill"});
    const valid=await other("verify"); const count=(await readdir(join(otherBase,"state"))).length;
    for(let i=count;i<120;i++)await writeFile(join(otherBase,"state",`retained-${i}.json`),"{}");
    expect((await other("history")).status).toBe(200);
    expect((await other("history/open",{id:valid.data.historyId})).status).toBe(200);
    expect((await other("verify")).status).toBe(400);
    expect((await readdir(join(otherBase,"state"))).length).toBe(120);
  });
  it("runs read-only verification → plan → explicit apply + backup → separate recheck", async () => {
    const {root, script, api, base} = await setup(); const original = await readFile(script);
    expect((await api("select", {path: root, kind: "skill"})).status).toBe(200);
    const first = await api("verify"); expect(first.status).toBe(200); expect(first.data.html).toContain("structure.invalid-script-mode");
    expect((await stat(script)).mode & 0o777).toBe(0o777); expect(await readFile(script)).toEqual(original);
    const planned = await api("plan"); expect(planned.status).toBe(200); expect(planned.data.description).toContain("777 → 755");
    expect((await api("apply", {id: planned.data.id})).status).toBe(400);
    const applied = await api("apply", {id: planned.data.id, confirm: true}); expect(applied.status).toBe(200);
    expect(applied.data.message).toContain("尚未重新核验"); expect(applied.data.message).toContain("备份");
    expect((await stat(script)).mode & 0o777).toBe(0o755); expect(await readFile(script)).toEqual(original);
    expect((await api("plan")).status).toBe(400);
    const after = await api("verify"); expect(after.status).toBe(200); expect(after.data.html).not.toContain("structure.invalid-script-mode");
    expect((await api("apply", {id: planned.data.id, confirm: true})).status).toBe(400);
    expect((await stat(join(base, "state"))).mode & 0o777).toBe(0o700);
  });
  it("rejects stale plans, replaced roots, cross-origin requests and missing client capability", async () => {
    const {root, script, api, app, token} = await setup();
    await api("select", {path: root, kind: "skill"}); await api("verify"); const plan = await api("plan");
    await writeFile(script, "changed by owner\n");
    expect((await api("apply", {id: plan.data.id, confirm: true})).status).toBe(400);
    expect(await readFile(script, "utf8")).toBe("changed by owner\n");
    await rename(root, root + "-original"); await mkdir(root);
    expect((await api("verify")).status).toBe(400);
    for (const headers of [{"Content-Type":"application/json"}, {"Content-Type":"application/json", "X-SkillSync-Client":token, Origin:"https://example.invalid"}]) {
      expect((await fetch(app.url + "/api/verify", {method:"POST",headers,body:"{}"})).status).toBe(403);
    }
  });
  it("cancels and reaps one active process without reporting completion", async () => {
    const base = await realpath(await mkdtemp(join(tmpdir(), "sync-slow-")));
    const slow = join(base, "slow.cjs"); await writeFile(slow, "setInterval(()=>{},1000)");
    const {api, root} = await setup(slow); await api("select", {path:root,kind:"skill"});
    const verification = api("verify");
    await new Promise(resolve => setTimeout(resolve, 100));
    expect((await api("history")).status).toBe(200);
    expect((await api("plan")).status).toBe(409);
    const operation=(await api("operation")).data.active;expect(operation.cancellable).toBe(true);
    expect((await api("cancel",{operationId:operation.id})).status).toBe(200);
    expect((await verification).data.error).toContain("已取消");
    expect((await api("select", {path:root,kind:"skill"})).status).toBe(200);
  });
});


  it.each(["replace", "same-size", "delete", "link"])("does not save current history when the contract changes after CLI verification: %s", async mutation => {
    const root = await realpath(await mkdtemp(join(tmpdir(), "sync-contract-gui-")));
    const fixture = join(root, "fixture"); await cp(resolve("fixtures/product/order-summary"), fixture, {recursive:true});
    const contract = join(fixture, "contract.json"), marker = join(root, "mutate"), launcher = join(root, "changed.cjs");
    await writeFile(launcher, `
      const fs=require('node:fs'),{spawnSync}=require('node:child_process');
      const args=process.argv.slice(2),path=${JSON.stringify(contract)},marker=${JSON.stringify(marker)},mode=${JSON.stringify(mutation)};
      const result=spawnSync(process.execPath,[${JSON.stringify(resolve("dist/cli/index.js"))},...args],{encoding:'utf8'});
      if(args[0]==='artifacts'&&fs.existsSync(marker)){
        const bytes=fs.readFileSync(path);
        if(mode==='delete')fs.unlinkSync(path);
        else if(mode==='same-size'){const index=bytes.indexOf(Buffer.from('"equals": 1'));if(index<0)throw Error('Synthetic marker missing');bytes[index+10]=50;fs.writeFileSync(path,bytes);}
        else{fs.renameSync(path,path+'.retained');if(mode==='link')fs.symlinkSync(path+'.retained',path);else fs.writeFileSync(path,bytes);}
      }
      process.stdout.write(result.stdout||'');process.stderr.write(result.stderr||'');process.exitCode=result.status??1;
    `);
    const {api} = await setup(launcher);
    expect((await api("select",{path:join(fixture,"artifacts"),kind:"artifacts",contract})).status).toBe(200);
    const first=await api("verify");expect(first.status).toBe(200);
    await writeFile(marker,"1");const changed=await api("verify");expect(changed.status).toBe(400);expect(changed.data.error).toContain("合同");expect(changed.data.error).not.toContain(root);
    expect((await api("history")).data.total).toBe(1);expect((await api("history/open",{id:first.data.historyId})).status).toBe(200);
  });


it("reads the current contract at verification start rather than pinning a prior file-picker choice", async () => {
  const {api, base} = await setup();const fixture=join(base,"contract-before-start");await cp(resolve("fixtures/product/order-summary"),fixture,{recursive:true});const contract=join(fixture,"contract.json");
  expect((await api("select",{path:join(fixture,"artifacts"),kind:"artifacts",contract})).status).toBe(200);
  const contents=await readFile(contract,"utf8");await writeFile(contract,contents+"\n");
  const outcome=await api("verify");expect(outcome.status).toBe(200);expect(outcome.data.html).toContain("声明的检查已通过");expect((await api("history")).data.total).toBe(1);
});

it("previews installed conflicts, blocks stale edits and rescans after backed-up apply", async () => {
  const base = await realpath(await mkdtemp(join(tmpdir(), "installed-gui-")));
  const project = join(base, "project"), home = join(base, "simulated-user"), stateDir = join(base, "state");
  const source = join(project, ".agents", "skills", "review");
  const target = join(home, ".claude", "skills", "review");
  await mkdir(source, {recursive:true}); await mkdir(target, {recursive:true});
  const original = "---\nname: review\ndescription: Old synthetic copy.\n---\n";
  const desired = "---\nname: review\ndescription: Retained synthetic copy.\n---\n";
  await writeFile(join(source,"SKILL.md"),desired);
  await writeFile(join(target,"SKILL.md"),original);
  const app=await startWorkbench({port:0,stateDir,installedHome:home});running.push(app);
  const html=await (await fetch(app.url)).text();
  const token=html.match(/name="client" content="([a-f0-9]+)"/)![1];
  const send=async (action:string,body:object)=>{
    const response=await fetch(app.url+"/api/installed/"+action,{method:"POST",
      headers:{"Content-Type":"application/json","X-SkillSync-Client":token},body:JSON.stringify(body)});
    return {status:response.status,data:await response.json()};
  };
  const preview=async()=>{
    const inventory=await send("scan",{path:project});
    expect(inventory.status).toBe(200);
    const copies=inventory.data.groups[0].copies;
    const planned=await send("preview",{source:copies.find((copy:{scope:string})=>copy.scope==="project").id,
      target:copies.find((copy:{scope:string})=>copy.scope==="user").id});
    expect(planned.status).toBe(200);
    expect(planned.data.after).toBe(desired);
    return planned.data.id;
  };
  const old=await preview();
  await writeFile(join(target,"SKILL.md"),original+"Manual edit.\n");
  expect((await send("apply",{id:old,confirm:true})).status).toBe(400);
  expect(await readFile(join(target,"SKILL.md"),"utf8")).toContain("Manual edit.");
  const next=await preview();
  const repaired=await send("apply",{id:next,confirm:true});
  expect(repaired.status).toBe(200);
  expect(repaired.data.applied).toBe(true);
  expect(repaired.data.rechecked).toBe(true);
  expect(await readFile(join(target,"SKILL.md"),"utf8")).toBe(desired);
  expect(await readdir(join(stateDir,"repair-backups"))).toHaveLength(1);
  const checked=await send("backup",{id:repaired.data.recoveryId});
  expect(checked.status).toBe(200);
  const restored=await fetch(app.url+"/api/repair/restore",{method:"POST",
    headers:{"Content-Type":"application/json","X-SkillSync-Client":token},
    body:JSON.stringify({token:checked.data.token,confirm:true})});
  expect(restored.status).toBe(200);
  const recovered=await restored.json();
  expect(recovered.originalFingerprintConfirmed).toBe(true);
  expect(await readFile(join(recovered.path,"SKILL.md"),"utf8")).toBe(original+"Manual edit.\n");
  expect(await readFile(join(target,"SKILL.md"),"utf8")).toBe(desired);

  await mkdir(join(source,"scripts")); await mkdir(join(target,"scripts"));
  await writeFile(join(source,"scripts","source.txt"),"source resource");
  await writeFile(join(target,"scripts","target.txt"),"target resource");
  await writeFile(join(source,"scripts","changed.txt"),"new");
  await writeFile(join(target,"scripts","changed.txt"),"old");
  await symlink("changed.txt",join(target,"scripts","pointer.txt"));
  const mixed=await send("scan",{path:project});
  const options=mixed.data.groups[0].copies;
  const difference=await send("preview",{source:options.find((copy:{scope:string})=>copy.scope==="project").id,
    target:options.find((copy:{scope:string})=>copy.scope==="user").id});
  expect(difference.data.canApply).toBe(false);
  expect(difference.data.differences).toEqual([
    {path:"scripts/changed.txt",kind:"changed"},{path:"scripts/pointer.txt",kind:"link"},
    {path:"scripts/source.txt",kind:"source_only"},{path:"scripts/target.txt",kind:"target_only"},
  ]);
  expect((await send("apply",{id:difference.data.id,confirm:true})).status).toBe(400);

});
