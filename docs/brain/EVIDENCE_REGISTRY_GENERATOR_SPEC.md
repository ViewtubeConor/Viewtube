# Evidence Registry Documentation Generator — Phase 4 Specification

**Class:** IMPLEMENTATION SPECIFICATION
**Status:** READY FOR IMPLEMENTATION AFTER PHASE 1 CATALOG CONTRACT
**Date:** 2026-12-23
**Scope:** Deterministic generation and stale-checking of `docs/brain/EVIDENCE_SOURCES_REGISTRY.md`
**Parent authorities:** `src/services/brain/EvidenceRecord.ts`; `src/services/brain/EvidenceProducerRegistry.ts`; `docs/brain/EVIDENCE_SYSTEM_CENSUS_2026-12-23.md`; `docs/brain/EVIDENCE_DEDUPLICATION_DECISIONS.md`

## 1. Purpose

Make the human-readable Evidence Sources Registry a deterministic projection of the Phase 1 machine-readable source catalogue. The generator must expose drift; it must not become another evidence authority or silently rewrite source ownership decisions.

This phase does not create or infer the catalogue. The catalogue schema and checked-in data are Phase 1 prerequisites.

## 2. Current source-of-truth boundaries

- `EvidenceRecord.ts` owns the EvidenceOwner vocabulary and canonical record contract.
- `EvidenceProducerRegistry.ts` owns the compile-time coverage decision and deterministic owner order.
- The Phase 1 machine-readable catalogue will own the documented source metadata needed for the registry projection, once its schema and entries are implemented and reviewed.
- `docs/brain/EVIDENCE_SOURCES_REGISTRY.md` is generated output, not an independent source of owner status or producer metadata.
- `scripts/audit/evidence-registry-governance.mjs` remains a validation authority for owner coverage and resolvable repository anchors; generation must not weaken or replace it.

No fifth authority is introduced by this generator.

## 3. Generator contract

The implementation should add a pure renderer module and a thin command-line wrapper, following existing repository conventions.

### Inputs

1. The Phase 1 machine-readable catalogue at its committed canonical path.
2. The current repository tree, used only to validate referenced paths.
3. The canonical owner order/status/registry IDs from `EVIDENCE_OWNER_COVERAGE`, or a validated projection of that exact table. Do not create a second hand-maintained owner list.

The exact catalogue path, schema version, and field names are intentionally not guessed here. They must be taken from the merged Phase 1 implementation.

### Output

- Target: `docs/brain/EVIDENCE_SOURCES_REGISTRY.md`.
- Stable UTF-8 Markdown with LF line endings and exactly one trailing newline.
- Stable owner and source ordering; no timestamps, environment-dependent paths, random values, or machine-specific output.
- Explicit status labels for live, adapter-ready, and deferred owners.
- Deferred owners remain visible as deferred; the renderer must not invent producer/test paths or treat deferred as empty/zero-valued sources.
- Source anchors and test references are emitted only when present in the catalogue and validated against the repository.
- Human explanatory prose may be authored in a clearly marked static preamble/template, but all catalogue-derived facts must be generated. No duplicate manually maintained owner table.

The generated document must retain the existing epistemic and interpretation guidance only where those statements are still supported by current contracts. Any unsupported historical prose should be removed or marked as historical rather than copied forward.

## 4. CLI behavior

Provide two explicit modes:

- Generate mode (default): render from the validated catalogue and write the target Markdown file.
- Check mode (`--check`): render in memory, compare byte-for-byte with the committed target, and exit non-zero with an actionable stale/missing message. Check mode must never write files.

The command should fail closed for:
- missing or unsupported catalogue schema version;
- malformed entries or duplicate stable source IDs;
- owner values absent from `EvidenceOwner` / coverage authority;
- duplicate owner mappings where the schema requires one entry per owner;
- unsafe paths, missing declared anchors, or anchors escaping the repository root;
- live/adapter-ready entries without their required producer and test anchors;
- a catalogue status that disagrees with `EVIDENCE_OWNER_COVERAGE`;
- an attempt to promote a deferred owner without updating the canonical coverage decision.

The generator should not silently repair invalid data.

## 5. Test contract (write tests before implementation)

Add focused Node test coverage for:

1. deterministic output for identical catalogue input;
2. stable ordering independent of JSON object key order;
3. correct rendering of all current owner statuses and registry IDs;
4. preservation of deferred owners without fabricated producer/test paths;
5. rejection of duplicate IDs and unknown owners;
6. rejection of missing/unsafe source and test paths;
7. rejection of catalogue/coverage status drift;
8. byte-for-byte current output in `--check` mode;
9. stale output produces a non-zero exit and actionable guidance;
10. check mode leaves the target file unchanged.

Use temporary fixture roots for CLI tests. Do not rely on the live repository for negative-case fixtures.

## 6. Package and CI integration

After implementation and local verification:

- Add a focused package script such as `generate:evidence-registry`.
- Add a corresponding `--check` script such as `check:evidence-registry`.
- Add both the catalogue and generator paths to the existing Evidence Registry Governance workflow's pull-request path filters.
- Run generation as a separate CI step before the existing governance audit, then run the audit tests and audit itself.
- Keep the existing `verify:evidence` command and broker parity gate unchanged.
- Do not alter the workflow's push branch policy as part of this generator unless a separate branch-policy decision is approved.

The exact script names may be aligned with repository naming conventions during implementation, but generate and check modes must remain distinct.

## 7. Verification and acceptance

Phase 4 is complete only when:

- the Phase 1 catalogue schema and current entries are present;
- the generator is a deterministic projection of that catalogue;
- tests prove the success and failure cases above;
- generation mode produces the checked-in registry;
- check mode passes on the generated output and fails on a deliberately stale fixture;
- the existing evidence governance audit still passes;
- the workflow invokes the check on relevant pull requests;
- typecheck/build and the relevant release gate pass where required by the parent plan.

A documentation-only commit or a successful static source read is not evidence that these runtime checks passed.

## 8. Dependency and current execution boundary

At the start of Phase 4 on 2026-12-23, the branch contains the Phase 0 census and Phase 3 deduplication decision, but no Phase 1 machine-readable source catalogue. The current Markdown registry is partly hand-maintained and contains historical prose that cannot safely be reconstructed from `EVIDENCE_OWNER_COVERAGE` alone.

Therefore the renderer and its tests are intentionally not implemented against an invented schema. The next implementation step is to complete/review the Phase 1 catalogue contract, then implement this specification test-first. This is a dependency hold, not a Phase 4 completion claim.

No application behavior, evidence IDs, producer coverage, broker behavior, or runtime data is changed by this specification.
