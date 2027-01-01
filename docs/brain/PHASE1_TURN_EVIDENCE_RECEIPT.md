# Phase 1 — Turn evidence receipt (chat visibility)

## Branch
`feat/brain-p1-evidence-receipt-ui-2027-01-01`

## Already on default
- `src/services/brain/BrainTurnEvidenceReceipt.ts` (+ tests)

## Apply the remaining three-file wiring

```bash
bash docs/brain/patches/apply-phase1-evidence-receipt.sh
# or:
cat docs/brain/patches/phase1-turn-evidence-receipt.part1.patch \
    docs/brain/patches/phase1-turn-evidence-receipt.part2.patch \
  | git apply
```

### What changes
1. **BrainOrchestrator.ts** (+4) — persist `evidenceSourceReads`, `evidenceAssessment`, `evidenceQuestionPlan`, `researchEvidenceRecords` on **turn metadata** (not only the interaction checkpoint)
2. **BrainTurnEvidenceRibbon.tsx** — blocked banner, packet assessment, source reads, gap questions
3. **AIBrainCommandInterface.tsx** — map those fields into the ribbon for history, live, and retry messages

### Verify
```bash
npx vitest run src/services/brain/BrainTurnEvidenceReceipt.test.ts
```

### Abandon
- `feat/brain-p1-turn-evidence-receipt-ui` (corrupted orchestrator stub)
