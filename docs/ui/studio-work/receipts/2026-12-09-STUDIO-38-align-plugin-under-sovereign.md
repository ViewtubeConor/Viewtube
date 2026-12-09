# Receipt — STUDIO-38 Align viewtube-studio-design plugin under Sovereign Master

**Status:** OPEN  
**Date opened:** 2026-12-09  
**Task:** STUDIO-38  
**Branch (target):** `docs/align-studio-design-plugin-under-sovereign` (cut from `fix/studio-controls-regression-recovery-2026-10-31`)  
**Agent:** Grok  
**Conversation:** Align ViewTube Studio Design Plugin under Sovereign Master System

## Pre-work

**Prompt (verbatim):**  
"Go through the documents system and all sections of the branch for studio controls skills resources references instructions prompts plugins etc and then determine how to properly align it underneath the new sovereign master system"  
then "Begin".

**Target:** Wire the `viewtube-studio-design` plugin (Command Center, steward, specialists) so every agent session that uses it starts from the Sovereign Master System and the studio-work ledger/receipt discipline. No second task DB, no parallel design authority.

**Authorities read before edits:**
- `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_MASTER_DOCUMENT.md`
- `docs/governance/SOVEREIGN_AI_AGENT_PROMPT.md`
- `docs/governance/VIEWTUBE_SOVEREIGN_MASTER_SYSTEM_UPDATE_IMPLEMENTATION_PLAN.md`
- `docs/ui/studio-work/README.md` + `AGENT_PROMPT.md`
- `docs/plugins/viewtube-studio-design/skills/viewtube-design-command-center/SKILL.md`
- `docs/plugins/viewtube-studio-design/skills/viewtube-studio-design/SKILL.md`
- Implementation plan attachment (Nov 24 phases 0–6)
- Convergence / Task Authority references via Master

**Prior art checked:** STUDIO-02 (skill consolidation, in-progress), STUDIO-03/04/19/20/26/27 (ledger, receipts, agent prompt, gates). Sovereign module tasks `vt-2940+`. No existing "plugin under sovereign" task; this is the first explicit wiring.

**Files likely touched:**
- `docs/plugins/viewtube-studio-design/skills/viewtube-design-command-center/SKILL.md`
- (later) steward skill + mirrored `.claude` / `.codex` copies once sync script exists
- `docs/ui/studio-work/tasks.json`
- `docs/ui/studio-work/ideas.json`
- this receipt

**Acceptance criteria:**
1. Command Center has an explicit mandatory Step 0 that loads Sovereign agent prompt + latest Master journal + Task Index + studio-work tasks/ideas, and requires an OPEN receipt for Studio Controls work before any edit.
2. A STUDIO-38 ledger row exists and points at this receipt.
3. No parallel task store or design authority introduced.
4. `npm run audit:studio-work` still conceptually valid (receipt + ledger updated together).
5. Changes are documentation/skill only; no `src/` edits.

**Not in this pass:** Phase 1–6 of the Nov 24 plan (sync script, validators, new capabilities). Those remain sequential after this wiring.

## Post-work (fill on close)

- Commit hash(es):
- Files changed:
- Verification run:
- Screenshots / evidence: n/a (docs only)
- Remaining:
- Next action:
