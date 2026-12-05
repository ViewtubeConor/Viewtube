# Studio component library (standalone HTML)

`library.html` is a self-contained reproduction of the Studio Hub confirmed primitive catalog
(Primitive Grid overview + Direct Primitives). Sources: `entry.tsx` (rows), `chrome.*` (page shell,
search/nav, uniform split-icon fit, reproduction CSS fixes), `build.mjs`/`tw.mjs`/`assemble.mjs`.
`lucide-stub.jsx` is an offline icon stand-in; rebuild against real lucide-react for exact glyphs.
Build is a reproduction aid and does not replace the production catalog.

The latest `b53c2bf9` standalone library donor has been consolidated into `library.html` as the
single standalone survivor. The prior standalone source is preserved at
`archive/removed/docs/studio/component-library/library-before-2026-12-05.html`.
This HTML is evidence/specimen material, not production authority; production exports and the
Studio source hierarchy remain canonical.
