# ViewTube Sovereign System — Initial Implementation Plan

**Production Date:** 2026-12-08  
**Last Edited:** 2026-12-08  
**Class:** PROGRAM  
**Status:** PROPOSED / DISCOVERY-GATED IMPLEMENTATION PLAN  
**Concern:** integrated sovereign documentation, task, agent, logging, indexing, communication, knowledge, evidence, and system-quality operations  
**Owner:** ViewTube Sovereign System Program  
**Registry ID:** DOC-PROGRAM-SOVEREIGN-SYSTEM  
**Last Audited Main SHA:** NOT SET — this plan was reconciled against the explicitly requested target branch, not audited against main  
**Supersedes:** docs/governance/MASTER_SYSTEM_REBUILD_RESOURCE_PLAN.md as the current sovereign-system execution plan; the prior resource-rebuild proposal remains a donor pending no-loss reconciliation  
**Related Authorities:** docs/governance/DOCUMENTATION.md; docs/governance/CONVERGENCE.md; docs/governance/TASK_AUTHORITY.md; docs/governance/CONVERSATION_OS.md; docs/governance/CROWN.md; docs/governance/VERIFICATION.md; docs/architecture/PRODUCT_COMPLETION_CONSTITUTION.md; docs/architecture/PRODUCT_ARCHITECTURE.md; docs/programs/INTEGRATED_APPLICATION.md

**Repository:** viewtube-dev/viewtube  
**Target baseline:** fix/studio-controls-regression-recovery-2026-10-31  
**Planning branch:** docs/sovereign-system-implementation-plan-2026-12-08

> This is an initial plan and requirements baseline, not evidence that the proposed systems have been implemented. Repository findings below are limited to the inspection performed on the target branch. All implementation and migration claims require repository and test evidence.

## Existing-work check and convergence decision

- **Capability IDs:** CAP-DOCUMENT-GOVERNANCE; CAP-VERIFICATION.
- **Plan family:** PLAN-FAMILY-DOCS-AGENTS. Its current survivor remains docs/programs/INTEGRATED_APPLICATION.md. This document is a subordinate execution plan within that family, not a replacement for the Integrated Application Program.
- **Relationship:** EXPANDS / CONTINUATION of existing governance and master-resource reconstruction work.
- **Convergence action:** UPDATE / EXTEND existing authorities and plans; consolidate the prior resource-rebuild proposal into this plan after no-loss review. Do not create a second Conversation OS, Documentation Constitution, Crown, Task Index, agent orchestrator, or evidence store.
- **Existing Work Checked:** Documentation Governance; Convergence Governance; Task Authority; Conversation OS; Crown; Verification; Work Objects; Product Completion Constitution; Product Architecture and capability registry; Integrated Application Program; docs registry and front door; Recovery.md / Recovery.yaml; plan families, capability homes, code ownership and plan merge records; Ideas Registry; Royal Exchange; existing document-system, consolidation, convergence, conversation, task, and Brain skills; Task Index / Documentation OS handoff and reconciliation review; documentation-system foundation receipt; documentation-backlog integration records; P1 canonical system integration inventory.
- **Prior-art verdict:** substantial existing infrastructure is present and must be reused. The original Task Index HTML remains an unresolved source-recovery item on this branch. The 50 proposed capabilities are candidates for semantic reconciliation, not permission to create 50 new components or tasks.
- **Authority boundary:** Documentation Governance owns document authority and archives; Task Authority owns canonical task identity and state; Conversation OS owns work discovery/reconciliation and handoffs; Crown owns mission coordination; Verification owns evidence/completion assessment; Product Completion and Product Architecture own product-level meaning and topology.
- **Acceptance:** one canonical plan and authority map; no duplicate governing systems; all donor material dispositioned; Task Index source located before extension; Phase 0 produces an inspectable audit and reconciliation receipt.

## 1. Executive intent

Build one integrated ViewTube Sovereign System that keeps the product's purpose and strategic priorities in focus; aligns developers and agents around a shared, organized purpose; enables effective two-way communication; eliminates redundant, conflicting, or contradictory work across code, plans, documentation, systems, and designs; and lets developers resume prior work without conflicts, overlap, repeated steps, blind spots, or regressions.

The system is not intended to become a collection of 50 independent tools or documents. The 50 proposed capabilities are grouped into ten foundational systems, governed by one Constitution, sharing common identifiers, data contracts, authority rules, evidence, and interfaces.

**Primary operating principle:** SEARCH → VERIFY → REUSE → UPDATE → EXTEND → COMBINE → CONSOLIDATE → MERGE → ADAPT → CREATE. Create a new authority or subsystem only after proving that an existing canonical resource cannot reasonably be extended.

## 2. Governing requirements and confirmed decisions

The following requirements were confirmed by the user during the planning interview. They are the planning baseline and must not be silently weakened by implementation convenience.

### 2.1 Sovereignty, authority, and autonomy

1. GitHub is the sovereign source of truth for canonical documentation, task records, decisions, policies, architecture, logs, and implementation evidence.
2. The user retains ultimate authority over ViewTube direction and consequential decisions.
3. Agents operate as supervised autonomous development partners: they may discover, propose, claim, plan, implement, test, document, and coordinate authorized work.
4. Capability does not imply permission. Role-based least privilege, protected branches, explicit approval gates, and auditable consequential actions are required.
5. Agents must distinguish suggestions, proposed changes, approved decisions, historical statements, reported work, implemented work, and verified implementation.
6. Historical conversations and recovery artifacts inform the system but do not prove implementation or override newer confirmed decisions.

### 2.2 Documentation and knowledge

1. One primary master document acts as the entry point, operating manual, and navigation authority; supporting material is centralized under `/docs/MASTER/` where appropriate, subject to repository audit and existing canonical governance.
2. Prefer a small number of extensive, well-structured documents over unnecessary fragmentation. Merge multiple documents into one comprehensive canonical document wherever this improves clarity and maintainability.
3. Preserve separate files only where modularity materially improves ownership, permissions, automation, machine processing, usability, or maintenance.
4. Audit donor documentation and systems; harvest useful material; reconcile contradictions; merge, optimize, restructure, and align; verify transfer; then quarantine replaced sources. Remove only after verification and recoverability/provenance requirements are met.
5. Establish a documented authority hierarchy: confirmed user decisions and approved governance; canonical specifications; verified implementation evidence; current supporting records; historical and superseded sources. Surface conflicts rather than silently choosing.
6. External interfaces such as Superhuman Docs or Convo-Station are optional and must be used only when demonstrably useful and necessary. They must not become competing sources of truth.

### 2.3 Tasks and coordination

1. The existing Task Index HTML system is the required foundation. Inspect and preserve its useful functionality, identifiers, workflows, and data contracts; extend it rather than creating a competing task manager.
2. Add a comprehensive lifecycle, including proposed, discovered, approved, ready, assigned, in progress, blocked, testing, review, completed, verified, rejected, cancelled, superseded, deferred, and archived. Map these to existing statuses only after inspecting current behavior.
3. Use one unified hierarchical task system with permanent IDs, macro/micro decomposition, dependencies, priorities, ownership, acceptance criteria, evidence, and links to related records. Detailed subsystem views may exist but must resolve to the central task authority.
4. Generate task proposals from conversations, audits, logs, failed tests, blockers, and discovered gaps, with appropriate approval and deduplication.
5. Use specialized, coordinated agent teams, a central coordinating system, a capability registry, intelligent dispatch, and task-linked collaboration.

### 2.4 Work logging, communication, and evidence

1. Capture meaningful development activity, including research, attempts, failures, abandoned approaches, incomplete work, blockers, decisions, and verified outcomes.
2. Use a pre-work baseline, activity record, post-work report, and resumable handoff.
3. Maintain a live status grid plus a chronological journal and structured session records.
4. Maintain a central communication hub connected to task discussions, agent messages, decisions, and handoffs.
5. Route notifications by relevance, ownership, roles, dependencies, priority, and urgency. Escalate critical blockers, conflicts, security concerns, and approvals.
6. Track activity for accountability, but evaluate agents primarily on verified outcomes, quality, reliability, usefulness, collaboration, and instruction adherence.
7. Completion claims require task-appropriate evidence: code, commits, PRs, test/CI results, screenshots or runtime evidence where useful, deployment checks, and independent review for consequential work.

### 2.5 Engineering, release, and continuous improvement

1. Inspect current architecture and reuse canonical implementations. Avoid duplicate runtimes, stores, components, services, or parallel workflows.
2. Prefer the smallest coherent change that resolves the underlying issue; remove obsolete overrides and contradictions rather than layering additional fixes.
3. Use isolated branches, documented integration targets, PR review, CI, conflict resolution, and controlled merges.
4. Maintain separate beta-release and ongoing-development tracks with explicit promotion criteria.
5. Classify feature readiness honestly. Expose functional capabilities, appropriately label limited/experimental features, disable nonfunctional or unsafe functionality, and exclude private, developer-only, test-only, or secret-bearing material from public releases.
6. Continuously audit documentation, tasks, integrations, security, evidence, code/documentation drift, and system health. Version changes and provide rollback/recovery.

## 3. Source instruction addendum — previously omitted handwritten page

The following is a faithful transcription of the additional handwritten instruction image supplied on 2026-12-08. Minor punctuation and line wrapping have been normalized; wording is retained.

### The purpose of the system should always remain in focus

- Align all work in agents and focus their work into an organized, uniform purpose and focus.
- Create a place where all developers and agents can effectively communicate with all others, where all can directly add and receive information.
- Eliminate all redundant, conflicting, or contradictory work, code, plans, systems, and designs in code, docs, and elsewhere.
- Allow developers to work as a team and be fully informed.
- Allow developers to resume previous work with no conflict, overlap, repeated steps, blind spots, conflicts, or bugs.

### Operational interpretation

These are system-wide acceptance principles, not merely communication features. Every task, agent assignment, handoff, document migration, and implementation should be checked against them. The coordinating layer must make current purpose, priorities, dependencies, ownership, prior work, and known conflicts visible before work begins.

## 4. Sovereign System Constitution — initial principles

The Constitution is the governing contract for all system components, agents, workflows, interfaces, and integrations. It should be finalized as a dedicated canonical document only after reconciling existing governance authorities, especially Documentation, Task Authority, Conversation OS, Crown, Verification, and Product Completion governance.

1. **Purpose alignment:** Keep ViewTube's approved product purpose and current strategic priorities visible and use them to align all work.
2. **GitHub sovereignty:** GitHub contains canonical records; external systems cannot silently overwrite them.
3. **User authority:** The user retains ultimate authority over product direction and consequential decisions.
4. **Supervised autonomy:** Agents may act independently only within explicit permissions and approved task boundaries.
5. **Single authority per concern:** Every bounded concern has one canonical owner; avoid competing masters and parallel systems.
6. **Consolidation before creation:** Search, verify, reuse, update, extend, combine, and consolidate before creating new resources.
7. **Preserve provenance:** Keep source references, historical status, migration lineage, and decision rationale.
8. **No false completion:** Plans, conversations, branches, commits, PRs, and reported work are not interchangeable with verified implementation.
9. **Task traceability:** Actionable work has stable identity, ownership, status, dependencies, acceptance criteria, and evidence appropriate to risk.
10. **Team awareness:** Developers and agents can discover relevant work, decisions, communications, blockers, and prior context.
11. **Resumability:** A handoff must allow another authorized contributor to continue without repeating work or overlooking known risks.
12. **Conflict prevention:** Detect duplicate assignments, overlapping changes, contradictory requirements, and stale assumptions before they cause rework.
13. **Security and least privilege:** Protect secrets, user data, accounts, protected branches, and consequential operations.
14. **Evidence-based quality:** Test and review work proportionately to its risk and impact.
15. **Continuous stewardship:** Monitor system health and improve it through reviewable, authorized, reversible changes.

## 5. Six-layer logical architecture

These are logical layers of one integrated system, not six separate applications.

| Layer | Responsibility | Core capabilities |
|---|---|---|
| 1. Sovereign governance | Authority and boundaries | Constitution, user decisions, policies, permissions, decision register |
| 2. Documentation and knowledge | Canonical understanding | Master documentation, resource index, historical intelligence, skills, source provenance |
| 3. Operational management | Coordinated work | Task Index, agent registry, dispatch, teams, communication, workflow routing |
| 4. Activity and evidence | Accountability and continuity | Work passports, activity journal, status grid, evidence ledger, handoffs |
| 5. Interfaces and integrations | Human and tool access | Command Center, existing Task Index HTML, search, GitHub, necessary external tools |
| 6. Quality and evolution | System integrity | Audits, tests, security, automation, backup, recovery, optimization |

Shared services should be reused across layers: identity and permission checks, stable IDs, schema validation, source references, event handling, audit history, search/indexing, and status vocabularies.

## 6. Ten foundational systems and the 50 integrated capabilities

The following register combines the 50 proposed ideas into ten coherent systems. The numbered capabilities are retained for traceability; they are not 50 separate implementation projects.

### System 1 — Sovereign Master Documentation and Governance

**Purpose:** Establish the Constitution, master manual, architecture, authority hierarchy, resource navigation, and system component registry.

1. Sovereign Master Control Document.
2. Unified System Architecture Map.
3. Master Resource Directory.
4. Canonical Documentation Consolidation Engine.
5. System Component Registry.

### System 2 — Documentation Consolidation and Reconciliation

**Purpose:** Harvest existing sources, identify duplicates and conflicts, establish canonical survivors, and preserve migration provenance.

6–10. Shared with System 3 (Task Index evolution capabilities intentionally cross-linked rather than duplicated).

**Consolidation capabilities:** duplicate and contradiction detection; donor inventory; source authority classification; migration matrix; verified quarantine; safe retirement; cross-reference repair.

### System 3 — Unified Task Index and Project Coordination

**Purpose:** Extend the existing Task Index HTML into the central task authority, supporting hierarchical work, status lifecycle, ownership, dependencies, evidence, and recovery.

11–15. Shared with System 4 (agent directory and orchestration).

**Task Index features:** permanent IDs; macro/micro hierarchy; filters and saved views; lifecycle states; assignment/claim/reassignment; dependency graph; acceptance criteria; linked communications; linked commits/PRs; evidence; task proposals; duplicate detection; history; recovery; strategic alignment.

### System 4 — Agent Operations, Orchestration, and Teamwork

**Purpose:** Organize specialized agents into coordinated teams with discoverable capabilities, bounded autonomy, transparent workload, and resumable assignments.

16–20. Shared with System 5 (activity journal and evidence).

**Agent roles may include:** architecture, engineering, research, documentation, QA, security, integrations, product design, AI Brain, analytics, data quality, deployment, business development, beta launch, skills curation, and independent review.

### System 5 — Activity Journal, Logging, Evidence, and Handoffs

**Purpose:** Record meaningful activity and outcomes, show current work, preserve failed attempts, and allow safe continuation.

21–25. Shared with System 6 (communication hub).

**Work session record:** date/time; AI app/provider/model when available; account identity only when appropriate and safe; conversation reference; repository/branch; task; objective; baseline; inspected resources; decisions; actions; files changed; commits/PRs; tests; failures; evidence; unresolved items; next actions. Never log secrets, credentials, tokens, or unnecessary personal data.

### System 6 — Historical Conversation Intelligence and Communication

**Purpose:** Make accessible prior discussions and current communications discoverable, contextual, and linked to authoritative work records.

26–30. Historical conversation intelligence, relationship graph, duplicate detector, legacy harvesting, recovery engine.

**Communication features:** central hub; task-linked threads; agent-to-agent requests; announcements; decision capture; acknowledgement and resolution state; relevance-based routing; searchable history; handoffs. Historical discussion is classified separately from approved decisions and verified implementation.

### System 7 — Implementation Evidence and Verification

**Purpose:** Tie requirements and completion claims to inspectable evidence and risk-appropriate verification.

31–35. Shared with System 8 (skills and context).

**Evidence capabilities:** requirement-to-test mapping; code and file references; commit/PR linkage; CI and build evidence; runtime/deployment checks; UI screenshots where relevant; independent review for consequential work; failed test retention; evidence freshness and provenance.

### System 8 — Context, Skills, and Workflow Intelligence

**Purpose:** Give each agent the minimum sufficient, current context and approved workflows for its task.

36–40. Shared with System 9 (Command Center).

**Context package:** task and acceptance criteria; authority and decisions; relevant canonical docs; previous sessions/handoffs; affected code and tests; dependencies; known conflicts; agent permissions; expected evidence.

### System 9 — Sovereign Command Center and Interfaces

**Purpose:** Provide one coherent operational interface over shared services and canonical records.

41–45. Shared with System 10 (quality and automation).

**Command Center views:** strategic purpose and priorities; task queue; agents and workload; live status; blockers; approvals; communication; recent activity; decisions; evidence; system health; integration status; release readiness; search and navigation.

### System 10 — Quality, Security, Automation, and Continuous Evolution

**Purpose:** Keep the system secure, coherent, accurate, recoverable, and aligned with ViewTube's objectives.

46–50. Agent permission framework; continuous health auditor; strategic alignment engine; beta launch readiness; system evolution engine.

## 7. Initial implementation phases

Implementation choice confirmed: **C — Foundation first, then integrated development.** Establish the Constitution, repository audit, architecture, and migration plan first. Then implement the Task Index and foundational services before integrating the remaining systems.

### Phase 0 — Repository discovery and baseline audit

- Confirm target repository, branch, and exact base commit.
- Inventory current governance authorities, docs, Task Index HTML and data, conversation/agent systems, logs, handoffs, skills, interfaces, integrations, automation, and test coverage.
- Search relevant branches, PRs, commits, and historical sources where permitted.
- Identify existing canonical owners, duplicated or competing resources, dependencies, and data contracts.
- Record what is verified, reported, proposed, unknown, blocked, or superseded.
- Establish a no-destructive-change baseline.

**Deliverables:** repository inventory; source/provenance map; canonical authority map; component and dependency map; migration/consolidation matrix; initial risk register; baseline verification report.

### Phase 1 — Constitution and architecture

- Reconcile existing Documentation, Task Authority, Conversation OS, Crown, Verification, Product Completion, and related governance.
- Draft the Constitution and architecture without creating duplicate authorities.
- Define common IDs, schemas, status lifecycle, event vocabulary, permissions, and approval gates.
- Define beta/development boundaries and integration policy.
- Obtain approval for consequential governance changes.

**Deliverables:** approved Constitution; architecture specification; authority and ownership map; shared data-contract proposal; permission matrix.

### Phase 2 — Documentation consolidation

- Harvest useful content from current and historical donor documents.
- Merge and restructure into comprehensive canonical resources.
- Reconcile contradictions and preserve decision/source provenance.
- Update indexes and registries.
- Quarantine replaced material only after transfer checks; remove only after approved verification and recovery safeguards.

**Deliverables:** master entry point; consolidated governance and system manuals; updated resource index and registry; migration manifest; quarantine register.

### Phase 3 — Task Index foundation

- Locate and inspect the actual Task Index HTML and associated data.
- Preserve existing behavior, identifiers, and workflows.
- Add lifecycle states, hierarchy, dependencies, ownership, acceptance criteria, evidence links, filters, and history.
- Connect task proposals and historical recovery with deduplication and review.
- Test import/export, persistence, migration, accessibility, and responsive behavior as applicable.

**Deliverable:** upgraded Task Index that remains the single task authority.

### Phase 4–10

See full plan body for agent registry, activity/evidence, communication, Command Center, quality/security, and continuous evolution phases. All remain gated on Phase 0–3 completion and explicit approval.

## 8–13. Migration safeguards, acceptance criteria, and immediate next actions

Full sections retained in the source planning document. Summary of immediate next actions:

1. Recheck the planning branch and baseline commit.
2. Inspect the full existing governance authorities and related agent skills.
3. Locate the original Task Index HTML through repo-wide content search, references, history, and relevant branches.
4. Build the repository inventory and reconciliation matrix before creating more canonical files.
5. Map this plan to existing task authority and create/extend the appropriate macro task only after its ID and workflow are verified.
6. Draft the dedicated Constitution by reconciling existing constitutional authorities.
7. Submit the plan and any proposed governance changes for review; do not merge or deploy without the applicable approval.

**Current execution state:** Planning document only. No application code, Task Index, agent runtime, logging runtime, external integration, or deployment has been implemented by this plan commit.

## Appendix A — Confirmed user decision register (1–47)

| # | Confirmed requirement |
|---|---|
| 1 | GitHub is sovereign; external systems cannot silently overwrite canonical records. |
| 2 | One master entry point and centralized, navigable supporting resources, placed according to existing repository architecture. |
| 3 | Supervised autonomous AI development partners; capability does not imply permission. |
| 4 | Comprehensive activity logging includes failures, experiments, abandoned attempts, blockers, and verified outcomes; secrets are excluded. |
| 5 | Historical conversation intelligence recovers decisions, requirements, ideas, unfinished work, and context without treating discussion as implementation proof. |
| 6 | Unified hierarchical task system across ViewTube, integrated with the existing Task Index HTML and system. |
| 7 | Audit existing task identity/history first; preserve IDs and relationships and do not invent a competing scheme. |
| 8 | Hybrid assignment: agents discover/propose/claim work; coordination handles priorities, dependencies, conflicts, and consequential assignments. |
| 9 | Hybrid communication: central hub plus task-linked discussions, agent messages, decisions, and handoffs. |
| 10 | Intelligent notification routing and escalation by relevance, role, ownership, dependency, priority, and interest. |
| 11 | Hybrid performance measurement; activity supports accountability, verified outcomes and quality are primary. |
| 12 | Integrated documents, interactive HTML, structured records, and automation. |
| 13 | Master scope includes docs, tasks, plans, decisions, instructions, logs, handoffs, governance, skills, communications, integrations, QA, and coordination. |
| 14 | Harvest, reconcile, merge, optimize, restructure, and align donor systems; quarantine/remove only after verified no-loss migration. Prefer extensive consolidated documents. |
| 15 | Explicit authority hierarchy with conflicts surfaced. |
| 16 | Proactive gap, risk, opportunity, contradiction, and stale-document discovery within authorization boundaries. |
| 17 | Specialized agents work in coordinated teams with shared context. |
| 18 | Comprehensive specialties across development, research, documentation, architecture, testing, security, integrations, design, project management, Brain, analytics, data quality, deployment, business, launch, and QA. |
| 19 | Curated, searchable, versioned skills library with discovery and evaluation. |
| 20 | Preserve failures, diagnose root causes, create corrective tasks/tests, and prevent recurrence. |
| 21 | Evidence-based completion: code, tests, CI, runtime, screenshots where useful, PRs, deployments, and independent review as appropriate. |
| 22 | Dynamic priorities balance user direction, beta, dependencies, severity, strategy, blockers, resources, and deadlines. |
| 23 | Continuous health monitoring and authorized improvement with versioning and rollback. |
| 24 | GitHub Markdown is authoritative; HTML interfaces provide operational views and controls. |
| 25 | Markdown plus suitable structured data; one canonical writer per record. |
| 26 | Controlled GitHub synchronization, validation, conflict handling, audit, and approvals. |
| 27 | Superhuman Docs, Convo-Station, and external tools only when demonstrably useful and necessary. |
| 28 | Comprehensive Command Center for tasks, agents, activity, communication, decisions, blockers, health, integrations, and launch readiness. |
| 29 | Searchable historical conversation intelligence with provenance and evidence classification. |
| 30 | Unified logs with live status grid, chronological journal, session records, and links to tasks/evidence. |
| 31 | Continuous automated and scheduled documentation/system audits. |
| 32 | Central integration/capability registry for tools, permissions, authentication, owners, workflows, and health. |
| 33 | Least privilege, role-based permissions, protected branches, secret redaction, approvals, and audit trails. |
| 34 | Git history, verified backups, recovery, and rollback. |
| 35 | GitHub-native foundation with useful interfaces integrated into existing ViewTube architecture. |
| 36 | Command Center prioritizes active priorities, tasks, assignments, blockers, recent work, health, approvals, and next actions. |
| 37 | Existing Task Index HTML is the foundation; preserve and extend it after locating and auditing the source. |
| 38 | Every actionable task has proportional acceptance criteria and a definition of completion. |
| 39 | Mandatory pre-work protocol: assignment, repo/branch, history, decisions, dependencies, baseline, inspected files, risks, and approach. |
| 40 | Mandatory post-work protocol: changes, evidence, tests, failures, unresolved issues, docs, task state, and handoff. |
| 41 | Agents implement/test/document authorized work independently and escalate consequential/restricted changes. |
| 42 | Coordinated Git workflow with branch authority, isolated work branches, PRs, conflict resolution, review, CI, and controlled merges. |
| 43 | Architecture-first reuse, no duplicate runtimes/stores/components, smallest coherent fix. |
| 44 | Risk-based unit, integration, E2E, accessibility, security, CI, and deployment testing. |
| 45 | Separate beta and development tracks with explicit release gates and controlled promotion. |
| 46 | Honest readiness classification; expose functional features, label appropriate experiments, disable unsafe/nonfunctional features, exclude internal/private/test-only content from public releases. |
| 47 | User retains ultimate authority; agents distinguish suggestions, approvals, implementation facts, and unresolved questions. |
