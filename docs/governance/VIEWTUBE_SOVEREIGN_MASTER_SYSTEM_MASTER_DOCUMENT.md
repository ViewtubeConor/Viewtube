# ViewTube Sovereign Master System

## Master Operating Document, Work Register, Logs, Indexes, and Agent Instructions

**Document ID:** `DOC-PROGRAM-SOVEREIGN-SYSTEM-MASTER`  
**Status:** `FOUNDATION / IMPLEMENTATION NOT YET CERTIFIED`  
**Repository target:** `ViewtubeConor/Viewtube`  
**Target branch:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Prepared:** 2026-12-08  
**Canonical path:** `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md`  
**Related plan ID:** `DOC-PROGRAM-SOVEREIGN-SYSTEM-PLAN` → `docs/governance/VIEWTUBE_SOVEREIGN_SYSTEM_INITIAL_IMPLEMENTATION_PLAN.md`

> This is the operational front door and execution register for the ViewTube Sovereign Master System. It does not replace the canonical Sovereign System plan, Task Authority, Task Index, Conversation OS, Crown, Documentation Governance, Verification, or existing workstream masters. It connects them and records the work required to make the system operational.

> **Relationship to the implementation plan:** The plan is the requirements and architecture baseline. This master document is the operational front door, work register, agent instructions, and program log host.

# 0. How to use this document

1. Read Sections 1–5 before starting work.
2. Read the authority map before changing tasks, documents, agents, logs, or registries.
3. Find the relevant workstream in the master index.
4. Read that workstream's canonical source and current task records.
5. Record work in the existing Task Index / Task Authority workflow. Do not create a parallel task database.
6. Record consequential actions and evidence in the canonical logs — **including AI app, account email, and conversation title** (see §16).
7. Update existing workstream masters and handoffs in place.
8. Change statuses only with evidence and through the authorized system.
9. Run verification gates before declaring completion.
10. Preserve uncertainty, failures, superseded material, and provenance.

# 1–15. Mission, authorities, workstreams, phases

See prior body and the full source attachment for complete WS-01–14, MS-001–020, IDX-01–30, phases, agent instructions, and definition of done. Immediate start remains Phase 0 / WS-01 (Task Index recovery).

# 16. Program work log (hosted here until WS-07 binds storage)

Logical log family: **Program work log**. Append-only. Corrections add new entries that reference prior IDs.

## 16.1 Required fields on every completed-work log entry

From the handwritten Master Work Documentation Junction notes, **each log that records completed work must include:**

| Required field | Meaning |
|---|---|
| **Date** | Calendar date of the work (local or UTC; prefer ISO date) |
| **Time** | Time of the work or of the log entry (prefer ISO-8601 UTC in `occurred_at`) |
| **AI application** | Product/application used to do the work (e.g. Grok, ChatGPT, Claude, Codex, Cursor) |
| **AI account email** | Account email address used for that AI application for this session |
| **AI conversation title** | Title (or stable identifier) of the conversation in which the work took place |
| **Branch** | Git branch worked on |
| **Repo** | Repository (owner/name) |
| **PRs** | Related pull request number(s) or URLs, if any |
| **Edited files** | Paths changed |
| **Completed + in-progress tasks** | Tasks completed and tasks still in progress, with IDs when known |

These fields sit in a **session context** block on every program / task / agent activity log. They are required for continuity across apps and accounts; they are not optional metadata.

**Privacy:** Account email is stored because the user required it for continuity. Do not copy account emails into public release notes, marketing pages, or unscoped exports. Redact when publishing outside the authorized development record. Never log passwords, API keys, or tokens.

## 16.2 Session context block (required shape)

```yaml
session_context:
  date: "YYYY-MM-DD"
  time: "HH:MM"                    # local optional; prefer occurred_at UTC
  ai_application: "Grok | ChatGPT | Claude | Codex | …"
  ai_account_email: "user@example.com"
  ai_conversation_title: "exact conversation title or stable id"
  repository: "ViewtubeConor/Viewtube"
  branch: "fix/studio-controls-regression-recovery-2026-10-31"
  pull_requests: []                # numbers or URLs
  edited_files: []
  tasks_completed: []
  tasks_in_progress: []
```

The common event envelope (WS-07) must include `session_context` (or equivalent fields) so every consequential work log can answer: *which app, which account, which conversation*.

## 16.3 Event envelope (minimum for work logs)

In addition to `event_id`, `event_type`, `occurred_at`, `actor`, `source`, `task_id`, `action`, `outcome`, and `evidence_refs`, work logs **must** carry:

- `session_context.ai_application`
- `session_context.ai_account_email`
- `session_context.ai_conversation_title`
- `session_context.repository`
- `session_context.branch`

Missing any of the three AI identity fields (`ai_application`, `ai_account_email`, `ai_conversation_title`) makes a completed-work log **incomplete**; backfill before treating the entry as closed.

## 16.4 Log entries

### LOG-PROGRAM-0001 — Land Sovereign Master operating document

| Field | Value |
|---|---|
| **event_id** | `LOG-PROGRAM-0001` |
| **event_type** | `document.created` |
| **occurred_at** | `2026-12-09T00:56:00Z` |
| **date / time** | 2026-12-08 / ~19:56 EST |
| **ai_application** | Grok |
| **ai_account_email** | *(not supplied in session — mark UNKNOWN until user records preferred log email)* |
| **ai_conversation_title** | Sovereign documentation / master system continuation (this conversation) |
| **repository** | `ViewtubeConor/Viewtube` |
| **branch** | `fix/studio-controls-regression-recovery-2026-10-31` |
| **pull_requests** | none for this entry |
| **edited_files** | `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md`, `docs/Index.md`, `docs/governance/MASTER_SYSTEM_REBUILD_RESOURCE_INDEX.md` |
| **tasks_completed** | planning: land master operating document; open program log |
| **tasks_in_progress** | Phase 0; WS-01 Task Index recovery |
| **actor** | agent (Grok); authorized by user instruction |
| **action** | Corrected document identity; landed master at canonical path; linked from Index and resource index; opened program work log |
| **outcome** | `success` |
| **status** | `IMPLEMENTED` (document on branch); path verification remains Phase 0 |
| **notes** | ID `DOC-PROGRAM-SOVEREIGN-SYSTEM-MASTER`. No second task system. `ai_account_email` left UNKNOWN pending user-provided log email. |

### LOG-PROGRAM-0002 — Require AI app, account email, conversation title on logs

| Field | Value |
|---|---|
| **event_id** | `LOG-PROGRAM-0002` |
| **event_type** | `logging.schema.updated` |
| **occurred_at** | `2026-12-09T01:01:00Z` |
| **date / time** | 2026-12-08 / ~20:01 EST |
| **ai_application** | Grok |
| **ai_account_email** | *(UNKNOWN — same as 0001 until user supplies)* |
| **ai_conversation_title** | Sovereign documentation / master system continuation (this conversation) |
| **repository** | `ViewtubeConor/Viewtube` |
| **branch** | `fix/studio-controls-regression-recovery-2026-10-31` |
| **pull_requests** | none |
| **edited_files** | `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md` |
| **tasks_completed** | Align program log schema with handwritten logging instructions |
| **tasks_in_progress** | Phase 0; WS-07 logging inventory |
| **actor** | agent (Grok); authorized by user instruction |
| **action** | Codified required session fields from handwritten notes: Date, Time, AI App, AI Account email, AI Conversation Title, Branch, Repo, PRs, Edited files, Completed + in-progress tasks. Backfilled LOG-PROGRAM-0001. |
| **outcome** | `success` |
| **status** | `IMPLEMENTED` for schema text; runtime binding still WS-07 |
| **source** | Handwritten notebook page (AI Brain Master Work Documentation Junction System): “Log — to be updated with all completed work with each log containing: Date Time AI App AI Account email AI Conversation Title. Branch Repo PRs Edited Files Completed + in Tasks” |
| **notes** | User must provide the account email to use in future log rows if different from UNKNOWN. |

---

**Next log discipline:** every subsequent completed-work entry must fill all three AI identity fields. If the conversation title is not visible, use the platform conversation ID or a short stable label agreed in the handoff.
