# Evidence System Census — 2026-12-23

**Branch of record:** `feat/evidence-system-unification` (refreshed from default `fix/studio-controls-regression-recovery-2026-10-31` at `72d0561c623a98136f8bfb372fe500aab4280c25`; source anchors rechecked on that base)
**Phase:** 0 — Audit & Census
**Method:** static source reads through the GitHub repository API; paths below were checked on the refreshed default branch. No local runtime test execution is claimed.

## Reconciliation with existing authorities

- `src/services/brain/EvidenceRecord.ts` owns the canonical ten-state epistemic vocabulary, the `EvidenceOwner` union and the canonical record shape.
- `src/services/brain/EvidenceProducerRegistry.ts` is the existing compile-time owner coverage authority. Its `EVIDENCE_OWNER_COVERAGE` table maps all eleven EvidenceOwner values to a registry ID, coverage status, producer/test paths where applicable, and a reason. Do not create a competing owner registry or weaken this contract.
- `scripts/audit/evidence-registry-governance.mjs` is the existing runtime governance audit. It checks owner coverage, duplicate registry IDs, producer/test existence for live and adapter-ready owners, and matching rows in `docs/brain/EVIDENCE_SOURCES_REGISTRY.md`. Unresolved anchors in that prose document are warnings today.
- `docs/brain/EVIDENCE_SOURCES_REGISTRY.md` documents the owner coverage table and the current live/deferred split. Its prose is a projection, not a replacement for the code-enforced owner table.
- `docs/brain/EVIDENCE_SYSTEM_REFERENCE.md` describes a more complete intake/assessment/action pipeline on `feature/evidence-system-completion` at commit `9390589`. That branch-specific reference is not proof that every named module exists on the default-branch base; absent modules must not be registered as live anchors here.
- The gap this branch closes is narrower: add a machine-readable catalogue alongside the existing owner coverage authority, validate actual anchors, generate a drift-checked Markdown projection, and classify prompt/grade parity without changing current fail-closed behavior.

## Producer census

| Registry ID | Owner | Current producer / coverage anchor | Status |
|---|---|---|---|
| EV-01 | analytics-canon | `src/services/brain/EvidenceRecord.ts`; `src/services/brain/EvidenceProducerRegistry.ts` | Live |
| EV-02 | creator-confirmed | `src/services/brain/CreatorAnswerEvidence.ts`; `src/services/brain/EvidenceProducerRegistry.ts` | Live |
| EV-03 | comments | `src/services/brain/EvidenceProducerRegistry.ts` (coverage decision); candidate legacy source requires existence check | Deferred |
| EV-04 | transcript | `src/services/brain/EvidenceProducerRegistry.ts` (coverage decision; source owner not yet traced) | Deferred |
| EV-05 | vault | `src/services/brain/VaultEvidence.ts`; `src/services/brain/EvidenceProducerRegistry.ts` | Live |
| EV-06 | project | `src/services/brain/ProjectEvidence.ts`; `src/services/brain/EvidenceProducerRegistry.ts` | Live |
| EV-07 | publishing | `src/services/brain/PublishingEvidence.ts`; `src/services/brain/MetadataChangeEvidence.ts`; `src/services/brain/EvidenceProducerRegistry.ts` | Live |
| EV-08 | outcomes | `src/services/brain/OutcomeEvidence.ts`; `src/services/brain/EvidenceProducerRegistry.ts` | Live |
| EV-09 | experiment | `src/services/brain/EvidenceProducerRegistry.ts` (explicit deferral; no event-backed producer) | Deferred |
| EV-10 | research | `src/services/brain/ResearchEvidence.ts`; `src/services/brain/EvidenceProducerRegistry.ts` | Live |
| EV-11 | youtube-read | `src/services/brain/EvidenceProducerRegistry.ts` (explicit deferral pending ownership decision) | Deferred |

The existing coverage table reports seven live owners and four deferred owners; there are no adapter-ready owners at the inspected branch tip. The machine-readable catalogue must mirror these decisions, not infer live producers from a prose reference.

## Current consumer and parity map

- `src/services/brain/BrainContextBroker.ts` assembles prompt context and imports `fingerprintBrainEvidenceRecords` and `isBrainEvidenceRecordQualityInSync` from `BrainEvidenceQuality.ts`.
- `src/services/brain/BrainEvidenceQuality.ts` owns record-grade fingerprinting and the existing parity predicate.
- `src/services/brain/EvidenceProducerRegistry.ts` collects and merges producer output and exposes coverage summaries and required-owner checks.
- The current broker blocks analytics context when prompt evidence and its grade are out of sync. A parity classifier must be additive: no changed return values, blocking rules, record schema, or downstream semantics.

## Existing governance and intended extension

1. Preserve `EvidenceProducerRegistry.ts` as the owner coverage authority.
2. Add a machine-readable source catalogue as a projection of the existing owner coverage, including stable IDs, source kinds, actual source anchors, consumers, and lineage only where evidenced.
3. Validate every declared anchor path exists; deferred owners must remain deferred and must not use imaginary producer paths.
4. Generate a Markdown registry from the data and check it for staleness in the existing `source_governance` release-gates job.
5. Add parity reason classification around the existing broker predicate without replacing that predicate or changing fail-closed behavior.

## Deduplication policy

No files are deleted in this work. Existing producer adapters, owner coverage decisions, and evidence tests remain authoritative. Any retirement requires a separate reachability/failing-import proof and is outside this branch.

## Verification boundary

The core source anchors above were checked against the refreshed branch. Candidate legacy and feature-branch paths are intentionally not treated as live anchors. No Vitest, ESLint, typecheck, build, or workflow execution is claimed here; those require a repository checkout/runtime. The implementation must pass the focused evidence tests, `npm run verify:evidence`, registry generation check, typecheck, and relevant release gates before merge.
