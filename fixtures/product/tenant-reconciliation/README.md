# Multi-organization integer reconciliation

This v1 contract uses synthetic IDs and amounts. Use SkillSync source or the
v0.4.1 GitHub CLI. The npm 0.1.0 CLI lacks the artifacts command.
The check runs locally without executing a Skill or contacting a service.

```bash
npm ci
npm run build
node dist/cli/index.js artifacts \
  --contract fixtures/product/tenant-reconciliation/contract.json \
  --path fixtures/product/tenant-reconciliation/artifacts --format json
```

ORG_A and ORG_B both use ORDER_1. Their expectations are 1,000 and 2,000 minor
units. Split allocation rows pass when grouped by the ordered
`["tenant_id", "order_id"]` tuple. A rule using only `order_id` merges these
organizations and can miss allocation errors.

Preserve the successful input and copy a fault into an independent directory:

```bash
workspace="$(mktemp -d)"
cp -R fixtures/product/tenant-reconciliation/artifacts "$workspace/artifacts"
cp fixtures/product/tenant-reconciliation/faults/shifted-allocations.csv \
  "$workspace/artifacts/allocations.csv"
node dist/cli/index.js artifacts \
  --contract fixtures/product/tenant-reconciliation/contract.json \
  --path "$workspace/artifacts" --format json
```

The second command exits1 and reports two mismatched tuple totals. Global
counts and total3,000 remain consistent. Keys have two to four required exact
string components; all components and values consume the bounded cell budget.
Findings expose only declared paths/columns and counts, not organization/order
values or per-record amounts.

Reports retain `execution: not-run` and `provenance: not-authenticated`.
Requirements and their ownership must be reviewed separately. No identity,
source truth, authorization or real financial integration is established.
See [artifact rules](../../../docs/artifact-delivery.md).

## Cross-check the offline copy in SkillTape

Keep this contract as the source for the consumer example. After a reviewed
change, update the plain JSON copy in SkillTape and run these commands from
the built SkillSync checkout. Keep both projects usable offline.

```bash
pack_list="$(mktemp)"
npm pack --dry-run --ignore-scripts --json > "$pack_list"
node scripts/check-package.mjs "$pack_list" ../skilltape/examples/verified-tenant-delivery/fixtures/consumer-contract.json
```

The package check requires the CLI and fixture files and runs the two-tenant
example. The integration test binds a synthetic receipt, then rejects a changed
receipt. Neither check authenticates the producer or runs the producing Skill.
