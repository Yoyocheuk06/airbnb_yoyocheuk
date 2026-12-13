---
kind: component
component: OverflowMenu
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oEQtDIgOmB5BLhwmF30WfD/Airbnb-UI-Kit--Community-?node-id=237-2184&m=dev
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획 — OverflowMenu (Figma "Drop down / Open" 237:2184)

## 1. 요청과 적용 규칙

- 요청한 작업: 학생이 같은 채팅에서 보낸 세 번째 Figma 링크 `node-id=237-2184`(부품 이름 "Drop down / Open"). Q-01 에서 이 패널을 키트의 `OverflowMenu` 로 확정했다.
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0 / R01–R09 (전부 적용), `docs/ai/work-card.md` v1 (§1–§6)
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1 (§§1–6, 9) — G01–G07, C01–C12, V01–V05
- Figma 파일·노드·조회 시점·캐시 여부: 파일 `oEQtDIgOmB5BLhwmF30WfD`, 부품 노드 `237:2184`, 변형 1개(243×254). 이 대화의 prompt hook 이 2026-12-12 에 읽어 `node_modules/.cache/ds-figma/facts-oEQtDIgOmB5BLhwmF30WfD-237-2184.md` 에 저장함(같은 세션 캐시, 재조회 없음, Figma MCP 디자인 도구 호출 없음). 변형이 하나뿐이라 변형별 `.tsx` facts 파일은 없다.
- 대상 코드·토큰 기준 버전: `src/components/OverflowMenu/{OverflowMenu.tsx,OverflowMenu.css,OverflowMenu.stories.tsx,index.ts}` (2026-12-12 현재), `src/tokens/tokens.css`(같은 날 `pnpm ds:figma` 로 Elevation 01 수입 뒤 — `--shadow-elevation-01: 0px 4px 18px 0px #0000002B`).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | 237:2184 는 트리거 없이 패널만 있다: 흰 패널 243×254(237:2177), radius 16, Elevation 01 그림자, border 없음. 안에 14px 문구 다섯 줄(Sign up / Log in / Host your home / Host an experience / Help)과 폭 243 의 1px hairline(237:2183). 키트의 `OverflowMenu` 는 "A 'more actions' menu behind a three-dot button" 으로 `role="menu"` + `menuitem` + 화살표 키 계약을 이미 수행한다 | 같은 역할(버튼이 여는 행동 메뉴 패널). 기존 `OverflowMenu` 의 패널·행 시각을 이 노드 값으로 교체하고, 복제 부품을 만들지 않는다(C03·R05) | 확정 — Q-01 |
| 누를 수 있는 영역 | 각 문구는 독립 레이어(237:2178~2182)이고 Figma 는 버튼 레이어를 따로 그리지 않음 | 기존처럼 각 항목이 `<button role="menuitem">` 이고 전체 폭이 클릭 영역이다 | 확정 — Q-01·Q-02 |
| 클릭/선택/열림 동작 | Figma 는 열린 패널 하나만 보여준다(닫힘 전환·애니메이션·이동 결과 없음) | 기존 계약 유지: 트리거 클릭/ArrowDown/Enter/Space 로 열기, 항목 클릭 → 그 항목의 `onSelect()` 호출 후 닫고 트리거로 포커스 복귀, Escape·Tab·바깥 클릭으로 닫기 | 확정 — Q-02 |
| 키보드·포커스 범위 | 237:2184 에 포커스·hover 견본 없음. 패널 안 항목만 있음 | WAI-ARIA menu 패턴 유지: 포커스는 메뉴 안으로 들어가고 항목 사이는 화살표로만 이동(tabIndex -1), Home/End 지원, hairline 은 포커스 대상이 아니고 화살표 이동이 건너뛴다. 행의 hover·focus 시각은 Figma 에 없으므로 기존 것을 보존(Q-08) | 확정 — Q-08 |
| disabled 동작 | Figma 에 Disabled 변형 없음 | 기존 `disabled` 항목 처리 유지(네이티브 disabled, `usable` 목록에서 제외, `--color-text-disabled`). 새 시각 추가 없음 | 확정 — Q-01(기록 사항, Figma 출처 없음) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: `OverflowMenu` — `src/components/OverflowMenu/index.ts` 의 `export { OverflowMenu }`, `export type { OverflowMenuProps }`. 사용처는 자기 stories 뿐이고 `my-website/` 에 페이지가 없어 페이지 사용처가 없다. 이웃 부품: `Dropdown`(선택 필드+listbox, 다른 역할 — 오늘 233:1865·233:1943 으로 이미 구현), `Popover`(임의 내용을 담는 일반 패널 — 이 노드는 항목 목록이므로 역할이 다름), `DropdownMenu`(키트에 없음).
- 기존 props·stories에서 확인한 지원 범위: `size`(sm|md|lg — 트리거 크기만 바뀜), `align`(start|end), `flipped`, `items`(id·label·onSelect·disabled·danger), `label`(트리거 접근 이름, 기본값 `t.more`), `children`, 루트 div `HTMLAttributes`. stories 5개(Sm, Md, Lg, Flipped, Matrix)는 생성 기준선이고 Figma 값 검사가 없다. `scripts/verify-interactions.mjs` 의 OverflowMenu 검사는 **첫 story** 에서 `[data-testid=ds-overflowmenu] > button` 클릭 → `role="menu"` 보임 → ArrowDown → Escape 로 닫힘을 요구한다.
- 기존 원본 수정 또는 새 부품이 필요한 이유: 같은 역할이므로 기존 원본을 고친다(C03). 새 부품은 메뉴 패널을 그리는 부품을 둘로 만든다(R05). `Popover` 위에 조립하는 방식은 패널의 radius·그림자를 자식 부품에서 바꿔야 하므로 금지된 덮어쓰기가 된다(work-card §4).
- 변경할 파일:
  - `src/components/OverflowMenu/OverflowMenu.tsx` — `items` 에 `divider`·`emphasis` 추가, hairline 렌더(`role="separator"`), `usable`·ref 인덱스가 hairline 을 건너뛰게 처리
  - `src/components/OverflowMenu/OverflowMenu.css` — `.ds-overflowmenu__list`(패널)와 `.ds-overflowmenu__item`(행)을 237:2184 값으로 교체, `.ds-overflowmenu__divider` 추가
  - `src/components/OverflowMenu/OverflowMenu.stories.tsx` — Figma specimen story + 동작 story 로 다시 작성(기존 생성 헤더 유지)
  - `src/components/OverflowMenu/OverflowMenu.figma.tsx` — 새 Code Connect 파일(노드 237:2184). G11 경고도 함께 해소
  - `docs/plans/components/OverflowMenu.md` — 이 계획
- 승인된 변경에서 영향받는 기존 사용처: `OverflowMenu.stories.tsx` 뿐(페이지 사용처 없음). 공개 API 는 보존 — `size`·`align`·`flipped`·`label`·`children`·`danger`·`disabled`·`onSelect` 은 그대로이고 `items` 에 선택 필드 두 개만 늘어난다(기존 호출 코드는 그대로 동작). 기록할 효과: (1) 패널의 1px border 가 사라진다(237:2177 에 border 가 없음). (2) 패널 radius 8 → 16, 그림자 `--shadow-lg` → `--shadow-elevation-01`, 안쪽 padding 4 → 위아래 24(좌우 0), 행 사이 간격 24. (3) 행의 padding 8/12 → 위아래 0·좌우 24, 글자 14px Body Copy Regular 토큰으로 통일. (4) `min-width` 176 → 243. (5) 행 hover tint 와 focus outline 은 유지(Q-08) — 다만 행에 세로 padding 이 없어 hover 바탕이 문구 높이에만 붙는다(Figma 가 행 상자를 그리지 않았으므로 행 높이를 임의로 늘리지 않는다). (6) `size` 는 계속 트리거만 바꾼다(Figma 가 패널 크기를 정의하지 않음). 토큰 입력·설정은 바꾸지 않는다(Elevation 01 은 이미 수입됨).

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances and evidence: 237:2184 의 안쪽 레이어는 모두 일반 프레임·텍스트·벡터다 — 패널(237:2177), 문구 다섯 개(237:2178/2179/2180/2181/2182), hairline 컨테이너(237:2183)와 그 안 `Line 10` SVG. hook 사전 분석도 이 노드에 인스턴스를 列挙하지 않았고 asset 은 `imgLine10` 하나다. 따라서 kit 부품 import 없음: hairline 은 `none — drawn inside this part from the Figma SVG`(1px 선이라 `<div role="separator">` + `background` 으로 같은 값을 낸다). `my-assets/icons/` 에 학생 아이콘 없음(README.md 만), 이 노드에 아이콘 없음.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 237:2184 Drop down / Open · 243×254 — 패널(237:2177) | facts 기본 코드 | 지속 상태(메뉴가 열려 있을 때) | 메뉴 패널 | 흰 배경, radius 16, Elevation 01 그림자(0 4 18 0 #0000002B), border 없음, 위아래 padding 24·좌우 0, 항목 사이 gap 24, min-width 243 | 없음 | `.ds-overflowmenu__list` | confirmed — Q-01·Q-05·Q-06·Q-07 |
| 237:2178 "Sign up" (top 24, left 24) | facts 기본 코드 | 행(항목) | 메뉴 행 1 | Body Copy/14pt **Semibold**(590), #222222, nowrap | 없음 | `emphasis: true` → `.ds-overflowmenu__item--emphasis` | confirmed — Q-04 |
| 237:2179 "Log in" (top 66, left 24) | facts 기본 코드 | 행(항목) | 메뉴 행 2 | Body Copy/14pt Regular(400), #222222 | 없음 | `.ds-overflowmenu__item` | confirmed |
| 237:2183 hairline (top 107) | facts 기본 코드 + `imgLine10` SVG(`Line 10`, 243×1, y 0.5, stroke #DDDDDD) | 행(구분선) | 패널 폭 전체 | 1px #DDDDDD(Neutral 03), 패널 좌우 끝까지(padding 을 깨고 나감), 위아래 간격 24 | 없음 | `divider: true` → `<div role="separator" class="ds-overflowmenu__divider">` | confirmed — Q-03 |
| 237:2180 "Host your home" (top 131) · 237:2181 "Host an experience" (top 172) · 237:2182 "Help" (top 213) | facts 기본 코드 | 행(항목) | 메뉴 행 3·4·5 | 14pt Regular, #222222, left 24, 행 간격 24 | 없음 | `.ds-overflowmenu__item` | confirmed |

- 세로 리듬 근거(측정값): 24 + 17 + 24 + 17 + 24 + 1 + 24 + 17 + 24 + 17 + 24 + 17 + 24 = 254 → 패널 위아래 padding 24, 항목 사이 gap 24, 문구 줄 상자 17(14px SF Pro 의 normal leading), hairline 1px. 가로 근거: left 24 + 문구 + 오른쪽 여백 = 243(패널 폭), hairline 은 0부터 243 전체.
- Focus 링이 감싸는 정확한 범위와 근거: 237:2184 에 포커스 견본이 없다. 따라서 새 포커스 시각을 만들지 않고 기존 `.ds-overflowmenu__item:focus-visible` outline 을 보존한다(Q-08). 트리거의 포커스 outline 도 기존 그대로(Figma 가 트리거를 그리지 않음).
- Figma 에 실제로 없는 상태·조합: 트리거(이 노드는 패널만), 닫힌 상태, hover·focus·disabled·danger 행 견본, 선택됨/체크 표시, 패널 크기 변형(`size`), 정렬(`align`)·`flipped`, 스크롤/더 많은 행, 아이콘, hairline 의 다른 위치, emphasis 의 다른 위치, 243 보다 긴 라벨일 때의 폭, 트리거와 패널 사이 간격. 코드 기록: hairline 과 emphasis 는 `items` 안의 위치로 자유롭게 둘 수 있다(Figma 는 이 specimen 의 위치만 정의), hover·focus·disabled·danger·size·align·flipped·트리거 간격은 기존 스타터 값을 보존한다.
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음. 변형 1개가 `read · details read` 이고 facts 파일을 직접 읽었다. outline-only 변형 없음.
- 읽은 값의 충돌 기록: text style "Body Copy/14pt Regular·Semibold" 는 lineHeight 100 을 알리지만, 측정 높이 254 는 17px 줄 상자를 요구하고 생성 코드도 `leading-[normal]` 이다 → `line-height: normal` 을 쓴다. 이 환경에는 "SF Pro" 가 없어 `--font-sans`(system-ui/Segoe UI)로 대체 렌더되고 줄 상자가 커지므로 패널 총 높이는 254 보다 몇 px 커진다 — 간격(24)·padding(24)·폭(243)·hairline(1px)은 정확히 맞히고 이 폰트 차이는 검수자에게 알린다(V02).

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| 패널 배경 (237:2177) | #FFFFFF, alpha 1 / Shade 01 | `--color-shade-01` | `--color-surface-raised` | rgb(255,255,255) | 일치 | 없음 — Q-05 확정 |
| 패널 그림자 (237:2177) | Elevation 01: DROP_SHADOW #0000002B, offset (0,4), radius 18, spread 0 | — | `--shadow-elevation-01` (이미 수입된 layout 토큰) | 0px 4px 18px 0px #0000002B | 일치 | 없음 — Q-05 확정. 새 토큰 불필요(같은 선언 스타일을 오늘 수입) |
| 패널 border | border 선언 없음 | — | 토큰 없음(선 없음) | none | 일치 | 없음 — 기존 1px border 는 제거 |
| 패널 radius | 16 (radius token 없음) | — | layout 토큰 없음 → `calc(var(--spacing) * 4)` | 16px | 일치(값) | 없음 — Q-06 확정. `--radius-lg`(12px)는 값이 달라 근사 금지(R01)이므로 쓰지 않음 |
| 행 문구 (237:2178~2182) | #222222, alpha 1 / Shade 02 | `--color-shade-02` | `--color-text` | rgb(34,34,34) | 일치 | 없음 — Q-05 확정 |
| hairline (237:2183 / `Line 10`) | #DDDDDD, alpha 1 / Neutral 03 | `--color-neutral-03` | `--color-border` | rgb(221,221,221) | 일치 | 없음 — Q-05 확정(같은 값 후보 `--color-surface-muted`·`--color-indicator` 는 surface/indicator 역할이라 배제) |
| 행 hover 바탕 / focus outline / disabled 문구 / danger 문구 | Figma 견본 없음 | — | 기존 값 보존(`--color-surface`, `--color-primary`, `--color-text-disabled`, `--color-danger`) | 기존과 동일 | 해당 없음(출처 없음) | 없음 — Q-08 확정(보존, 새 시각 추가 없음) |
| 간격·폭 | padding 24, gap 24, min-width 243, hairline 1px | — | `--spacing`×6, `--spacing`×6, `--spacing`×60.75, `--border-width-thin` | 24px, 24px, 243px, 1px | 일치 | 없음 |
| 타이포 | 14px 400 / 14px 590, tracking 0 | — | `--font-type-body-copy-14pt-regular` 4종 / `--font-type-body-copy-14pt-semibold` 4종 | 14px 400 / 14px 590 | 일치 | 없음 |

- 컴포넌트 fill 과 Figma 부모 배경을 구분한 결과: 패널(237:2177)은 자신이 흰 배경을 선언 → `--color-surface-raised`(불투명). Figma 페이지 쪽 배경은 facts 에 없다. 행·hairline 은 자체 배경이 없고(hover 시 제외), 패널은 Storybook 캔버스(`--color-bg` #F7F7F7) 위에 뜬다. 실제 iframe 배경은 검증에서 측정한다.
- 같은 값의 후보가 여러 개일 때 선택 근거: #FFFFFF(`--color-surface-raised`·`--color-surface`·`--color-on-primary` 등) → 뜨는 패널 역할, #222222(`--color-text`·`--color-secondary`·`--color-border-emphasis`·`--color-focus-ring`) → 문구 ink 는 `--color-text`, #DDDDDD(`--color-border`·`--color-surface-muted`·`--color-indicator`) → hairline separator 는 `--color-border`. 학생이 채팅에서 표를 확정(Q-05).
- 신규 token 의 사용처와 기존 token 으로 처리할 수 없는 이유: 신규 없음. 그림자는 오늘 수입된 `--shadow-elevation-01` 을 쓰고, 16px radius 는 radius 척도에 그 값이 없어 layout `--spacing` 배수로 정확히 표현한다(Q-06). 근사(`--radius-lg` 12px)·새 변수 임의 생성·px literal 은 쓰지 않는다(R01·R08·C09).
- 토큰 생성 경로·검증 계획: 토큰 입력 변경 없음(`pnpm ds:figma`·token 계획 불필요 — Elevation 01 은 233:1943 작업에서 이미 수입). CSS 는 semantic/layout 토큰만 참조하고 `pnpm ds:guard`(G1)로 검증한다.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `imgLine10` (237:2183 안 `Line 10`) | facts SVG `6849b48ac8ffb8400cb907d665febdd8839056f0`: `<line y1="0.5" x2="243" y2="0.5" stroke="#DDDDDD">`, viewBox 0 0 243 1 | 폭은 패널 폭 전체(이 specimen 에서는 243), 두께 1px, 색 #DDDDDD → `--color-border`, 회전 없음 | `divider: true` 인 항목 자리 — 이 specimen 에서는 "Log in" 다음 | 그 외 모든 행, 닫힌 메뉴 | confirmed — Q-03 |

- 이 노드에 아이콘은 이것 하나뿐이고 chevron·체크·카드 아이콘은 없다(R03: 없는 아이콘을 만들지 않는다). 1px 수평선이라 SVG 대신 `role="separator"` 요소의 1px 배경으로 같은 값을 낸다(geometry·색·폭 동일, `--border-width-thin` 사용).

## 8. 공개 API 와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `items[].divider?: boolean` (신규) | Figma 237:2183 | `false` | 그 자리에 패널 폭 전체의 1px `--color-border` hairline 을 그리고, 위아래 24 간격을 다른 행과 동일하게 적용 | `role="separator"`, tabIndex 없음, `usable` 목록에서 제외 → 화살표 이동이 건너뜀 | confirmed — Q-03 |
| `items[].emphasis?: boolean` (신규) | Figma 237:2178 ("Sign up" 590) | `false` | 그 행만 Body Copy/14pt Semibold(590) 로 렌더, 색·크기·위치는 동일 | 동작 변화 없음 | confirmed — Q-04 |
| `items[].onSelect` / `id` / `label` | 기존 API + Q-02 | 필수(id·label) | 행 클릭 → `onSelect()` 1회 호출 후 메뉴 닫힘·트리거로 포커스 복귀 | Enter/Space 도 같은 결과(네이티브 button) | confirmed — Q-02 |
| `items[].disabled` / `items[].danger` | 기존 API(Figma 견본 없음) | `false` | 기존과 동일(네이티브 disabled, danger 색) | disabled 행은 `usable` 에서 제외되어 화살표 이동이 건너뜀, 클릭·콜백 없음 | confirmed — 보존 |
| 트리거 클릭 / 키보드 | 기존 API(Figma 가 트리거를 그리지 않음) | `label` 기본 `t.more` | 클릭·ArrowDown·Enter·Space → 열리고 첫 usable 행으로 포커스, ArrowUp → 마지막 행. 열린 뒤 ArrowDown/Up·Home/End 로 이동, Escape·Tab·바깥 클릭으로 닫고 트리거로 포커스 복귀 | `aria-haspopup="menu"`, `aria-expanded`, `aria-controls`, 행은 `tabIndex={-1}` | confirmed — Q-01·Q-02 |
| `size` / `align` / `flipped` / `label` / `children` / `className` / `…rest` | 기존 스타터 API, Figma 정의 없음 | `md` / `end` / `false` | 기존 동작 유지(`size` 는 트리거 크기만, `align` 은 패널 좌우 정렬, `flipped` 는 위로 열기) | 기존과 동일 | confirmed — 보존(C08·G05) |

- 새 parts 없음: 메뉴 행·hairline 모두 이 부품이 직접 렌더한다(§4). Figma 문구: "Sign up", "Log in", "Host your home", "Host an experience", "Help" — stories 는 이 원본 문구를 그대로 써서 243×254 specimen 을 재현한다. 트리거 접근 이름은 Figma 에 없어 기존 기본값(`t.more`)을 유지한다.

## 9. Q&A 와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Figma 이름 "Drop down / Open" 이 어떤 kit 부품과도 정확히 일치하지 않음(hook name check). 노드는 트리거 없는 메뉴 패널이고, 키트에는 `OverflowMenu`(행동 메뉴)·`Popover`(일반 패널)·`Dropdown`(선택 필드)이 있음 | A `OverflowMenu` 수정(패널·행 시각 교체, three-dot 트리거 유지) / B 새 부품(이름 필요, 메뉴 부품 중복) / C `Popover` 위에 조립(패널 radius·그림자를 자식 부품에서 바꿔야 하므로 금지된 덮어쓰기) | A: Update OverflowMenu (chosen in chat) | resolved |
| Q-02 | 행 클릭 결과 — Figma 에 이동 결과·콜백 근거 없음(R04) | A 기존 `onSelect` 콜백 + 닫기 + 포커스 복귀 / B 항목에 `href` 를 추가해 실제 링크로도 쓸 수 있게(새 API) | A: Each row runs a callback (chosen in chat) | resolved |
| Q-03 | hairline(237:2183)의 노출 방식 — Figma 는 이 specimen 의 한 위치만 그림 | A `items` 의 divider 항목(위치 지정 가능) / B 두 번째 행 뒤 고정 / C 제외 | A: A divider entry in items (chosen in chat) | resolved |
| Q-04 | "Sign up" 만 14pt Semibold(590) — 나머지 넷은 Regular(400) | A 항목별 emphasis 플래그 / B 첫 행 항상 semibold / C weight 차이 제외 | A: A per-row emphasis flag (chosen in chat) | resolved |
| Q-05 | 패널 배경(흰색)·hairline(#DDDDDD)·문구(#222222) 의 semantic 후보 중복, 그림자 역할 확인 필요(R01). 채팅에 추천 표 하나를 보여 주고 물음 | A 표의 역할 사용 / B 일부 변경 | A: Use these roles (AI proposal, chosen in chat) | resolved |
| Q-06 | 패널 radius 16 에 대응하는 radius 토큰이 없음(척도는 4/8/12/9999). 근사·임의 변수 생성 금지(R01·R08·C09) | A `calc(var(--spacing) * 4)` 로 정확히 16(키트가 안내하는 방식) / B `--radius-md`(8) 유지하고 차이를 보고 | A: 16px from the spacing scale (chosen in chat) | resolved |
| Q-07 | 패널 폭 243 — 이 다섯 문구가 필요한 폭보다 넓음. 폭 계약 필요 | A `min-width` 243 + 긴 라벨이면 늘어남 / B 243 고정 / C 내용만큼(기존 176 최소폭) | A: At least 243, grows if needed (chosen in chat) | resolved |
| Q-08 | 다섯 행에 hover·focus 견본이 없음. 그러나 메뉴는 키보드 포커스 위치를 보여줘야 함(스펙 §3 접근성 포커스 표시) | A 기존 hover tint·focus outline 보존(새 시각 발명 없음) / B hover 없음 + focus 를 2px `--color-focus-ring` 링으로(승인된 Dropdown·Checkbox 와 동일한 색) | A: Keep the starter's hover + focus (chosen in chat) | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 패널과 캔버스 배경 | 237:2177: 폭 243(min-width), 배경 rgb(255,255,255), border 없음(0px), radius 16px, `box-shadow` 에 "0px 4px 18px" 포함, 위 padding 24px·좌 padding 0, 행 gap 24px. 캔버스 배경은 실제 iframe 측정(#F7F7F7 예상) | story `play` computed style + `getBoundingClientRect` | `pnpm ai:verify OverflowMenu` |
| 다섯 행과 세로 리듬 | 행 left 24(padding-left), font-size 14px, 색 rgb(34,34,34), "Sign up" 만 weight 590·나머지 400, 인접 행 사이 간격 24px, 문구 순서·내용 일치 | story `play` 측정 + `textContent` 비교 | `pnpm ai:verify OverflowMenu` |
| hairline (237:2183) | 높이 1px, 배경 rgb(221,221,221), 폭 = 패널 폭(243), "Log in" 과 "Host your home" 사이, `role="separator"` | story `play` 측정 + DOM 위치 확인 | `pnpm ai:verify OverflowMenu` |
| 총 높이와 폰트 차이 | Figma 254(17px 줄 상자 기준). 이 환경은 SF Pro 가 없어 줄 상자가 커지므로 총 높이는 254 보다 큼 — 간격·padding·폭은 정확 | 측정값을 기록하고 차이를 보고(임의 허용오차 판정 금지) | 측정 기록 + 보고 |
| 클릭·선택 기능 | 트리거 클릭 → 메뉴 열림, 행 클릭 → `onSelect` 1회·메뉴 닫힘·트리거 포커스 복귀, Escape·바깥 클릭 닫기 | story `play` + `fn()` 호출 횟수 단정 | `pnpm ai:verify OverflowMenu`, `node scripts/verify-interactions.mjs OverflowMenu` |
| 키보드 · hairline 건너뜀 | ArrowDown/Up·Home/End 로 행 이동, divider 는 포커스 대상이 아니고 건너뜀, `tabIndex=-1` | story `play`(`userEvent.keyboard`) + 포커스된 행 단정 | `pnpm ai:verify OverflowMenu` |
| disabled / danger (보존 API) | disabled 행은 클릭해도 콜백 없음·포커스 이동에서 제외, danger 행은 기존 색 | story `play` 단정 | `pnpm ai:verify OverflowMenu` |
| Nested parts identity | 해당 없음 — 중첩 kit 부품 없음(§4) | DOM 에 다른 부품 `data-testid` 없음 | `pnpm ai:verify OverflowMenu` |
| Nested part → composite callback | 해당 없음 | 검사 대상 없음 | — |
| 공통 규칙 및 기존 사용처 | CSS 에 primitive 직접 참조·색/간격 literal 없음(G1), 타입 오류 없음, `data-testid="ds-overflowmenu"` 유지, 첫 story 는 트리거 하나 + `[data-testid=ds-overflowmenu] > button` 구조 유지(기존 `verify-interactions.mjs` 계약) | `pnpm ai:check OverflowMenu`, `pnpm typecheck`, `pnpm ds:guard` | 명령 출력 |

필수 명령: `pnpm ai:check OverflowMenu`, `pnpm ai:verify OverflowMenu`, `pnpm typecheck`, `pnpm ds:guard`. 추가(Storybook 실행 중): `node scripts/verify-render.mjs --only=OverflowMenu`, `node scripts/verify-interactions.mjs OverflowMenu`. 명령 검사와 시각 원본 대조를 구분해 기록하고, 실행하지 않은 검사를 통과로 적지 않는다. 행 hover 의 실제 포인터 시각은 키트에 자동 검사가 없으므로 CSS 규칙 확인 + 학생 Storybook 검수로 남긴다(한계 기록).

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01 ~ Q-08 전부 채팅에서 확정(§9). 그 외 기록 사항: Figma 에 없는 트리거·hover·focus·disabled·danger·size·align·flipped·트리거-패널 간격은 기존 스타터 값 보존, 패널 총 높이는 폰트 대체로 254 와 몇 px 차이, hairline 과 emphasis 의 위치는 `items` 순서로 정해지므로 이 specimen 과 같은 순서로 stories 를 작성.
- 승인한 revision: 미승인 — revision 1 승인 대기
- 구현 전에 남은 조건: 학생이 채팅 요약 뒤 "Approve revision 1" 을 고르면 AI 가 `status: approved` 한 줄만 쓴다. 그 전에 구현 파일·토큰 입력을 고치지 않는다.
