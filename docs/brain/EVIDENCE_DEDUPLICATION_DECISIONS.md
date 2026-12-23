# Evidence Deduplication and Identity Decisions

**Class:** DECISION
**Status:** ACCEPTED FOR CURRENT IMPLEMENTATION
**Date:** 2026-12-23
**Scope:** EvidenceRecord identity, producer merging, derived-signal references, and prompt/quality parity
**Parent authorities:** `src/services/brain/EvidenceRecord.ts`; `src/services/brain/EvidenceProducerRegistry.ts`; `src/services/brain/BrainEvidenceQuality.ts`; `src/services/brain/BrainContextBroker.ts`

This document records the deduplication rules already implemented in the current source. It does not introduce a second evidence store, alter IDs, or authorize lossy consolidation.

## 1. Authority boundaries

1. The owner's system remains the source of truth. An `EvidenceRecord` is a projection, not a new owner or independent canonical store.
2. `EvidenceOwner` in `EvidenceRecord.ts` is the closed owner vocabulary.
3. `EVIDENCE_OWNER_COVERAGE` in `EvidenceProducerRegistry.ts` is the compile-time coverage decision for every owner. The governance audit checks that every declared owner has exactly one decision, registry IDs are unique, and live/adapter-ready entries have resolvable producer and test files.
4. The prose source registry is a human-readable projection. It must not silently become a second runtime authority.
5. A `DerivedSignal` is not an `EvidenceRecord`. It must retain its source `evidenceIds`; it must not be merged into the record collection as though it were a primary observation.

## 2. Record identity and duplicate handling

The current merge contract is intentionally conservative:

- The `id` is the merge key across producer batches.
- The first occurrence supplies the retained record when subsequent records with that ID are structurally identical after deterministic object-key ordering.
- Identical duplicates collapse to one record.
- If the same ID appears with different content, the retained entry is changed to `CONFLICTING`, with `value` and `confidence` set to `null` and an explicit limitation explaining that the conflict was not automatically resolved.
- Once an ID is marked `CONFLICTING`, later batches cannot restore it to a usable state.
- The merged result is ordered by the declared owner coverage order. Each producer's internal record order remains stable.

This behavior is implemented by `canonicalEvidenceRecord` and `mergeEvidenceRecords` in `EvidenceProducerRegistry.ts`. It is a fail-closed collision policy, not a claim that the first source is more trustworthy.

### Identity requirements for future producers

A producer must construct stable IDs from the natural identity of the owner's fact and its meaningful scope. It must not use array position, collection order, current time, random values, or mutable display text as identity. Where the same fact can legitimately exist in different channels, projects, builds, videos, or assets, the relevant scope must participate in the ID or otherwise be guaranteed unique by the owner.

A producer must not reuse an ID for a revised observation merely because the subject is the same. If the owner represents versioned observations, the version/snapshot identity must distinguish them. If two producers intentionally project the same owner fact, they must agree on the same canonical identity and equivalent payload shape; otherwise the current merge policy correctly exposes a conflict.

## 3. No speculative cross-owner deduplication

Do not deduplicate records merely because their values, labels, source URLs, or timestamps look similar.

- Different owners represent different epistemic responsibilities, even when they refer to the same real-world event.
- Different windows, populations, entity scopes, snapshots, or provenance can make apparently similar values materially different.
- Research citations remain source-owned research records; they are not channel-performance analytics.
- Creator-provided answers remain `USER_PROVIDED`; they must not be collapsed into observed analytics.
- Publishing transaction evidence and metadata-change history remain distinct facts, even when they concern the same ContentBuild.
- Workflow outcomes are not measured audience outcomes.

Cross-owner equivalence requires an explicit domain contract and tests before any future consolidation. Until then, preserve both records and their provenance.

## 4. Derived signals and lineage

A derived signal references its input records through `evidenceIds`. It is not a duplicate of those inputs and must not replace them. A comparison, anomaly, opportunity, cohort, or specialist interpretation may be retained as a derived artifact only when its derivation method/version and source evidence references remain available.

A missing or unresolved evidence reference is a lineage defect to report, not a reason to fabricate a replacement record. A derived signal must not be upgraded into primary evidence simply because its inputs are no longer present in a prompt.

## 5. Prompt/grade parity is separate from deduplication

`BrainEvidenceQuality.ts` fingerprints the exact ordered records and checks both the fingerprint and ordered IDs against the quality report. This is a diagnostic parity check between the records selected for prompt rendering and the records graded for quality. It is not a cryptographic integrity mechanism, a global evidence identity, or a replacement for the owner merge key.

The broker's existing fail-closed behavior when prompt evidence and its grade are out of sync must remain intact. Any future parity classifier must be additive, must not weaken this gate, and must be tested against reordered records, changed values, missing IDs, duplicate IDs, and empty evidence.

## 6. Deferred owners are not empty data sources to synthesize

The current owner map has seven live owners and four deferred owners: `comments`, `transcript`, `experiment`, and `youtube-read`. Deferred status means there is no approved producer path today. Do not create placeholder records, infer missing values, or treat a deferred owner as a zero-count source.

Promotion requires, at minimum:
- a traced canonical owner and access/privacy boundary;
- a stable identity and scope contract;
- a producer that preserves provenance, freshness, missingness, and epistemic state;
- a focused producer test;
- per-turn intake wiring and a corresponding source-registry row;
- successful governance and relevant release checks.

## 7. Explicitly not decided

This decision does not:
- introduce a new machine-readable registry format;
- replace `EVIDENCE_OWNER_COVERAGE`;
- migrate or rewrite historical evidence IDs;
- deduplicate across different owners;
- create producers for deferred owners;
- change prompt selection, grading, or broker behavior;
- claim that current producer behavior has been freshly re-run in this environment.

Those are separate implementation decisions and require tests plus runtime verification.
