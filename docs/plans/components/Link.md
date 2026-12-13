---
kind: component
component: Link
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oEQtDIgOmB5BLhwmF30WfD/Airbnb-UI-Kit--Community-?node-id=238-2309
facts_complete: true
open_questions: 0
---

# Link implementation plan

> Confirmed facts, AI interpretations and questions are kept apart. No implementation file is changed before the student approves a revision. `approved` is set by the student's choice only.

Part: Figma section "Links", code name **Link**, part node `238:2309`. One component (`component: Link`), no `scope_nodes` line — all 8 variants of the set are in scope and all 8 were read with details.

## 1. Request and rules applied

- Requested work: build the Figma part `Links` (238:2309) into the existing `src/components/Link` part and update its Storybook stories ("the link of button, pls built for me and update storybook", this chat).
- Common rules read: `docs/ai-component-workflow.md` v1.0 — R01, R02, R03, R04, R05, R06, R07, R08, R09; `docs/ai/work-card.md` v1 §1–§6.
- Spec read: `docs/ai-design-system-spec.md` v1.1 — G01–G07, C01–C12, "생략된 상태와 기본 기능", "투명 배경과 미리보기", V01–V05.
- Token rules read: `.claude/rules/design-tokens.md` (generated from `ds.config.json` + the live tokens).
- Figma file / node / read time / cache: file `oEQtDIgOmB5BLhwmF30WfD`, part node `238:2309`, read by the kit's prompt hook in this session (2026-12-12). Facts used: `node_modules/.cache/ds-figma/facts-oEQtDIgOmB5BLhwmF30WfD-238-2309.md` plus the 7 named variant files `…-238-2312.tsx`, `…-238-2314.tsx`, `…-238-2319.tsx`, `…-238-2325.tsx`, `…-238-2327.tsx`, `…-238-2329.tsx`, `…-238-2331.tsx` (238:2310 is the base variant printed inside the facts file). No `ctx-*.json`, no `.ds/*.json`, no other part's plan was read.
- Code / token baseline: `src/components/Link/{Link.tsx, Link.css, Link.stories.tsx, index.ts}` as they are in this session; `src/tokens/tokens.css` after the `pnpm ds:figma "<this link>"` + `pnpm ds:tokens` run of 2026-12-12 (primitive 20 · layout 53 · semantic 24; Added: `Body Copy/12pt Semibold Underlined`, `Body Copy/14pt Semibold`; Changed: none; Kept: 25; the approved colour roles were untouched).

## 2. The part's role and the AI's interpretation

| Item | Confirmed fact and source | AI interpretation | Student confirmation |
|---|---|---|---|
| Role of the part | The existing part renders `<a href>` (`src/components/Link/Link.tsx`); the Figma layer is a text link ("Show", "Cleaning fee", "Show more", "Terms of Service"). No Figma variant describes an action result. | A navigation link: it goes to another page through `href`. It is not a button. | Confirmed in chat (Q-03: keep today's link behaviour, `disabled` and `external` stay) |
| Clickable area | Figma 238:2314: one flex row, `gap: 4px`, text 77×17 + icon 16×16 inside a 97×17 frame; 238:2310/2325/2329 are a single text layer. | The whole label, plus the arrow when `hasIcon` is on, is one link — the `<a>` itself, no inner click target. | Confirmed in chat (Q-03) |
| Click / selection behaviour | No Figma variant or interaction note describes a result. The adopted starter API is `AnchorHTMLAttributes<HTMLAnchorElement>` (`href`, `target`, `rel`, `onClick` pass-through). | Native anchor navigation from `href`; every other anchor attribute and `onClick` passes through unchanged. No invented action. | Confirmed in chat (Q-03) |
| Keyboard / focus scope | Figma State=Focus exists for all four read combinations: 238:2312 (37×18), 238:2319 (101×21), 238:2327 (90×21), 238:2331 (104×18). Each focus frame = its own content + 2px on every side (33+4, 97+4, 86+4, 100+4). | One Tab stop, the `<a>`. `:focus-visible` draws the ring around the link's own box only (label + arrow), never around a wider group. Implemented with `outline` so the layout does not move. | Confirmed in chat (Q-03, Q-04) |
| disabled behaviour | No Figma Disabled specimen. Adopted starter contract: `disabled` removes `href`, adds `role="link"` + `aria-disabled`, and paints `--color-text-disabled` (`Link.tsx`, `Link.css`, checked by `scripts/verify-interactions.mjs`). | Kept exactly as today (adopted behaviour, not a new visual decision): no `href`, `aria-disabled="true"`, `cursor: not-allowed`, muted colour, no underline. | Confirmed in chat (Q-03: "keep disabled + external") |

## 3. Existing part and change scope

- Same-role existing component / public import / consumers: `src/components/Link` → `import { Link } from "@/components/Link"` (`src/components/Link/index.ts`). Search of the workspace for `ds-link`, `components/Link`, `<Link` found **no** consumer in `src/` or `my-website/`; the only references are the generated `src/docs/CATALOG.md` (kit-generated, never hand-edited) and `scripts/verify-interactions.mjs` (kit check, opens the `Default`, `Disabled` and `External` stories).
- Support found in the existing props / stories: `variant: "default" | "inline"`, `size: "sm" | "md"`, `disabled`, `external`, plus all anchor attributes; stories `Default`, `Inline`, `Disabled`, `External`, `Matrix`.
- Why the original is changed instead of a new part: C03/R05 — this is the same role, so the existing `Link` is rebuilt from Figma. No `NewLink`, no copy, no page-local duplicate.
- Files changed: `src/components/Link/Link.tsx`, `src/components/Link/Link.css`, `src/components/Link/Link.stories.tsx`. `src/components/Link/index.ts` keeps exporting `Link` and `LinkProps` (unchanged). No token file, no kit file, no setting, no package is edited by hand.
- Existing consumers affected by the approved change: `variant="default"` and `variant="inline"` disappear, so any later use must say `variant="subtle"` or `variant="legal"`. No current consumer uses them. `scripts/verify-interactions.mjs` keeps working: the `Default`, `Disabled` and `External` story names, `data-testid="ds-link"`, the transparent background, the removed `href` when disabled and `target="_blank"` + `rel="noopener noreferrer"` when external are all preserved.
- Generated docs: `src/docs/CATALOG.md` and `Link.figma.tsx`-style outputs belong to the kit's generator. They are not hand-edited; if `pnpm ds:guard` reports stale generated docs after this change, the kit generator is run and the result reported.

## 4. Nested parts

No Figma instance sits under the requested node, and this part imports no other kit component.

- Confirmed absence of nested instances and evidence: the facts code of all 8 variants (238:2310, 238:2312, 238:2314, 238:2319, 238:2325, 238:2327, 238:2329, 238:2331) contains only text layers, one flex row and one vector frame `Keyboard arrow right` (238:2316 / 238:2322) delivered as an SVG asset — not a component instance, and no original component/set name is given. The pre-analysis lists the same layers as "(text)" / "(frame)" with `surrounds the part=false`. The kit's `Icon` part only offers `add | close | search` (`src/components/Icon/Icon.tsx`), so there is no kit part whose original name matches; the arrow is drawn inside this part from the Figma SVG (§7). The label stays plain text inside the `<a>`, as in the adopted starter source, so no `Text` import is added.

## 5. All Figma states and sizes

Read basis = the facts file and the named variant files listed in §1. Every row was read with details; nothing is left unread.

| Figma node / combination | Read basis | Event or persistent state | Applied area | Values that differ from the base state | Icon | Code API / CSS link | Settled |
|---|---|---|---|---|---|---|---|
| 238:2310 Default · Small · Subtle Link · Icon=Off (base, 33×14) | facts file, base code | none (rest) | the `<a>` and its label | text "Show" 12px / 590 / underlined / #222222, `line-height: normal`, no fill, no border | none | `variant="subtle" size="sm"` → `.ds-link.ds-link--subtle.ds-link--sm` | yes |
| 238:2312 Focus · Small · Subtle Link · Icon=Off (37×18) | …-238-2312.tsx | keyboard focus (`:focus-visible`) | ring around the link's own box | border 1.5px #222222, radius 4px, 2px padding inside the frame; label unchanged (33×14, 12px/590 underlined #222222) | none | `.ds-link--subtle.ds-link--sm:focus-visible` → `outline: calc(var(--spacing) * 0.375) solid var(--color-focus-ring); outline-offset: calc(var(--spacing) * 0.125); border-radius: var(--radius-sm)` | yes |
| 238:2325 Default · Medium · Subtle Link · Icon=Off (83×17) | …-238-2325.tsx | none (rest) | the `<a>` and its label | text "Cleaning fee" 14px / 590 / **no underline** / #222222; the text layer is 86 wide and overhangs the 83 frame by 3.61% (Figma inset), no fill, no border | none | `variant="subtle" size="md"` → `.ds-link.ds-link--subtle.ds-link--md` | yes |
| 238:2327 Focus · Medium · Subtle Link · Icon=Off (90×21) | …-238-2327.tsx | keyboard focus (`:focus-visible`) | ring around the link's own box | border 2px #222222, radius 4px, 2px padding; label unchanged (86×17, 14px/590 #222222) | none | `.ds-link--subtle.ds-link--md:focus-visible` → `outline: var(--border-width-thick) solid var(--color-focus-ring); outline-offset: 0; border-radius: var(--radius-sm)` | yes |
| 238:2314 Default · Medium · Subtle Link · Icon=On (97×17) | …-238-2314.tsx | none (rest) | flex row: label then arrow | row `gap: 4px`, `align-items: center`; text "Show more" 77×17 14px/590 #222222 no underline; arrow 16×16 at x=81, y=0.5, stroke #222222 | **yes** — `Keyboard arrow right` 16×16 after the label | `hasIcon` → `.ds-link--hasicon`, `gap: var(--spacing)`, `<svg class="ds-link__icon">` after the label | yes |
| 238:2319 Focus · Medium · Subtle Link · Icon=On (101×21) | …-238-2319.tsx | keyboard focus (`:focus-visible`) | ring around label **and** arrow together | border 2px #222222, radius 4px, 2px padding around the 97×17 row (97+4 = 101, 17+4 = 21); inner layer named `Content=text_icon_after, Size=large, Type=subtle link, State=default` is that same row, not a second part | **yes** — same arrow, stroke #222222 | same focus rule as 238:2327 — the outline follows the `<a>` box, which already contains the arrow | yes |
| 238:2329 Default · Small · Legal Link · Icon=Off (100×14) | …-238-2329.tsx | none (rest) | the `<a>` and its label | text "Terms of Service" 12px / 590 / underlined / **#004CC4**; no fill, no border | none | `variant="legal" size="sm"` → `.ds-link.ds-link--legal.ds-link--sm` | yes |
| 238:2331 Focus · Small · Legal Link · Icon=Off (104×18) | …-238-2331.tsx | keyboard focus (`:focus-visible`) | ring around the link's own box | border 2px **#004CC4**, radius **2px**, 2px padding; label unchanged (100×14, 12px/590 underlined #004CC4) | none | `.ds-link--legal:focus-visible` → `outline: var(--border-width-thick) solid var(--color-info); outline-offset: 0; border-radius: calc(var(--spacing) * 0.5)` | yes |

- Exact scope of the focus ring and its basis: the ring surrounds **the link's own content box** — the label, plus the arrow when `hasIcon` is on — with 2px of space on all four sides. Evidence: 37×18 = 33+4 / 14+4 (238:2312); 90×21 = 86+4 / 17+4 (238:2327, the ring follows the 86px text, not the 83px frame); 101×21 = 97+4 / 17+4 (238:2319, text 77 + gap 4 + icon 16 = 97); 104×18 = 100+4 / 14+4 (238:2331). Figma draws the border inside that frame, so the outer edge sits 2px from the content: an `outline` of the Figma border width with `outline-offset` = 2px − width reproduces it exactly (Small Subtle: 1.5px ring + 0.5px offset; Medium Subtle and Legal: 2px ring + 0 offset) and, unlike a border or padding, it does not move the layout (R02, C06 — one focus, not split; no group focus).
- States / combinations that genuinely do not exist in Figma: Hover, Pressed/Active, Visited and Disabled specimens (the set only declares `State=Default|Focus`); `Icon=On` at Small or with Legal Link (the set only declares it for Medium + Subtle Link); `Type=Legal Link` at Medium. Per the student's answer (Q-04) the shared Size/Type rules cover those combinations, `hasIcon` draws the arrow for any combination, and there is **no** hover or pressed rule because Figma draws none.
- Failed / truncated / missing reads: none. All 8 variants are marked "details read" in the facts file; the icon asset source is printed in the facts file (§7). Nothing needs another Figma read.

## 6. Colour, alpha and design-token mapping

| Element / state | Figma value · alpha / variable | primitive | semantic / role | Value the generated CSS resolves to | Value and role match | Note |
|---|---|---|---|---|---|---|
| Subtle Link label, Default + Focus (238:2311/238:2313, 238:2315/238:2321, 238:2326/238:2328) | #222222, alpha 1 · `Shade 02` | `--color-shade-02` | `--color-text` (text role) | `rgb(34, 34, 34)` | yes | Chosen in chat (Q-01) |
| Subtle Link arrow stroke, Default + Focus (238:2316 / 238:2322) | #222222, alpha 1 · `Shade 02` | `--color-shade-02` | `--color-text` through `stroke="currentColor"` (same colour as the label in both states) | `rgb(34, 34, 34)` | yes | Monochrome asset → `currentColor` (work-card §4); no second colour token |
| Subtle Link focus ring (238:2312, 238:2319, 238:2327) | #222222, alpha 1 · `Shade 02` | `--color-shade-02` | `--color-focus-ring` (keyboard focus role) | `rgb(34, 34, 34)` | yes | Same role `Button` uses for its focus band; chosen in chat (Q-01) |
| Legal Link label, Default + Focus (238:2330 / 238:2332) | #004CC4, alpha 1 · `Link` | `--color-link` | `--color-info` | `rgb(0, 76, 196)` | yes | Only semantic token with this exact value; chosen in chat (Q-01) |
| Legal Link focus ring (238:2331) | #004CC4, alpha 1 · `Link` | `--color-link` | `--color-info` | `rgb(0, 76, 196)` | yes | No #004CC4 ring token exists and `--color-focus-ring` is #222222 — a different value, so it is not substituted (R01); chosen in chat (Q-01) |
| Background of every variant | no fill layer in any of the 8 variants | — | none — the part stays transparent | `rgba(0, 0, 0, 0)` | yes | Spec "투명 배경과 미리보기": the part keeps no fill; the Storybook canvas stays its own default white and no preview background is added |
| Disabled label (no Figma specimen) | — | `--color-neutral-05` | `--color-text-disabled` | `rgb(194, 194, 194)` | adopted starter value | Kept because Q-03 keeps today's `disabled`; recorded as adopted behaviour, not as a Figma fact |

- Component fill vs. Figma parent background: the part has no fill of its own in any variant; the Figma section canvas is not part of the component, so nothing is copied into `Link.css` and no `parameters.backgrounds` value is invented.
- Candidates with the same value but a different role, deliberately **not** used: `--color-border-emphasis` and `--color-secondary` (both #222222) are border / secondary-surface roles, not text or focus-ring roles; `--color-focus-ring` (#222222) is not used for the Legal ring because the value differs.
- New tokens: no new colour token is needed. Two Figma **text styles** were missing from the token list, so `pnpm ds:figma "<this link>"` was run with the student's approval (Q-02): Added `Body Copy/12pt Semibold Underlined`, `Body Copy/14pt Semibold`; Changed: none; Kept: 25; the approved colour roles stayed. They are now `--font-type-body-copy-12pt-semibold-underlined` / `--text-type-body-copy-12pt-semibold-underlined` (12px) / `--font-weight-type-body-copy-12pt-semibold-underlined` (590) / `--tracking-type-body-copy-12pt-semibold-underlined` (0px), and the same four for `…-14pt-semibold` (14px / 590 / 0px). No token was invented and no literal is used.
- Typography details: both styles are `lineHeight: 100`, but the variant code says `leading-[normal]` and the measured heights match `normal` (12px text → 14px box, 14px text → 17px box), and the import generated no `--leading-type-*` token, so `line-height: normal` is used (the same keyword decision `Button.css` records). `fontVariationSettings: '"wdth" 100'` and `fontFeatureSettings: '"kern" 0'` are Figma's SF Pro export artifacts (the same artifacts appear in Button's Figma code and are not applied there); the family token already names `"SF Pro"` with the `--font-sans` fallback. Underline: `text-decoration: underline` at the font's own position (Figma `text-underline-position: from-font`), so the starter's `text-underline-offset: calc(var(--spacing) * 0.75)` override is removed.
- Spacing / radius / width tokens used: `--spacing` (4px gap and the 2px ring padding expressed as offsets), `--border-width-thick` (2px ring), `--radius-sm` (4px, Subtle ring), `calc(var(--spacing) * 0.5)` (2px, Legal ring), `calc(var(--spacing) * 0.375)` (1.5px, Small Subtle ring), `calc(var(--spacing) * 0.125)` (0.5px offset), `calc(var(--spacing) * 4)` (16px icon box). No px literal above 2px is written.
- Token generation / validation path: the tokens were regenerated by the kit (`pnpm ds:figma` → `pnpm ds:tokens`); nothing under `src/tokens/` or `.ds/` is hand-edited. `pnpm ds:guard` and `pnpm ai:check Link` verify that every referenced variable exists in the generated `src/tokens/tokens.css`.

## 7. Original icon / asset

| asset / Figma node | Original file / vector path | Size · colour · stroke · rotation | Appears in | Does not appear in | Checked |
|---|---|---|---|---|---|
| `imgKeyboardArrowRight` — layer `Keyboard arrow right`, nodes 238:2316 (Default) and 238:2322 (Focus); asset URL `http://localhost:3845/assets/7566d05c87ab60431edf2e7c8c4b74d7d08b2635.svg`, SVG printed in the facts file | `<path d="M6 12L10 8L6 4">` in a `viewBox="0 0 16 16"`, `fill="none"` | 16×16 · stroke #222222 (= the label colour, so `stroke="currentColor"`) · `stroke-width="1.33333"` · `stroke-linecap="round"` · `stroke-linejoin="round"` · no rotation | 238:2314, 238:2319 (Medium · Subtle Link · Icon=On, Default and Focus) — and, per Q-04, any combination where `hasIcon` is true | 238:2310, 238:2312, 238:2325, 238:2327, 238:2329, 238:2331 (every Icon=Off variant) | yes |

- The asset's `<clipPath id="clip0_324_2078"><rect width="16" height="16"/></clipPath>` is exactly the viewBox, so it clips nothing, and the sibling `<g id="Vector">` is empty (no geometry). Only the stroked path carries geometry, so the JSX keeps that path exactly as Figma gives it (`M6 12L10 8L6 4`, width 1.33333, round cap and join) with `overflow: visible` as in the source, and drops the no-op clip. No substitute arrow is drawn, no SVG string is put in an `<img src>`, no multicolor flattening.
- `my-assets/icons/` holds no exported file (only its README), and the kit `Icon` part has no arrow, so the icon is drawn inside this part from the Figma SVG — recorded as `none — drawn inside this part from the Figma SVG` in §4.
- The starter's `external` icon (12×12 arrow-out-of-box drawn in `Link.tsx`) has no Figma specimen in this part; it stays exactly as it is because Q-03 keeps `external`.

## 8. Public API and real behaviour

| prop / event | Basis | Default · allowed values | Real behaviour / result | Keyboard · disabled handling | Student confirmation |
|---|---|---|---|---|---|
| `href` (+ every other `AnchorHTMLAttributes<HTMLAnchorElement>`) | adopted starter API (`Link.tsx`) | default `undefined` · any string | real anchor navigation; all anchor attributes pass through to the `<a>` | native Tab order of `<a>`; removed when `disabled` | Confirmed in chat (Q-03) |
| `variant` | Figma `Type=Subtle Link \| Legal Link` (238:2309 set) | default `"subtle"` · `"subtle" \| "legal"` | `subtle` → `--color-text` #222222; `legal` → `--color-info` #004CC4; also selects the ring colour and radius (`--radius-sm` vs `calc(var(--spacing) * 0.5)`) | ring colour follows the variant, as in 238:2312/238:2319/238:2327 vs 238:2331 | Confirmed in chat (Q-03) |
| `size` | Figma `Size=Small \| Medium` | default `"md"` (the starter default is kept; the Figma set declares no default) · `"sm" \| "md"` | `sm` → 12px/590 underlined (`…-12pt-semibold-underlined` tokens); `md` → 14px/590 not underlined (`…-14pt-semibold` tokens); also selects the ring width/offset (1.5px + 0.5px vs 2px + 0) | no keyboard difference | Confirmed in chat (Q-04: Size sets the text style) |
| `hasIcon` | Figma `Icon=On` (238:2314 / 238:2319) | default `false` · boolean | draws the 16×16 `Keyboard arrow right` **after** the label with a 4px gap, `stroke="currentColor"`, `aria-hidden`, `focusable="false"`; per Q-04 it draws for any variant/size combination | the arrow is inside the `<a>`, so it is part of the same Tab stop and of the focus ring (238:2319) | Confirmed in chat (Q-04) |
| `disabled` | adopted starter contract, no Figma specimen | default `false` · boolean | removes `href` (so the click goes nowhere), adds `role="link"` + `aria-disabled="true"`, muted colour, no underline, `cursor: not-allowed` | stays out of the tab order only as an anchor without `href` behaves natively; the removed `href` is the real guard | Confirmed in chat (Q-03) |
| `external` | adopted starter contract, no Figma specimen | default `false` · boolean | `target="_blank"` and `rel="noopener noreferrer"` unless the caller sets them, the starter's 12×12 external glyph, and a screen-reader-only "new window" note (`useText().newWindow`) | unchanged from today | Confirmed in chat (Q-03) |
| `children` | adopted starter API | any `ReactNode` | the link label | — | Confirmed in chat (Q-03) |
| `className`, `ref` | adopted starter API | any string / `Ref<HTMLAnchorElement>` | appended after the `ds-link*` classes (never replacing them); `ref` forwarded | — | Confirmed in chat (Q-03) |
| focus (no prop) | Figma `State=Focus` ×4 | — | `.ds-link--…:focus-visible` outline only; no `state` prop exists (R02, ai:check rule 1) | real Tab in the stories | Confirmed in chat (Q-04) |
| hover / pressed (no prop, no rule) | absent from Figma | — | none — the starter's `:hover` colour + underline and `:active` colour rules are removed | — | Confirmed in chat (Q-04) |

Removed from the public API: `variant="default"` and `variant="inline"` (and the `.ds-link--default` / `.ds-link--inline` classes). Class names follow the convention: `ds-link`, `ds-link--subtle`, `ds-link--legal`, `ds-link--sm`, `ds-link--md`, `ds-link--hasicon`, `ds-link--disabled`, `ds-link--external`, `ds-link__icon`, `ds-link__sr`; the root keeps `data-testid="ds-link"`.

Stories planned (`Link.stories.tsx`): `Default` (subtle · md, play: renders, real `href`, transparent background), `SmallSubtle` (sm, play: 12px/590, underlined, #222222), `Legal` (legal · sm, play: #004CC4, underlined), `HasIcon` (play: the 16×16 arrow after the label, 4px gap, exact Figma path, `stroke` = the label colour), `Focus` (play: `userEvent.tab()` → ring width/offset/colour/radius per variant, box does not move), `FocusLegal` (play: Tab → 2px #004CC4 ring, 2px radius), `Disabled` (play: no `href`, `aria-disabled`, click goes nowhere), `External` (play: `target="_blank"`, `rel` with `noopener`, screen-reader note), `Matrix` (Type × Size × Icon side by side at the source copy, for comparison with Figma). No story fakes a hover/pressed/visited state, and no static story duplicates the focus ring.

## 9. Q&A and the student's decisions

| Question ID | Undecided item and its basis | Choices / impact of each | Student answer | Resolution |
|---|---|---|---|---|
| Q-01 | #222222 and #004CC4 each have several semantic tokens with the same value (`--color-text`, `--color-secondary`, `--color-border-emphasis`, `--color-focus-ring` for #222222; only `--color-info` for #004CC4), so the role had to be settled (R01). | "Use these roles" (the §6 table) / "Change some roles" (only that row would be re-asked). Impact: which token the CSS references, and whether the Legal ring can exist at all. | Q: Should I bind the two Figma colours to the roles in the table above? → A: Use these roles (chosen in chat) | resolved |
| Q-02 | The two Figma text styles of this part (12pt Semibold Underlined, 14pt Semibold) were not in `src/tokens/tokens.css`, and CSS may not use font literals. | "Import them with ds:figma" (exact `--text-type-*` names, cached read, approved roles kept) / "Reuse tokens with the same values" (`--text-type-body-copy-12pt-regular`, `--text-body-2`, `--font-weight-type-body-copy-13pt-semibold` — exact values, mismatched names). | Q: How should the CSS get the two missing text styles? → A: Import them with ds:figma (chosen in chat) — run on 2026-12-12: Added `Body Copy/12pt Semibold Underlined`, `Body Copy/14pt Semibold`; Changed: none; Kept:25; approved colour roles unchanged | resolved |
| Q-03 | The starter API (`variant="default" \| "inline"`, `disabled`, `external`) does not match Figma's `Type=Subtle Link \| Legal Link`, and C08 forbids dropping an API silently. | "subtle/legal, keep disabled + external" / "only what Figma shows" (would break `scripts/verify-interactions.mjs`, which opens the Disabled and External stories) / "keep default/inline, add legal" (would recolour `default`). | Q: What should the public API be? → A: subtle/legal, keep disabled + external (chosen in chat) | resolved |
| Q-04 | Figma shows no Hover/Pressed state, `Icon=On` only at Medium Subtle and Legal only at Small, so the undocumented combinations and the underline rule needed a decision (R02, R03). | "Shared rules, arrow anywhere, no hover" (Size sets the text style, Type sets the colour) / "shared rules, arrow only where Figma shows it" / "keep the starter hover as well" (a state not in the source). | Q: What should the combinations Figma does not show do? → A: Shared rules, arrow anywhere, no hover (chosen in chat) | resolved |

All four questions are answered, so `open_questions: 0`; the fact, state, token, icon and API tables above were filled from those answers. Any later student change to this contract raises `revision` and returns the plan to `review-required`.

## 10. Verification plan

| Checked | Expected from the source | Method | Evidence of completion |
|---|---|---|---|
| Default state and canvas background | no fill on the part (`rgba(0, 0, 0, 0)`), Storybook canvas left at its own default, label #222222 (subtle) / #004CC4 (legal) | real iframe: `pnpm ai:verify Link` + computed style in the story `play` (`backgroundColor`, `color`) | to run |
| Every state and size | sm = 12px/590 underlined, md = 14px/590 plain; ring 1.5px + 0.5px offset (sm subtle), 2px + 0 offset (md subtle, legal); radius 4px subtle / 2px legal; box grows by exactly 2px per side and the layout does not move | computed style + `getBoundingClientRect()` before/after `userEvent.tab()` in `play`; real pointer/keyboard through Chromium (`ai:verify`) | to run |
| Icon and when it shows | `viewBox="0 0 16 16"`, path `M6 12L10 8L6 4`, `stroke-width 1.33333`, round cap/join, 16×16, 4px gap, after the label, `stroke` = the label colour; absent when `hasIcon` is false | DOM + computed style assertions in `play`; `pnpm ai:check Link` compares the original Figma path | to run |
| Real function | `<a href>` navigates (real `href` in the DOM), anchor attributes and `onClick` pass through | `play` assertions on the rendered attributes; no invented action | to run |
| disabled / Tab / focus | `disabled` → no `href`, `aria-disabled="true"`, no navigation; one Tab stop; `:focus-visible` ring only (no `state` prop, no hover rule) | `play` with `userEvent.tab()` / `userEvent.click()` and attribute assertions; `pnpm ds:verify-interact` keeps passing the starter Link checks | to run |
| Nested parts identity | none — §4 records the confirmed absence, so no child `data-testid` is expected | `pnpm ai:verify Link` (no nested rows in the approved plan) | to run |
| Nested part → composite callback | none — no nested kit part | not applicable | — |
| Common rules and existing consumers | no primitive reference, no colour/spacing/font literal above 2px, every `var()` defined in `src/tokens/tokens.css`, `ds-link` classes all applied, `data-testid="ds-link"` present, generated docs untouched | `pnpm ai:check Link`, `pnpm typecheck`, `pnpm ds:guard` (G1–G16) | to run |

Required commands: `pnpm ai:check Link`, `pnpm ai:verify Link`, `pnpm typecheck`, `pnpm ds:guard`. Command results and the visual comparison against the Figma values are reported separately; nothing is called passed before it has run. Font note: `"SF Pro"` is not installed on this machine, so the fallback in `--font-sans` renders and measured text **widths** (33 / 86 / 77 / 100px) will differ from Figma — that is an environment difference for the reviewer's judgement (V02), so widths are not asserted; heights, colours, sizes, gaps, radii and ring widths are.

## 11. Student review

- Student decisions on this plan: Q-01 colour roles, Q-02 import the two text styles with `pnpm ds:figma`, Q-03 API `variant="subtle" | "legal"` keeping `disabled` and `external`, Q-04 shared Size/Type rules with the arrow anywhere and no hover rule — all chosen in chat on 2026-12-12.
- Approved revision: not yet — waiting for the student's choice.
- Conditions left before implementation: the student's approval of revision 1. Then `Link.tsx`, `Link.css` and `Link.stories.tsx` are written to this contract and the §10 commands are run.
