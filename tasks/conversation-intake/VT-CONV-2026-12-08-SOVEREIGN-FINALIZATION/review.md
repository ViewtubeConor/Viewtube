# Sovereign Finalization — Intake Reconciliation Review

**Conversation ID:** VT-CONV-2026-12-08-SOVEREIGN-FINALIZATION  
**Reviewed:** 2026-12-08  
**Reviewer:** ChatGPT  
**Status:** PARTIALLY_RECONCILED  
**Repository / branch:** `ViewtubeConor/Viewtube` / `fix/studio-controls-regression-recovery-2026-10-31`  
**Base HEAD:** `4ce84034c73842ee7445825b5565dd00ef19a7e2`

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
- `agent/contracts/README.md` is stale: it says Herald files are canonical, while Conversation OS and migration notices explicitly supersede them.
- `agent/contracts/status-vocabulary.md` is stale and conflicts with Task Authority: it calls Task Index the sole status authority and assigns status proposals to Herald. Current rule is Task Authority owns canonical identity/lifecycle mutation; Task Index is a UI/projection mapped through the existing bind.
- Herald files themselves have migration notices and should be preserved as historical donor/provenance. `scripts/audit/ai-systems-governance.mjs` still reads legacy Herald threads/ledger through a projection module; the projection is read-only and does not write Task Index status. Preserve it until its consumer and migration purpose are fully reconciled.
- The current handoff package initially used an invalid numeric worklog schemaVersion and omitted required collections. This update corrects it to the existing v1 schema and adds instruction, document, branch and integration-gap registers.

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
| VT-CWI-SOV-007 | DISCOVERED | CONTINUATION | HIGH | UPDATE_SPECIFICATION | Agent contract README/status vocabulary | Active files contain stale Herald-era ownership |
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

Correct the active agent contract index and status vocabulary to match Conversation OS and Task Authority, preserving Herald source files and read-only projection. Finish package validation against the existing work-log schema. Then continue Phase D registry reconciliation and Phase E automation coverage audit without creating parallel authorities.
