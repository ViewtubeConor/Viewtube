# Layout Stack · Skeleton Grid Cage

**Date:** 2026-12-09 (rev 2)
**Status:** DESIGN DEFINITION + IMPLEMENTATION PLAN
**Scope:** A new Studio layout primitive plus the first designed cage.

## 1. What the grid cage is

A **layout stack** is an invisible, featureless substrate. It has no fill, no
chrome, no radius, no padding, and no shadow. Its only job is to divide a
rectangle into a matrix of up to four rows and four columns and to arbitrate
the strokes that run between the members placed in it.

The **skeleton grid cage** is that substrate plus its seam layer. "Skeleton"
because it carries no visual identity of its own. "Cage" because it is the
frame that holds the strokes: bars exist only at cell edges, and every interior
bar is shared by the two members it separates.

Members are ordinary Studio primitives: controls, toggles, counters, sliders,
buttons, dropdown menus, tags, whatever the grid is asked to hold. Inside a
cage they give up four things and keep everything else:

- their corner radius (cage is rectilinear, radius is 0),
- their secondary focus outline stroke (focus is carried by fill and text
  state, not by a second stroke),
- the border strokes on their interior edges,
- their own outer spacing (the cage has no gaps between members).

They keep their fills, text, icons, rails, dividers, their border strokes on
perimeter edges, and their behavior.

## 2. Stroke ownership

**Perimeter.** The cage draws no perimeter of its own. Each member keeps its
own border stroke on the sides that face outside the cage. A member in the top
left corner draws top and left; a member in the middle draws none; a member on
the right edge draws right; a member on the bottom edge draws bottom. Where two
members of different tiers meet the perimeter, the thickness changes at the
member boundary, because each perimeter edge belongs to the tier of the design
that owns it.

**Interior seams.** Every interior edge is owned by the member that lies to the
right of it or below it, and that member draws its top or left stroke normally.
Its neighbour does not draw the matching edge. The result is one bar, never
two, and its thickness equals the owning member's tier stroke.

**Why this matters.** Take two Standard side toggles side by side in a Standard
cage. Standalone with the normal 4px external gap the pair measures
44 + 4 + 44 = 92px with two strokes and a gap. In the cage the pair measures
44 + 44 − 3 = 85px, and the single vertical stroke between them is 3px — the
tier setting, not 6px, and not two 3px strokes overlapped into a thicker line.
This is the same relationship the double side toggle already has internally:
its centre divider is `flex: 0 0 var(--vt-studio-control-stroke)`, one stroke
wide, full height, with both chevron rails flush against it. The cage
generalizes that divider into a rule for every adjacent pair in a matrix.

Consequences that are part of the contract:

1. The perimeter is exactly one stroke thick everywhere, contributed by the
   outer members, and its thickness follows each member's own tier.
2. Every interior seam is exactly one stroke thick, contributed once.
3. A member spanning several cells deletes the seams it crosses. Seams exist
   only between two different members.
4. Thickness never depends on how many members touch a junction. A four-way
   junction is still one stroke in each direction.
5. Because strokes are shared, a two-column span is `2 × cell − stroke`, not
   `2 × cell`.

## 3. Mixed tiers and row spans

Rows and columns are spans, not a single uniform cell. A member may span up to
four columns, and a taller member may occupy the height of two, three, or four
smaller rows beside it.

Example: a Supreme side toggle (60px, 3px stroke) as a single row beside two
Compact rows (28px, 2px stroke). The compact stack is
`28 + 2 + 28 = 58px`. The block is set by the larger member at 60px, so each
compact row receives one extra pixel and renders at 29px. The 2px difference is
absorbed inside the rows; it never moves a seam off the grid line between the
two compact members.

**Stretch rule.** The larger member's height is authoritative, because height
is part of a tier's identity. Smaller rows stretch evenly to fill the block.
The allowance is 4px total when the size gap is one tier and 8px when it is two
or more tiers, which is where the "plus four or eight pixels, depending" comes
from. Rows never compress below their tier height: a Supreme cannot sit beside
three Mini rows, because `20 + 1.5 + 20 + 1.5 + 20 = 63px` is already taller
than the 60px block it would have to fit.

**Seam ownership across tiers.** The seam takes the stroke of the member that
owns the edge, so a Supreme beside two Compact rows produces 3px where the
Supreme owns an edge and 2px where a Compact owns it. Because each edge has
exactly one owner, no seam is ever a sum of two tiers.

## 4. Invariants

| ID | Invariant |
| --- | --- |
| C1 | Cage renders no background, border, radius, padding, or shadow of its own. |
| C2 | Tracks are equal fractions; no gaps anywhere. |
| C3 | Every member inside a cage has `border-radius: 0`, including the four outer corners. |
| C4 | Interior seam thickness equals the owning member's tier stroke. |
| C5 | Perimeter thickness equals each outer member's tier stroke and is drawn by that member. |
| C6 | No seam segment is drawn where a member spans across the boundary. |
| C7 | Cage members render no secondary focus outline stroke; focus reads through fill and text state only. |
| C8 | Popovers and menus opened by a member escape the cage and are never clipped by the seam layer. |
| C9 | Mixed tiers are allowed. Row heights stretch to the tallest member in the block; stroke thickness follows each member's own tier. |
| C10 | Removing the cage restores each member's standalone rendering exactly, including radius, outline, and full border. |
| C11 | Cage participation is opt-in and context-driven, never a fork of a primitive. |

## 5. Anatomy and paint order

The "stack" is a z-order, bottom to top:

1. **Skeleton** — the track matrix. No paint.
2. **Members** — primitives, radius 0, secondary outline suppressed, interior
   borders suppressed, perimeter borders kept.
3. **Seam layer** — absolute overlay, `pointer-events: none`, draws only
   interior segments in the owning member's stroke color and thickness.
4. **Member state overlay** — fill and text changes only; no stroke.

Seams sit above member fills because fills are opaque (primary at 50% over the
page). Menus portal out of the cage and paint above all layers.

## 6. Geometry model

For a cage of `R` rows and `C` columns, with the block height `H` set by the
tallest member in that block and seam thickness `s` taken per owning member:

```
cell width  = (cageWidth + s) / C − s
block height H = height of the tallest member spanning the block
row height  = (H − s × (rows − 1)) / rows      // equal split per block
member width for `n` columns = n × (cellWidth + s) − s
```

Seam coordinates, in cage-local space, are centered on track boundaries:

```
vertical seam i   at x = i × (cellWidth + s) + s / 2       (i = 1..C−1)
horizontal seam j at y = (sum of row heights above) + s / 2
```

Segmentation: build an occupancy map `R × C` from each member's row/column
span. For each internal vertical line `i`, walk rows top to bottom and emit a
bar for each maximal run of rows where `occupancy[row][i-1] !==
occupancy[row][i]` and both cells are occupied. Same procedure transposed for
horizontal lines. Bars are extended by `s / 2` at each end so segments meet
cleanly; overlapping bars at junctions are the same color, so overlap is
invisible.

## 7. Public API

```tsx
<StudioGridCage size="standard" rows={3} columns={3} ariaLabel="Control cage">
  <StudioGridCageCell row={1} column={1} columnSpan={2}>
    <StudioSplitTextInput ... />
  </StudioGridCageCell>
  <StudioGridCageCell row={1} column={3}>
    <StudioSquareIconButton ... />
  </StudioGridCageCell>
</StudioGridCage>
```

Naming to settle during build: `StudioLayoutStack` as the substrate and
`StudioGridCage` as the stroke-arbitrating configuration of it.

Cage participation is delivered by React context:

```ts
type StudioGridCageContextValue = {
  size: StudioControlSize
  edges: { top: boolean; right: boolean; bottom: boolean; left: boolean }
  radius: 0
  focusOutline: false
}
```

Primitives read `useStudioGridCage()` and set `data-vt-cage-member`,
`data-vt-cage-edges="top left"`, zero the radius custom property, suppress the
secondary outline, and drop only the borders named as interior. Every primitive
already consumes `--vt-studio-control-stroke` and `--vt-studio-control-height`,
so the context changes presentation, never geometry or behavior.

## 8. First cage design

**Cage A — "Standard 3 × 3 control cage".** 44px rows, 3px stroke, three equal
columns, no radius, no gaps. Smallest cage that proves every seam case: a
four-way junction, a two-column span, a two-row span, and a perimeter built
from member strokes alone.

| Row | Col 1 | Col 2 | Col 3 |
| --- | --- | --- | --- |
| 1 | Split text input (span 2) | | Square icon button |
| 2 | Double split side counter | Dropdown (span 2) | |
| 3 | Bar toggle | Slider | Square icon button group |

Deliberate choices:

- Row 1 proves span seam deletion: the text input swallows the vertical seam
  between columns 1 and 2, so the horizontal seam beneath it must break.
- Row 2's counter is a double-split primitive with its own internal divider; in
  the cage it must still read as one stroke, so the cage seam must not double
  against it.
- Row 3's icon group is itself multi-section, testing whether internal group
  dividers stay single while the cage seam also stays single.
- The dropdown proves C8: its menu opens over the cage, unclipped.
- No member shows a secondary outline while focused, proving C7.

**Cage B — mixed tier block.** Supreme side toggle (60px) in column 1 spanning
rows 1–2, with two Compact controls (28px) stacked in column 2 and a Standard
control (44px) in column 3 spanning rows 1–2. Proves that the compact rows
stretch to 29px each, that the 3px Supreme seam and the 2px Compact seam meet
at the block corner without summing, and that the perimeter thickness changes at
the member boundary.

## 9. Implementation plan

### Phase 1 — Foundation

1. `src/studio-ui/primitives/StudioGridCage.tsx`: cage container, cell wrapper,
   context, occupancy map, seam-segment computation, edge flags per member.
   Emits `data-vt-grid-cage`, `data-vt-grid-cage-cell`, `data-vt-grid-seam`,
   `data-vt-cage-edges`.
2. `src/styles/studio-control-grid-cage.css`: skeleton (grid display, zero gap,
   zero padding), member normalization under `[data-vt-grid-cage]`, edge-scoped
   border suppression, seam layer positioning. Imported last in
   `studio-control-entry.css` so it wins over generic control rules.
3. Tokens: derive `--vt-cage-stroke` and `--vt-cage-radius: 0` from
   `STUDIO_CONTROL_SIZE_CONTRACT`; no new numbers.

### Phase 2 — Primitive participation

4. Add `useStudioGridCage()` reads to the primitives used in Cages A and B:
   split text input, split and icon buttons, square icon button and group,
   dropdown, side counters, bar toggle, slider.
5. Edge-scoped border suppression: keep the perimeter edge declarations, drop
   interior ones. Where strokes are inset shadows rather than borders, scope
   the shadow list by edge flags instead of removing it wholesale.
6. Radius zeroing through the existing radius custom property plus a cage-scoped
   fallback.
7. Focus: inside a cage, force the secondary outline width to 0 and lean on the
   existing focus fill and text-color tokens. Keyboard focus must remain
   visible without a stroke, so verify contrast of the focus fill against the
   default fill at every tier.

### Phase 3 — Seam layer (built as coincident borders)

8. Built differently from the original seam plan, and simpler: each cell after
   the first in a row is pulled left by exactly one tier stroke, and each cell
   after the first in a column is pulled up by exactly one tier stroke. The two
   neighbouring borders then occupy the same pixels instead of sitting side by
   side, so a seam is one stroke thick with no computed bars, no occupancy map
   and no overlay to keep in sync with spans.
9. Spans need no special handling: a spanning member keeps one stroke on every
   exposed edge because its neighbours still offset onto it.
10. The cage compensates its own width by `(columns - 1) × stroke` and pulls the
    same amount back with a negative right margin, so the outer members end
    exactly at the container edge.

### Phase 4 — Specimens

10. Add `ConfirmedStudioGridCageFamily` to the Confirmed Primitive Library with
    Cage A at Standard and Cage B with the mixed-tier block.
11. Export from `src/studio-ui/index.ts`, add to the taxonomy inventory and the
    required-exports list so catalog coverage stays green.
12. Add both cages to `docs/studio/component-library/entry.tsx` and rebuild the
    standalone library HTML.

### Phase 5 — Verification

13. `npx tsc --noEmit` clean.
14. New test `studioGridCage.test.ts`: seam count matches the occupancy map,
    spans remove seams, four-way junction emits one bar per direction, no cage
    member has a non-zero radius, no cage member renders a secondary outline.
15. Browser measurement at Standard: every seam and perimeter edge computes to
    3px, two adjacent 44px members sum to 85px, all corners 0 radius.
16. Mixed-tier measurement: Supreme beside two Compact rows yields 60px block,
    29px rows, 3px and 2px seams meeting without summing, perimeter stepping
    3px to 2px at the member boundary.
17. Focus screenshots proving focus is still legible with no outline stroke.
18. Screenshots at Supreme, Standard, Compact, Mini and Micro, plus a menu-open
    shot proving C8.
19. Hub and primitive suite parity against the base commit.

## 10. Decisions locked and remaining

Locked: zero radius everywhere; no focus outline stroke inside a cage;
perimeter owned by members; interior seams owned by the right or lower member;
no gaps; equal tracks; spans up to 4 × 4; larger member sets block height;
smaller rows stretch within a 4px or 8px allowance; no compression below tier.

Built and measured (2026-12-09):

- Standard 3 × 3 cage measures 1132 × 126 at a 1132px container: perimeter 3px,
  every seam 3px, row steps of 41px (44 − 3), and the two-column text input
  deletes the seam it crosses.
- Mixed-tier cage: Supreme block 60px beside two rows at 31.5px, whose visual
  stack is 31.5 × 2 − 3 = 60px, so the block bottom aligns. Tracks must be
  `(block + (rows − 1) × stroke) / rows`; overlapping rows shrink the stack by
  one stroke, so rows must be sized to compensate.
- Fixed-width primitives (square icon buttons, icon button groups) cannot fill a
  cell, so they break the shared perimeter. Cage members must be fill-width
  primitives; a square control belongs inside a cell as content, not as the cell.

Remaining: whether a mixed-tier seam should ever take the thinner tier for
visual quiet at large size gaps, and whether nested cages are needed in v2.
