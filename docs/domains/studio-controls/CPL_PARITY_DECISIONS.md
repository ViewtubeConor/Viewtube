# CPL parity decisions register (Phase 1)

**Status:** OPEN. Decisions need the user. Nothing here is decided.

| ID | Decision | Options | Related task | Status |
|---|---|---|---|---|
| D1 | Which toggle variants are individually confirmed (arrow, side, double side, bar, word, vertical) | confirm all / confirm subset | STUDIO-09 | OPEN |
| D2 | Hover and pressed override rule and exception entry | explicit override + exception index / inherit shared contract | STUDIO-14 | OPEN |
| D3 | Selected-row treatment | per STUDIO-25 options | STUDIO-25 | OPEN |
| D4 | Grid cage and useStudioMenuPresence: public API or internal | export + required list + family / non-specimen register | new | OPEN |
| D5 | Canonical split-text-input stylesheet | src/studio-ui/primitives/ copy / src/styles/ copy | AUD-012 | OPEN |
| D6 | Fate of module-only exports without specimens (StudioSplitShell, StudioSimpleDropdown, StudioSelect, StudioSearchInput) | internal / consolidate / add specimen | AUD-017 | OPEN |
| D7 | Stale non-specimen entries (STUDIO_CONTROL_GLOBAL_RULE_EXCEPTIONS, useStudioInteractionFocus) | remove / export intentionally | new | OPEN |

Record each outcome in the global defaults and exception index and the source-of-truth doc.
