# Registry merge note — Phase 0 Brain source map

**Do not merge a deleted or truncated `docs/registry.json` from this branch.**

## What landed

- `docs/brain/BRAIN_FRONTEND_CAPABILITY_SOURCE_MAP.md` — AUDIT (Phase 0 source map)
- `docs/brain/REGISTRY_ENTRY_PHASE0_SOURCE_MAP.json` — entry to insert into the **intact** registry on the target branch

## On merge (or before merge)

1. Keep the target branch’s existing `docs/registry.json`.
2. Insert the JSON object from `REGISTRY_ENTRY_PHASE0_SOURCE_MAP.json` into `entries` **immediately after** `DOC-DOMAIN-BRAIN`.
3. Set top-level `lastEdited` to `2026-12-23`.
4. Validate JSON and that id `DOC-AUDIT-BRAIN-FRONTEND-CAPABILITY-SOURCE-MAP` appears once.

This branch intentionally omits `docs/registry.json` so a broken partial write cannot overwrite production registry contents.
