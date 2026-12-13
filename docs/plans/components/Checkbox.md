---
kind: component
component: Checkbox
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oEQtDIgOmB5BLhwmF30WfD/Airbnb-UI-Kit--Community-?node-id=209-1419&m=dev
facts_complete: true
open_questions: 0
---

# Checkbox 구현 계획 (Figma `Checkboxes with labels` 209:1419)

All 18 variants of the set are in scope, so there is no `scope_nodes` line.

## 1. 요청과 적용 규칙

- 요청한 작업: "this is the link of checkbox , pls rebuilt and update storybook" — rebuild `src/components/Checkbox/` from the student's Figma set `Checkboxes with labels` (node 209:1419, 18 variants) and update its Storybook stories.
- **Revision 2 (2026-12-12):** the student sent a second link, `Checkboxes` (node 209:1420, six variants: Property 1 = Default/Hover/Focus × Property 2 = Unchecked/Checked), and chose in chat that **one part covers both links**. 209:1420 is the inner control instance (208:3769) that revision 1 already draws inside this part: same six states, same 24×24 box (32×32 with the focus ring), same colours (`#C2C2C2` resting outline, `#222222` hover/focus outline and checked fill, white check) and the same two SVG assets (3af58853… / 222c159b…). Revision 2 therefore changes no visual and no API: it records 209:1420 as the control's own source, adds bare-control stories (the part rendered with no `label`, no `children` and no `description` is exactly this component), and verifies them. Facts read for revision 2: `node_modules/.cache/ds-figma/facts-oEQtDIgOmB5BLhwmF30WfD-209-1420.md` (base code + both checked-box assets inline, read 2026-12-12); the six combinations 208:3598 / 208:3600 / 208:3599 / 208:3595 / 208:3597 / 208:3596 were already read in revision 1 as the inner `Checkboxes` function printed verbatim inside the 209:1419 variant files, and the 209:1420 facts file confirms they are byte-identical (same node ids, same asset hashes, same colours). No new read was missing (R09).
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0 — R01 (colour value **and** role), R02 (Hover/Focus as CSS pseudo-states, Checked as a persistent prop, no `state` prop), R03 (no invented icons), R04 (the control really toggles, keyboard and disabled verified), R05 (reuse the existing part; nested-instance identity by original name), R06 (real iframe render), R07 (record version + rule IDs), R08 (no wasted tokens), R09 (reuse reads). `docs/ai/work-card.md` v1 read at the start of the task.
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1 §§2–6, 9 as listed in `docs/ai/work-card.md` §7; not re-read this session, nothing in this plan contradicts it.
- Figma 파일·노드·조회 시점·캐시 여부: file `oEQtDIgOmB5BLhwmF30WfD`, part node `209:1419`, read by the prompt hook on 2026-12-12 from cache. Facts file `node_modules/.cache/ds-figma/facts-oEQtDIgOmB5BLhwmF30WfD-209-1419.md`; **all 18 variant code files were read by the AI on 2026-12-12** (208:3816 inline in the facts file; 208:3829, 208:3828, 208:3874, 208:3873, 208:3872, 208:4023, 208:4026, 208:4027, 208:4025, 208:4024, 208:4022, 213:1757, 213:1819, 213:1818, 213:1817, 213:1816, 213:1815 as separate files). No `pnpm ds:figma` run was needed: the set's four colours and three text styles are already in the palette and token list, and it has no gradient.
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` after `pnpm ds:apply-token-plan docs/plans/tokens.md` on 2026-12-12 — tokens plan revision 6 (approved in chat), primitive 20 · layout 75 · semantic 30. Existing part read: `src/components/Checkbox/{Checkbox.tsx,Checkbox.css,Checkbox.stories.tsx,index.ts}`; house pattern for native-input controls and story `play` assertions from `src/components/Button/*` and the Card revision of this session.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma set 209:1419 has four properties: `State` (Default/Hover/Focus), `Status` (Unchecked/Checked), `Size` (Medium/Small), `Sub Text` (On/Off). Every variant is a 24×24 toggle box plus a label (and, with Sub Text=On, a 14px second line). | One part: a real checkbox control with a label and an optional description. `Status` is persistent → the native `checked` / `defaultChecked` props; `Size` and the description are props; `State` is interaction → CSS pseudo-classes only (R02). | confirmed — "Rebuild Checkbox in place" (chosen in chat) |
| 누를 수 있는 영역 | The whole row is the label's click target in the design's structure (box + text side by side, gap 12). | The native `<input type="checkbox">` is the 24×24 box (`appearance: none`, drawn by CSS); the text is a `<label htmlFor>` so clicking the text toggles the input. | confirmed — rebuild in place keeps the starter's native-input contract |
| 클릭/선택/열림 동작 | `Status` flips between Unchecked and Checked; the checked box is a solid ink square with a white check (asset 3af58853…). | Clicking the box or the label toggles `checked` and fires `onChange`; Space toggles through the native input. No menu, no dialog. | confirmed — native behaviour, "Rebuild Checkbox in place" |
| 키보드·포커스 범위 | Focus variants (208:3873, 208:3872, 213:1816, 213:1815, 208:4024, 208:4022) draw a 2px `#222222` band at 2px offset (outer 32×32, radius 8) around the 24×24 box; the row grows by 8px only where the ring exceeds the row height. | `:focus-visible` on the input paints `outline: 2px solid var(--color-focus-ring); outline-offset: 2px`; with the input's radius 4 the outline's outer radius computes to 8, exactly Figma's ring. One focus stop per checkbox (the input). | confirmed — native keyboard, "Rebuild Checkbox in place" |
| disabled 동작 | The set has **no** Disabled variant in any size or status. The starter part passes `disabled` to the native input and greys the label. | Keep the native `disabled` attribute (blocks click and Space, no callback) with **no** extra styling and no disabled-only visual, because Figma declares none. `indeterminate` and `invalid` are dropped: the new source has no such variants and nothing imports them. | confirmed — "Native disabled only" (chosen in chat) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: `src/components/Checkbox/` is the starter checkbox. Public import `import { Checkbox } from "@/components/Checkbox"` (`index.ts`). Consumers searched on 2026-12-12 with `grep` over `src/` for `components/Checkbox` and `ds-checkbox`: only the part's own files and two documentation lines in `src/docs/CATALOG.md` (165–166). **No component, page or story outside the part imports it**, so no consumer breaks.
- 기존 props·stories에서 확인한 지원 범위: `CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type">` with `indeterminate`, `invalid`, `label`, `children`; native input with `useId` + `<label htmlFor>`; `data-testid="ds-checkbox"`; CSS uses the native box with `accent-color: var(--color-primary)`, a `:focus-visible` outline in `--color-primary`, disabled greying and an `--invalid` outline/label colour. Stories: `Default`, `Indeterminate`, `Invalid` (the last two only set args).
- 기존 원본 수정 또는 새 부품이 필요한 이유: the requested Figma set is the checkbox-with-labels control itself and the kit's name check maps it onto the existing `Checkbox` part; the student chose to rebuild it in place. The starter look (16px native box, `accent-color`) matches none of the 18 variants, so the visuals are replaced by the Figma ones.
- 변경할 파일: `src/components/Checkbox/Checkbox.tsx`, `Checkbox.css`, `Checkbox.stories.tsx`, `Checkbox.figma.tsx` (props mapping), `index.ts` (types), and `docs/plans/components/Checkbox.md`. No new asset file (the check glyph is inline SVG), no new dependency, no other part touched.
- 승인된 변경에서 영향받는 기존 사용처: none (see the search above). Breaking API changes, approved in chat: `indeterminate` and `invalid` are removed; the native `disabled`, `checked`, `defaultChecked`, `onChange`, `name`, `value`, `id`, `className`, `ref` and every other `InputHTMLAttributes` member keep working; `data-testid="ds-checkbox"` and the `ds-checkbox` root class are preserved; `label` / `children` keep their meaning and `description` is added for the Sub Text line.
- 기존 접근성 메모: the starter CSS carries the comment "상자를 새로 그리면 고대비 모드에서 사라진다" (redrawing the box loses it in forced-colors mode). This rebuild replaces the native box with a CSS-drawn one to match Figma, so that trade-off is accepted; the native input keeps the semantics, keyboard and form behaviour. No `forced-colors` fallback is added (Figma declares none and it was not requested); recorded here so the decision is visible.

## 4. Nested parts

The prompt hook produced one nested-instance row and marked it `ask`:

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Checkboxes (208:3769) | unknown (metadata exposes no original name) | all 18 variants of 209:1419 | all 18 | none — drawn inside this part: the 24×24 box is the native input styled by CSS (`--color-border-control` outline, `--color-surface` fill, `--color-secondary` when checked) and the white check is the `Check` path of the Figma asset copied as inline SVG with `--color-on-secondary` | confirmed |

- Why no kit part can be matched: the rule matches a nested instance only when its original component/set name exactly equals an existing kit component name. The metadata exposes no original name for 208:3769, and matching by appearance (a 24×24 box) is forbidden, so the row cannot name a kit part. The student resolved the `ask` in chat by choosing to draw the control inside this part, which is the template's `none — <how this part is made>` outcome; the row is therefore `confirmed` and no second part and no nested import exist.
- Confirmed absence of any other nested instance: the facts file's "Nested parts" section lists exactly this one row; every other layer of the 18 variants is a plain frame, text layer or the single checked-box asset. No kit part is imported, so no child `data-testid` and no child-callback `play` check apply.

## 5. Figma 상태·크기 전체 목록

Axes: `State` × `Status` × `Size` × `Sub Text`. There is **no Disabled, Indeterminate or Invalid variant** in the set (confirmed by the 18-variant list and by reading all 18 files). `Hover` and `Focus` are interaction states → CSS pseudo-classes, never props (R02); `Status`, `Size` and `Sub Text` are persistent → props.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 208:3816 Default·Unchecked·Medium·On · 356×59 · base | facts file base code, read 2026-12-12 | persistent (Status/Size/Sub Text) | whole part | row flex gap 12 items-start; box 208:3545 24×24 white, 1px `#C2C2C2`, r4; text column pt 2, gap 4: label 208:3772 16px `#222222` "Shared room", sub 208:3773 14px `#5E5E5E` w320 | check ✗ | `size="medium"` + `description` → `.ds-checkbox--with-description`; `border-control`, `surface`, `text`, `text-detail` | confirmed |
| 208:3829 Default·Checked·Medium·On · 356×59 | variant file, read 2026-12-12 | persistent | box | box replaced by the checked asset 24×24: solid `#222222` r4 square + white check path | check ✓ | `checked` → `:checked` fill `secondary`, glyph `on-secondary` | confirmed |
| 208:3828 Hover·Unchecked·Medium·On · 356×59 | variant file, read 2026-12-12 | pointer enters the box | box border | border 1px `#222222` (208:3559 / I208:3559;35:1865); nothing else changes | check ✗ | `.ds-checkbox__field:hover:not(:checked):not(:disabled)` → `border-emphasis` | confirmed |
| 208:3874 Hover·Checked·Medium·On · 356×59 | variant file, read 2026-12-12 | pointer enters the box | none | identical asset to Default·Checked (same URL 3af58853…) — hover paints no difference on a checked box | check ✓ | no hover rule for `:checked` | confirmed |
| 208:3873 Focus·Unchecked·Medium·On · 364×59 | variant file, read 2026-12-12 | keyboard focus | box + ring | 32×32 wrapper: outer 208:3562 32×32 white, 2px `#222222`, r8; inner 208:3563 24×24 white, 1px `#222222`, r4 at 4,4 | check ✗ | `:focus-visible` outline 2px `focus-ring` offset 2px + `:focus-visible:not(:checked)` border `border-emphasis` | confirmed |
| 208:3872 Focus·Checked·Medium·On · 364×59 | variant file, read 2026-12-12 | keyboard focus | box + ring | outer ring 208:3547 32×32 2px `#222222` r8 + checked asset at 4,4 (208:3548) | check ✓ | same ring rule; checked fill unchanged | confirmed |
| 208:4023 Default·Unchecked·Medium·Off · 133×24 | variant file, read 2026-12-12 | persistent | row | items-center; single label 208:4019 16px `#222222`, nowrap; no pt, no sub line | check ✗ | no `description` → base row | confirmed |
| 208:4026 Default·Checked·Medium·Off · 133×24 | variant file, read 2026-12-12 | persistent | box | checked asset | check ✓ | `checked` | confirmed |
| 208:4027 Hover·Unchecked·Medium·Off · 133×24 | variant file, read 2026-12-12 | pointer | box border | 1px `#222222` | check ✗ | hover rule | confirmed |
| 208:4025 Hover·Checked·Medium·Off · 133×24 | variant file, read 2026-12-12 | pointer | none | identical to Default·Checked | check ✓ | no hover rule for `:checked` | confirmed |
| 208:4024 Focus·Unchecked·Medium·Off · 141×32 | variant file, read 2026-12-12 | keyboard focus | box + ring | 32×32 ring + inner 1px `#222222` box | check ✗ | focus rules | confirmed |
| 208:4022 Focus·Checked·Medium·Off · 141×32 | variant file, read 2026-12-12 | keyboard focus | box + ring | ring + checked asset at 4,4 | check ✓ | focus rules | confirmed |
| 213:1757 Default·Unchecked·Small·Off · 109×24 | variant file, read 2026-12-12 | persistent | row + label | items-center; label 213:1749 **12px** `#222222` nowrap; box still 24×24 | check ✗ | `size="small"` → `.ds-checkbox--small` label 12pt | confirmed |
| 213:1819 Default·Checked·Small·Off · 109×24 | variant file, read 2026-12-12 | persistent | box | checked asset (same 24×24) | check ✓ | `checked` | confirmed |
| 213:1818 Hover·Unchecked·Small·Off · 109×24 | variant file, read 2026-12-12 | pointer | box border | 1px `#222222` | check ✗ | hover rule | confirmed |
| 213:1817 Hover·Checked·Small·Off · 109×24 | variant file, read 2026-12-12 | pointer | none | identical to Default·Checked | check ✓ | no hover rule for `:checked` | confirmed |
| 213:1816 Focus·Unchecked·Small·Off · 117×32 | variant file, read 2026-12-12 | keyboard focus | box + ring | 32×32 ring + inner box | check ✗ | focus rules | confirmed |
| 213:1815 Focus·Checked·Small·Off · 117×32 | variant file, read 2026-12-12 | keyboard focus | box + ring | ring + checked asset | check ✓ | focus rules | confirmed |

**Bare control — Figma `Checkboxes` 209:1420 (revision 2).** The same control with no label at all; rendered by this part when `label`, `children` and `description` are all omitted. Axes: `Property 1` (State) × `Property 2` (Status). No Disabled variant here either.

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 208:3598 Default·Unchecked · 24×24 · base | 209:1420 facts file base code + inner function of the 209:1419 files, read 2026-12-12 | persistent (Status) | the box only | 208:3545: 24×24 white, 1px `#C2C2C2`, r4 | check ✗ | no label props → `.ds-checkbox` with only `.ds-checkbox__control`; `border-control` | confirmed |
| 208:3600 Default·Checked · 24×24 | variant code read in revision 1 (inner function), assets inline in the 209:1420 facts | persistent | the box | checked asset: solid `#222222` r4 + white check | check ✓ | `checked` → `secondary` fill + `on-secondary` glyph | confirmed |
| 208:3599 Hover·Unchecked · 24×24 | variant code read in revision 1 (inner layer 208:3559) | pointer enters the box | box border | 1px `#222222` | check ✗ | `:hover:not(:checked):not(:disabled)` → `border-emphasis` | confirmed |
| 208:3595 Hover·Checked · 24×24 | variant code read in revision 1 (same asset as 208:3600) | pointer enters the box | none | identical to Default·Checked | check ✓ | no hover rule for `:checked` | confirmed |
| 208:3597 Focus·Unchecked · 32×32 | variant code read in revision 1 (208:3562 + 208:3563) | keyboard focus | box + ring | 32×32 ring 2px `#222222` r8 + inner 24×24 1px `#222222` r4 at 4,4 | check ✗ | `:focus-visible` outline 2px `focus-ring` offset 2px + inner `border-emphasis` | confirmed |
| 208:3596 Focus·Checked · 32×32 | variant code read in revision 1 (208:3547 + inner layer 208:3548) | keyboard focus | box + ring | ring + checked asset at 4,4 | check ✓ | same ring rule; checked fill unchanged | confirmed |

- Focus 링이 감싸는 정확한 범위와 근거: the ring surrounds **the 24×24 box only**, not the label. Evidence: the Focus variants grow the row by exactly 8px in each direction the ring exceeds the row (133×24 → 141×32, 109×24 → 117×32), while Medium·On grows only in width (356×59 → 364×59) because the 59px-tall text column already contains the 32px ring; and the variant code puts both ring layers (208:3562 / 208:3547 and the inner 208:3563 / 208:3548) inside the `Checkboxes` instance, never around the text column. CSS: the outline sits on the input, so it follows the box.
- Figma에 실제로 없는 상태·조합: Disabled, Indeterminate, Invalid (no variant at all); `Size=Small` combined with `Sub Text=On` (Small exists only with Sub Text=Off). The last one is a composition of two declared axes, not an invented state: when `size="small"` is combined with a `description`, the part uses the declared Sub Text=On layout (items-start, pt 2, gap 4, 14px `text-detail` line) with the declared Small label size (12px). No story shows Small+description as a Figma state; the Matrix story notes it as a composition.
- 미조회/실패/잘린 응답과 필요한 추가 조회: none. All 18 variants report `details read`; the two checked-box assets were fetched from the facts file inline (their SVG source is printed there) and are byte-identical apart from mask/clip ids. No gradient token is involved and no `pnpm ds:figma` run was required.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| unchecked box outline, all Default variants (208:3545) | `#C2C2C2` alpha 1 · "Neutral 05" | neutral-05 | `--color-border-control` (tokens rev 6) | `#C2C2C2` | match (value + role) | new role approved in chat; `text-disabled` has the value but the role of disabled ink |
| box outline in Hover (208:3559) and inner box in Focus (208:3563) | `#222222` alpha 1 · "Shade 02" | shade-02 | `--color-border-emphasis` | `#222222` | match (value + role) | same job as the tertiary button's own ink outline: the darkest outline a control draws itself |
| focus ring band (208:3562, 208:3547) | `#222222` alpha 1 · "Shade 02" | shade-02 | `--color-focus-ring` | `#222222` | match (value + role) | same job as the band outside the focused buttons (revision 2) |
| checked box fill + its masked 2px stroke (asset 3af58853…, `Rectangle 1`) | `#222222` alpha 1 · "Shade 02" | shade-02 | `--color-secondary` | `#222222` | match (value + role) | an interactive dark fill, the job `secondary` was created for (revision 3) |
| check glyph (asset `Check` / `Vector_2`) | `#FFFFFF` alpha 1 · "Shade 01" | shade-01 | `--color-on-secondary` | `#FFFFFF` | match (value + role) | white content on that dark fill (revision 3) |
| box background, unchecked (208:3545, 208:3563) and ring background (208:3562) | `#FFFFFF` alpha 1 · "Shade 01" | shade-01 | `--color-surface` | `#FFFFFF` | match | none |
| label text (208:3772, 208:4019, 213:1749 …) | `#222222` alpha 1 · "Shade 02" | shade-02 | `--color-text` | `#222222` | match | none |
| sub text (208:3773 …) | `#5E5E5E` alpha 1 · "Neutral 08" | neutral-08 | `--color-text-detail` | `#5E5E5E` | match | role added in revision 5 for exactly this job |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: every variant's root frame is transparent; the only fills are the box (`#FFFFFF` / `#222222`) and the text colours. The part paints no page background, so `--color-bg` is unused. In Storybook the white box stays visible on the white story canvas because Figma separates it with the `#C2C2C2` outline, not with a fill difference.
- 같은 값의 후보가 여러 개일 때 선택 근거: `#222222` appears in four different jobs and takes four different roles — `border-emphasis` (the box's own outline in hover/focus), `focus-ring` (the band outside the focused box), `secondary` (the checked fill), `text` (the label). `#FFFFFF` takes `surface` (box and ring background) and `on-secondary` (the check glyph). No role is repurposed across jobs.
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: exactly one — `border-control` (tokens revision 6, approved in chat and applied on 2026-12-12; verified present in `src/tokens/tokens.css`). No other token is created; no primitive is referenced from CSS (G1).
- 토큰 생성 경로·검증 계획: `pnpm ds:apply-token-plan docs/plans/tokens.md --prepare` → approved in chat → `status: approved` → applied (semantic 29 → 30). `pnpm ds:guard` re-run after implementation.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| checked box (`Checkboxes`, `Rectangle 1` + `Check`) · 208:3600 / 208:3595 / 208:3596 / 208:3548 | `3af58853037412a65243205bc0de38183a5253c1.svg` (Default+Hover checked) and `222c159b735cfe3aa4bee6ed58d4904d5b74a989.svg` (Focus checked) — inline in the facts file, byte-identical geometry | 24×24, viewBox `0 0 24 24`; rounded-4 square path fill `#222222` + masked 2px stroke `#222222` (same colour, so visually one solid fill); check path `M10 14.78L7.22 12L6.27333 12.94L10 16.6667L18 8.66667L17.06 7.72667L10 14.78Z` fill `#FFFFFF`, clipped to a 16×16 box at (4,4); no rotation | every Checked variant (9 of 18) | every Unchecked variant | confirmed |
| unchecked / hover / focus box | no asset — plain frames 208:3545 / I208:3559;35:1865 / 208:3562 + 208:3563 | 24×24 (32×32 for the focus ring), radii 4 / 8, 1px or 2px strokes | every Unchecked variant | every Checked variant | confirmed — drawn by CSS on the native input, not by an SVG |

The checked box is split on purpose: its square is the input's own `:checked` background (`--color-secondary`, border-radius `--radius-sm`), and only the white check path is copied as inline SVG with `fill: var(--color-on-secondary)`. Both colours have exact approved roles, so nothing is kept as a literal and the masked 2px stroke (same colour as the fill) needs no separate drawing. No icon is invented or substituted (R03); `my-assets/icons/` holds only its README and nothing was taken from there.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `size` | Figma `Size` (209:1419) | `"medium"` (default) \| `"small"` | adds `ds-checkbox--small`; changes only the label size (16px → 12px). The box stays 24×24 in both, as Figma draws it | — | confirmed |
| `label` / `children` | 208:3772 / 208:4019 / 213:1749 "Shared room" | `string` / `ReactNode`, optional | the text next to the box, inside `<label htmlFor>`; `children` is the fallback when `label` is absent (starter behaviour kept). Without either, no label element renders | clicking the label toggles the input | confirmed |
| `description` | Figma `Sub Text=On` line (208:3773) | `string`, optional | renders the 14px `text-detail` second line, max-width 320px, and switches the row to the Sub Text=On layout (items-start, label column pt 2, gap 4) | — | confirmed |
| (no `label`, no `children`, no `description`) | Figma `Checkboxes` 209:1420 — the bare control (revision 2) | all three omitted | renders only `.ds-checkbox__control`: the 24×24 box (32×32 with the focus ring), no `<label>` element at all | the six states of 209:1420 apply unchanged | confirmed — "One part covers both links" (chosen in chat) |
| `checked` / `defaultChecked` / `onChange` | Figma `Status` | native `InputHTMLAttributes` | the input really toggles; `onChange` fires on click, on label click and on Space | Space toggles through the native input | confirmed |
| `disabled` | no Figma variant; starter contract | native attribute | blocks click and Space and suppresses `onChange`; **no** styling and no disabled-only story, because Figma declares no disabled look | native | confirmed — "Native disabled only" |
| `indeterminate`, `invalid` | starter props with no counterpart in 209:1419 | removed | the props and their CSS disappear; nothing imports them today (§3) | — | confirmed — "Native disabled only" |
| `id`, `name`, `value`, `className`, `style`, `ref`, other `InputHTMLAttributes` | starter contract, preserved | — | `id` defaults to `useId()` and wires the `<label htmlFor>`; `ref` points at the native input (form libraries register it directly); classes merge as `["ds-checkbox", size && "ds-checkbox--small", description && "ds-checkbox--with-description", className]` | — | confirmed |
| Hover (208:3828, 213:1818, 208:4027) | Figma `State=Hover` | not a prop (R02) | `.ds-checkbox__field:hover:not(:checked):not(:disabled)` darkens the box outline to `border-emphasis`; a checked box shows no hover change (208:3874 / 213:1817 / 208:4025 are identical to Default) | — | confirmed |
| Focus (208:3873, 208:3872, 213:1816, 213:1815, 208:4024, 208:4022) | Figma `State=Focus` | not a prop (R02) | `.ds-checkbox__field:focus-visible` paints `outline: var(--border-width-thick) solid var(--color-focus-ring); outline-offset: var(--border-width-thick)` (2px at 2px, outer radius 8 = Figma's ring); `:focus-visible:not(:checked)` also darkens the inner box outline to `border-emphasis` (208:3563) | one Tab stop per checkbox | confirmed |

Text tokens: label Medium = `--text-type-body-copy-16pt-regular` bundle; label Small = `--text-type-body-copy-12pt-regular` bundle; description = `--text-type-body-copy-14pt-regular` bundle with `--color-text-detail`. `line-height: normal` on the row, as every Figma layer is `leading-[normal]`.

Layout tokens: row gap 12px = `calc(var(--spacing) * 3)`; label column gap 4px = `var(--spacing)`; column top padding 2px = `calc(var(--spacing) * 0.5)`; description max-width 320px = `calc(var(--spacing) * 80)`; box 24px = `calc(var(--spacing) * 6)`; outline widths from `--border-width-thin` / `--border-width-thick`; radii from `--radius-sm` (4px).

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Figma calls the set "Checkboxes with labels"; the kit has a starter `Checkbox` (bare control, one label, no sizes) | Rebuild `Checkbox` in place / add a second part (e.g. `CheckboxField`). Affects imports, duplication and the catalog. | Rebuild Checkbox in place (chosen in chat) | resolved |
| Q-02 | The inner instance "Checkboxes" (208:3769) has no exposed original component name, so no kit part can be matched by name | Draw the box inside this part from the Figma SVG/CSS / the student sends the inner component's own Figma link and it becomes a separate part first. Affects whether a nested part and a second plan exist. | Draw the box inside this part (chosen in chat) | resolved |
| Q-03 | `#C2C2C2` (the unchecked outline) has no role; the other three `#222222` jobs and the white check need role confirmation | Use `border-control` (new) + the reuses `border-emphasis`, `focus-ring`, `secondary`, `on-secondary` / change some roles. Affects whether the box can be painted at all. | Use these roles (AI proposal, chosen in chat) | resolved |
| Q-04 | Figma declares no Disabled / Indeterminate / Invalid variant, but the starter supports all three | Native disabled only, drop indeterminate+invalid / keep all three with the starter styling / starter disabled look and drop the other two. Affects the public API and whether visuals Figma does not declare survive. | Native disabled only (chosen in chat) | resolved |
| Q-05 | The student's second link (209:1420, `Checkboxes`) is the inner control of the first link's set, and the current part already draws it | One part covers both links (record 209:1420 as the control's source, add bare-control stories) / split into two parts (rename the labeled one) / Checkbox becomes the bare control only. Affects the part count, names and whether the labeled API survives. | One part covers both links (chosen in chat) | resolved |

Tokens plan revision 6 (the `border-control` row of Q-03) was prepared with `--prepare`, summarised in chat, approved by the choice "Approve revision 6", marked `status: approved` and applied. All four questions are answered, so `open_questions: 0`; all 18 variants were read, so `facts_complete: true`.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | the row is transparent; the box is white with a `#C2C2C2` outline, visible on the white story canvas by its outline alone | real Storybook iframe: computed `backgroundColor` / `borderTopColor` / `borderRadius` of `.ds-checkbox__field` in each story's `play` | to be filled after the run |
| 모든 상태·크기 | rows 356×59 (medium+description), 133×24 (medium), 109×24 (small); box always 24×24; focus ring 2px at 2px offset with outer radius 8 | `getBoundingClientRect()` + computed outline assertions per story; a Matrix story rendering the six Default combinations | to be filled after the run |
| Hover (실제 포인터) | unchecked box outline turns `#222222`; checked box unchanged | a Playwright script run by the AI with a **real mouse move** over the box (story `play` cannot drive CSS `:hover` reliably), asserting computed `borderTopColor` before/after | to be filled after the run |
| Focus · 키보드 | Tab lands on the input; the ring paints 2px `#222222` at 2px offset; Space toggles `checked` and fires `onChange` | story `play` with `userEvent.tab()` + `userEvent.keyboard(" ")` and `fn()` call assertions | to be filled after the run |
| 클릭/선택 | clicking the box and clicking the label both toggle and fire `onChange` once | story `play` with `userEvent.click` on the input and on the label, `fn()` assertions | to be filled after the run |
| disabled | the attribute blocks click and Space; `onChange` is not called; the visuals stay as Figma's enabled look (no disabled variant exists) | story `play` asserting the attribute, a click with `fn()` called 0 times | to be filled after the run |
| 아이콘과 노출 조건 | the check glyph shows only when checked; its fill is `#FFFFFF`; the unchecked box draws no glyph | DOM + computed `fill` assertions per story | to be filled after the run |
| 색·alpha·토큰 추적 | every computed colour equals the §6 resolved value; no primitive and no literal in `Checkbox.css` | computed-style assertions in `play`; `pnpm ds:guard` (G1–G16) and `pnpm ai:check Checkbox` | to be filled after the run |
| Nested parts identity | not applicable: §4 records one confirmed `none` row, so no child `data-testid` may appear | `play` asserts the root holds no other part's `data-testid` | to be filled after the run |
| Bare control (209:1420, revision 2) | with no `label` / `children` / `description` the part renders only the 24×24 control; its six states behave exactly as §5's second table | new `Control*` stories: default unchecked and checked computed styles with no label element present, focus ring via `userEvent.tab()`, and a two-cell matrix of the persistent statuses; the hover pair by the real-pointer Playwright run | to be filled after the run |
| 공통 규칙 및 기존 사용처 | `pnpm typecheck` clean; `pnpm ds:guard` clean; no consumer broken (§3 found none) | the four required commands plus a re-run of the consumer grep | to be filled after the run |

필수 명령: `pnpm ai:check Checkbox`, `pnpm ai:verify Checkbox`, `pnpm typecheck`, `pnpm ds:guard` — run by the AI, approved by the student in the permission box. Command results and the visual comparison against Figma are reported separately; nothing is called passed before its output is seen.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: the five answers in §9, all chosen in chat on 2026-12-12 — rebuild `Checkbox` in place, draw the inner box inside this part, the role table of tokens revision 6 (separately approved and applied), native-only disabled with `indeterminate` / `invalid` dropped, and (revision 2) one part covering both Figma links 209:1419 and 209:1420.
- 승인한 revision: revision 1 was approved in chat and implemented on 2026-12-12 (checks: `ai:check` 0 problems, `typecheck` clean, `ds:guard` 0 errors, `ai:verify` 10/10, real-pointer hover check passed). Revision 2 is pending — asked in chat with "Approve revision 2" / "Change something".
- 구현 전에 남은 조건: the student's approval choice for revision 2. It changes only the plan's recorded sources and the story list; tokens revision 6 is already approved and applied, so `--color-border-control` exists in `src/tokens/tokens.css`.
