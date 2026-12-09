# Sovereign Finalization — Intake Reconciliation Review

**Conversation ID:** VT-CONV-2026-12-08-SOVEREIGN-FINALIZATION  
**Reviewed:** 2026-12-08  
**Reviewer:** ChatGPT  
**Status:** PARTIALLY_RECONCILED  
**Repository / branch:** `ViewtubeConor/Viewtube` / `fix/studio-controls-regression-recovery-2026-10-31`  
**Base HEAD:** `fb753b1c27aa61c2dd4879a1fb6f9e2b1838449a`

## Sources reviewed

- Repository instructions: `AGENTS.md`, `CLAUDE.md`
- Task governance: `TASK_AUTHORITY.md`, `TASK_INDEX_OPERATING_GUIDE.md`, `TASK_INDEX_TASK_AUTHORITY_BIND.md`
- Conversation governance: `CONVERSATION_OS.md`, `CONVERSATION_HANDOFFS.md`, handoff schema and work-log schema
- Coordination / verification: `CROWN.md`, `VERIFICATION.md`, `.viewtube/exchange/README.md`
- Agent contracts: Conversation OS, handoff workflow, README, status vocabulary, Herald donor notices
- Skills: Claude canonical Conversation OS / Handoff / Reconciliation skills; Codex pointer entrypoints and shared templates
- Automation: document-system audit/test, AI-systems governance/projection scripts/tests, convergence audit/helpers/tests
- Task Index donors: exact VT14 and VT15 HTML recovered from Library and parsed from embedded ROADMAP JSON
- Sovereign module: `sovereign-module-tasks.json`

## Current-branch audit

- The user authorized direct commits to the default recovery branch. The current branch is `fix/studio-controls-regression-recovery-2026-10-31`; production `main` is untouched.
- Initial handoff package was indexed and committed at `81b768de0b30efb1385f8b6d483ca743af4b56cb`.
- A separate master journal update exists at `426ea81e0778de8162312ba59d229b8eecfe8bc9`; it was retained and not overwritten.
- No PR, deployment, production merge, task identity mutation or lifecycle/status mutation has occurred in this mission.
- This package uses the existing schema `viewtube.conversation-work-log.v1`; it must validate against `docs/governance/conversation-work-log.schema.json`.

## Task corpus reconciliation — parsed donor evidence

| Source | Schema | Task rows | Unique IDs | Modules | Duplicate IDs |
|---|---:|---:|---:|---:|---:|
| VT14 Library donor | 14 | 1,297 | 1,297 | 35 | 0 |
| VT15 Library donor `ViewTube-Task-Index(5).html` | 15 | 1,542 | 1,542 | 35 | 0 |
| Sovereign JSON export | n/a | 35 | 35 | one sovereign block | 0 |

- VT14 is a strict subset of VT15: 1,297 shared IDs; 245 IDs appear only in VT15.
- VT15 default status distribution: 0=947, 1=415, 2=52, 3=43, 4=85.
- VT15 maximum ID is vt-2939; sovereign block is vt-2940..vt-2974. The exact union of the recovered VT15 donor plus sovereign JSON is 1,577 unique IDs.
- The 1,567 guide count is stale because it references only vt-2940..vt-2964 (25 rows), while the JSON contains 35 rows through vt-2974.
- A separate historical commit (`0c115971d1871b89bf5abc431f7b71ba2ad825cd`) cites `ViewTube-Task-Index5.html` (no parentheses) as schema 15 with 1,598 tasks across 35 modules. Its exact bytes were not found in the inspected repository tree or Library results. Treat 1,598 as a documented but unverified source claim, not the count of the recovered `ViewTube-Task-Index(5).html`.
- VT14 SHA-256: `4424a52137edb2284a6f2d5965c576a61c62e0a08edd211b9235c8fb5cc58f33`.
- VT15 SHA-256: `8f40d451973bea5679b68b314b6a4d4f9c69fa2bb960a5ea4d397b54c080c47b`.

## Canonical path and persistence conflict

The recovered VT15 file's hidden `AI_BACKEND_REFERENCE` identifies the file itself as canonical, with project repository `themotionvisual/ViewTubeBUILD` and branch `main`. Its embedded snapshot is `{"v":15,"savedAt":null}`; `taskRefs` and `debugLog` are empty. Its implementation writes working state to browser localStorage and generates a saved HTML export through an explicit save-file flow. This Library copy is a donor/default state snapshot, not proof of current live state. The referenced project repository is distinct from the repository the user authorized for this mission; no writes were made to that other repository.

## Agent continuity and contract findings

- `docs/governance/CONVERSATION_OS.md`, `CONVERSATION_HANDOFFS.md`, the conversation schemas, and the three canonical Claude skills exist.
- The three Codex skill files are intentionally short entrypoints that point to the canonical Claude skills; this is not a content duplication defect.
- The previous `agent/contracts/README.md` and `agent/contracts/status-vocabulary.md` contained stale Herald-era ownership statements. Commit `ce04ef1cf662be3947641eb78e6b79db6e149f28` corrects both to match Conversation OS and Task Authority; `AGENTS.md`, `CLAUDE.md` and the Herald migration notice were updated in the same commit.
- Herald files themselves have migration notices and should be preserved as historical donor/provenance. `scripts/audit/ai-systems-governance.mjs` still reads legacy Herald threads/ledger through a projection module; the projection is read-only and does not write Task Index status. Preserve it until its consumer and migration purpose are fully reconciled.
- The current handoff worklog now uses `viewtube.conversation-work-log.v1` with the required instruction, document, branch and integration-gap collections. A custom required-field/enum preflight returned zero issues; the full JSON Schema validator and focused contract test have not been executed.

## Stewardship automation inventory — first pass

Existing candidates already cover meaningful pieces:
- `scripts/audit/document-system.mjs`: document/capability registry structure, duplicate IDs, competing active concerns, required metadata, registered path and superseded-source existence.
- `scripts/audit/ai-systems-governance.mjs`: AI-system authority record validation, conflicting owners, missing source refs, stale claims, overlapping writer claims and missing completion receipts; reads Herald threads/ledger as legacy projections.
- `scripts/audit/ai-systems-herald-projection.mjs`: converts legacy thread/ledger data into claims/receipts; no Task Index mutation.
- `scripts/governance/convergence.mjs` and `audit-convergence.mjs`: plan/idea/workflow/capability convergence checks.
- Focused tests exist for document-system, AI-systems governance, Herald projection, convergence and handoff contract.
- No test suite or audit command has yet been executed in a local checkout during this run. Runtime behavior remains UNKNOWN.

## Work-item disposition

| Work Item | Conversation State | Relationship | Value | Disposition | Canonical Target | Notes |
|---|---|---|---|---|---|---|
| VT-CWI-SOV-001 | VERIFIED_IN_CONVERSATION | CONTINUATION | CRITICAL | ATTACH_RECEIPT_EVIDENCE | Current handoff + Master journal | Initial orientation and package commit verified |
| VT-CWI-SOV-002 | PARTIAL | CONTINUATION | CRITICAL | UPDATE_EXISTING_PLAN | Task Authority + Task Index bind/guide/provenance | Donors parsed; live state, 1598 donor and writer remain unresolved |
| VT-CWI-SOV-003 | PLANNED | CONTINUATION | HIGH | UPDATE_EXISTING_PLAN | Conversation OS + Handoffs + Crown | Full contract/schema audit ongoing |
| VT-CWI-SOV-004 | PLANNED | CONTINUATION | HIGH | UPDATE_EXISTING_PLAN | Documentation Governance + registry | Full registry/path reconciliation pending |
| VT-CWI-SOV-005 | DISCOVERED | CONTINUATION | HIGH | UPDATE_EXISTING_PLAN | Existing audit scripts + Verification | First-pass inventory done; full side-effect/CI audit pending |
| VT-CWI-SOV-006 | PLANNED | CONTINUATION | HIGH | UPDATE_EXISTING_PLAN | Crown + Conversation Handoffs + Verification | Three simulations not run |
| VT-CWI-SOV-007 | VERIFIED_IN_CONVERSATION | COMPLETED_ALREADY | HIGH | ATTACH_RECEIPT_EVIDENCE | Agent contract README/status vocabulary | Corrected in commit `ce04ef1cf662be3947641eb78e6b79db6e149f28`; Herald donors preserved |
| VT-CWI-SOV-008 | DISCOVERED | CONTINUATION | MEDIUM | UPDATE_EXISTING_PLAN | Existing governance audits | Reuse candidates identified; full test/CI inventory pending |
| VT-CWI-SOV-009 | PARTIAL | CONTINUATION | HIGH | ATTACH_RECEIPT_EVIDENCE | Existing handoff schema/templates | Schema conformance correction in progress |

## Plan / task merges

No new canonical task IDs were allocated. No Task Index status was changed. These work items remain conversation intake records until Task Authority and the canonical Task Index writer are resolved.

## Unresolved conflicts

1. Exact `ViewTube-Task-Index5.html` 1,598-task donor is not yet recovered.
2. Latest saved browser state/export is not available; embedded donor snapshot has `savedAt:null`.
3. Canonical Task Index reference points to a different repository than the authorized write target.
4. Agent contract README/status vocabulary contain conflicting Herald-era authority language.
5. Full registry, workflow, script side-effect and CI audit remains incomplete.

## Final next action

Resolve the canonical Task Index writer/repository with the creator; reconcile the six registry active-concern collisions and unregistered Sovereign/Task Index documents against Documentation Governance; then continue the report-only stewardship audit. Agent contract/status vocabulary alignment is already committed at `ce04ef1cf662be3947641eb78e6b79db6e149f28`.


## Additional donor, VNext and registry findings

- A third Library file, `ViewTube-Task-Index-Canonical-VT15-Recovery-UI-Tasks-Added.html`, has 1,297 unique IDs across 35 modules and the same ID set as VT14. SHA-256: `754d81e4f75e7066af8774d123ef5f019316876f3b2b6a6851b764c0c39b4619`. It is not the separate 1,598-row source.
- The read-only branch `themotionvisual/ViewTubeBUILD@task-index-vnext-phase-e-2026-09-27` contains a structured VNext store with 1,542 tasks, 35 shards, `nextTaskId=vt-2940`, `migrationState=legacy-import-unreconciled`, null imported lifecycles, empty evidence JSONL and no sovereign task shard. This is a migration candidate, not the current writer.
- The 72-entry document registry and 13-capability registry have unique IDs/paths and no missing registered/superseded paths. The existing document-system validator logic reports six competing ACTIVE concern groups, each comprising the four packet documents for one P1 workstream. This is the only issue class found by the reproduced registry checks.
- The Task Index operating guide, Task Index bind, Sovereign Master front door and Sovereign agent prompt are not registered in `docs/registry.json`. The docs/agents plan-family survivor is `docs/programs/INTEGRATED_APPLICATION.md`. The resource index still labels Conversation OS “TO RECONCILE” despite its active registry entry.
- The existing `VT-MISSION-current-main-backlog-reconciliation` is already in progress and explicitly blocks Task Index mutation until the VNext writer is resolved. External PR #529 in `themotionvisual/ViewTubeBUILD` is open and non-mergeable, with overlapping archive, registry, plan-family, Integrated Application and intake changes. It is read-only prior art for this mission.

## Reproduced audit results (not local test execution)

- AI-systems governance logic: 41 authority records; zero record/schema issues, zero owner conflicts and zero missing source references. Twelve Herald thread files yielded nine active claims; 12 ledger entries yielded five receipts. Zero stale claims, claim collisions or missing completion receipts were reported.
- Convergence governance logic: zero issues across 12 plan families, 13 code-ownership records, six open questions, 10 workflows, 17 improvements, 13 capabilities, 228 idea records (190 master / 38 merged), seven source lists, 254 source items and 25 merge records.
- Document-system logic: six competing ACTIVE concern groups. IDs, paths and supersession targets otherwise resolve.
- `package.json` exposes `audit:documents`, `audit:ai-systems`, `audit:convergence` and focused tests. Ten GitHub Actions workflows were inspected; no dedicated scheduled governance-steward workflow was found.
- These checks were reproduced against fetched repository data; no local checkout was available, so the actual npm commands/tests were not run.


## Recovery-base reconciliation — 2026-12-09

Recovery base advanced one commit to `018b6344626638f764ceff9b457841226d4bae8e` after the PR's recorded base `00570fcb5689ba9323de5d8ee8055fbb1753e170`. The seven-file base update was reconciled selectively into this branch: the Task Index operating guide now requires Task Authority receipts before status projection changes; the Sovereign agent prompt names the canonical repository Task Index path and 1,577-row corpus; the update plan treats the 1,598-row historical claim as non-blocking and keeps writer/browser certification open; and the registry includes the two missing sovereign source entries. The branch's later Master journal entries LOG-PROGRAM-0011 and LOG-PROGRAM-0012 already supersede the base's LOG-PROGRAM-0010 Task Index correction, so that colliding log ID was not copied. Studio Controls and Beta Branch Collection remain independent sibling domains. No task status, runtime code, production branch, deployment or PR merge was changed.


## Studio/Beta lineage and base-reconciliation receipt — 2026-12-09

- Beta source: 121 commits ahead / 807 behind the current recovery base; no wholesale merge. Unique donor candidates are shared billing-plan metadata, idempotent credit reservation/settlement/release, separate BYOK provider-usage telemetry, and Brain evidence-completeness gating. Reservation tests cover idempotency, insufficient balance, release, unlimited accounts, over-estimate settlement, concurrency and BYOK no-credit-debit.
- Studio search: 563 candidate names. Four additional high-signal branches were compared; several stale branches retain literal black text/borders and are classified REWORK/HISTORICAL. The 114-commit Studio-named branch is an ancestor of the Beta source, which adds seven documentation-only commits; shared lineage is counted once.
- The recovery-base Task Index policy and steward workflow were reconciled. Two-parent merge commit: `fd8971feb855ed95bee2c01788a1be9252add499`, with recovery base `5819d3d1dcbb8e0af5e69a1bab00a4368414e44d` as second parent. No force-push.
- Registry: 100 entries, zero duplicate IDs/paths. PR #4 remains open/unmerged; latest reconciled-head release-gate run `48240616593` was pending at the last check.
- No runtime donor code, task lifecycle state, production `main`, deployment, branch deletion or PR merge was changed.
