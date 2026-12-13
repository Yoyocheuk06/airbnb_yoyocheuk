---
kind: component
component: Button
revision: 4
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oEQtDIgOmB5BLhwmF30WfD/Airbnb-UI-Kit--Community-?node-id=238-2256&m=dev
scope_nodes: [238:2257, 238:2259, 238:2265, 238:2271, 238:2273, 238:2275, 238:2277, 238:2279, 238:2281, 238:2283, 238:2294, 246:6117, 238:2307]
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획

Scope of this revision: how `Button` looks and behaves with **`variant="tertiary"`**, from the Figma component
set **Tertiary Buttons** (`238:2256`, all 18 variants read on 2026-12-12). The student put the five
`Icon=On` variants out of scope in chat (Q-22), so `scope_nodes` lists the **13 `Icon=Off` variants** and the
checks use only facts from those. Revision 3 delivered **`variant="secondary"`** from set `238:2188` and
revision 2 **`variant="primary"`** from set `238:2153`; their rows are kept below marked `[rev 2]` / `[rev 3]`
and their implementation stays exactly as approved. `outline`, the existing props and the existing stories
stay as they are — this revision only replaces the starter's placeholder `tertiary` rules with the values read
from `238:2256`.

## 1. 요청과 적용 규칙

- 요청한 작업: build the button from the Figma design and update Storybook.
- 읽은 공통 규칙: `docs/ai/work-card.md` v1 (§§0–7 read in full). `docs/ai-component-workflow.md` (cited by
  the work card as v1.0): only the lines about pre-approval edits, existing parts and generated stories were
  read by targeted search. `docs/ai-design-system-spec.md` and `.claude/rules/*`: not read — no unresolved
  question needed them (QWEN.md: start with the work card only).
- Figma 파일·노드·조회 시점·캐시 여부:
  - `oEQtDIgOmB5BLhwmF30WfD` · set node `238:2153` "Primary Buttons" · read by the prompt hook on
    2026-12-09 · **all 12 variants read with details** · cached in
    `node_modules/.cache/ds-figma/facts-oEQtDIgOmB5BLhwmF30WfD-238-2153.md` plus the 11 named per-variant
    files `…-238-2153-<node>.tsx`.
  - `pnpm ds:figma "<238:2153 link>"` run by the AI on 2026-12-09: 0 Figma calls (cached read), Added
    `Body Copy/13pt Semibold`, Changed none, Kept 17, and six gradient tokens converted from the design
    (`--gradient-primary-buttons-1` … `-6`). It reported "Your approved roles stay", so the import itself
    needed no approval.
  - Earlier reads, kept for provenance only: section `232:1522` (sparse outline — the reason this revision
    uses the set node instead) and instance `238:2807`.
  - [rev 3] `oEQtDIgOmB5BLhwmF30WfD` · set node `238:2188` "Secondary Buttons" · read by the prompt hook on
    2026-12-12 · **all 18 variants read with details** (State = Default / Hover / Pressed / Focus / Disabled /
    Loading × Size = Full Width / Small × Icon = Off / On; `Icon=On` exists only at Full Width) · cached in
    `node_modules/.cache/ds-figma/facts-oEQtDIgOmB5BLhwmF30WfD-238-2188.md` plus the 17 named per-variant
    files `…-238-2188-<node>.tsx`. Every one of those per-variant files was read for this revision; nothing is
    outline-only and no response was truncated.
  - [rev 3] No `pnpm ds:figma` run was needed for `238:2188`: its five Figma colour variables (Shade 01
    `#FFFFFF`, Shade 02 `#222222`, Neutral 02 `#EBEBEB`, Neutral 03 `#DDDDDD`, Neutral 04 `#D3D3D3`) were
    already imported, the set declares no gradient, so no gradient token was added, and its two text styles
    (Body Copy/16pt Semibold, Body Copy/13pt Semibold) were already imported on 2026-12-09. Only the two role
    bindings were missing; they were proposed in `docs/plans/tokens.md` revision 3, approved in chat and
    applied before this revision was written.
  - **Missing reads, recorded:** the student also sent `node-id=238-2256` and `node-id=238-2309` on
    2026-12-12. The prompt hook pre-reads only the first link of a message, so it read `238:2188` and no facts
    file exists for those two nodes: they are **not** part of this revision and each needs its own message.
- [rev 4] `oEQtDIgOmB5BLhwmF30WfD` · set node `238:2256` "Tertiary Buttons" · read by the prompt hook on
  2026-12-12 · **all 18 variants read with details** (State = Default / Hover / Pressed / Focus / Disabled /
  Loading × Size = Full Width / Small × Icon = Off / On; `Icon=On` exists only at `Size=Full Width`, and
  `State=Disabled, Size=Full Width, Icon=Off` exists twice — `238:2257` and `246:6117`, byte-identical apart
  from their node ids) · cached in
  `node_modules/.cache/ds-figma/facts-oEQtDIgOmB5BLhwmF30WfD-238-2256.md` plus the 17 named per-variant files
  `…-238-2256-<node>.tsx`. Every per-variant file of the 13 in-scope `Icon=Off` variants was read for this
  revision (`238:2273`, `238:2275`, `238:2277`, `238:2279`, `238:2281`, `238:2283`, `238:2294`, `238:2257`,
  `246:6117`, `238:2307`, `238:2259`, `238:2265`; the base `238:2271` is inline in the facts file), and so
  were the five out-of-scope `Icon=On` files, to establish what the icon asset actually is. Nothing in scope
  is outline-only and no response was truncated.
- [rev 4] `pnpm ds:figma "<238:2256 link>"` was run by the AI on 2026-12-12: 7 variables from the cached
  read, **0 Figma calls**, Added none · Changed none · Kept 20, no gradient in this set, and the four text
  styles were already imported. It reported "Sample colors were removed. Missing roles need your approval",
  so the import itself needed no approval. One role was missing and was proposed in `docs/plans/tokens.md`
  revision 4 (`border-emphasis` → Shade 02 `#222222`), approved in chat and applied before this revision was
  written: semantic 23 → 24, `--color-border-emphasis: var(--color-shade-02)` now in `src/tokens/tokens.css`.
- [rev 4] **Failed read, recorded:** the pre-analysis reports `Read failed: asset imgIcons: not an SVG
  response`. The four `Icon=On` variants hold a 24×24 frame named `icons` (`245:3539` in `238:2285`,
  `245:3544` in `238:2288`, `245:3549` in `238:2291`, `245:3554` in `238:2296`) whose asset is the raster
  `http://localhost:3845/assets/a652064d47e2d671bb79d9712e1c9831d43e3a67.png`, scaled `153.85%` at
  `-26.92%` / `-26.92%` inside an `overflow-hidden` box — a cropped bitmap, not vector geometry. `my-assets/
  icons/` holds only its `README.md`. Q-22 put all five `Icon=On` variants out of scope, so no icon is drawn,
  copied or invented.
- 대상 코드·토큰 기준 버전: `package.json` 0.1.0; `src/tokens/tokens.css` regenerated on 2026-12-12 by
  `pnpm ds:apply-token-plan` from `docs/plans/tokens.md` **revision 3** (approved in chat) — tiers
  primitive 20 · layout 45 · **semantic 23**, the two new roles being `secondary` → shade-02 `#222222` and
  `on-secondary` → shade-01 `#FFFFFF` (contrast 15.91:1, pass); existing part
  `src/components/Button/{Button.tsx,Button.css,Button.stories.tsx,Button.figma.tsx,index.ts}` exactly as
  revision 2 left it. Revision 2's checks were run on 2026-12-12: `pnpm typecheck` pass, `pnpm ai:check
  Button` exit 0 with no finding, `pnpm ai:verify Button` pass (9 stories, 4 play functions, Chromium),
  `pnpm ds:guard` 0 errors / 26 warnings (G6 synthesized layout tokens, G8 contrast including the accepted
  `on-surface-muted` 1.36:1, G11 no Code Connect anchor).
- [rev 4] 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` regenerated on 2026-12-12 by
  `pnpm ds:apply-token-plan` from `docs/plans/tokens.md` **revision 4** (approved in chat, content hash
  `8d697816…`, palette hash `fd12dcb3…` unchanged) — tiers primitive 20 · layout 45 · **semantic 24**, the one
  new role being `border-emphasis` → shade-02 `#222222`; 4 contrast warnings, unchanged. Existing part
  `src/components/Button/{Button.tsx,Button.css,Button.stories.tsx,Button.figma.tsx,index.ts}` exactly as
  revision 3 left it, with `variant="tertiary"` still carrying the starter's placeholder rules
  (`background: transparent`, `border-color: transparent`, `color: var(--color-text)`, base sizes 40/32/28px,
  base pink focus ring). Consumers re-checked by search on 2026-12-12: `Button.stories.tsx`,
  `Button.figma.tsx` and `src/components/Text/Text.stories.tsx` (two demo buttons with default props =
  `variant="primary"`); no `my-website/` page renders `<Button>`. **Revision 3's checks were not re-run for
  this revision yet**; nothing below is a pass until §10 is filled in.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Section text 232:1550 "A button is a UI element that allows the user to initiate an action or command when clicked."; set 238:2153 is the Primary Buttons rank | A real `<button>` that starts an action or submits a form; `primary` is the highest-emphasis rank | confirmed (Q-02: keep the existing `Button` part and its API) |
| 누를 수 있는 영역 | 238:2164: one root, `flex items-center justify-center`, `py-[14px]`, `rounded-[8px]`; 238:2166: `px-[24px] py-[16px]` | The whole padded root is the hit area, label included; no separate inner target | confirmed (Q-02) |
| 클릭/선택/열림 동작 | No behaviour data in Figma. `Button.tsx` spreads `ButtonHTMLAttributes`, defaults `type="button"`, and `Button.stories.tsx` asserts one `onClick` call | Keep the native click / form behaviour of the existing part; nothing invented | confirmed (Q-02, Q-13) |
| 키보드·포커스 범위 | Focus variants 238:2180 (528×55) and 238:2183 (99×56): outer root `bg-[#222] p-[4px] rounded-[12px]`, inner Button `border-2 border-[#d3d3d3] rounded-[8px]` at 520×47 / 91×48 | `:focus-visible` on the root only: a 2px light border painted inside the unchanged box plus a 4px dark band outside it (outer radius 8+4=12 matches Figma). Ring scope = this button alone, never a group | confirmed (Q-15 records the ring colours; geometry follows the measured 528×55 / 99×56) |
| disabled 동작 | 238:2186 / 238:2158: root `bg-[#ddd]`, same geometry, label still white | Native `disabled`: no click callbacks, `cursor: not-allowed` from the existing base rule, Figma's own colours | confirmed (Q-16 keeps Figma's white label) |
| loading 동작 | 238:2168 / 238:2174: root `bg-[#ddd]`, label replaced by the `ellipses` asset | Persistent state, so it needs a real prop: `isLoading` + `aria-busy="true"`, dots instead of the label, `onClick` not called while loading. It stays focusable (busy is not disabled); hover/pressed visuals are suppressed | confirmed (Q-13) |
| [rev 3] 부품의 역할 · secondary | Set `238:2188` is the secondary rank of the same section text 232:1550 ("initiate an action or command when clicked") | The same real `<button>` role as primary at lower emphasis: a flat dark fill instead of the brand gradient. No new prop and no new part | confirmed (Q-02 keeps the part and its API, Q-17 the two roles) |
| [rev 3] 누를 수 있는 영역 | 238:2189: one root, `flex items-center justify-center`, `py-[14px]`, `rounded-[8px]`, `w-[520px]`; 238:2223: `px-[24px] py-[16px]`, hugs its content; 238:2203 (Icon=On): adds `gap-[4px]`, a 16×16 `Camera alt` layer, then the label | The whole padded root is the hit area, icon and label included. The icon is decorative content drawn by this part, not a second target and not a nested kit part (§4) | confirmed (Q-18) |
| [rev 3] hover / pressed | 238:2191 / 238:2209 / 238:2225 (Hover) and 238:2193 / 238:2215 / 238:2227 (Pressed) carry exactly the same classes as their Default twins — same `bg-[#222]`, padding, radius and label. The only difference in the whole set is the sheet's specimen width (`w-[488px]` on Pressed and Disabled Full Width), the same artefact primary's 238:2160 / 238:2186 showed | Figma defines **no visual change** for secondary hover or press, so no `:hover` / `:active` rule is written for `secondary` and none is invented; the width difference is not a state change (Q-14 settled this for primary) | confirmed (facts show no difference; Q-14 precedent) |
| [rev 3] 키보드·포커스 범위 | 238:2237 (528×55), 238:2240 (528×55), 238:2253 (99×56): outer root `bg-[#222] p-[4px] rounded-[12px]`, inner `button` `bg-[#222] border-2 border-[#d3d3d3] rounded-[8px]` at 520×47 / 91×48 | Identical construction to primary: `:focus-visible` on the root only — a 2px `--color-border-focus` border painted inside the unchanged box plus a 4px `--color-focus-ring` band outside it. Because the secondary fill is itself `#222222`, the outer band is the same colour as the button, so only the light inner border is visible; the measured geometry is kept unchanged | confirmed (Q-15 roles reused, no new question) |
| [rev 3] disabled 동작 | 238:2195 / 238:2221 (`bg-[#ddd] w-[488px]`, white 16px label, **no `Camera alt` layer in the read output**) and 238:2229 (`bg-[#ddd] px-[24px] py-[16px]`, white 13px label) | Native `disabled`: flat `--color-surface-muted` fill, white `--color-on-surface-muted` label, `cursor: not-allowed` from the base rule, no callbacks — and the icon is not rendered, because Figma does not draw it in this state | confirmed (Q-16 colours, Q-20 icon) |
| [rev 3] loading 동작 | 238:2197 / 238:2247 (`bg-[#222] w-[520px]`, `ellipses` frame `h-[19px] py-[6px]` holding the 36×8 asset) and 238:2231 (`bg-[#222] px-[24px] py-[16px]`, frame `h-[16px]`) — the root keeps the dark fill, unlike primary's Loading | The existing `isLoading` prop + `aria-busy="true"`: the dots replace the label **and** the icon, the fill stays `--color-secondary`, the click is swallowed and the button stays focusable. Only the two bright dots change role (`--color-on-secondary` instead of `--color-on-surface-muted`); the dim first dot stays `--color-indicator-muted` | confirmed (Q-13 prop reused, Q-20 icon) |
| [rev 4] 부품의 역할 · tertiary | Set `238:2256` is the tertiary rank of the same section text 232:1550 ("initiate an action or command when clicked") | The same real `<button>` role at the lowest emphasis: no fill at all, only a 1px `#222222` outline and a `#222222` label. No new prop and no new part | confirmed (Q-02 keeps the part and its API, Q-25 the new role) |
| [rev 4] 누를 수 있는 영역 | 238:2271: one root, `flex items-center justify-center`, `border border-[#222]`, `py-[14px]`, `rounded-[8px]`, `w-[520px]`; 238:2273: `px-[24px] py-[16px]`, hugs its content | The whole padded root is the hit area, label included; no separate inner target and no nested part (§4) | confirmed (Q-02, Q-23) |
| [rev 4] hover / pressed | 238:2275 / 238:2277 (Hover) and 238:2279 / 238:2281 (Pressed) each add exactly one thing to their Default twin: `bg-[#2222220d]` — Shade 02 at 5% alpha. Nothing else changes: same 1px `#222222` border, same padding, same radius, same `#222222` label. Pressed Full Width is drawn `w-[489px]` instead of `w-[520px]`, the same sheet artefact Q-14 settled for primary and rev 3 for secondary | Figma **does** define a hover and a pressed visual here, unlike secondary — but its only value is the 5% wash, and the palette's `shade-02-5` primitive was imported as solid `#222222` (rev 4 re-import: Added none, Changed none), so no token can produce it. A literal, `color-mix()` or a nearest colour is forbidden. Q-21 therefore leaves hover and pressed with **no rule at all**: the background stays transparent and the artefact width is ignored per Q-14. Recorded as BLOCKED_INPUT, not as "Figma has no hover" | confirmed (Q-21, Q-14 precedent) |
| [rev 4] 키보드·포커스 범위 | 238:2294 (Focus, Full Width, 520×47): the root keeps `border-[#222] rounded-[8px] py-[14px] w-[520px]` and only changes `border` → `border-[2.5px]`. 238:2283 (Focus, Small, 91×48): the root keeps `border border-[#222] px-[24px] py-[16px]` and adds `bg-[#2222220d]`. There is **no** outer wrapper, no `p-[4px]` band and no `#D3D3D3` inner border, unlike the primary / secondary Focus variants | `:focus-visible` on the root only, and Figma draws it two different ways per size. Q-24 keeps that exactly: at `size="l"` the 1px `--color-border-emphasis` border thickens to 2.5px (`calc(var(--spacing) * 0.625)`) and the starter's pink outline is dropped, because Figma's thicker dark border *is* the indicator; the outer box stays 520×47 thanks to `box-sizing: border-box` and the explicit height. At `size="m"` / `"s"` the only Figma value is the unavailable 5% wash, so Q-26 keeps the starter's existing `outline: 2px solid var(--color-primary)` there rather than leave a keyboard user with no indicator. Ring scope = this button alone, never a group | confirmed (Q-24, Q-26) |
| [rev 4] disabled 동작 | 238:2257 and 246:6117 (both `State=Disabled, Size=Full Width, Icon=Off`, 520×47): the root **drops** `border border-[#222] border-solid` entirely and paints `bg-[#ddd]`; the label becomes `text-white` at 16px. 238:2307 (`State=Disabled, Size=Small`) contains a nested Secondary Buttons instance instead of a tertiary root — see §4 | Native `disabled`: flat `--color-surface-muted` fill, white `--color-on-surface-muted` label, `cursor: not-allowed` from the base rule, no callbacks, and the outline disappears — implemented as `border-color: transparent` so the 1px box model and the measured height do not change. For `size="m"` / `"s"` the values come from the two Full Width specimens, because the Small specimen in Figma is a pasted secondary button (Q-23) | confirmed (Q-16 colours reused, Q-23) |
| [rev 4] loading 동작 | 238:2259 (Full Width, 520×47): root drops the border, paints `bg-[#ddd]`, and the label is replaced by an `ellipses` frame `h-[19px] py-[6px]` holding the 36×8 SVG centred at 242,14. 238:2265 (Small, 84×47): root `bg-[#ddd] h-[47px] px-[24px] py-[16px]`, no border, `ellipses` frame `h-[12px]` holding the same three circles centred at 24,17.5 | The existing `isLoading` prop + `aria-busy="true"`: the dots replace the label, the fill becomes `--color-surface-muted` and the outline goes transparent — exactly primary's Loading treatment, so the existing shared rule is reused and the dots keep their primary roles (`--color-indicator-muted` dim, `--color-on-surface-muted` bright). The button stays focusable and swallows the click. The Small specimen is drawn 47px tall while tertiary's Default Small is 48px: per the Q-14 precedent a specimen measurement difference is not a state change, so the shared 48px height stands and the box does not resize when loading starts | confirmed (Q-13 prop reused, Q-14 precedent recorded above) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: `src/components/Button/` imported as
  `import { Button } from "./Button"` / `src/components/Button` (index.ts). Consumers found by search on
  2026-12-12: `Button.stories.tsx`, `Button.figma.tsx` (Code Connect — it passes `variant`, `size`,
  `hasIcon` and `children` through) and `src/components/Text/Text.stories.tsx` (two demo buttons with default
  props). No `my-website/` page and no other kit part renders `<Button>`.
- 기존 props·stories에서 확인한 지원 범위: `variant: "primary" | "secondary" | "outline" | "tertiary"`,
  `size: "l" | "m" | "s"`, `hasIcon: boolean`, `isLoading?: boolean` (added by revision 2), all native button
  attributes, `forwardRef`, `type = "button"`, classes `ds-button` / `ds-button--<variant>` /
  `ds-button--<size>` / `ds-button--hasicon`, root `data-testid="ds-button"`. Current `secondary` CSS — the
  starter's, which this revision replaces: `background: var(--color-surface-raised)`, `color:
  var(--color-text)`, `border-color: var(--color-border)`, inheriting the base rule's `gap: calc(var(--spacing)
  * 2)`, `padding: calc(var(--spacing) * 2) calc(var(--spacing) * 4)`, a 1px transparent border,
  `--radius-md`, `min-height` 40/32/28 per size, `line-height: var(--leading-normal)`, the base focus ring
  `outline: 2px solid var(--color-primary)` with a 2px offset, and the base `:disabled` colour
  `--color-text-disabled`. `hasIcon` today only adds the `ds-button--hasicon` class: no icon is drawn.
- 기존 원본 수정 또는 새 부품이 필요한 이유: same role, so the existing part is restyled — no second
  Button part (Q-02). Figma replaces the starter's white secondary fill, border colour, focus ring, disabled
  colour and size metrics with the values read from set `238:2188`, for `variant="secondary"` only, and gives
  `hasIcon` a real 16×16 icon in that variant (Q-18).
- 변경할 파일: `src/components/Button/Button.css` (the secondary rules; where `primary` and `secondary`
  measure identically — heights 47/48px, paddings, radius, the two label text styles, `line-height: normal`
  and the focus ring — the selectors are shared, so neither variant's computed style changes),
  `src/components/Button/Button.tsx` (the `Camera alt` SVG plus the condition that renders it only for
  `variant="secondary"` with `hasIcon`, not while `isLoading` and not while `disabled`),
  `src/components/Button/Button.stories.tsx` (secondary stories with real `play` assertions). Not touched:
  `index.ts`, `Button.figma.tsx` (kit-generated from the sample node `0:4856`; it keeps compiling because no
  prop changes its signature), `src/tokens/*` (regenerated only by `pnpm ds:apply-token-plan`, already run
  for revision 3 of the token plan).
- 승인된 변경에서 영향받는 기존 사용처: `Text.stories.tsx` renders `<Button>` with default props
  (`variant="primary"`, `size="m"`), so this revision does not change it. `Button.figma.tsx` passes `hasIcon`
  through, so a Code Connect sample with `variant="secondary"` now also draws the camera icon — the intended
  Figma behaviour. The `Secondary` and `Matrix` stories in `Button.stories.tsx` take on the new dark look.
  Note for review: the size metrics stay scoped to the variants that were read, so `primary` and `secondary`
  l/m/s are 47/48/48px tall while `outline` and `tertiary` keep the starter 40/32/28px until their own Figma
  sets are read.
- Generated-file handling: `Button.stories.tsx` carries the kit's `@ds-generated` marker. Per its own header,
  a direct edit is reported as a conflict at the next `pnpm ds:gen` and is not overwritten. The marker is
  left untouched and not added to any file the kit did not generate.
- [rev 4] 기존 원본 수정이 필요한 이유: same role, so the existing part is restyled — no second Button part
  (Q-02). Today `variant="tertiary"` carries only the starter's placeholder rules, which contradict the read
  facts in three ways: `border-color: transparent` (Figma draws a 1px `#222222` outline), the base sizes
  40/32/28px with `--text-body-1` / `--font-weight-medium` / `--leading-normal` (Figma measures 47px Full
  Width and 48px Small with the 16pt / 13pt Semibold text styles and `leading-normal` as a literal `normal`),
  and the base pink focus ring at every size (Figma thickens the dark border at Full Width).
- [rev 4] 변경할 파일: `src/components/Button/Button.css` only, plus `src/components/Button/
  Button.stories.tsx` for the tertiary stories. **`Button.tsx` needs no change**: `variant="tertiary"` already
  exists in `ButtonVariant`, the `showIcon` condition already excludes every variant but `secondary` (so
  Q-22's "no icon for tertiary" is the current behaviour and stays), and Loading reuses the existing
  `LoadingDots` SVG whose asset URL `…5c2779ecc0e928af567ec6764dec9d42bd1b7399.svg` is byte-identical to the
  one `238:2259` / `238:2299` reference. Not touched: `index.ts`, `Button.figma.tsx`, `src/tokens/*`
  (regenerated only by `pnpm ds:apply-token-plan`, already run for revision 4 of the token plan).
- [rev 4] CSS 변경의 정확한 범위: (1) `.ds-button--tertiary` keeps `background: transparent` and
  `color: var(--color-text)` and changes `border-color` from `transparent` to
  `var(--color-border-emphasis)`; (2) `.ds-button--tertiary` is **added to the three existing shared
  selector lists** — the `line-height: normal` list, the `--l` list (width 100%, height
  `calc(var(--spacing) * 11.75)`, padding `calc(var(--spacing) * 3.5) 0`, the four 16pt Semibold tokens) and
  the `--m` / `--s` list (height `calc(var(--spacing) * 12)`, padding `calc(var(--spacing) * 4)
  calc(var(--spacing) * 6)`, the four 13pt Semibold tokens) — because tertiary measures **identically** to
  primary and secondary on every one of those values (520×47 / 91×48, `py-14px` / `px-24 py-16`, radius 8px,
  the same two text styles), so no computed style of `primary` or `secondary` changes; (3) `.ds-button--
  tertiary:disabled` and `.ds-button--tertiary[aria-busy="true"]` join the existing muted-fill selector list
  and add `border-color: transparent`; (4) one new `.ds-button--tertiary.ds-button--l:focus-visible` rule for
  the 2.5px border. No `:hover` / `:active` rule is added (Q-21).
- [rev 4] 승인된 변경에서 영향받는 기존 사용처: `Text.stories.tsx` renders `<Button>` with default props
  (`variant="primary"`, `size="m"`), unchanged. `Button.figma.tsx` passes `variant` through, so a Code Connect
  sample with `variant="tertiary"` now shows the outlined look — the intended Figma behaviour. The existing
  `Tertiary` and `Matrix` stories in `Button.stories.tsx` take on the new outlined look, and `Matrix` is the
  place where all four variants are compared side by side. After this revision `primary`, `secondary` and
  `tertiary` all measure 47px (`l`) / 48px (`m`, `s`); only `outline` keeps the starter 40/32/28px until its
  own Figma set is read.

## 4. Nested parts

The 48 Primary/Secondary/Tertiary instances listed in the section outline were the part itself, not
children, so they get no row (template rule: an instance judged to be the part being built is an inner
layer). Inside the two sets read so far only three non-text layers exist, each a vector/image layer that
Figma exports as one SVG — none is a component instance, so none can be matched to a kit part by an original
component name.

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| [rev 2] `ellipses` (238:2169 → 238:2170 in 238:2168; 238:2175 → 238:2176 in 238:2174) | none — a vector layer named `ellipses` inside set 238:2153, exported by Figma as one SVG (`imgEllipses`); not a component instance | State=Loading, Size=Full Width and State=Loading, Size=Small | 238:2168, 238:2174 | none — drawn inside this part from the Figma SVG | confirmed |
| [rev 3] `ellipses` (238:2198 → 238:2199 in 238:2197; 238:2232 → 238:2233 in 238:2231; 238:2248 → 238:2249 in 238:2247) | none — the same asset URL as the row above (`…5c2779ecc0e928af567ec6764dec9d42bd1b7399.svg`), so it is the identical vector layer inside set 238:2188; not a component instance | State=Loading, both sizes, Icon=Off and Icon=On | 238:2197, 238:2231, 238:2247 | none — the same inline SVG this part already draws since revision 2; only the role of the two bright dots differs on the dark fill (§6) | confirmed |
| [rev 3] `Camera alt` (238:2204 in 238:2203, 238:2210 in 238:2209, 238:2216 in 238:2215, 238:2242 inside the inner `button` 238:2241 of 238:2240) | none — a frame named `Camera alt` holding one exported SVG (`imgCameraAlt`); not a component instance. The kit's `Icon` part registers only `add` / `close` / `search`, so there is no original component name that matches it | State=Default / Hover / Pressed / Focus, Size=Full Width, Icon=On | 238:2203, 238:2209, 238:2215, 238:2240 | none — drawn inside this part from the Figma SVG, as the `hasIcon` slot of `variant="secondary"` | confirmed |
| [rev 4] `Secondary Buttons` (238:2308, the only child of 238:2307) | **Secondary Buttons** — the component set `238:2188`. The pre-analysis reported this original name as `unknown`; it is resolved from the generated code of `238:2307`, which renders a `SecondaryButtons` function whose node ids are `node-238_2229` for this variant and `node-238_2189` for its Default base, and revision 3 read both of those nodes in full as variants of set `238:2188` | State=Disabled, Size=Small, Icon=Off — node `238:2229` of set `238:2188`: `bg-[#ddd] px-[24px] py-[16px] rounded-[8px]`, no border, white 13px label | State=Disabled, Size=Small, Icon=Off (238:2307) | none — treated as a Figma paste error, resolved by Q-23 in chat. The original name does match this kit part and `Button { variant="secondary", size="m", disabled: true }` would be its exact mapping, but rendering it would put a `<button>` inside a `<button>`, which HTML does not allow, so the tertiary root itself is styled instead. The result is pixel-identical: `238:2229` and the two Full Width disabled specimens `238:2257` / `246:6117` share the `#DDDDDD` fill, the white label and the absent border, and differ only in padding and label size, which the shared `--m` / `--s` rule already supplies | confirmed |

- The student confirmed both revision-3 rows in chat: Q-18 chose "Draw it for variant=secondary" — the camera
  is rendered by this part from Figma's exact SVG instead of adding a glyph to the shared `Icon` part, which
  would need its own plan and `pnpm ds:review Icon` scope first. Q-19 fixed what happens at the small sizes,
  Q-20 the states where Figma does not draw it. The `ellipses` row needed no new decision: the asset file is
  the one already confirmed for revision 2 by Q-03 / Q-11 / Q-13.
- Confirmed absence of other nested instances and evidence: the per-variant files of all 12 variants of
  `238:2153` and all 18 variants of `238:2188` contain only the root `div`, the label `p`, the Focus
  variants' inner `button` frame (an inner layer of this same part, not an instance), the `Camera alt` frame
  and the `ellipses` frames. No `instance` element appears in either set, so this part imports no other kit
  component. `Text` and `Icon` are not used: Figma's label is a plain text layer with its own text style, and
  both assets are SVG layers of these sets.
- [rev 4] The student confirmed the revision-4 row in chat: Q-23 chose "Treat it as a source error", so the
  pasted `Secondary Buttons` instance inside `238:2307` is **not** imported and **not** rendered. This part
  therefore still imports no other kit component, and the `ai:verify` DOM check in §10 expects exactly one
  `data-testid="ds-button"` root with no other kit part's test id inside it.
- [rev 4] Confirmed absence of other nested instances in set `238:2256` and evidence: the per-variant files of
  all 18 variants contain only the root `div`, the label `p`, the Focus variants' 2.5px border on that same
  root (no wrapper `div` at all, unlike the primary / secondary Focus variants), the `icons` frame of the five
  `Icon=On` variants (out of scope by Q-22, and in any case a raster layer of this part, not an instance) and
  the `ellipses` frames. `238:2307` is the **only** variant of this set holding a component instance, and it
  is the row above. `Text` and `Icon` are not used: Figma's label is a plain text layer with its own text
  style, and the loading dots are the same SVG asset this part already draws.

## 5. Figma 상태·크기 전체 목록

[rev 4] Variant axes of set `238:2256` (**this revision**): `State` = Default / Hover / Pressed / Focus /
Disabled / Loading, `Size` = Full Width / Small, `Icon` = Off / On. All 18 combinations that exist in the set
were read with details; `Icon=On` exists only at `Size=Full Width`. The student put the five `Icon=On`
variants out of scope (Q-22), so the table below lists the **13 in-scope `Icon=Off` variants** and `238:2285`
/ `238:2288` / `238:2291` / `238:2296` / `238:2299` are deliberately absent. `State=Disabled, Size=Full
Width, Icon=Off` exists twice in the set (`238:2257` and `246:6117`); both are listed and both are identical.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2271 · State=Default, Size=Full Width, Icon=Off · 520×47 | details read (base variant code, inline in the facts file) | — (base) | root + label | root: `flex items-center justify-center`, `border border-[#222] border-solid`, `py-14px`, `rounded-8px`, `w-520px`, and **no background class at all** — the fill is transparent, unlike primary's gradient and secondary's `#222222`; label "Button" 16px / 590 / `#222222` / `leading-normal` / tracking 0 / nowrap | none | `.ds-button--tertiary` (border colour, transparent background, label colour) + the shared `.ds-button--tertiary.ds-button--l` metrics | confirmed |
| 238:2273 · State=Default, Size=Small, Icon=Off · 91×48 | details read | — (base) | root + label | root: the same 1px `#222222` border and `rounded-8px`, `px-24px py-16px`, no background, hugs its content; label 13px / 590 / `#222222` | none | `.ds-button--tertiary.ds-button--m`, `.ds-button--tertiary.ds-button--s` | confirmed |
| 238:2275 · State=Hover, Size=Full Width, Icon=Off · 520×47 | details read | `:hover` | root background | adds exactly one thing to 238:2271: `bg-[#2222220d]` — Shade 02 at 5% alpha. Border, padding, radius and label are identical | none | **no rule.** Q-21 leaves the 5% wash out: the palette's `shade-02-5` primitive is solid `#222222`, and a literal / `color-mix()` / nearest colour is forbidden, so the background stays transparent. Recorded as BLOCKED_INPUT in §6, not as "Figma has no hover" | confirmed (Q-21) |
| 238:2277 · State=Hover, Size=Small, Icon=Off · 91×48 | details read | `:hover` | root background | adds `bg-[#2222220d]` to 238:2273 and nothing else | none | no rule (Q-21) | confirmed (Q-21) |
| 238:2279 · State=Pressed, Size=Full Width, Icon=Off · 489×47 | details read | `:active` | root background | adds `bg-[#2222220d]` to 238:2271; the specimen is drawn `w-489px` instead of `w-520px`, the same sheet artefact Q-14 settled for primary and revision 3 for secondary — the width does not change on press | none | no rule (Q-21 for the wash, Q-14 for the width) | confirmed (Q-21, Q-14) |
| 238:2281 · State=Pressed, Size=Small, Icon=Off · 91×48 | details read | `:active` | root background | adds `bg-[#2222220d]` to 238:2273 and nothing else | none | no rule (Q-21) | confirmed (Q-21) |
| 238:2294 · State=Focus, Size=Full Width, Icon=Off · 520×47 | details read | `:focus-visible` | root border width | the **only** change is the border: `border` (1px) → `border-[2.5px]`, same `#222222` colour, same `rounded-8px`, same `py-14px w-520px`, same label, no background. There is **no wrapper `div`, no `p-4px` band and no `#D3D3D3` inner border** — a completely different construction from the primary / secondary Focus variants | none | `.ds-button--tertiary.ds-button--l:focus-visible` → `outline: none` (the thicker dark border *is* Figma's indicator) + `border-width: calc(var(--spacing) * 0.625)`. `box-sizing: border-box` plus the explicit 47px height keep the outer box at 520×47 | confirmed (Q-24, Q-26) |
| 238:2283 · State=Focus, Size=Small, Icon=Off · 91×48 | details read | `:focus-visible` | root background | keeps `border` at 1px and instead adds `bg-[#2222220d]` with `px-24px py-16px` — Figma draws focus two different ways per size | none | **no tertiary rule.** The only Figma value here is the unavailable 5% wash, so Q-26 keeps the starter's existing `.ds-button:focus-visible` outline (`2px solid var(--color-primary)`, 2px offset) at `m` / `s` rather than remove a keyboard indicator | confirmed (Q-24, Q-26) |
| 238:2257 · State=Disabled, Size=Full Width, Icon=Off · 520×47 | details read | native `disabled` | root fill + border + label colour | drops `border border-[#222] border-solid` entirely and paints `bg-[#ddd]`; the label becomes `text-white` at 16px; `py-14px rounded-8px w-520px` unchanged | none | `.ds-button--tertiary:disabled` joins the existing muted-fill selector list, plus `border-color: transparent` so the 1px box model and the measured height do not move | confirmed (Q-16 colours reused) |
| 246:6117 · State=Disabled, Size=Full Width, Icon=Off · 520×47 (the set's duplicate) | details read | native `disabled` | — | byte-identical to 238:2257 apart from its node ids (`246:6117` root, `246:6118` label): same `bg-[#ddd]`, no border, white 16px label, same geometry | none | the same rule; the duplicate needs no separate handling and no second story | confirmed (facts) |
| 238:2307 · State=Disabled, Size=Small, Icon=Off · 91×48 | details read | native `disabled` | root fill + border | the tertiary root is reduced to a bare `flex items-start` wrapper with no border, no radius and no fill; its only child is the pasted `Secondary Buttons` instance `238:2308`, which the generated code identifies as node `238:2229` of set `238:2188` — `bg-[#ddd] px-24px py-16px rounded-8px`, white 13px label, no border | none | styled from 238:2257 / 246:6117 per Q-23: `.ds-button--tertiary:disabled` at `m` / `s` produces the same `#DDDDDD` fill, white 13px label, transparent border and 48px box. No nested `<Button>` is rendered (§4) | confirmed (Q-23) |
| 238:2259 · State=Loading, Size=Full Width, Icon=Off · 520×47 | details read | persistent state → the existing `isLoading` prop (Q-13) | root fill + border + content swap | drops the border, paints `bg-[#ddd]`, keeps `py-14px rounded-8px w-520px`, and replaces the label with an `ellipses` frame `h-19px py-6px` holding the 36×8 SVG centred at 242,14 in the 520px box | yes — `ellipses` | `.ds-button--tertiary[aria-busy="true"]` joins the same muted-fill selector list as `:disabled`, plus `border-color: transparent`; the existing `<svg class="ds-button__spinner">` is reused unchanged, with the primary dot roles (`--color-indicator-muted` dim, `--color-on-surface-muted` bright) because the fill underneath is the same `#DDDDDD` | confirmed (Q-13) |
| 238:2265 · State=Loading, Size=Small, Icon=Off · 84×47 | details read | persistent state → `isLoading` | root fill + border + content swap | drops the border, paints `bg-[#ddd] h-[47px] px-[24px] py-[16px]`, and holds an `ellipses` frame `h-12px` whose inner 36×8 box carries the same three circles (r=4 at cx 4 / 18 / 32, cy 4) centred at 24,17.5 | yes — `ellipses` | the same rule. The box is 84px wide because the dots are narrower than the word "Button" — the size still hugs its content. Figma draws this specimen 47px tall while tertiary's Default Small (238:2273) is 48px: per the Q-14 precedent a specimen measurement difference is not a state change, so the shared `calc(var(--spacing) * 12)` = 48px stands and the box does not resize when loading starts | confirmed (Q-13, Q-14 precedent) |

[rev 3] Variant axes of set `238:2188` (revision 3): `State` = Default / Hover / Pressed / Focus / Disabled /
Loading, `Size` = Full Width / Small, `Icon` = Off / On. **All 18 combinations that exist in the set were
read with details**; `Icon=On` exists only at `Size=Full Width`, so there is no Small + icon specimen.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2189 · State=Default, Size=Full Width, Icon=Off · 520×47 | details read (base variant code) | — (base) | root + label | root: `flex items-center justify-center`, `py-14px`, `rounded-8px`, `bg-#222222`, width fills the container (520 in the sheet); label "Button" 16px / 590 / `#FFFFFF` / `leading-normal` / tracking 0 / nowrap | none | `.ds-button--secondary.ds-button--l` | confirmed |
| 238:2223 · State=Default, Size=Small, Icon=Off · 91×48 | details read | — (base) | root + label | root: `bg-#222222`, `px-24px py-16px`, `rounded-8px`, hugs its content; label 13px / 590 / `#FFFFFF` | none | `.ds-button--secondary.ds-button--m`, `.ds-button--secondary.ds-button--s` | confirmed |
| 238:2203 · State=Default, Size=Full Width, Icon=On · 520×47 | details read | — (base) | root + icon + label | adds `gap-4px` and a 16×16 `Camera alt` layer (238:2204) before the label; root and label identical to 238:2189 | yes — `Camera alt` 16×16 | `.ds-button--secondary.ds-button--hasicon` gap + `<svg class="ds-button__icon">` | confirmed (Q-18) |
| 238:2191 · State=Hover, Size=Full Width, Icon=Off · 520×47 | details read | `:hover` | — | **no difference of any kind** from 238:2189 — identical class list | none | no rule: Figma defines no hover visual | confirmed (facts) |
| 238:2209 · State=Hover, Size=Full Width, Icon=On · 520×47 | details read | `:hover` | — | no difference from 238:2203 (same `gap-4px`, same camera, same fill) | yes | no rule | confirmed (facts) |
| 238:2225 · State=Hover, Size=Small, Icon=Off · 91×48 | details read | `:hover` | — | no difference from 238:2223 | none | no rule | confirmed (facts) |
| 238:2193 · State=Pressed, Size=Full Width, Icon=Off · 488×47 | details read | `:active` | — | same classes as 238:2189 except the sheet's specimen width `w-488px`; per Q-14 a specimen width is not a state change | none | no rule: Figma defines no pressed visual | confirmed (Q-14) |
| 238:2215 · State=Pressed, Size=Full Width, Icon=On · 488×47 | details read | `:active` | — | same as 238:2203 plus the `w-488px` specimen width | yes | no rule | confirmed (Q-14) |
| 238:2227 · State=Pressed, Size=Small, Icon=Off · 91×48 | details read | `:active` | — | no difference from 238:2223 | none | no rule | confirmed (facts) |
| 238:2237 · State=Focus, Size=Full Width, Icon=Off · 528×55 | details read | `:focus-visible` | ring around the root | outer root `bg-#222222 p-4px rounded-12px`; inner `button` 238:2238 at 520×47 `bg-#222222 border-2 #D3D3D3 rounded-8px py-14px`; label unchanged. Net effect: a 2px light border inside the unchanged box + a 4px dark band outside it | none | `.ds-button--secondary:focus-visible` → `box-shadow: inset 0 0 0 2px var(--color-border-focus)` + `outline: 4px solid var(--color-focus-ring)`, shared with primary, no layout change | confirmed (Q-15) |
| 238:2240 · State=Focus, Size=Full Width, Icon=On · 528×55 | details read | `:focus-visible` | ring around the root | same construction as 238:2237; the inner `button` 238:2241 keeps `gap-4px` and the 16×16 camera 238:2242 | yes | same rule | confirmed (Q-15, Q-18) |
| 238:2253 · State=Focus, Size=Small, Icon=Off · 99×56 | details read | `:focus-visible` | ring around the root | outer `bg-#222222 p-4px rounded-12px`; inner `button` 238:2254 at 91×48 `bg-#222222 border-2 #D3D3D3 rounded-8px px-24px py-16px`; label 13px white | none | same rule (size-independent) | confirmed (Q-15) |
| 238:2195 · State=Disabled, Size=Full Width, Icon=Off · 488×47 | details read | native `disabled` | root fill | `bg-#DDDDDD` instead of `#222222`; otherwise the geometry of 238:2189 (`py-14px rounded-8px`; the specimen is drawn 488px wide, which Q-14 already ruled a sheet artefact); label stays `#FFFFFF` 16px | none | `.ds-button--secondary:disabled` | confirmed (Q-16) |
| 238:2221 · State=Disabled, Size=Full Width, Icon=On · 488×47 | details read | native `disabled` | root fill + icon | `bg-#DDDDDD w-488px`, white 16px label — and the read output contains **no** `Camera alt` layer, so Figma does not draw the icon in this state | no (hidden by the source) | the icon is not rendered while `disabled` | confirmed (Q-20) |
| 238:2229 · State=Disabled, Size=Small, Icon=Off · 91×48 | details read | native `disabled` | root fill | `bg-#DDDDDD`, `px-24px py-16px`, label `#FFFFFF` 13px | none | same rule | confirmed (Q-16) |
| 238:2197 · State=Loading, Size=Full Width, Icon=Off · 520×47 | details read | persistent state → `isLoading` (Q-13) | content swap only | the root **keeps** `bg-#222222` (primary's Loading used `#DDDDDD`); the label is replaced by an `ellipses` frame `h-19px py-6px` holding the 36×8 SVG, centred (asset position 242,14 in a 520px box) | yes — `ellipses` | `.ds-button--secondary[aria-busy="true"]` + the existing `<svg class="ds-button__spinner">` | confirmed (Q-13) |
| 238:2247 · State=Loading, Size=Full Width, Icon=On · 520×47 | details read | persistent state → `isLoading` | content swap | identical to 238:2197: the dots replace the icon **and** the label, root still `bg-#222222` | yes — `ellipses` only | same rule; the camera is not rendered while `isLoading` | confirmed (Q-20) |
| 238:2231 · State=Loading, Size=Small, Icon=Off · 84×48 | details read | persistent state → `isLoading` | content swap | root `bg-#222222`, `px-24px py-16px`; `ellipses` frame `h-16px` with the same 36×8 SVG centred (position 24,16 in an 84px box). The box is 84px wide instead of 91px because the dots are narrower than the word "Button" — the size still hugs its content | yes — `ellipses` | same rule | confirmed (Q-13) |

[rev 2] Set `238:2153` "Primary Buttons" — delivered by revision 2 and unchanged by this revision. Its axes
are `State` = Default / Hover / Pressed / Focus / Loading / Disabled, `Size` = Full Width / Small, `Icon` =
Off. **All 12 combinations were read; `Icon` has only the value `Off` in that set**, so it has no icon
visuals and revision 2 left `hasIcon` untouched.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2164 · State=Default, Size=Full Width, Icon=Off · 520×47 | details read (base variant code) | — (base) | root + label | root: `flex items-center justify-center`, `py-14px`, `rounded-8px`, width fills the container (520 in the sheet); `background-image: var(--gradient-primary-buttons-5)`; label "Button" 16px / 590 / `#FFFFFF` / line-height normal / tracking 0 / nowrap | none | `.ds-button--primary.ds-button--l` | confirmed |
| 238:2166 · State=Default, Size=Small, Icon=Off · 91×48 | details read | — (base) | root + label | root: `px-24px py-16px`, `rounded-8px`, hugs its content; `background-image: var(--gradient-primary-buttons-6)`; label 13px / 590 / `#FFFFFF` | none | `.ds-button--primary.ds-button--m`, `.ds-button--primary.ds-button--s` | confirmed |
| 238:2154 · State=Hover, Size=Full Width, Icon=Off · 520×47 | details read | `:hover` | root fill | only the fill: `var(--gradient-primary-buttons-1)`; geometry and label identical to 238:2164 | none | `.ds-button--primary.ds-button--l:hover:not(:disabled)` | confirmed |
| 238:2156 · State=Hover, Size=Small, Icon=Off · 91×48 | details read | `:hover` | root fill | only the fill: `var(--gradient-primary-buttons-2)` | none | `.ds-button--primary.ds-button--m:hover`, `…--s:hover` | confirmed |
| 238:2160 · State=Pressed, Size=Full Width, Icon=Off · 488×47 | details read | `:active` | root fill | only the fill: `var(--gradient-primary-buttons-3)`. The sheet draws this specimen 488px wide instead of 520px; per Q-14 the width does **not** change on press. The token itself carries Figma's own extra solid `rgb(235,76,96)` layer above the radial image, used exactly as generated | none | `.ds-button--primary.ds-button--l:active:not(:disabled)` | confirmed (Q-14) |
| 238:2162 · State=Pressed, Size=Small, Icon=Off · 91×48 | details read | `:active` | root fill | only the fill: `var(--gradient-primary-buttons-4)` (same solid top layer as -3) | none | `.ds-button--primary.ds-button--m:active`, `…--s:active` | confirmed (Q-14) |
| 238:2180 · State=Focus, Size=Full Width, Icon=Off · 528×55 | details read | `:focus-visible` | ring around the root | outer root `bg-#222222`, `p-4px`, `rounded-12px`; inner Button 520×47 `border-2 #D3D3D3`, `rounded-8px`, fill `var(--gradient-primary-buttons-5)`, label unchanged. Net effect: 2px light border inside the unchanged box + 4px dark band outside it | none | `.ds-button--primary:focus-visible` → `box-shadow: inset 0 0 0 2px var(--color-border-focus)` + `outline: 4px solid var(--color-focus-ring)` (no layout change) | confirmed (Q-15) |
| 238:2183 · State=Focus, Size=Small, Icon=Off · 99×56 | details read | `:focus-visible` | ring around the root | same structure: outer `bg-#222222 p-4px rounded-12px`, inner 91×48 `border-2 #D3D3D3 rounded-8px`, fill `var(--gradient-primary-buttons-6)`, label 13px white | none | same rule as above (size-independent) | confirmed (Q-15) |
| 238:2186 · State=Disabled, Size=Full Width, Icon=Off · 520×47 | details read | native `disabled` | root fill + label colour | no gradient: `background-color: #DDDDDD`; geometry identical to 238:2164; label stays `#FFFFFF` 16px | none | `.ds-button.ds-button--primary:disabled` | confirmed (Q-16) |
| 238:2158 · State=Disabled, Size=Small, Icon=Off · 91×48 | details read | native `disabled` | root fill + label colour | `background-color: #DDDDDD`, `px-24 py-16`, label `#FFFFFF` 13px | none | same rule | confirmed (Q-16) |
| 238:2168 · State=Loading, Size=Full Width, Icon=Off · 520×47 | details read | persistent state → `isLoading` prop (Q-13) | root fill + content swap | `background-color: #DDDDDD`; the label is replaced by an `ellipses` frame `h-19px py-6px` holding a 36×8 SVG, centred (asset position 242,14 in a 520px box = centred) | yes — the `ellipses` SVG | `.ds-button--primary[aria-busy="true"]` + `<svg class="ds-button__spinner">` | confirmed (Q-11, Q-13) |
| 238:2174 · State=Loading, Size=Small, Icon=Off · 84×48 | details read | persistent state → `isLoading` prop | root fill + content swap | `background-color: #DDDDDD`, `px-24 py-16`; `ellipses` frame `h-16px` holding the same 36×8 SVG, centred (position 24,16 in an 84px box = centred). The box is 84px wide here instead of 91px because the dots are narrower than the word "Button" — the size still hugs its content | yes — the same SVG | same rule | confirmed (Q-11, Q-13) |

- Focus 링이 감싸는 정확한 범위와 근거: the root of this button only, in both sets. Evidence: the Focus
  variants add exactly 4px on every side (primary 520→528, 47→55 and 91→99, 48→56; secondary 238:2237 /
  238:2240 measure 528×55 and 238:2253 measures 99×56) via `p-4px` on a wrapper whose radius is 12px = the
  button's 8px + 4px, and the 2px `#D3D3D3` border is drawn inside the button's own box. Nothing in either
  set groups two buttons, so no shared/split ring exists. In `secondary` the outer band is `#222222`, the
  same value as the button fill, so only the inner light border is visible on screen; the measured geometry
  is implemented anyway.
- [rev 4] Focus 링이 감싸는 정확한 범위와 근거 (set `238:2256`): the root of this button only, and it is
  **not** a ring at all at `Size=Full Width` — Figma thickens the button's own border from 1px to 2.5px
  (`238:2294`: `border-[2.5px]`, colour unchanged) with no wrapper, no `p-4px` band and no `#D3D3D3` inner
  border, so the outer box stays 520×47 and nothing is drawn outside the button. Evidence that no wrapper
  exists: the Focus variant's root is the same `div` as Default's, carrying one extra class, while the primary
  / secondary Focus variants add a separate `bg-[#222] p-[4px] rounded-[12px]` parent measuring 528×55 /
  99×56. At `Size=Small` (`238:2283`) Figma thickens nothing and paints only the 5% wash, which Q-21 leaves
  out, so Q-26 keeps the starter's existing outline there. Nothing in this set groups two buttons, so no
  shared/split ring exists.
- Figma에 실제로 없는 상태·조합: (1) `Icon=On` exists only at `Size=Full Width` in set `238:2188` — there is
  no Small + icon specimen, so drawing the same 16×16 icon with the same 4px gap at `size="m"` / `"s"` is an
  AI extrapolation the student confirmed in chat (Q-19), not a measured fact. (2) Hover and Pressed carry no
  visual difference from Default in any of the six read variants, so no `:hover` / `:active` rule is written
  for `secondary` and none is invented. (3) The Disabled and Loading variants with `Icon=On` (238:2221,
  238:2247) do not draw the camera at all, and Q-20 keeps that behaviour. (4) Set `238:2153` has no `Icon`
  value other than `Off`, so `primary` still has no icon visual and `hasIcon` stays class-only there.
  (5) Neither set carries motion/animation data: the three dots are a static SVG, so no animation is added.
- [rev 4] Figma에 실제로 없는 상태·조합 (set `238:2256`) and what is deliberately not built:
  (1) **All five `Icon=On` variants are out of scope** (`238:2285`, `238:2288`, `238:2291`, `238:2296`,
  `238:2299`) because their asset is a cropped raster PNG, not vector geometry, and `my-assets/icons/` is
  empty — Q-22. `scope_nodes` in the header lists the 13 remaining variants, so the checks skip the icon.
  `hasIcon` with `variant="tertiary"` therefore keeps today's behaviour: the class is added and nothing is
  drawn, exactly as for `primary` and `outline`.
  (2) **No `:hover` and no `:active` rule exists for tertiary**, and this is *not* because Figma draws no
  difference — it does draw `#2222220D` on all four Hover / Pressed variants. It is because the palette cannot
  express that 5% alpha (Q-21). Recorded as BLOCKED_INPUT so it is not mistaken for a settled "no hover".
  (3) **No focus rule at `size="m"` / `"s"`**: Figma's only Small-focus value is the same unavailable wash
  (`238:2283`), so the starter's existing pink outline stays there (Q-26) instead of an invented visual or a
  removed indicator.
  (4) Set `238:2256` has no `State=Disabled, Size=Small` root of its own — that cell holds a pasted Secondary
  Buttons instance (`238:2307` → `238:2229`), so the small disabled values are taken from the two Full Width
  disabled specimens (Q-23).
  (5) No motion/animation data in this set either: the three dots are a static SVG, so no animation is added.
  (6) The Loading Small specimen `238:2265` is drawn 47px tall while Default Small `238:2273` is 48px; the
  shared 48px height stands (Q-14 precedent), so this 1px specimen difference is knowingly not reproduced.
- [rev 4] 미조회/실패/잘린 응답과 필요한 추가 조회: 18 of 18 variants of `238:2256` were read with details
  and no response was truncated, as were 12 of 12 of `238:2153` (rev 2) and 18 of 18 of `238:2188` (rev 3).
  **One failed read, recorded:** `Read failed: asset imgIcons: not an SVG
  response` — the `icons` layer of the five `Icon=On` variants is the raster
  `…a652064d47e2d671bb79d9712e1c9831d43e3a67.png`, which cannot be copied as geometry; those variants are out
  of scope (Q-22), so nothing depends on it. Additional reads needed later, if the student wants them: the
  icon as an SVG exported into `my-assets/icons/`, and a Figma "Shade 02 - 5%" variable that carries its own
  5% opacity so a re-import with `--fresh` can produce a `surface-hover` role. Still outstanding and
  deliberately out of this revision: node `238:2309` (sent on 2026-12-12, never read by the hook) and the
  `Links` instances `238:2855`–`238:2862`, excluded by Q-01.

## 6. 색·alpha·디자인 토큰 대응

[rev 4] Set `238:2256` — `variant="tertiary"`. Every value below is opaque (alpha 1) **except** the
`#2222220D` hover / pressed / focus-small wash, which is Shade 02 at 5% alpha and is the one blocked row. The
set has no gradient, so no gradient token is used.

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| root border · every enabled state (238:2271, 238:2273, 238:2275, 238:2277, 238:2279, 238:2281, 238:2283, 238:2294) | Shade 02 `#222222`, alpha 1, `border border-[#222] border-solid` = 1px; 238:2294 raises it to `border-[2.5px]` | `--color-shade-02` | `--color-border-emphasis` (new, tokens.md rev 4) | `border-color: var(--color-border-emphasis)` on `.ds-button--tertiary`, the base rule supplying `var(--border-width-thin) solid`; the `l` focus rule raises the width to `calc(var(--spacing) * 0.625)` | match: value and role — the outline the transparent button is drawn with. Resolved against the three same-value roles: `text` is body ink, `secondary` is the secondary button's interactive fill, `focus-ring` is the 4px band outside a focused primary / secondary button | confirmed (Q-25) |
| label text · every enabled state (238:2272 and its equivalents) | Shade 02 `#222222`, alpha 1, `text-[#222]` | `--color-shade-02` | `--color-text` (rev 1) | `color: var(--color-text)`, unchanged from the starter rule | match: value and role — body ink on a transparent button, so the page or surface tone shows through behind it. Not `secondary` (a fill) and not `border-emphasis` (a line) | confirmed |
| root background · Default / Focus-Full-Width (238:2271, 238:2273, 238:2294) | **none** — the Figma root carries no background class at all, so the fill is transparent and the parent canvas shows through | — | none — no token; the `transparent` keyword the starter already uses for `outline` and `tertiary` | `background: transparent`, unchanged from the starter rule | match: Figma paints no fill in these states | — |
| root background · Hover (238:2275, 238:2277), Pressed (238:2279, 238:2281), Focus-Small (238:2283) | `#2222220D` = Shade 02 at **5% alpha**, `bg-[#2222220d]`; the Figma variable behind it is "Shade 02 - 5%" | `--color-shade-02-5` — **but its imported value is solid `#222222`**; the variable read did not carry the alpha, and the rev-4 re-import of `238:2256` reported Added none / Changed none / Kept 20 | none — no role exists and none is proposed | **not written**: no `:hover` / `:active` rule and no `m` / `s` focus rule, so the background stays transparent | **no match possible** | BLOCKED_INPUT, resolved by Q-21: leave it out for now. A component may not write a colour literal, `color-mix()` or a nearest colour, and binding a role to `shade-02-5` would paint solid `#222222`. It needs the student to set 5% opacity on the Figma variable itself, then `pnpm ds:figma --fresh` and a `surface-hover` role in a new token revision |
| root fill · Disabled (238:2257, 246:6117, and the pasted instance in 238:2307) and Loading (238:2259, 238:2265) | Neutral 03 `#DDDDDD`, alpha 1, `bg-[#ddd]` | `--color-neutral-03` | `--color-surface-muted` (rev 2) | `background-color: var(--color-surface-muted)` by adding `.ds-button--tertiary:disabled` and `.ds-button--tertiary[aria-busy="true"]` to the existing shared selector | match: same value and same role as primary's Disabled / Loading and secondary's Disabled | — |
| root border · Disabled and Loading (238:2257, 246:6117, 238:2259, 238:2265, 238:2307) | the `border border-[#222] border-solid` classes are **absent** from every one of those variants | — | none — the outline is not drawn | `border-color: transparent`; the 1px width is kept so the box model and the measured height do not move | match: Figma draws no outline in these two states | — |
| label · Disabled (238:2258, 246:6118) and the small disabled label (238:2230 inside 238:2307) | Shade 01 `#FFFFFF`, alpha 1, `text-white` | `--color-shade-01` | `--color-on-surface-muted` (rev 2) | `color: var(--color-on-surface-muted)` from the same shared selector | match; contrast 1.36:1 on `#DDDDDD` is the warning already accepted in Q-16 and is kept exactly as Figma draws it | confirmed (Q-16 reused) |
| loading dots · bright, circles 2 and 3 | `fill="white"` = Shade 01 `#FFFFFF`, alpha 1 | `--color-shade-01` | `--color-on-surface-muted` (rev 2) — the same role primary uses, because tertiary's Loading fill is the same `#DDDDDD` | the existing `.ds-button__spinner-dot { fill: var(--color-on-surface-muted) }`; the `secondary`-only override does not match a tertiary root, so no new rule is needed | match: the value is the same and the role follows the fill underneath | — |
| loading dot · dim, circle 1 | Neutral 02 `#EBEBEB`, alpha 1 | `--color-neutral-02` | `--color-indicator-muted` (rev 2) | the existing `.ds-button__spinner-dot--muted { fill: var(--color-indicator-muted) }` | match, unchanged from primary | — |
| focus · Full Width (238:2294) | the border colour is unchanged (`border-[#222]`); only the width goes 1px → 2.5px. **No `#D3D3D3` inner border and no `#222222` outer band appear anywhere in this set** | — | `--color-border-emphasis` supplies the colour; no new colour role is needed | `outline: none` plus `border-width: calc(var(--spacing) * 0.625)` on `.ds-button--tertiary.ds-button--l:focus-visible` only | match: `--color-border-focus` and `--color-focus-ring` are deliberately **not** used here, because Figma draws neither in this set — reusing them would invent a two-part ring this variant does not have | confirmed (Q-24, Q-26) |
| focus · Small (238:2283) | only the blocked `#2222220D` wash; the border stays 1px `#222222` | — | none available | no tertiary rule, so the starter's `.ds-button:focus-visible` (`outline: 2px solid var(--color-primary)`, `outline-offset: 2px`) still applies at `m` / `s` | **not in Figma** — knowingly kept per Q-26: removing the only focus indicator would be an accessibility regression, and inventing a dark ring for `m` / `s` is not allowed either | confirmed (Q-26) |
| corner radius | `rounded-[8px]` on every variant that has its own root | — | `--radius-md` (layout, 8px) | `border-radius: var(--radius-md)` from the base rule, unchanged | match | — |
| padding · Full Width / Small | `py-[14px]` with no horizontal padding / `px-[24px] py-[16px]` | — | `--spacing` (4px) | `padding: calc(var(--spacing) * 3.5) 0` / `padding: calc(var(--spacing) * 4) calc(var(--spacing) * 6)` — the existing shared selectors with `.ds-button--tertiary` added | match — identical to primary and secondary, so no computed style of theirs changes | — |
| height · Full Width / Small | measured 47px / 48px (Loading Small 238:2265 is drawn 47px — see §5 item 6) | — | `--spacing` | `height: calc(var(--spacing) * 11.75)` / `calc(var(--spacing) * 12)` — the existing shared selectors | match; with `box-sizing: border-box` the outer box stays 47px whether the border is 1px or 2.5px | — |
| width · Full Width | `w-[520px]` in the sheet, `w-[489px]` on the two Pressed specimens | — | none | `width: 100%` from the existing shared `--l` selector | match; the Pressed width is a sheet artefact per Q-14, so the width never changes on press | confirmed (Q-14 reused) |
| label type · Full Width / Small | Body Copy/16pt Semibold and Body Copy/13pt Semibold (SF Pro, 590, lineHeight 100, tracking 0) — the same two text styles the other two sets use | — | `--font-type-body-copy-16pt-semibold`, `--text-type-…`, `--font-weight-type-…`, `--tracking-type-…` and the four `…-13pt-semibold` tokens | the existing shared selectors with `.ds-button--tertiary` added | match | — |
| label line-height | Figma's generated class is `leading-[normal]` | — | none — the kit's `--leading-normal` is 1.5, which would give a 24px line box and a 52px button | `line-height: normal` from the existing shared selector | match with the source class; `--leading-normal` is deliberately not used, the same reasoning as primary and secondary | — |

[rev 3] Set `238:2188` — `variant="secondary"`. Every value below is opaque (alpha 1); the set has no
gradient, so no gradient token is used.

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| root fill · every enabled state (238:2189, 238:2191, 238:2193, 238:2197, 238:2203, 238:2209, 238:2215, 238:2223, 238:2225, 238:2227, 238:2231, 238:2247 and the inner `button` 238:2238 / 238:2241 / 238:2254) | Shade 02 `#222222`, alpha 1, flat | `--color-shade-02` | `--color-secondary` (new, tokens.md rev 3) | `background-color: var(--color-secondary)` | match: value and role (the interactive dark fill) | resolved — `text` and `focus-ring` hold the same value but are body ink and a ring |
| label text · every state | Shade 01 `#FFFFFF`, alpha 1 | `--color-shade-01` | `--color-on-secondary` (new) | `color: var(--color-on-secondary)` | match: value and role; contrast 15.91:1 on `#222222` (pass) | — |
| `Camera alt` icon · both paths (238:2204, 238:2210, 238:2216, 238:2242) | `fill="white"` = Shade 01 `#FFFFFF`, alpha 1, no stroke | `--color-shade-01` | `--color-on-secondary` | `.ds-button__icon { fill: var(--color-on-secondary) }`; the SVG keeps its exact 16×16 viewBox, clip path and both `d` values | match. The icon is monochrome, but `currentColor` is not used, so its own fill stays explicit and cannot leak from a parent colour | confirmed (Q-18) |
| root fill · Disabled (238:2195, 238:2221, 238:2229) | Neutral 03 `#DDDDDD`, alpha 1 | `--color-neutral-03` | `--color-surface-muted` (rev 2) | `background-color: var(--color-surface-muted)` | match: same value and same role as primary's Disabled | — |
| label · Disabled (238:2196, 238:2222, 238:2230) | Shade 01 `#FFFFFF`, alpha 1 | `--color-shade-01` | `--color-on-surface-muted` (rev 2) | `color: var(--color-on-surface-muted)` | match; contrast 1.36:1 on `#DDDDDD` is reported as a warning and kept as Figma draws it | confirmed (Q-16) |
| loading dots · bright, circles 2 and 3 on the dark fill | `fill="white"` = Shade 01 `#FFFFFF` | `--color-shade-01` | `--color-on-secondary` here, `--color-on-surface-muted` in primary where the fill is `#DDDDDD` | `.ds-button--secondary .ds-button__spinner-dot { fill: var(--color-on-secondary) }`; the primary rule keeps its own role | match: the value is the same, the role follows the fill underneath | confirmed (Q-17) |
| loading dot · dim, circle 1 | Neutral 02 `#EBEBEB`, alpha 1 | `--color-neutral-02` | `--color-indicator-muted` (rev 2) | `fill: var(--color-indicator-muted)` | match, unchanged from primary | — |
| focus inner border (238:2238 / 238:2241 / 238:2254) | Neutral 04 `#D3D3D3`, alpha 1, 2px solid | `--color-neutral-04` | `--color-border-focus` (rev 2) | `box-shadow: inset 0 0 0 var(--border-width-thick) var(--color-border-focus)` | match | — |
| focus outer band (root of 238:2237 / 238:2240 / 238:2253) | Shade 02 `#222222`, alpha 1, 4px | `--color-shade-02` | `--color-focus-ring` (rev 2) | `outline: var(--spacing) solid var(--color-focus-ring); outline-offset: 0` | match: the same ring role as primary. Here the ring value equals the fill value, which is exactly what Figma draws | — |
| corner radius | `rounded-[8px]` on every variant | — | `--radius-md` (layout, 8px) | `border-radius: var(--radius-md)` | match | — |
| padding · Full Width / Small | `py-[14px]` with no horizontal padding / `px-[24px] py-[16px]` | — | `--spacing` (4px) | `padding: calc(var(--spacing) * 3.5) 0` / `padding: calc(var(--spacing) * 4) calc(var(--spacing) * 6)` | match — identical to primary, and 14px is expressed through the spacing token instead of a literal | — |
| height · Full Width / Small | measured 47px / 48px | — | `--spacing` | `height: calc(var(--spacing) * 11.75)` / `calc(var(--spacing) * 12)` | match — identical to primary; the explicit height keeps 47/48 when the label is swapped for the 8px dots | — |
| icon gap · Icon=On | `gap-[4px]` (238:2203, 238:2209, 238:2215, 238:2241) | — | `--spacing` | `.ds-button--secondary.ds-button--hasicon { gap: var(--spacing) }`, overriding the base rule's 8px gap | match | confirmed (Q-18) |
| icon box · Icon=On | `size-[16px]` on the `Camera alt` frame | — | `--spacing` | `width` / `height: calc(var(--spacing) * 4)` on `.ds-button__icon` | match | confirmed (Q-18, Q-19) |
| label type · Full Width / Small | Body Copy/16pt Semibold and Body Copy/13pt Semibold (SF Pro, 590, lineHeight 100, tracking 0) | — | `--font-type-body-copy-16pt-semibold`, `--text-type-…`, `--font-weight-type-…`, `--tracking-type-…` and the four `…-13pt-semibold` tokens | the tokens referenced directly, identical to primary | match | — |
| label line-height | Figma's generated class is `leading-[normal]` | — | none — the kit's `--leading-normal` is 1.5, which would give a 24px line box and a 52px button | `line-height: normal` | match with the source class; `--leading-normal` is deliberately not used, same reasoning as primary | — |

[rev 2] Set `238:2153` — `variant="primary"`, applied and verified; unchanged by this revision.

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| root fill · Default · Full Width (238:2164) | Gradient 03 style; kit-extracted radial stops `rgba(211,55,83,1)` → `rgba(209,54,96,1)` → `rgba(199,45,101,1)`, alpha 1 | none (gradient token) | `--gradient-primary-buttons-5` | `background-image: var(--gradient-primary-buttons-5)` | match (kit-generated from this node) | — |
| root fill · Default · Small (238:2166) | same stops, 91×48 transform | none | `--gradient-primary-buttons-6` | `background-image: var(--gradient-primary-buttons-6)` | match | — |
| root fill · Hover (238:2154 / 238:2156) | stops `rgba(199,45,101,1)` → `rgba(210,55,96,1)` → `rgba(210,55,85,1)`, alpha 1 | none | `--gradient-primary-buttons-1` (Full Width), `-2` (Small) | `background-image: var(…)` | match | — |
| root fill · Pressed (238:2160 / 238:2162) | Figma's own top layer `linear-gradient(90deg, rgb(235,76,96) 0%, rgb(235,76,96) 100%)` over the radial image | none | `--gradient-primary-buttons-3` (Full Width), `-4` (Small) | `background-image: var(…)` | match — used exactly as generated, no literal colour written | — |
| root fill · Focus inner Button (238:2181 / 238:2184) | same as Default | none | `--gradient-primary-buttons-5` / `-6` | `background-image: var(…)` (the focus rule adds only ring + border) | match | — |
| label text · Default/Hover/Pressed/Focus | Shade 01 `#FFFFFF`, alpha 1 ("base · inner element · text/icon") | `--color-shade-01` | `--color-on-primary` | `color: var(--color-on-primary)` | match: value and role (content on the brand fill) | — |
| root background · Disabled + Loading (238:2186, 238:2158, 238:2168, 238:2174) | Neutral 03 `#DDDDDD`, alpha 1 | `--color-neutral-03` | `--color-surface-muted` (new, tokens.md rev 2) | `background-color: var(--color-surface-muted)` with `background-image: none` | match: value and role (a muted state fill, not a hairline) | resolved — `border` holds the same value but a different role |
| label + bright dots · Disabled/Loading | Shade 01 `#FFFFFF` (238:2187, 238:2159; SVG circles 2 and 3 `fill="white"`) | `--color-shade-01` | `--color-on-surface-muted` (new) | `color: var(--color-on-surface-muted)`; `fill="var(--color-on-surface-muted)"` | match: value and role. Contrast 1.36:1 on `#DDDDDD` is reported as a warning and kept as Figma draws it | resolved (Q-16) |
| focus inner border (238:2181 / 238:2184) | Neutral 04 `#D3D3D3`, alpha 1, 2px solid | `--color-neutral-04` | `--color-border-focus` (new) | `box-shadow: inset 0 0 0 var(--border-width-thick) var(--color-border-focus)` | match: value and role | resolved — no existing role had this value |
| focus outer ring (root of 238:2180 / 238:2183) | Shade 02 `#222222`, alpha 1, 4px band | `--color-shade-02` | `--color-focus-ring` (new) | `outline: var(--spacing) solid var(--color-focus-ring); outline-offset: 0` | match: value and role | resolved — `text` holds the same value but is body ink |
| dim loading dot (SVG circle 1) | Neutral 02 `#EBEBEB`, alpha 1 | `--color-neutral-02` | `--color-indicator-muted` (new) | `fill="var(--color-indicator-muted)"` | match: value and role | resolved — no existing role had this value |
| corner radius | `rounded-[8px]` on every variant | — | `--radius-md` (layout, 8px) | `border-radius: var(--radius-md)` | match | — |
| padding · Full Width | `py-[14px]`, no horizontal padding | — | `--spacing` (4px) | `padding: calc(var(--spacing) * 3.5) 0` | match — 14px is not on the 4px grid, so the exact measured value is expressed through the spacing token instead of a literal | — |
| padding · Small | `px-[24px] py-[16px]` | — | `--spacing` | `padding: calc(var(--spacing) * 4) calc(var(--spacing) * 6)` | match | — |
| height · Full Width / Small | measured 47px / 48px | — | `--spacing` | `height: calc(var(--spacing) * 11.75)` / `calc(var(--spacing) * 12)` | match — an explicit height keeps 47/48 identical when the label is swapped for the 8px dots (Figma does the same with its 19px / 16px `ellipses` frames) | — |
| label type · Full Width | Body Copy/16pt Semibold: SF Pro, 590, 16px, lineHeight 100, tracking 0 | — | `--font-type-body-copy-16pt-semibold`, `--text-type-body-copy-16pt-semibold`, `--font-weight-type-body-copy-16pt-semibold`, `--tracking-type-body-copy-16pt-semibold` | the four tokens referenced directly | match | — |
| label type · Small | Body Copy/13pt Semibold: SF Pro, 590, 13px, tracking 0 (imported by today's `pnpm ds:figma`) | — | the four `…-13pt-semibold` tokens | the four tokens referenced directly | match | — |
| label line-height | Figma's generated class is `leading-[normal]`; measured line box 19px for 16px and 16px for 13px | — | none — the kit's `--leading-normal` is 1.5, which would give 24px and a 52px button | `line-height: normal` | match with the source class; `--leading-normal` is deliberately not used because its value contradicts the measured 47px height | — |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: every fill in both sets belongs to the button itself. The
  only parent-looking background is the Focus wrapper's `#222222` (238:2180 / 238:2183 in primary, 238:2237 /
  238:2240 / 238:2253 in secondary), and it is **not** a page canvas: it is clipped to a 4px band by `p-4px`
  around the inner Button, so it is the focus ring. All fills are opaque (alpha 1); no transparency needs
  preserving. Storybook keeps its default canvas — no preview background is added, so the dark secondary fill
  and the dark ring are judged against a real page tone.
- 같은 값의 후보가 여러 개일 때 선택 근거: `#222222` → `secondary` when it is the button's own fill,
  `focus-ring` when it is the 4px band outside a focused button, never `text` (body ink); `#FFFFFF` →
  `on-secondary` on the `#222222` fill, `on-surface-muted` on `#DDDDDD`, `on-primary` on the brand gradients
  (the role follows the fill underneath, not the value); `#DDDDDD` → `surface-muted`, not `border`;
  `#D3D3D3` → `border-focus`, not `border`. The five revision-2 roles were accepted in chat (Q-15) and the
  two revision-3 roles as one table (Q-17), each before `pnpm ds:apply-token-plan` ran.
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: revision 3 adds exactly two roles, both used by
  this part only — `secondary` for the enabled fill of every secondary state and `on-secondary` for the
  label, the camera icon and the bright loading dots on it. No existing role could serve: `text` and
  `focus-ring` are ink and a ring, `on-primary` and `on-surface-muted` describe other backgrounds, and a
  near colour is not allowed. No unused role is added and no role is duplicated for the same job; the
  disabled, loading-dim-dot and focus roles of revision 2 are reused unchanged.
- 토큰 생성 경로·검증 계획: `docs/plans/tokens.md` revision 3 → `pnpm ds:apply-token-plan --prepare`
  (contrast table + hashes: content `86c4c6d5…`, `on-secondary` / `secondary` 15.91:1 pass) → chat summary →
  student approval ("Approve revision 3") → `status: approved` → `pnpm ds:apply-token-plan` (done on
  2026-12-12: semantic 21 → 23, `src/tokens/tokens.css` · `.ds/tokens.json` · `.ds/provenance.json` ·
  `.ds/foundation.json` regenerated, 4 contrast warnings reported). Verification of this part:
  `pnpm ds:guard` (G1 forbids primitives and literals in component CSS) plus computed-style checks against
  the values in this table. Environment note: `"SF Pro"` is not installed on this machine, so labels render
  in the `--font-sans` fallback; the family token is used unchanged and no typography plan is made
  (typography defaults stay).
- [rev 4] 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: the tertiary root has **no fill of its own** in any
  enabled state — the generated code carries no background class at all, so what shows through is the parent
  canvas. That is why the 5% wash matters: `#2222220D` is translucent by design and only reads correctly over
  whatever is behind the button. The only parent-looking backgrounds in this set are `bg-[#ddd]` on the
  Disabled and Loading roots, and those belong to the button itself, not to a canvas. No Focus wrapper
  background exists in this set at all (unlike `238:2180` / `238:2237`), so there is no ring band to separate
  from a page tone. Storybook keeps its default canvas: no preview background is added, and the student's
  visual review should judge the transparent button and the 5%-wash gap against a real page tone.
- [rev 4] 같은 값의 후보가 여러 개일 때 선택 근거: `#222222` appears in this set in **two different roles** —
  as the button's own 1px outline (→ the new `border-emphasis`, Q-25) and as the label ink (→ `text`, the
  role the starter already used and the only one of the four same-value roles whose job is body ink). It is
  never `secondary` here, because tertiary has no dark fill, and never `focus-ring`, because this set draws no
  outer band. `#FFFFFF` → `on-surface-muted`, because the only white in this set sits on the `#DDDDDD`
  Disabled / Loading fill. `#DDDDDD` → `surface-muted`, not `border`. `#EBEBEB` → `indicator-muted`.
  `#2222220D` has **no** candidate and gets no role (Q-21).
- [rev 4] 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: exactly one role is added, and
  `docs/plans/tokens.md` revision 4 records it — `border-emphasis` → `shade-02` `#222222`, used by this part
  only, for the tertiary outline in every enabled state and at both focus widths. No existing role could
  serve: the three line roles are all lighter (`border` `#DDDDDD`, `border-strong` `#B0B0B0`, `border-focus`
  `#D3D3D3`) and a near colour is not allowed, while the three same-value roles are body ink, an interactive
  fill and a focus band. No unused role is added, no role is duplicated for the same job, and the disabled,
  loading and muted-label roles of revision 2 are reused unchanged. The 5% wash is **not** given a role: a
  role bound to the solid `shade-02-5` primitive would paint the wrong colour, so it waits for exact Figma
  input instead of being approximated.
- [rev 4] 토큰 생성 경로·검증 계획: `docs/plans/tokens.md` revision 4 → `pnpm ds:apply-token-plan --prepare`
  (contrast table unchanged — `border-emphasis` is a line, not text or a background; palette hash `fd12dcb3…`
  unchanged, content hash `8d697816…`) → chat summary → student approval ("Approve revision 4") →
  `status: approved` → `pnpm ds:apply-token-plan` (done on 2026-12-12: semantic 23 → 24, human 23 → 24,
  `src/tokens/tokens.css` · `.ds/tokens.json` · `.ds/provenance.json` · `.ds/foundation.json` regenerated,
  4 contrast warnings reported, `--color-border-emphasis: var(--color-shade-02)` verified present at
  `src/tokens/tokens.css:34`). Verification of this part: `pnpm ds:guard` (G1 forbids primitives and literals
  in component CSS) plus computed-style checks against the values in this table — in particular
  `borderTopColor` = `rgb(34, 34, 34)` and `borderTopWidth` = `1px` normally / `2.5px` when focused at
  `size="l"`, and `backgroundColor` = `rgba(0, 0, 0, 0)` in every enabled state.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `ellipses` — `imgEllipses`, nodes 238:2168 and 238:2174 (frames 238:2169/238:2170 and 238:2175/238:2176) | SVG copied verbatim from the facts file (Figma asset URL `http://localhost:3845/assets/5c2779ecc0e928af567ec6764dec9d42bd1b7399.svg`): `<svg width="36" height="8" viewBox="0 0 36 8" fill="none">` with `<circle cx="4" cy="4" r="4"/>`, `<circle cx="18" cy="4" r="4"/>`, `<circle cx="32" cy="4" r="4"/>` | 36×8, three r=4 circles at cx 4 / 18 / 32, cy 4; fills `#EBEBEB`, `white`, `white`; no stroke; no rotation; `overflow: visible`, `preserveAspectRatio="none"` on the source | State=Loading only, both sizes | Default, Hover, Pressed, Focus, Disabled (all read, all label-only) | confirmed |
| [rev 3] `Camera alt` — `imgCameraAlt`, nodes 238:2203, 238:2209, 238:2215, 238:2240 (frames 238:2204 / 238:2210 / 238:2216 / 238:2242) | SVG copied verbatim from the facts file (Figma asset URL `http://localhost:3845/assets/19794759a330655706d1f0b8bda70c4370a9762b.svg`): `<svg width="16" height="16" viewBox="0 0 16 16" fill="none">` holding `<g clip-path="url(#clip0_318_1999)">`, an empty `Vector` group, `Vector_2` = the lens path `M8 10.1333C9.17821 10.1333 10.1333 9.17821 10.1333 8C10.1333 6.82179 … Z`, `Vector_3` = the body path `M6 1.33333L4.78 2.66667H2.66667C1.93333 2.66667 … Z`, and `<defs><clipPath id="clip0_318_1999"><rect width="16" height="16"/></clipPath></defs>` | 16×16, viewBox `0 0 16 16`; both paths `fill="white"` → `--color-on-secondary`; no stroke; no rotation; `preserveAspectRatio="none"` and `overflow: visible` on the source | State=Default / Hover / Pressed / Focus with Size=Full Width, Icon=On | every Icon=Off variant; **Disabled Icon=On (238:2221) and Loading Icon=On (238:2247), where Figma does not draw it**; all of set 238:2153, which has no Icon=On value | confirmed (Q-18, Q-19, Q-20) |
| [rev 3] `ellipses` in set 238:2188 — nodes 238:2197, 238:2231, 238:2247 (frames 238:2198/238:2199, 238:2232/238:2233, 238:2248/238:2249) | the same asset URL as the first row (`…5c2779ecc0e928af567ec6764dec9d42bd1b7399.svg`), so the SVG is identical and is not copied twice | 36×8, unchanged | State=Loading, both sizes, Icon=Off and Icon=On | every other secondary state | confirmed |
| [rev 4] `ellipses` in set 238:2256 — node 238:2259 (frames 238:2260/238:2261) | the **same** asset URL as the revision-2 row, `…5c2779ecc0e928af567ec6764dec9d42bd1b7399.svg`, quoted verbatim in the facts file: `<svg width="36" height="8" viewBox="0 0 36 8" fill="none">` with `<circle cx="4" cy="4" r="4" fill="#EBEBEB"/>`, `<circle cx="18" cy="4" r="4" fill="white"/>`, `<circle cx="32" cy="4" r="4" fill="white"/>` | 36×8, three r=4 circles at cx 4 / 18 / 32, cy 4; no stroke; no rotation | State=Loading, Size=Full Width (238:2259) | every other in-scope tertiary state | confirmed — the existing `LoadingDots` SVG in `Button.tsx` is reused byte-for-byte, so no new code |
| [rev 4] `ellipses` in 238:2265 (Loading, Small) — frames 238:2266/238:2267 | a **different** asset URL, `…dbfe0f459f1ec22762c7977187a6d1b8130a9ef8.svg`, quoted verbatim in the facts file: `<svg width="36" height="12" viewBox="0 0 36 12" fill="none">` holding the **same three circles** — `<circle cx="4" cy="4" r="4" fill="#EBEBEB"/>`, `<circle cx="18" cy="4" r="4" fill="white"/>`, `<circle cx="32" cy="4" r="4" fill="white"/>` | the drawn geometry is identical (r=4 at cx 4 / 18 / 32, cy 4); only the exported viewBox is 4px taller, and Figma's own wrapper compensates with `inset-[-50%_0_0_0]` inside an `h-[8px] w-[36px]` box | State=Loading, Size=Small (238:2265) | every other in-scope tertiary state | confirmed — the existing 36×8 `LoadingDots` SVG already draws exactly these circles in exactly this 36×8 box, so it is reused and no second spinner is added |
| [rev 4] `icons` in 238:2285, 238:2288, 238:2291, 238:2296 (frames 245:3539 / 245:3544 / 245:3549 / 245:3554) | **no usable source.** The pre-analysis reports `Read failed: asset imgIcons: not an SVG response`. The facts file gives only a raster: `http://localhost:3845/assets/a652064d47e2d671bb79d9712e1c9831d43e3a67.png`, placed `absolute left-[-26.92%] top-[-26.92%] size-[153.85%]` inside an `overflow-hidden` 24×24 box — a cropped bitmap with no path data, no stroke information and no reliable colour | unknown — a bitmap cannot be measured for stroke or rotation | out of scope: State=Default / Hover / Pressed / Focus with Size=Full Width, Icon=On | every one of the 13 in-scope `Icon=Off` variants | **not built** (Q-22). `my-assets/icons/` holds only its `README.md`, so there is no student SVG to copy, and §4 of the work card forbids drawing one, substituting a similar glyph or putting an SVG string in an `img src`. `hasIcon` with `variant="tertiary"` keeps today's behaviour: the class is added, nothing is drawn |

- The dots asset is **multicolour** (two distinct fills), so `currentColor` is not used and the geometry is
  not flattened: it is inlined as JSX with the exact circles above, each `fill` pointing at its semantic
  token — `--color-indicator-muted` for the dim first dot, and `--color-on-surface-muted` in `primary` /
  `--color-on-secondary` in `secondary` for the two bright ones, because the fill underneath differs. It is
  never loaded through `img src`.
- The camera is monochrome, but `currentColor` is still not used: both paths keep an explicit semantic fill
  so the icon cannot inherit an unintended colour from a parent, and the empty `Vector` group and the
  `clipPath` of Figma's export are kept so the geometry is byte-faithful. It is inlined as JSX, never loaded
  through `img src`.
- No student icon file is needed or used: `my-assets/icons/` holds only its `README.md`, so there is no
  camera glyph to copy and none is invented — the geometry comes from Figma's own export, as Q-18 chose.
- The frames around the assets are layout only: Figma's `h-19px py-6px` (Full Width) and `h-16px` (Small)
  keep the button 47px / 48px tall while the 8px dots replace the 19px / 16px label line box; the plan
  reproduces that with the explicit heights in §6 rather than with wrapper paddings. The `size-[16px]`
  `Camera alt` frame is the icon box, and the 4px separation is the root's `gap-[4px]`.
- No animation is added: neither set carries motion data.
- [rev 4] No new SVG is written for this revision and `Button.tsx` is not touched. The only asset the 13
  in-scope variants use is the loading dots, and both tertiary `ellipses` exports draw exactly the three
  circles the existing `LoadingDots` already carries (r=4 at cx 4 / 18 / 32, cy 4, in a 36×8 box). The
  `238:2265` export's taller `0 0 36 12` viewBox adds no geometry — Figma's own wrapper clips it back to the
  same 36×8 box with `inset-[-50%_0_0_0]` — so reusing the existing SVG is byte-faithful, not a
  substitution. Its fills keep the primary roles because the tertiary Loading fill is the same `#DDDDDD`
  (§6), and the `secondary`-only dot override does not match a tertiary root.
- [rev 4] No animation is added for set `238:2256` either: it carries no motion data, and the three dots stay
  a static SVG exactly as Figma draws them.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `variant` | existing `Button.tsx`; Figma sets 238:2153 and 238:2188 | `"primary"`; allowed `"primary" \| "secondary" \| "outline" \| "tertiary"`, unchanged | class `ds-button--<variant>`; revision 2 restyled `primary`, revision 3 restyles `secondary`; `outline` and `tertiary` are untouched | unchanged | confirmed (Q-02; Q-04 keeps `outline` as it is) |
| `size` | existing API; the `Size` axis of both sets = Full Width / Small | `"m"`; `"l" \| "m" \| "s"`, unchanged | `l` = Full Width (fills its container, 47px, 16px label); `m` and `s` = Small (hug their content, 48px, 13px label) — for `secondary` exactly as for `primary` | unchanged | confirmed (Q-12, reused: that answer maps this part's `Size` axis, not one variant) |
| `hasIcon` | existing API; the `Icon` axis of set 238:2188 = Off / On (Full Width only); set 238:2153 has only Off | `false` | [rev 3] with `variant="secondary"` it renders Figma's 16×16 `Camera alt` SVG before `children` and sets the root gap to 4px. With every other variant it keeps today's behaviour: class `ds-button--hasicon` only, nothing drawn. It is not rendered while `isLoading` or `disabled` | the icon is decorative: `aria-hidden="true"`, `focusable="false"`, no tab stop, no accessible name of its own; hiding it in the disabled / loading states changes nothing for the keyboard | confirmed (Q-18 variant scope, Q-19 small sizes, Q-20 hidden states) |
| `isLoading` (added by revision 2) | Figma Loading variants of both sets: 238:2168 / 238:2174 and 238:2197 / 238:2231 / 238:2247 | `false` | renders the dots instead of `children` and instead of the icon, sets `aria-busy="true"`, applies the state fill — `#DDDDDD` in `primary`, the unchanged `#222222` in `secondary` — and does not call `onClick` | stays focusable (busy ≠ disabled); `primary`'s hover / pressed visuals are suppressed, `secondary` has none; Escape and Tab unaffected | confirmed (Q-13 reused; the secondary fill staying dark is a measured fact) |
| `children` | existing API; the Figma label "Button" | — | the label; hidden while `isLoading` | — | confirmed (Q-02) |
| `onClick` / native button props / `ref` | the existing part spreads `ButtonHTMLAttributes`, defaults `type="button"` and uses `forwardRef` | — | real click and form behaviour, unchanged for every variant | native `disabled`, native Enter / Space activation | confirmed (Q-02) |
| `disabled` (native) | Figma Disabled variants of both sets | — | `#DDDDDD` fill, white label, no icon, `cursor: not-allowed` from the base rule, no callbacks | not focusable, not clickable | confirmed (Q-16 colours, Q-20 icon) |
| hover / pressed / focus visuals | work card §4: pseudo-classes, never state props | — | `primary`: `:hover` / `:active` swap the gradient token, `:focus-visible` paints the two-part ring. `secondary`: **no `:hover` / `:active` rule at all**, because all six read variants are identical to Default; `:focus-visible` paints the same two-part ring | the ring appears for keyboard focus through `:focus-visible` only, on this button's root only | confirmed (Q-15 for the ring colours; the absence of a secondary hover is the read fact recorded in §5) |

No prop is added, renamed or removed by this revision; `ButtonProps` stays exactly as revision 2 left it, so
every existing consumer and story keeps compiling. The only behaviour change to an existing prop is
`hasIcon`, which the student chose in Q-18 and which is scoped to `variant="secondary"`.

[rev 4] No prop is added, renamed or removed by revision 4 either, and **`Button.tsx` is not edited at all**.
`ButtonProps` stays exactly as revision 3 left it, so every consumer and story keeps compiling. What changes
for `variant="tertiary"` is only the CSS behind the existing props:

| prop / 이벤트 | [rev 4] 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `variant="tertiary"` | set `238:2256`; the value already exists in `ButtonVariant` | unchanged | the class `ds-button--tertiary` now produces the read look: transparent fill, 1px `--color-border-emphasis` outline, `--color-text` label, 8px radius, 47px (`l`) / 48px (`m`, `s`) | unchanged: real `<button>`, native Enter / Space, `type="button"` default, `forwardRef` | confirmed (Q-02) |
| `size` with `variant="tertiary"` | the `Size` axis of `238:2256` = Full Width / Small | unchanged: `"l" \| "m" \| "s"`, default `"m"` | `l` = Full Width (fills its container, 47px, `py-14px` and no horizontal padding, 16px label); `m` and `s` = Small (hug their content, 48px, `px-24 py-16`, 13px label) — the same mapping Q-12 settled for this part's `Size` axis, so the answer is reused, not re-asked | unchanged | confirmed (Q-12 reused) |
| `hasIcon` with `variant="tertiary"` | the `Icon` axis exists in the set, but all five `Icon=On` variants are out of scope (Q-22) and their asset is a raster with no geometry | unchanged, default `false` | **unchanged from today**: the class `ds-button--hasicon` is added and nothing is drawn, exactly as for `primary` and `outline`. The `showIcon` condition in `Button.tsx` already restricts drawing to `variant === "secondary"`, so no code change is needed and no icon is invented | unchanged: nothing extra enters the tab order | confirmed (Q-22) |
| `isLoading` with `variant="tertiary"` | 238:2259 / 238:2265 | unchanged, default `false` | renders the existing dots instead of `children`, sets `aria-busy="true"`, paints `--color-surface-muted` and drops the outline to transparent — the same treatment primary already has, through the shared selector | stays focusable (busy ≠ disabled); the click is swallowed; hover / pressed have no rule anyway (Q-21) | confirmed (Q-13 reused) |
| `disabled` (native) with `variant="tertiary"` | 238:2257 / 246:6117, and 238:2307 via Q-23 | — | `--color-surface-muted` fill, `--color-on-surface-muted` label, `border-color: transparent`, `cursor: not-allowed` from the base rule, no callbacks | not focusable, not clickable | confirmed (Q-16 colours, Q-23) |
| hover / pressed / focus visuals | work card §4: pseudo-classes, never state props | — | **no `:hover` / `:active` rule** for tertiary, because the only value Figma gives them is the unavailable 5% wash (Q-21). `:focus-visible` at `size="l"` thickens the outline to 2.5px and drops the starter's pink outline; at `size="m"` / `"s"` the starter's outline is deliberately kept (Q-26) | the ring appears for keyboard focus only, on this button's root only | confirmed (Q-21, Q-24, Q-26) |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Scope of the section's four groups | Primary+Secondary+Tertiary / all four incl. Links / Primary only | A: Primary + Secondary + Tertiary (chosen in chat). Only Primary is planned now because the hook read just set `238:2153`; Secondary and Tertiary follow once their own links are read | resolved (Primary part of it delivered by this revision) |
| Q-02 | Part name and the existing same-role part | keep `Button` + API / keep name + Figma props / new part | A: Button — update the existing part, keep its API (chosen in chat) | resolved |
| Q-03 → superseded by Q-11 | Loading spinner source, `my-assets/icons/` empty | Figma SVG / leave Loading out / student exports an icon | A: Use the Figma spinner SVG if the read returns it (chosen in chat) — it did (facts §7) | resolved |
| Q-04 | `outline` is not in this Figma set | keep as-is / remove / decide later | A: Keep `outline` as it is now (chosen in chat) | resolved |
| Q-11 | Spinner source after the set read | use the Figma SVG verbatim / leave Loading out / student exports an icon | A: the Figma SVG is used verbatim, inline JSX, exact geometry (chosen in chat via the Loading option) | resolved |
| Q-12 | Figma `Size` (Full Width / Small) vs `size` (l/m/s) | l=Full Width + m=s=Small / l+m only, s unchanged / restyle l only | A: l=Full Width, m=s=Small (chosen in chat) | resolved |
| Q-13 | Loading needs a real prop | add `isLoading` / add `loading` / leave Loading out | A: Add `isLoading` prop (chosen in chat) | resolved |
| Q-14 | Pressed specimen is 488px wide vs 520px elsewhere | keep the width, change the fill only / shrink to 488 / leave it out | A: Keep the width, change fill only (chosen in chat) | resolved |
| Q-15 | Five colours had no semantic role | use the proposed five roles / change some roles | A: Use these roles (AI proposal, chosen in chat) — approved as `docs/plans/tokens.md` revision 2 and applied | resolved |
| Q-16 | White label on `#DDDDDD` measures 1.36:1 | keep Figma's white / deviate from Figma | A: the token plan was approved with the warning reported and the value unchanged, so Figma's white label stands (chosen in chat: "Approve revision 2") | resolved |
| Q-17 | [rev 3] The secondary set's `#222222` fill and the `#FFFFFF` content on it have no semantic role: `#222222` exists only as `text` / `focus-ring`, `#FFFFFF` only as `on-primary` / `on-surface-muted` / `surface` / `surface-raised` | Use the two proposed roles (`secondary` = Shade 02 `#222222`, `on-secondary` = Shade 01 `#FFFFFF`) / change some roles | A: Use these roles (AI proposal, chosen in chat) — written into `docs/plans/tokens.md` revision 3, approved there as "Approve revision 3" and applied on 2026-12-12 | resolved |
| Q-18 | [rev 3] `Icon=On` shows a 16×16 white `Camera alt` 4px before the label, but the kit's `Icon` part registers only `add` / `close` / `search` and `my-assets/icons/` holds no camera file | Draw Figma's camera SVG inside Button for `variant="secondary"` / leave `hasIcon` as a class with nothing drawn / add the glyph to the shared `Icon` part first, which needs its own plan and review so the secondary icon waits | A: Draw it for `variant="secondary"` (chosen in chat) | resolved |
| Q-19 | [rev 3] `Icon=On` exists only at Size=Full Width, so no specimen covers `size="m"` / `"s"` with an icon | Same 16px icon and 4px gap at m/s, recorded as an AI extrapolation / no icon at m/s | A: Same 16px icon, 4px gap (chosen in chat) | resolved |
| Q-20 | [rev 3] Figma draws no camera in Disabled + Icon=On (238:2221) or Loading + Icon=On (238:2247) | Hide the icon in those two states exactly as Figma / keep it visible | A: Hide it, exactly as Figma (chosen in chat) | resolved |
| Q-21 | [rev 4] The tertiary Hover (238:2275, 238:2277), Pressed (238:2279, 238:2281) and Focus-Small (238:2283) background is `#2222220D` — Shade 02 at 5% alpha — but the palette's `shade-02-5` primitive was imported as solid `#222222` (the rev-4 re-import of `238:2256` reported Added none / Changed none / Kept 20), so no token can produce that wash and a literal, `color-mix()` or nearest colour is forbidden | Leave the 5% fill out for now, and build every other tertiary fact exactly / the student adds 5% opacity to the "Shade 02 - 5%" Figma variable, then a `--fresh` re-import and a `surface-hover` role in a new token revision | A: Leave the 5% fill out for now (chosen in chat). No `:hover` / `:active` rule is written, the background stays transparent, and §5 / §6 record this as BLOCKED_INPUT rather than as "Figma has no hover" | resolved |
| Q-22 | [rev 4] The four `Icon=On` variants in scope of the set hold a 24×24 frame named `icons` whose asset is a **raster PNG** (`…a652064d47e2d671bb79d9712e1c9831d43e3a67.png`, cropped at `153.85%` / `-26.92%`), the kit's read failed with `asset imgIcons: not an SVG response`, and `my-assets/icons/` holds only its `README.md`. Work card §0 forbids drawing an icon, and §4 forbids substitutes and SVG strings in an `img src` | Leave all five `Icon=On` variants out of this revision (`scope_nodes` = the 13 `Icon=Off` variants) and keep `hasIcon` class-only for tertiary / the student exports the icon as SVG into `my-assets/icons/`, runs `pnpm assets`, and the 5 variants join this revision | A: Leave Icon=On out of this revision (chosen in chat) | resolved |
| Q-23 | [rev 4] The pre-analysis reports an unresolved nested instance: `Secondary Buttons (238:2308)` inside `238:2307` (State=Disabled, Size=Small, Icon=Off), original component name `unknown`. The generated code identifies it as node `238:2229` of set `238:2188` — the Secondary Buttons set's own Disabled / Small / Icon=Off variant, `bg-[#ddd] px-24 py-16 rounded-8` with a white 13px label and no border. A tertiary button whose disabled cell holds a pasted secondary button looks like a Figma authoring error, and a `<button>` may not contain another `<button>` | Treat it as a source error and style the tertiary root itself from the two Full Width disabled specimens (238:2257 / 246:6117) — pixel-identical, no nested part / leave Disabled + Small out of scope entirely | A: Treat it as a source error (chosen in chat). The §4 row is `confirmed` with `none — …`, no kit part is imported, and the small disabled values come from the Full Width specimens plus the shared `--m` / `--s` metrics | resolved |
| Q-24 | [rev 4] Figma draws tertiary focus two different ways: Full Width (238:2294, 238:2296) thickens the border `border` → `border-[2.5px]` with the colour unchanged and no background change, while Small (238:2283) keeps the 1px border and instead adds the 5% background wash. Neither has the wrapper, `p-4px` band or `#D3D3D3` inner border of the primary / secondary Focus variants | Exactly as measured per size / the 2.5px border at every size | A: Exactly as measured per size (chosen in chat) | resolved |
| Q-25 | [rev 4] The tertiary outline is `#222222`, which no existing role covers in that job: `border` is `#DDDDDD`, `border-strong` is `#B0B0B0`, `border-focus` is `#D3D3D3`, and the same-value roles `text` / `secondary` / `focus-ring` are body ink, an interactive fill and a focus band | Use the proposed role `border-emphasis` = Shade 02 `#222222` / change the role | A: Use these roles (AI proposal, chosen in chat) — written into `docs/plans/tokens.md` revision 4, approved there as "Approve revision 4" and applied on 2026-12-12 (semantic 23 → 24) | resolved |
| Q-26 | [rev 4] A consequence of Q-21 + Q-24 that neither answer covered: at `size="m"` / `"s"` the only focus value Figma gives is the unavailable 5% wash, so "exactly as measured" leaves those sizes with nothing to build. Today the starter's `.ds-button:focus-visible` paints `outline: 2px solid var(--color-primary)` with a 2px offset on every variant including tertiary | Keep today's pink ring at `m` / `s` (nothing invented, no keyboard user loses an indicator, deviation recorded) / use the 2.5px dark border at `m` / `s` too (consistent and Figma-sourced geometry, but not what 238:2283 draws) / no focus visual at `m` / `s` (literal, but an accessibility regression) | A: Keep today's pink ring at m/s (chosen in chat). At `size="l"` the pink outline is replaced by the 2.5px `--color-border-emphasis` border Figma draws; at `m` / `s` the starter outline stays and §6 records it as knowingly not in Figma | resolved |

`open_questions: 0`. Every answer above was given in chat by the student; none was inferred. Q-17 to Q-20
were asked in one `ask_user_question` call on 2026-12-12, Q-21 to Q-24 in a second call on the same day,
Q-25 in a third (the single token-role table) and Q-26 in a fourth, after Q-21's answer created it. All are
recorded here verbatim.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | [rev 2] primary Default Full Width 520×47 at the source copy/scale on the default Storybook canvas: `--gradient-primary-buttons-5`, radius 8px, padding 14px 0, label 16px/590 white; Default Small hugs content at 91×48 with `--gradient-primary-buttons-6` and a 13px label. [rev 3] secondary Default Full Width 520×47: flat `--color-secondary` `#222222`, radius 8px, padding 14px 0, label 16px/590 `--color-on-secondary`; Default Small 91×48 with `px-24 py-16` and a 13px label; with `hasIcon` a 16×16 camera 4px before the label | Storybook iframe + `getComputedStyle` + screenshot vs the values in §5/§6 | rev 2: run 2026-12-12, see below · rev 3 / rev 4: to be filled after the run |
| 모든 상태·크기 | [rev 2] Hover `-1`/`-2`, Pressed `-3`/`-4` (width unchanged), Focus 2px `--color-border-focus` inside + 4px `--color-focus-ring` outside giving 528×55 / 99×56, Disabled and Loading `--color-surface-muted`. [rev 3] secondary Hover and Pressed compute **exactly** the Default values because no rule exists for them; Focus the same two-part ring at 528×55 / 99×56 with no layout shift; Disabled `--color-surface-muted` with a white label; Loading keeps the `#222222` fill | `pnpm ai:check Button`, `pnpm ai:verify Button`; real pointer hover/mousedown and real Tab focus (Playwright), never `userEvent.hover` for CSS visuals; no static fake-state story is added | rev 2: run 2026-12-12, see below · rev 3 / rev 4: to be filled after the run |
| 아이콘과 노출 조건 | [rev 2] The 36×8 three-dot SVG appears only when `isLoading`, with circles r=4 at cx 4/18/32 and fills `--color-indicator-muted` / the on-fill role ×2; the button stays 47px / 48px tall. [rev 3] The 16×16 `Camera alt` appears only when `variant="secondary"` and `hasIcon`, keeps viewBox `0 0 16 16`, both path `d` values and the clip path, is filled `--color-on-secondary`, sits 4px before the label, and is absent while `isLoading` and while `disabled` | DOM assertion on the SVG geometry + computed fill + screenshot vs the Figma asset | rev 2: run 2026-12-12, see below · rev 3 / rev 4: to be filled after the run |
| 클릭·입력·선택 등 기능 | A real click calls `onClick` once for every variant; `type="button"` stays the default; form submission still works through native props | Storybook `play` with `fn()` + `userEvent.click` + `toHaveBeenCalledTimes(1)` | rev 2: run 2026-12-12, see below · rev 3 / rev 4: to be filled after the run |
| disabled / Tab / Focus | `disabled` and `isLoading` both produce zero `onClick` calls; Tab reaches the enabled and the loading button and `:focus-visible` shows the two-part ring; a disabled button is not focusable | `play` with `userEvent.tab()`, `fn()` call-count assertions, computed style of the ring, `getBoundingClientRect` before and after | rev 2: run 2026-12-12, see below · rev 3 / rev 4: to be filled after the run |
| Nested parts identity | No nested kit part is imported (§4), so no child `data-testid` is expected inside `ds-button`; the dots and the camera are inline SVG of this part | `ai:verify` DOM check — the root keeps `data-testid="ds-button"` and contains no other kit part's test id | rev 2: run 2026-12-12, see below · rev 3 / rev 4: to be filled after the run |
| Nested part → composite callback | Not applicable: §4 confirms no nested kit component | — | n/a |
| 공통 규칙 및 기존 사용처 | Component CSS references semantic/layout tokens only (no primitive, hex, px literal or `color-mix`); `outline` / `tertiary` computed styles are unchanged; [rev 3] primary's computed styles are unchanged although the size and typography selectors are now shared with secondary; `Text.stories.tsx` still renders | `pnpm typecheck`, `pnpm ds:guard` (G1–G16), before/after computed-style comparison of the other variants | rev 2: run 2026-12-12, see below · rev 3 / rev 4: to be filled after the run |

필수 명령: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`.

- Revision 2 evidence, run on 2026-12-12 before this revision was written: `pnpm typecheck` exit 0;
  `pnpm ai:check Button` exit 0 with no finding; `pnpm ai:verify Button` → "Storybook render/play passed:
  Components/Button · 9 stories · 4 play functions (Chromium)"; `pnpm ds:guard` → Errors 0 · Warnings 26
  (G6 nineteen synthesized layout tokens, G8 four contrast warnings including the accepted 1.36:1, G11 three
  missing Code Connect anchors). No AI screenshot comparison against Figma was made, so the student's visual
  review of the primary stories is still pending and revision 2 is READY_FOR_REVIEW, not COMPLETE.
- Revision 3: no check has been run yet. Nothing in this table is a pass for that revision, and any check
  that is not run will be reported as unrun.
- [rev 4] Revision 4: no check has been run yet either. The commands will be run after approval and their real
  output recorded here — `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`,
  `pnpm ds:guard` — and revision 3's checks will be run in the same pass, since both revisions are unverified.
- [rev 4] What revision 4 adds to `Button.stories.tsx` (the kit's `@ds-generated` marker is left untouched, as
  in revision 3), and what each new story must prove with a real `play` function rather than a static cell:
  - `Tertiary` (the existing story, given a real `play`): `variant="tertiary"`, `size="m"` → `backgroundColor`
    is `rgba(0, 0, 0, 0)`, `backgroundImage` is `none`, `borderTopWidth` `1px`, `borderTopStyle` `solid`,
    `borderTopColor` `rgb(34, 34, 34)`, `color` `rgb(34, 34, 34)`, `borderRadius` `8px`, height 48px, and a
    real click calls `onClick` exactly once.
  - `TertiaryFullWidth`: `size="l"` → `width` `100%` of its container, height 47px, `paddingTop` /
    `paddingBottom` `14px`, `paddingLeft` / `paddingRight` `0px`, `fontSize` `16px`, `fontWeight` `590`,
    `lineHeight` `normal`.
  - `TertiarySmall`: `size="s"` → height 48px, `paddingLeft` / `paddingRight` `24px`, `paddingTop` /
    `paddingBottom` `16px`, `fontSize` `13px`.
  - `TertiaryFocus`: `size="l"`, real `userEvent.tab()` → the button has focus, `outlineStyle` is `none`,
    `borderTopWidth` is `2.5px`, `borderTopColor` is still `rgb(34, 34, 34)`, and `getBoundingClientRect()`
    before and after is identical (no layout shift).
  - `TertiarySmallFocus`: `size="m"`, real `userEvent.tab()` → the button has focus and the starter outline is
    still there (`outlineStyle` `solid`, `outlineWidth` `2px`, `outlineColor` `rgb(255, 56, 92)`), because
    Q-26 keeps it; the border stays `1px`. This story exists so the deliberate deviation is visible and
    asserted, not silently inherited.
  - `TertiaryDisabled`: `disabled: true`, `onClick: fn()` → the `disabled` attribute is present,
    `backgroundColor` `rgb(221, 221, 221)`, `color` `rgb(255, 255, 255)`, `borderTopColor`
    `rgba(0, 0, 0, 0)`, and a click calls `onClick` zero times.
  - `TertiaryLoading`: `isLoading: true`, `onClick: fn()` → `aria-busy="true"`, `textContent` `""`, three
    `.ds-button__spinner-dot` circles with `cx` `4 / 18 / 32` and `r` `4 / 4 / 4`, computed fills
    `rgb(235, 235, 235)` then `rgb(255, 255, 255)` twice (the primary roles, because the fill is `#DDDDDD`),
    `backgroundColor` `rgb(221, 221, 221)`, `borderTopColor` `rgba(0, 0, 0, 0)`, height 48px at `size="m"`,
    `userEvent.tab()` still reaches it, and a click calls `onClick` zero times.
  - `TertiaryHasIcon`: `hasIcon: true` → the root has the class `ds-button--hasicon` and
    `button.querySelector(".ds-button__icon")` is `null`, proving Q-22's "nothing drawn" instead of leaving it
    implicit.
  - No static `TertiaryHover` / `TertiaryPressed` story is added: there is no rule to show (Q-21), and a fake
    state cell would violate §6 of the work card. The absent hover wash is verified by computed style in
    `Tertiary` plus a note in the story's doc comment, and the student's visual review covers it.
  - The existing `Matrix` story already renders all four variants × three sizes, so it is the side-by-side
    comparison against Figma and needs no change.
- [rev 4] Visual comparison against the source: computed styles and the DOM are checked as above. **No AI
  screenshot comparison against Figma is possible in this environment**, so the student's own visual review of
  the tertiary stories in Storybook is what closes the gap, and revision 4 will be reported as
  READY_FOR_REVIEW, not COMPLETE. The known visible gaps the student should expect when comparing: no hover or
  pressed wash (Q-21), no icon in any state (Q-22), a pink focus ring at `size="m"` / `"s"` (Q-26), and a
  48px rather than 47px loading box at `size="m"` / `"s"` (Q-14 precedent).

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01, Q-02, Q-03/Q-11, Q-04, Q-12, Q-13, Q-14, Q-15, Q-16 answered in
  chat for revisions 1–2; Q-17, Q-18, Q-19, Q-20 answered in chat on 2026-12-12 for revision 3; Q-21, Q-22,
  Q-23, Q-24, Q-25 and Q-26 answered in chat on 2026-12-12 for **this** revision.
  `docs/plans/tokens.md` revisions 2, 3 and 4 were each approved in chat and applied before the component
  revision that needs them was written; revision 4 (`border-emphasis`) was applied on 2026-12-12 and
  `--color-border-emphasis` is verified present in `src/tokens/tokens.css`.
- 승인한 revision: revision 2 (`variant="primary"`, set `238:2153`) and revision 3 (`variant="secondary"`, set
  `238:2188`) — both approved in chat and implemented; revision 3's checks are not recorded in §10 yet and will
  be run together with revision 4's. Revision 1 was the blocked draft based on the sparse section outline.
  **Revision 4 (`variant="tertiary"`, set `238:2256`) is not approved yet.**
- 구현 전에 남은 조건: the student's approval of revision 4 of this plan. Already satisfied for this
  revision: the token role it needs (`border-emphasis`) is approved and applied, all 13 in-scope variants were
  read with details, the nested-parts row is `confirmed` (Q-23), and `open_questions` is 0.
- Out of scope and still to be done in later revisions: the five `Icon=On` variants of set `238:2256`
  (Q-22 — they need the icon exported as an SVG into `my-assets/icons/`), the tertiary hover / pressed /
  focus-small 5% wash (Q-21 — it needs 5% opacity on the Figma "Shade 02 - 5%" variable, then a `--fresh`
  re-import and a `surface-hover` role), the set `238:2309` (sent on 2026-12-12, never read by the hook), the
  `Links` instances `238:2855`–`238:2862` excluded by Q-01, and `variant="outline"`, which keeps the starter's
  placeholder metrics until its own Figma set is read.
