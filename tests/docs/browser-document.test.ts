import { it, expect, vi } from "vitest";
import { reviewBatch, batchChecklist, readMarkdown, readBatch, byteLimit, copyName, editedMarkdown, nextProblem, nameIssue, nameSuggestion } from "../../browser/document";

it("uses the byte limit before reading and handles multibyte text without running it", async () => {
  const text = "鱼".repeat(byteLimit / 3);
  const file = {name:"SKILL.md", size:byteLimit, arrayBuffer:vi.fn(async () => new TextEncoder().encode(text).buffer)};
  await expect(readMarkdown({...file, size:byteLimit+1})).rejects.toThrow("24 KiB");
  await expect(readMarkdown({...file, name:"skill.md.js"})).rejects.toThrow(".md");
  expect(file.arrayBuffer).not.toHaveBeenCalled();
  await expect(readMarkdown(file)).resolves.toBe(text);
  file.arrayBuffer.mockResolvedValue(new Uint8Array([255]).buffer);
  await expect(readMarkdown(file)).rejects.toThrow("UTF-8");
  file.arrayBuffer.mockResolvedValue(new Uint8Array([0]).buffer);
  await expect(readMarkdown(file)).rejects.toThrow("文本");
});

it("preflights the complete batch before reading and decodes only one file at a time", async () => {
  let active = 0;
  const file = {name:"SKILL.md", size:byteLimit, arrayBuffer:vi.fn(async () => {
    expect(++active).toBe(1);
    await Promise.resolve();
    active--;
    return new TextEncoder().encode("one").buffer;
  })};
  await expect(readBatch(Array(9).fill(file))).rejects.toThrow("8");
  await expect(readBatch(Array(5).fill(file))).rejects.toThrow("96 KiB");
  await expect(readBatch([file,{...file,name:"bad.pdf"}])).rejects.toThrow(".md");
  expect(file.arrayBuffer).not.toHaveBeenCalled();
  await expect(readBatch(Array(4).fill(file))).resolves.toHaveLength(4);
  expect(file.arrayBuffer).toHaveBeenCalledTimes(4);
});

it("stops an interrupted batch before reading another document", async () => {
  const controller = new AbortController();
  const first = { name: "one.md", size: 3, arrayBuffer: async () => {
    controller.abort();
    return new TextEncoder().encode("one").buffer;
  }};
  const next = { ...first, name: "two.md", arrayBuffer: vi.fn(first.arrayBuffer) };
  await expect(readBatch([first, next], controller.signal)).rejects.toMatchObject({ name: "AbortError" });
  expect(next.arrayBuffer).not.toHaveBeenCalled();
});

it("cycles through unresolved files and skips the current document", () => {
  expect(nextProblem(["idle", "valid", "error"], 0)).toBe(2);
  expect(nextProblem(["idle", "valid", "error"], 2)).toBe(0);
  expect(nextProblem(["valid", "error"], 1)).toBe(-1);
  expect(nextProblem([], 0)).toBe(-1);
  expect(nextProblem(["valid", "advice", "valid"], 2)).toBe(1);
  expect(nextProblem(["idle", "error", "valid", "error"], 0, -1)).toBe(3);
  expect(nextProblem(["idle", "error", "valid", "error"], 3, -1)).toBe(1);
});

it("distinguishes duplicate names and preserves Windows line endings on edit", () => {
  expect(copyName("SKILL.md", 0)).toBe("01-SKILL.md");
  expect(copyName("SKILL.md", 1)).toBe("02-SKILL.md");
  expect(copyName("核对/库存.md", 7)).toBe("08-核对_库存.md");
  expect(editedMarkdown("a\r\nb", "c\nd\n")).toBe("c\r\nd\r\n");
  expect(editedMarkdown("a\nb", "c\nd")).toBe("c\nd");
});

it("offers a precise optional name edit without altering comments or instructions", () => {
  const original = '---\r\nname: "Inventory_Check"  # display\r\n---\r\nname: Inventory_Check';
  const edit = nameSuggestion(original.slice(0, original.lastIndexOf("---")), "Inventory_Check")!;
  expect(original.slice(0,edit.start)+edit.after+original.slice(edit.end))
    .toBe(original.replace('"Inventory_Check"', '"inventory-check"'));
  expect(nameSuggestion("---\nname: >\n  Bad Name\n---", "Bad Name")).toBeUndefined();
  expect(nameSuggestion("---\nname: *alias\n---", "Bad Name")).toBeUndefined();
  expect(nameSuggestion("---\nname: ----\n---", "----")).toBeUndefined();
  expect(nameIssue("库存-核对")).toBe("");
  expect(nameIssue("a".repeat(64))).toBe("");
  for (const name of ["A", "a b", "-start", "end-", "a--b", "a".repeat(65)]) expect(nameIssue(name)).toBeTruthy();
});

it("lists every file without disclosing its contents or marking drafts saved", () => {
  const docs = [{name:"SKILL.md",text:"secret a"},{name:"SKILL.md",text:"secret b"}];
  const report = batchChecklist(docs, ["valid","idle"], new Map([[1,"private draft"]]));
  expect(report).toEqual([{number:1,file:"SKILL.md",result:"valid",unsaved:false},
    {number:2,file:"SKILL.md",result:"idle",unsaved:true}]);
  expect(JSON.stringify(report)).not.toMatch(/secret|private/);
});

it("round-trips one incomplete draft, including a deliberately cleared editor",async()=>{
  const {readBackup,writeBackup}=await import("../../browser/document");
  const docs=[{name:"SKILL.md",text:"原文\r\n"}];
  for(const draft of ["---\nname: [",""]){
    const drafts=new Map([[0,draft]]);
    const file=new File([writeBackup(docs,drafts,0)],"backup.json");
    expect(await readBackup(file)).toEqual({docs,drafts,selected:0});
  }
});

it("validates an entire backup before replacing the current batch",async()=>{
  const {readBackup, writeBackup}=await import("../../browser/document");
  const docs=[{name:"SKILL.md",text:"a\r\nb"},{name:"SKILL.md",text:"other"}];
  const edits=new Map([[0,"changed"],[1,""]]);
  const load=(body:string)=>readBackup(new File([body],"backup.json"));
  const saved=writeBackup(docs,edits,1);
  expect(await load(saved)).toEqual({docs,drafts:edits,selected:1});
  for(const invalid of ["{", saved.replace("SKILL.md","../SKILL.md"), saved.replace("changed","a".repeat(25000)),saved.replace('"selected":1','"selected":3')]){
    await expect(load(invalid)).rejects.toThrow();
  }
  const arrayBuffer=vi.fn();
  await expect(readBackup({name:"bad.json",size:3000000,arrayBuffer})).rejects.toThrow();
  expect(arrayBuffer).not.toHaveBeenCalled();
});

it("restores a new document whose original editor was blank",async()=>{
  const {readBackup,writeBackup}=await import("../../browser/document");
  const docs=[{name:"SKILL.md",text:""}], drafts=new Map([[0,"# 新技能"]]);
  const file=new File([writeBackup(docs,drafts,0)],"backup.json");
  expect(await readBackup(file)).toEqual({docs,drafts,selected:0});
  expect(()=>writeBackup(docs,new Map(),0)).toThrow();
});

it("rechecks every latest draft by position before exporting a batch", () => {
  const text = "---\r\nname: good\r\ndescription: test\r\n---\r\nprivate body";
  const docs = Array.from({length: 5}, () => ({name: "SKILL.md", text}));
  const drafts = new Map([[0,""], [1,text.replace("good","Fix_Me")], [2,"---\nname: missing\n---"], [3,text + "x".repeat(byteLimit)]]);
  const results = reviewBatch(docs, drafts);
  expect(results.map(item => item.state)).toEqual(["error","advice","error","error","valid"]);
  expect(results[0]?.line).toBe(1);
  expect(JSON.stringify(results)).not.toContain("private body");
  expect(docs[0]?.text).toBe(text);
});

it("compares complete batches by position, without treating unchecked drafts as improvements", async () => {
  const {compareReviews} = await import("../../browser/document");
  expect(compareReviews(["error","valid","advice","error","valid"],["advice","error","valid","error","idle"]))
    .toEqual([
      {number:1,before:"error",after:"advice",change:"improved"},
      {number:2,before:"valid",after:"error",change:"regressed"},
      {number:3,before:"advice",after:"valid",change:"improved"},
      {number:4,before:"error",after:"error",change:"unchanged"},
      {number:5,before:"valid",after:"idle",change:"pending"},
    ]);
  expect(()=>compareReviews(["valid"],[])).toThrow();
});
