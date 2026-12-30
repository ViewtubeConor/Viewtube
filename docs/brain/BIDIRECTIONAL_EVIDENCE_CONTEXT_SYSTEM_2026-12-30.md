# Bidirectional Evidence ↔ Context System

**Date:** 2026-12-30  
**Branch:** `feature/brain-evidence-context-bidirectional-2026-12-30`  
**Base:** `fix/studio-controls-regression-recovery-2026-10-31`  
**Status:** Design + Phase 0 plan (no runtime changes yet)

## Purpose

Integrate, merge, optimize, connect, and combine the Evidence and Context systems so they operate as one bidirectional whole:

- Context that has been taken in and stored can become sources of evidence.
- Evidence continuously impacts the specifics of channel, creator, and audience context.

Evidence is the input layer (facts + provenance).  
Context is the assembled, scoped, consent-filtered view for a Brain turn.  
The relationship is persistent and bidirectional, not one-way assembly at request time.

## Core Model

### Evidence Layer
Versioned, provenance-bearing facts, including:
- Channel / video / analytics data
- Consented comments and engagement statistics
- First-run enrichment
- **Promoted context slices** (stored or high-value context written back as evidence)

### Context Layer
Live, scoped, ranked, consent-filtered assembly used for a Brain turn. Assembled *from* evidence and, once stored or confirmed useful, eligible for promotion back into evidence.

### Bidirectional Rules
1. Every context slice **must** carry: source evidence IDs, consent state, version, provenance.
2. High-value or stored context **can be promoted** into the Evidence layer as a new evidence record with full provenance pointing back to the context that produced it.
3. New or updated evidence **triggers incremental context re-evaluation** for affected channel / creator / audience scopes.
4. Audience ranking, creator profile specifics, and channel context are continuously influenced by evidence (including previously promoted context).

## Protected Tiers (Do Not Weaken)

1. **Evidence System** — collectors, resolvers, provenance, consent, first-run enrichment, engagement metrics, audience evidence, ranking by performance score, identity minimization.
2. Onboarding / Guided Creator Conversation paths (recent Dec 2026 work).
3. Current BrainRuntime + snapshot contracts that already carry evidence IDs.
4. Existing strong intelligence pieces already under test.

## Phase 0 — Inventory, Characterization & Guardrails

### Characterization Tests Required Before Any Production Change

**Evidence Collection & Consent**
- First-run video evidence enrichment (full descriptions + engagement statistics from native payloads)
- Consented audience comment evidence inclusion in creator profile context
- Local comment-consent revocation remains authoritative and is not overwritten
- Identity minimization on commenter data
- Exclusion of future-dated videos from recent profile evidence and cadence
- Ranking of audience comment targets by existing video performance score

**Context Assembly & Resolution**
- `CreatorContextResolver` current output shape and scoping
- `BrainProjectContext` current behavior
- `BrainContextResolution` + `BrainContextPresentation`
- `BrainContextBroker` evidence linkage
- Context used by guided creator conversation / onboarding foundation

**Evidence Contract & Provenance**
- `BrainEvidenceContract` (epistemic state, ownership, provenance)
- Evidence IDs flowing into runtime snapshots and provenance chains
- `EvidenceProducerRegistry` registration and production
- Existing `verify:evidence` suite remains fully green

### Recommended New Test File
`src/services/brain/__tests__/EvidenceContextBidirectional.characterization.test.ts`

Also extend:
- `BrainContextBroker.evidence.test.ts`
- Existing CreatorContext / EvidenceContract / onboarding consent tests

### Initial File Touch List (Extend, Do Not Rewrite)

**Core Evidence**
- `BrainEvidenceContract.ts`
- `BrainEvidenceIntake.ts`
- `EvidenceProducer.ts` + `EvidenceProducerRegistry.ts`
- `AudienceEvidenceCollector.ts`
- `BrainAnalyticsEvidence.ts`
- `EvidenceIntelligenceResolver.ts`
- `CreatorAnswerEvidence.ts`
- Related: `BrainEvidenceActionBridge.ts`, `BrainEvidenceAssessment.ts`, `BrainEvidenceQuality.ts`

**Core Context**
- `CreatorContextResolver.ts`
- `BrainProjectContext.ts`
- `BrainContextResolution.ts`
- `BrainContextPresentation.ts`
- `BrainContextBroker.ts` ← primary integration point
- `BrainWorkingContext.ts` / `BrainSurfaceContext.ts`
- `aiBrainContext.ts`

**Bridges**
- `BrainContextBroker.ts` (already has evidence tests)
- Runtime snapshot path that already carries `evidenceIds`
- Onboarding evidence paths under `src/services/brain/onboarding/`

## Phase 2 — Unified Evidence ↔ Context Work

1. **Strengthen the contract**  
   Ensure every context assembly path populates `evidenceIds` + consent + version + provenance. Harden tests.

2. **Context → Evidence promotion**  
   Define promotion criteria (stored, high-confidence, creator-confirmed, or used in a successful outcome).  
   Implement promotion into the evidence store / `EvidenceProducerRegistry` as `PROMOTED_CONTEXT` records with full provenance.

3. **Evidence → Context impact**  
   Wire evidence updates (including newly promoted context) to incremental re-evaluation of channel, creator, and audience context specifics. Prefer extension of existing collectors and resolvers.

4. **Registry unification**  
   Evidence Source Registry includes both traditional sources and promoted context slices. Capability Registry remains separate but can declare required evidence sources.

5. **Order**  
   Characterization tests first → add contract fields + promotion path → connect impact path → only then optimize / deduplicate.

## Bidirectional Contract Direction (Conceptual)

```ts
interface ContextSlice {
  id: string;
  scope: { channelId?: string; projectId?: string; creatorId?: string; audienceSegment?: string };
  evidenceIds: string[];          // required
  consentState: ConsentSnapshot;  // required
  version: string;
  provenance: ProvenanceChain;
  // ... existing fields
}

interface PromotedContextEvidence extends EvidenceRecord {
  kind: "PROMOTED_CONTEXT";
  sourceContextId: string;
  sourceContextVersion: string;
  // inherits full provenance
}
```

Promotion is explicit and gated (not automatic for every transient context). Impact from evidence → context is incremental and scoped.

## Success Criteria for This Slice

- Context slices are fully evidence-linked and inspectable.
- Stored / high-value context can become evidence.
- New evidence (including promoted context) measurably updates channel / creator / audience context specifics.
- Recent onboarding + consent + first-run enrichment remain intact and continue to improve.
- All existing evidence and context tests stay green; new bidirectional tests are added.
- Runtime snapshots continue to show rich evidence + provenance.

## Guardrails

- Never overwrite local comment-consent revocation.
- Never drop evidence IDs from context slices.
- Promotion is explicit and gated.
- All changes must keep `npm run verify:evidence` and characterization suites green.
- Diff every change against the current head of the recovery branch.
- Short-lived integration branch; no silent overwrites.

## Next Concrete Steps

1. Add characterization test file(s) and run gates (no production code changes).
2. Produce precise file-level gap matrix (current bidirectional support level per file).
3. Implement contract fields + Context → Evidence promotion path behind tests.
4. Connect Evidence → Context impact path.
5. Update living masters and Recovery.md with verification evidence.

## Related Authorities

- Existing `BrainEvidenceContract` and evidence test suite
- `CreatorContextResolver`, `BrainProjectContext`, `BrainContextBroker`
- Recent guided creator conversation / onboarding foundation (Dec 2026)
- BrainRuntime snapshot contracts that already carry evidence IDs and provenance

---

*This document records the design and Phase 0/2 plan only. Runtime implementation follows after characterization tests are in place.*
