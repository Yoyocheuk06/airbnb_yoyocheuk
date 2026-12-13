---
kind: component
component: Dropdown
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oEQtDIgOmB5BLhwmF30WfD/Airbnb-UI-Kit--Community-?node-id=233-1865&m=dev
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획 — Dropdown (Figma "Drop Down" 233:1865 + "Menu / Open" 233:1943)

> revision 2 는 승인된 revision 1(필드)에 Figma "Menu / Open"(233:1943) — 그 필드의 열린 목록 — 을 더한다. §1·§3~§10 에 메뉴 관련 행을 추가했고, revision 1 의 확정 내용은 그대로 유지한다.

## 1. 요청과 적용 규칙

- 요청한 작업: (1) 학생 요청(2026-12-12) "this is the link of drop down, pls built for me and update to storybook" + Figma 링크 `node-id=233-1865`. (2) 같은 날 같은 채팅에서 보낸 두 번째 링크 `node-id=233-1943`("Menu / Open") — Q-09 에서 그 필드의 열린 목록으로 확정.
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0 / R01–R09 (전부 적용), `docs/ai/work-card.md` v1 (§1–§6)
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1 (§§1–6, 9) — G01–G07, C01–C12, V01–V05
- Figma 파일·노드·조회 시점·캐시 여부: 파일 `oEQtDIgOmB5BLhwmF30WfD`. (a) 부품 노드 `233:1865`, 변형 12개 — prompt hook 이 2026-12-12 에 읽어 `node_modules/.cache/ds-figma/facts-oEQtDIgOmB5BLhwmF30WfD-233-1865.md` + 변형별 `.tsx` 11개. (b) 부품 노드 `233:1943`, 변형 1개 — 같은 날 hook 이 읽어 `facts-oEQtDIgOmB5BLhwmF30WfD-233-1943.md`. 둘 다 같은 세션 캐시고 재조회 없음. Figma MCP 디자인 도구는 호출하지 않았다.
- 대상 코드·토큰 기준 버전: `src/components/Dropdown/*`(revision 1 구현 뒤 상태, 2026-12-12), `src/tokens/tokens.css`(학생 팔레트, Figma source `1c0619d05ad4d0ec`). 비교용 승인 부품: `src/components/Button/*`, `src/components/Checkbox/*`.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma "Drop Down"(233:1865): 520px 필드, placeholder 문구, 16×16 chevron, 선택적 박스 안 라벨(233:1715)·선행 CC 아이콘(233:1743). Figma "Menu / Open"(233:1943): 520×183 흰 패널, 1px #B0B0B0 border, radius 8, Elevation 01 그림자, 61px 행 3개(각 행 = CC 아이콘 40×29 + 16px + "Placeholder text" 16px #222222), 첫 행은 #F7F7F7 바탕 + 24×24 done 체크. 두 노드의 CC icon asset 해시가 동일(`f207f08c…`)하고 폭·문구·타입이 같음 | 한 개를 고르는 필드와 그 열린 목록 = 같은 부품의 닫힘/열림 상태. 기존 `Dropdown` 을 고치고 복제 부품을 만들지 않는다(C03·R05) | 확정 — Q-01, Q-09 |
| 누를 수 있는 영역 | Frame(233:1753) 하나가 박스 전체. 메뉴 행(233:1889 / 1906 / 1928)은 각각 독립 레이어이고 Figma 는 별도 버튼 레이어를 그리지 않음 | 필드 박스 전체가 트리거 `<button>` 하나, 각 메뉴 행은 `<li role="option">` 으로 클릭 영역 | 확정 — Q-01·Q-02·Q-09 |
| 클릭/선택/열림 동작 | 233:1865 에는 열린 목록 변형이 없고, 233:1943 은 열린 패널만 보여준다(닫힘 전환·애니메이션 없음). 기존 `Dropdown.tsx` 는 listbox 를 열고 `onValueChange` 를 부름 | 스타터 계약 유지: 클릭/Enter/Space 로 열기, 행 선택 → 값 반영·닫기·트리거 포커스 복귀·`onValueChange(value)`. 233:1943 은 그 listbox 의 시각 계약이 된다 | 확정 — Q-02·Q-09 |
| 키보드·포커스 범위 | Focus 변형 233:1854/1855/1864 는 Frame 자신의 border 만 2px #222222 로 바꾸고 바깥 크기 유지. 233:1943 에는 포커스·활성 행에 대한 별도 견본이 없고 첫 행만 #F7F7F7 + 체크 | 포커스 범위는 필드 `<button>` 하나(`:focus-visible` 이 자기 border 를 2px 로). 메뉴에서 포커스는 트리거에 남고 `aria-activedescendant` 가 활성 행을 가리킨다(스타터 방식 유지). #F7F7F7 바탕은 마우스/화살표 활성 행(`data-active`), 체크는 선택된 행(`aria-selected`) | 확정 — Q-01·Q-02·Q-10 |
| disabled 동작 | 두 노드 모두 Disabled 변형 없음(233:1865 는 4 State × 3 조합, 233:1943 은 변형 1개) | 네이티브 `disabled` 를 트리거에 전달(포커스 불가·클릭 불가·콜백 없음). 스타터의 기존 disabled 색과 `aria-disabled` 항목 처리는 그대로 두고 새 시각을 추가하지 않는다(C05, 스펙 §3) | 확정 — Q-01(기록 사항, Figma 출처 없음) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: `Dropdown` — `src/components/Dropdown/index.ts` 의 `export { Dropdown }`, `export type { DropdownProps }`. 사용처는 자기 stories 뿐이고 `my-website/` 에 페이지가 없어(glob 0개) 페이지 사용처가 없다. 이웃 부품 `Select`·`ComboBox`·`MultiSelect`·`OverflowMenu` 는 각자 다른 역할(네이티브 select / 입력 필터 / 다중 선택 / three-dot 메뉴)이라 건드리지 않는다.
- 기존 props·stories에서 확인한 지원 범위: revision 1 구현 뒤 `type`, `size`, `disabled`, `invalid`, `label`, `hasIcon`, `isLoading`, `items`, `value`, `defaultValue`, `placeholder`, `helperText`, `onValueChange`, `children` + 루트 div `HTMLAttributes`. stories 13개(전부 play 통과).
- 기존 원본 수정 또는 새 부품이 필요한 이유: 233:1943 은 이 부품의 listbox 와 같은 역할(같은 폭·같은 asset·같은 문구)이므로 같은 원본을 고친다. 별도 `Menu` 부품을 만들면 옵션 목록을 그리는 부품이 둘이 된다(R05).
- 변경할 파일:
  - `src/components/Dropdown/Dropdown.tsx` — 옵션 행에 `hasIcon` 일 때 CC 아이콘, 선택된 행에 done 체크 아이콘(인라인 SVG 추가)
  - `src/components/Dropdown/Dropdown.css` — `.ds-dropdown__list`·`.ds-dropdown__option` 을 233:1943 값으로 교체(패널 border/그림자/행 높이·padding·tint·체크), 선택 행의 pink 스타일 제거
  - `src/components/Dropdown/Dropdown.stories.tsx` — 열린 목록을 재는 story 추가(기존 13개 유지)
  - `src/components/Dropdown/Dropdown.figma.tsx` — 노드 233:1943 연결 추가(같은 부품의 두 번째 Figma 앵커)
  - `src/tokens/tokens.css` · `.ds/figma-variables.json` — 직접 고치지 않는다. 승인 뒤 `pnpm ds:figma "<233-1943 링크>"` 가 Elevation 01 을 가져와 재생성한다(Q-12)
  - `docs/plans/components/Dropdown.md` — 이 계획
- 승인된 변경에서 영향받는 기존 사용처: `Dropdown.stories.tsx` 뿐(페이지 사용처 없음). 공개 API 는 그대로다 — 새 prop 없음: 행 아이콘은 기존 `hasIcon`(Q-11), 체크는 기존 `items`/`value`/`onValueChange` 가 만드는 선택 상태에서 나온다. 기록할 효과: (1) 옵션 행의 선택 표시가 pink 바탕(`--color-primary`)에서 Figma 의 done 체크로 바뀐다 — 233:1943 에 pink 가 없으므로 근사 유지 금지(R01). (2) 목록의 안쪽 padding 4px 가 사라지고 행이 패널 끝에 붙는다(233:1899 / 1906 / 1928 이 left 0·16/17px). (3) `max-height`(240px)와 스크롤, 필드와 목록 사이 4px 간격은 Figma 가 정의하지 않아 스타터 값을 보존한다. (4) `size`·`type`·`invalid`·`helperText` 는 revision 1 과 같이 보존.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances and evidence: 두 노드 모두에서 hook 사전 분석이 안쪽 레이어를 `surrounds the part=false` 로 列挙했고, 어느 것도 다른 컴포넌트의 인스턴스가 아니다. 233:1865: `Frame`(233:1753 등), `Icon / Text`(233:1754), `Icons / Text`(233:1742), `CC icon`(233:1743), `Text`(233:1714), `Label`(233:1715), `Frame 16/18/19`, `ellipses`(233:1735/1736), `Icon`(233:1756). 233:1943: 패널(233:1868), 첫 행 배경(233:1899), `Icons / Text`(233:1889/1906/1928), `CC icon`(233:1890/1907/1929), `Icon / Text`(233:1895/1912/1934), `done`(233:1903). chevron·CC 아이콘·ellipses·done 은 모두 facts 파일에 원본 SVG 가 있는 벡터 프레임이다. 따라서 kit 부품 import 없음: 네 asset 모두 `none — drawn inside this part from the Figma SVG`(승인된 Button 의 `LoadingDots`·`CameraIcon` 과 같은 방식). 키트 `Icon` 부품의 name 은 search/close/add 뿐이라 chevron·CC·done 이 없고, `my-assets/icons/` 에 학생 아이콘이 없다(README.md 만) → Figma asset 이 출처다.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 233:1856 State=Default, Label=Off, Icon=Off · 520×51 | facts 기본 코드(233:1753/1754/1755/1756) | 지속 기본 상태 | Frame 전체 | 기준: border 1px #B0B0B0, radius 8, padding 16/12, 문구 16px #222222, fill 없음 | chevron 16×16 있음 | `<Dropdown />` → `.ds-dropdown__trigger` | confirmed (rev 1) |
| 233:1858 State=Default, Label=Off, Icon=On · 520×61 | facts-…-233-1858.tsx (233:1741/1742/1743) | 지속 상태(prop) | Frame + 선행 아이콘 | padding 16 사방, CC 아이콘 40×29 + 16px 간격, 높이 61 | chevron + CC 아이콘 | `hasIcon` → `.ds-dropdown--hasicon`, `.ds-dropdown__cc` | confirmed (rev 1) |
| 233:1857 State=Default, Label=On, Icon=Off · 520×69 | facts-…-233-1857.tsx (233:1712/1714/1715/1717) | 지속 상태(prop) | Frame + Text 문단 | 라벨 12px #717171 이 값 위 4px 간격, 높이 69 | chevron | `label` → `.ds-dropdown__label`(트리거 안), `.ds-dropdown--labelled` | confirmed (rev 1) |
| 233:1859 / 233:1861 / 233:1862 State=Hover (Icon=Off·Off / On·Off / Off·On) · 520×51 / ×69 / ×61 | facts-…-233-1859.tsx 등 | `:hover` (이벤트) | Frame | Default 와 값·구조 차이 없음 | chevron(+CC) | `:hover` 규칙 없음(Q-06) | confirmed (rev 1) |
| 233:1854 / 233:1855 / 233:1864 State=Focus (Off·Off / On·Off / Off·On) · 520×51 / ×69 / ×61 | facts-…-233-1854.tsx 등 (233:1721/1694/1834) | `:focus-visible` (이벤트) | Frame border(Label=On 은 라벨 포함) | border 2px #222222, padding·바깥 크기 그대로 | chevron(+CC) | `.ds-dropdown__trigger:focus-visible` | confirmed (rev 1) |
| 233:1853 / 233:1863 / 233:1860 State=Loading (Off·Off / On·Off / On·On) · 520×51 | facts-…-233-1853.tsx 등 (233:1733/1686/1846) | 지속 상태(prop) | Frame 내용 | 내용을 ellipses(36×8, 가운데)로 교체, border 1px 유지, 라벨·CC·chevron 미표시 | ellipses 만 | `isLoading` → `aria-busy`, `.ds-dropdown__dots` | confirmed (rev 1) |
| 233:1943 Menu / Open · 520×183 — 패널 | facts-…-233-1943.md 기본 코드(233:1868) | 지속 상태(목록이 열려 있을 때) | listbox 패널 | 흰 배경, border 1px #B0B0B0, radius 8, Elevation 01 그림자(0 4 18 0 #0000002B), 안쪽 padding 없음, 행 3개 = 183 | 없음 | `.ds-dropdown__list` | confirmed — Q-09·Q-13 |
| 233:1899 + 233:1889 메뉴 행 1 (top 0) | facts 기본 코드(233:1899/1890/1895/1896/1903) | 활성 행(`data-active`) + 선택 행(`aria-selected`) | 옵션 행 전체 | #F7F7F7 바탕, 위쪽 radius 8, padding 16, CC 아이콘 40×29 + gap 16 + 문구 16px #222222 + 오른쪽 done 24×24(#5E5E5E), 행 높이 61 | CC 아이콘 + done 체크 | `.ds-dropdown__option[data-active]`, `[aria-selected="true"] .ds-dropdown__check` | confirmed — Q-10·Q-11 |
| 233:1906 메뉴 행 2 (top 77) · 233:1928 메뉴 행 3 (top 138) | facts 기본 코드(233:1907/1912/1913, 233:1929/1934/1935) | 기본 행 | 옵션 행 전체 | 바탕 없음, 체크 없음, CC 아이콘 40×29 + gap 16 + 문구 16px #222222, 행 높이 61(=16+29+16), left 16/17px | CC 아이콘 | `.ds-dropdown__option` | confirmed — Q-11 |

- Focus 링이 감싸는 정확한 범위와 근거: 필드는 Frame 자신의 border box 뿐(233:1854·233:1855·233:1864 가 border 만 2px #222222 로 바꾸고 바깥 크기 520×51/69/61 을 유지 → 안쪽으로 자람. Label=On 에서 라벨(233:1697)은 Frame 안이므로 링이 라벨까지 감싼다). 메뉴(233:1943)에는 포커스 견본이 없고 포커스는 트리거에 남으므로 목록 안에 별도 링을 만들지 않는다(스타터 계약 유지).
- Figma 에 실제로 없는 상태·조합: 필드의 Label=On + Icon=On 동시 조합, Disabled, Invalid/error, helper text, 520px 외 크기, 선택된 값이 채워진 필드 모양, Hover 의 시각 변화. 메뉴 쪽: 닫힌 상태, 행 hover 견본(tint 가 hover 인지 selected 인지는 Q-10 으로 확정), disabled 항목, 아이콘 없는 메뉴, 스크롤/더 많은 행, 필드와 메뉴 사이 간격, 열림 애니메이션. 코드 기록: `label`+`hasIcon` 동시 전달은 두 변형 합성(높이 69), `hasIcon` 이 false 인 메뉴 행은 아이콘 없이 같은 padding 16 을 쓴다(Figma 에 그 견본이 없어 일치를 주장하지 않는다), 필드-메뉴 간격과 `max-height` 240px·스크롤은 스타터 값 보존.
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음. 233:1865 의 12개 변형과 233:1943 의 1개 변형 모두 facts 에서 `read · details read` 이고 해당 파일을 직접 읽었다. outline-only 변형 없음.
- 읽은 값의 충돌 기록: (1) text style "Body Copy/16pt Regular" 는 lineHeight 100 이지만 변형 높이(51 = 16+19+16, 61 = 16+29+16, 69 = 16+(14+4+19)+16)와 생성 코드의 `leading-[normal]` 은 19px 줄 상자를 요구 → `line-height: normal` + Figma 측정 높이 고정(승인된 Button.css 와 같은 방식). (2) Elevation 01 은 style 선언이 blur 18, 생성 코드는 `0px 4px 9px #0000002b`(Figma blur = CSS blur × 2 관례) → 값을 내가 정하지 않고 `pnpm ds:figma` 가 변환한 토큰 값을 그대로 쓴다(Q-12).

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Frame border · Default/Hover/Loading | #B0B0B0, alpha 1 / Neutral 06 | `--color-neutral-06` | `--color-border-strong` | rgb(176,176,176) | 일치 | 없음 — Q-05 확정 |
| Frame border · Focus | #222222, alpha 1 / Shade 02 | `--color-shade-02` | `--color-focus-ring` | rgb(34,34,34) | 일치 | 없음 — Q-05 확정 |
| 값/placeholder 문구 + chevron stroke | #222222, alpha 1 / Shade 02 | `--color-shade-02` | `--color-text`(currentColor) | rgb(34,34,34) | 일치 | 없음 — Q-05 확정 |
| 라벨 문구 (233:1715/1697) | #717171, alpha 1 / Neutral 07 | `--color-neutral-07` | `--color-text-secondary` | rgb(113,113,113) | 일치 | 없음 — Q-05 확정 |
| CC 아이콘 stroke·fill (233:1743, 233:1890/1907/1929) | #B0B0B0, alpha 1 / Neutral 06 | `--color-neutral-06` | `--color-border-strong` | rgb(176,176,176) | 일치 | 없음 — Q-05·Q-13 확정 |
| ellipses dot 1 / 2 / 3 | #FFFFFF / #B0B0B0 / #222222, alpha 1 | Shade 01 / Neutral 06 / Shade 02 | `--color-indicator-active` / `--color-border-strong` / `--color-text` | rgb(255,255,255) / rgb(176,176,176) / rgb(34,34,34) | 일치 | 없음 — Q-05 확정 |
| Frame fill (필드, 모든 변형) | fill 선언 없음 → 투명 | — | 토큰 없음(투명 유지) | transparent | 일치 | 없음 — Q-08 확정 |
| 메뉴 패널 배경 (233:1868) | #FFFFFF, alpha 1 / Shade 01 | `--color-shade-01` | `--color-surface-raised` | rgb(255,255,255) | 일치 | 없음 — Q-13 확정(같은 값 후보 `--color-surface`·`--color-on-primary` 등 중 뜬 패널 역할) |
| 메뉴 패널 border (233:1868) | #B0B0B0, alpha 1 / Neutral 06 | `--color-neutral-06` | `--color-border-strong` | rgb(176,176,176) | 일치 | 없음 — Q-13 확정 |
| 메뉴 패널 그림자 (233:1943) | Elevation 01: DROP_SHADOW #0000002B, offset (0,4), radius 18, spread 0 | — | **없음** → `--shadow-elevation-01`(새 layout 토큰) | 가져온 뒤 기록 | 값은 Figma 선언과 일치 예정 | 기존 토큰에 이 값이 없다(`--shadow-elevation-03` = 0 6px 16px #0000001F 는 다른 값, `--shadow-lg` 는 synthesized) → 근사 금지(R01). Q-12 로 수입 경로 확정 |
| 활성 행 바탕 (233:1899) | #F7F7F7, alpha 1 / Neutral 01 | `--color-neutral-01` | `--color-bg` | rgb(247,247,247) | 일치 | 없음 — Q-13 확정(이 값의 semantic 은 하나뿐) |
| 행 문구 (233:1896/1913/1935) | #222222, alpha 1 / Shade 02 | `--color-shade-02` | `--color-text` | rgb(34,34,34) | 일치 | 없음 — Q-13 확정 |
| done 체크 fill (233:1903) | #5E5E5E, alpha 1 / Neutral 08 | `--color-neutral-08` | `--color-text-detail` | rgb(94,94,94) | 일치 | 없음 — Q-13 확정(이 값의 semantic 은 하나뿐) |
| radius / border 폭 / 간격 | 8px / 1px·2px / 16px·12px·4px | — | `--radius-md` / `--border-width-thin`·`--border-width-thick` / `--spacing`×4·×3·×1 | 8px / 1px·2px / 16px·12px·4px | 일치 | 없음 |
| 타이포 | 필드 값·행 문구 16px 400, 라벨 12px 400, tracking 0 | — | `--font-type-body-copy-16pt-regular` 4종 / `--font-type-body-copy-12pt-regular` 4종 | 16px 400 / 12px 400 | 일치 | 없음 |

- 컴포넌트 fill 과 Figma 부모 배경을 구분한 결과: 필드 Frame 은 fill 선언 없음 → 투명(Q-08). 메뉴 패널(233:1868)은 자신이 흰 배경을 선언 → `--color-surface-raised`(부모 캔버스와 무관하게 불투명). 두 노드 모두 Figma 페이지 쪽 배경은 facts 에 없다. 키트 Storybook 캔버스는 `.storybook/docs.css` 의 `--color-bg` = #F7F7F7 이고 승인된 Button·Checkbox stories 도 별도 배경을 쓰지 않으므로 同일 캔버스를 유지한다. 기록: 필드가 투명이라 캔버스 #F7F7F7 이 비치고, 로딩 dot 1(#FFFFFF)은 그 위에서 옅게 보이며, 메뉴 행의 활성 tint(#F7F7F7)는 캔버스와 같은 값이라 목록 안에서는 패널 흰 배경과 대비로 구분된다.
- 같은 값의 후보가 여러 개일 때 선택 근거: #B0B0B0(`--color-border-strong` vs `--color-surface-placeholder`) → stroke/border 역할, #222222(`--color-text`·`--color-secondary`·`--color-border-emphasis`·`--color-focus-ring`) → 문구·체크 없는 ink 는 `--color-text`, 포커스 border 만 `--color-focus-ring`, #FFFFFF(`--color-surface-raised`·`--color-surface`·`--color-indicator-active` 등) → 뜬 패널은 `--color-surface-raised`, 로딩 dot 1 은 `--color-indicator-active`. #F7F7F7·#5E5E5E·#717171 은 후보가 하나씩. 학생이 두 표를 채팅에서 확정(Q-05, Q-13).
- 신규 token 의 사용처와 기존 token 으로 처리할 수 없는 이유: `--shadow-elevation-01` 하나 — 사용처는 `.ds-dropdown__list` 의 `box-shadow`(233:1943 의 Elevation 01). 기존 토큰으로 처리할 수 없는 이유: `--shadow-elevation-03`(0 6px 16px #0000001F), `--shadow-lg`(0 12px 32px rgba(0,0,0,.12)), `--shadow-md`, `--shadow-sm` 모두 값이 다르고, R01 이 근사·가장 가까운 토큰·섞어 만든 대체를 금지한다.
- 토큰 생성 경로·검증 계획: 승인 뒤 AI 가 `pnpm ds:figma "https://www.figma.com/design/oEQtDIgOmB5BLhwmF30WfD/Airbnb-UI-Kit--Community-?node-id=233-1943&m=dev"` 를 직접 실행한다(노드가 10분 내 캐시되어 있으면 Figma 호출 0회). `scripts/figma-tokens.mjs` 는 선언된 effect style 을 shadow 토큰으로 변환한다("Shadow converted: <name> → <value>"). 결과 Added/Changed/Kept 를 학생에게 한 문장으로 알리고, `.ds/`·`src/tokens/` 를 손으로 고치지 않는다. 수입이 그 값을 만들지 못하면 `BLOCKED_INPUT` 으로 멈추고 근사값으로 진행하지 않는다.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| chevron `imgIcon` (233:1756 등) | facts SVG `0f1fdf7ff91d9028336d9aa022257dadd202c6c9`: `<path d="M2.66667 6L8 11.3333L13.3333 6">`, viewBox 0 0 16 16 | 16×16, stroke #222222 → `--color-text`(currentColor), stroke-width 1.77778, round cap/join, 회전 없음(목록이 열리면 기존 스타터 동작대로 180°) | 필드 Default·Hover·Focus 의 세 조합 | 필드 Loading 3개, 메뉴(233:1943) | confirmed (rev 1) |
| CC 아이콘 `imgCcIcon` (필드 233:1743 · 메뉴 233:1890/1907/1929) | facts SVG `f207f08c795e69a042233b27d5e51155d8797cea`: rect x1 y1 40×29 rx2 / line (2,7)→(40,7) / circle (32,25) r1 / circle (36.0012,25.0009) r0.999835, viewBox 0 0 42 31 — 두 노드에서 해시 동일 | 표시 상자 40×29(42×31 SVG 가 `inset -3.45% -2.5%` 로 넘침) → `viewBox="1 1 40 29"` + `overflow: visible`, stroke 2 / fill #B0B0B0 → `--color-border-strong`(단색 currentColor), 회전 없음 | 필드 Icon=On(233:1858/1862/1864), 메뉴의 세 행 전부(233:1943) | 필드 Icon=Off 9개, 필드 Loading+Icon=On(233:1860), `hasIcon` 이 false 인 목록 | confirmed — Q-11 |
| ellipses `imgEllipses` (233:1736/1689/1849) | facts SVG `af11833f7186b78c9c2c36878651dbb4ecba636c`: circle r4, cx 4/18/32, cy 4, viewBox 0 0 36 8 | 36×8, fill #FFFFFF·#B0B0B0·#222222 → `--color-indicator-active`·`--color-border-strong`·`--color-text`(dot 별 클래스), 회전 없음 | 필드 Loading 3개 | 필드 비로딩 9개, 메뉴 | confirmed (rev 1) |
| done 체크 `imgDone` (233:1903) | facts SVG `05787f956fecbdbb2e63c13316eb042033350ac5`: `<path d="M9 16.2L5.5 12.7C5.11 12.31 4.49 12.31 4.1 12.7C3.71 13.09 3.71 13.71 4.1 14.1L8.29 18.29C8.68 18.68 9.31 18.68 9.7 18.29L20.3 7.7C20.69 7.31 20.69 6.69 20.3 6.3C19.91 5.91 19.29 5.91 18.9 6.3L9 16.2Z">`, viewBox 0 0 24 24, clipPath `clip0_333_2469`(rect 24×24) | 24×24, fill #5E5E5E → `--color-text-detail`(단색 currentColor), stroke 없음, 회전 없음 | 메뉴에서 선택된 행(`aria-selected="true"`) — 233:1943 의 행 1 | 선택되지 않은 행(233:1906/1928), 필드의 모든 변형 | confirmed — Q-10 |

- 스타터 chevron(`M4 6l4 4 4-4`, 1.5)은 revision 1 에서 Figma 값으로 교체했다(R03). `my-assets/icons/` 에 학생 아이콘이 없으므로 네 asset 모두 Figma 원본 SVG geometry 를 그대로 JSX 로 옮긴다.

## 8. 공개 API 와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `label?: string` | Figma 233:1715 + 기존 API | 기본 없음 | 박스 안 12px `--color-text-secondary` 줄, 값 위 4px, 박스 높이 69 | `aria-labelledby` 가 combobox 접근 이름 | confirmed — Q-01 (rev 1) |
| `hasIcon?: boolean` | Figma 233:1743(필드) + 233:1890/1907/1929(메뉴 행) | `false` | 필드: 40×29 CC 아이콘을 문구 앞에 16px 간격, padding 16 사방, 높이 61. 목록: **각 옵션 행에도 같은 CC 아이콘**을 같은 크기로 그림(Q-11) | 장식 아이콘 → `aria-hidden`, 포커스 변화 없음 | confirmed — Q-04·Q-11 |
| `isLoading?: boolean` | Figma 233:1853/1863/1860 | `false` | 내용을 dots 로 교체, `aria-busy="true"`, 높이 51, 가운데 정렬, 목록을 닫고 열리지 않게 함 | disabled 아님(포커스 유지), 클릭·키 열기 무시 | confirmed — Q-03 (rev 1) |
| `items` / `value` / `defaultValue` / `onValueChange` / `placeholder` | 기존 스타터 API + 233:1943 이 그 listbox 의 시각 계약 | `items: []`, controlled/uncontrolled | 클릭·Enter·Space 로 목록 열기(233:1943 패널), 행 클릭 → 값 반영·닫기·트리거 포커스 복귀·`onValueChange(value)`. 선택된 행에 done 체크 표시 | ArrowUp/Down·Home/End 로 활성 행 이동(`data-active` = #F7F7F7 tint), Enter/Space 선택, Escape·Tab 닫기, `disabled` 항목 건너뜀 | confirmed — Q-02·Q-09·Q-10 |
| `disabled?: boolean` | 기존 API(두 노드 모두 변형 없음) | `false` | 네이티브 `disabled` 를 트리거에 전달 | 포커스 불가·클릭 불가·콜백 없음, 기존 disabled 색 유지 | confirmed — 기록 사항 (rev 1) |
| `invalid` / `helperText` / `type`(inline) / `size` / `children` / `className` / `…rest` | 기존 스타터 API, Figma 정의 없음 | 기존과 동일 | 기존 동작 유지, focus border 규칙은 invalid 뒤에 | 기존과 동일 | confirmed — 보존(C08·G05, rev 1) |

- 새 prop 없음: 메뉴의 행 아이콘은 기존 `hasIcon` 을 따르고(Q-11), 체크는 기존 선택 상태(`items`/`value`/`onValueChange`)에서 나온다. Figma 문구: 필드 값 "Placeholder text", 라벨 "Label", 메뉴 행 문구 "Placeholder text"(3행 모두 동일 — 예시 문구라 stories 에서는 구분되는 항목 라벨을 쓴다). 컴포넌트 기본 placeholder 는 기존 i18n(`t.selectPlaceholder`) 유지.

## 9. Q&A 와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Figma 이름 "Drop Down" 이 기존 부품명과 정확히 일치하지 않음 | A 기존 `Dropdown` 수정 / B 새 부품(역할 중복, Windows 이름 충돌) | A: Update the existing Dropdown (chosen in chat) | resolved (rev 1) |
| Q-02 | 233:1865 에 열린 목록 변형이 없어 클릭 결과를 그림만으로 정할 수 없음 | A 스타터 listbox 계약 유지 / B 닫힌 필드만 | A: Open the option list (chosen in chat) | resolved (rev 1) |
| Q-03 | State=Loading 구현 방식 | A `isLoading` prop / B 범위 제외 | A: isLoading prop, like the approved Button (chosen in chat) | resolved (rev 1) |
| Q-04 | Icon=On 의 CC 아이콘 노출 방식 | A `hasIcon` + 내장 / B `icon` 슬롯 | A: hasIcon boolean + the Figma CC icon drawn inside (chosen in chat) | resolved (rev 1) |
| Q-05 | 필드 색의 semantic 후보 중복 — 역할 확정 | A 추천 표 사용 / B 일부 변경 | A: Use these roles (AI proposal, chosen in chat) | resolved (rev 1) |
| Q-06 | Hover 변형 3개가 Default 와 차이 없음, 스타터는 pink hover | A hover 변화 없음(pink 제거) / B pink 유지 | A: Match Figma: no hover change (chosen in chat) | resolved (rev 1) |
| Q-07 | Figma 필드 520px 고정 — 부품 폭 | A 컨테이너 채움 + stories 520px / B 520px 고정 | A: Fills its container (chosen in chat) | resolved (rev 1) |
| Q-08 | Frame fill 없음(투명) vs 스타터 흰 배경 | A 투명 / B 흰색 | A: Transparent, as Figma declares (chosen in chat) | resolved (rev 1) |
| Q-09 | "Menu / Open"(233:1943)의 이름이 어떤 kit 부품과도 정확히 일치하지 않음(hook name check). 같은 폭 520, CC icon asset 해시 동일, 문구·타입 동일, 노드 id 인접 | A 그 `Dropdown` 의 열린 목록 → `.ds-dropdown__list`/`__option` 을 이 디자인으로 고치고 계획을 revision 2 로 / B 별도 `Menu` 부품(옵션 목록을 그리는 부품이 둘이 됨) | A: The Dropdown's open list (chosen in chat) | resolved |
| Q-10 | 233:1943 의 행 1 만 #F7F7F7 바탕 + done 체크를 가지고, hover/selected 견본이 따로 없어 두 시각의 의미를 그림만으로 정할 수 없음(R02) | A 체크 = 선택된 행(`aria-selected`), tint = 마우스/화살표 활성 행(`data-active`) / B 둘 다 선택된 행(hover 시각 없음) / C 체크만 남기고 tint 는 제외 | A: Check = selected, tint = hover/arrow row (chosen in chat) | resolved |
| Q-11 | 메뉴의 모든 행이 같은 40×29 CC 아이콘을 보여줌 — 행 아이콘의 출처가 Figma 에 없음 | A 필드의 `hasIcon` 을 따름(같은 asset·같은 boolean, 견본 정확 재현) / B 각 item 이 자기 `icon` 을 가짐(유연하지만 asset 내장 아님) / C 행 아이콘 제외 | A: Follow the field's hasIcon (chosen in chat) | resolved |
| Q-12 | 패널 그림자 Elevation 01(0 4 18 0 #0000002B)에 대응하는 토큰이 없음 — `--shadow-elevation-03`(0 6px 16px #0000001F), `--shadow-lg/md/sm` 모두 다른 값이라 근사 금지(R01) | A 승인 뒤 `pnpm ds:figma "<233-1943 링크>"` 로 선언된 effect style 을 토큰으로 수입(변환 로그와 Added/Changed/Kept 보고) / B 그림자 없이 진행(근사 금지) | A: Import Elevation 01 with pnpm ds:figma (chosen in chat) | resolved |
| Q-13 | 메뉴 패널의 값 같은 semantic 후보 중복(흰 배경: `--color-surface-raised`/`--color-surface`/`--color-on-primary` 등) — 역할 확정. 채팅에 추천 표 하나를 보여 주고 물음 | A 표의 역할 사용 / B 일부 변경 | A: Use these roles (AI proposal, chosen in chat) | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 필드 기본 상태와 캔버스 배경 | 233:1856: 520×51, border 1px rgb(176,176,176), radius 8px, padding-left 12px, 문구 16px rgb(34,34,34), 배경 transparent, 캔버스 rgb(247,247,247) | story `play` computed style + `getBoundingClientRect` + iframe body 배경 측정 | `pnpm ai:verify Dropdown` (rev 1 에서 통과, rev 2 에서 재실행) |
| 필드 모든 상태·크기 | 높이 51 / 61(Icon=On) / 69(Label=On), Focus border 2px rgb(34,34,34) 이고 크기 변화 없음, Loading 51 + dots 만 | story `play` + 실제 Tab 포커스 + Matrix | `pnpm ai:verify Dropdown`, `node scripts/verify-render.mjs --only=Dropdown` |
| 메뉴 패널 (233:1943) | 520 폭, 배경 rgb(255,255,255), border 1px rgb(176,176,176), radius 8px, `box-shadow` 가 수입된 Elevation 01 값(none 이 아님), 안쪽 padding 0 | 열린 목록 story `play` 의 computed style | `pnpm ai:verify Dropdown` |
| 메뉴 행 (233:1899/1906/1928) | 행 높이 61, padding 16, CC 아이콘 40×29 + 16px 간격, 문구 16px rgb(34,34,34), 활성 행 배경 rgb(247,247,247), 선택 행에 24×24 done 체크(fill rgb(94,94,94)), 비선택 행에 체크 없음 | story `play` 측정 + DOM 존재 검사 | `pnpm ai:verify Dropdown` |
| 아이콘과 노출 조건 | chevron: 로딩 때 없음 · CC: `hasIcon` 일 때 필드와 행 모두 · dots: 로딩 때만 · done: 선택된 행만. 크기·경로·색 원본 일치 | story `play` + facts SVG 와 JSX 경로 대조 | `pnpm ai:verify Dropdown` + 코드 대조 기록 |
| 클릭·선택 등 기능 | 클릭/Enter/Space 로 열기, 행 클릭 → `onValueChange(value)` 1회·닫기·포커스 복귀·트리거에 선택 라벨, 로딩 중 클릭 무시 | story `play` + `fn()` 단정 | `pnpm ai:verify Dropdown`, `node scripts/verify-interactions.mjs Dropdown` |
| disabled / Tab / Focus | disabled: 포커스 불가·클릭 무반응·콜백 없음. Tab 포커스: 필드 border 2px rgb(34,34,34)(전환 150ms 후 측정). hover: border rgb(176,176,176) 유지(Q-06) | story `play` + 최종 CSS 의 `:hover` 선택자 부재 확인. 실제 포인터 hover 자동 검사는 키트에 없어 학생 Storybook 검수로 남긴다(한계 기록) | `pnpm ai:verify Dropdown` + CSS 검색 기록 |
| Nested parts identity | 해당 없음 — 중첩 kit 부품 없음(§4) | DOM 에 다른 부품 `data-testid` 없음, 네 asset 이 이 부품의 인라인 SVG | `pnpm ai:verify Dropdown` |
| Nested part → composite callback | 해당 없음(중첩 kit 부품 없음) | 검사 대상 없음 | — |
| 토큰 수입 결과 | `pnpm ds:figma` 가 Elevation 01 을 shadow 토큰으로 만들고(`Shadow converted: …`) 기존 토큰 값을 바꾸지 않음 | 명령 출력의 Added/Changed/Kept 를 학생에게 보고, `src/tokens/tokens.css` 에서 새 토큰 확인 | 명령 로그 + 토큰 파일 확인 기록 |
| 공통 규칙 및 기존 사용처 | CSS 에 primitive 직접 참조·색/간격 literal 없음(G1), 타입 오류 없음, `data-testid="ds-dropdown"` 유지, 첫 story 는 combobox 하나 + items(기존 `verify-interactions.mjs` 계약) | `pnpm ai:check Dropdown`, `pnpm typecheck`, `pnpm ds:guard` | 명령 출력 |

필수 명령: `pnpm ai:check Dropdown`, `pnpm ai:verify Dropdown`, `pnpm typecheck`, `pnpm ds:guard`, 그리고 승인 뒤 토큰 수입 `pnpm ds:figma "<233-1943 링크>"`. 추가(Storybook 실행 중일 때): `node scripts/verify-render.mjs --only=Dropdown`, `node scripts/verify-interactions.mjs Dropdown`. 명령 검사와 시각 원본 대조를 구분해 기록하고, 실행하지 않은 검사를 통과로 적지 않는다. 폰트는 "SF Pro" 가 이 환경에 없어 `--font-sans`(system-ui/Segoe UI)로 대체 렌더 → 줄 상자 높이는 환경 차이. 필드 박스는 Figma 측정값(51/61/69)으로 고정하고, 메뉴 행은 padding 16 기준이라 아이콘 있는 행만 61 로 정확히 맞는다(이 차이를 검수자에게 알린다 — V02).

## 11. 사용자 검토

- 계획 내용에 대한 사용자 결정: revision 1 — Q-01~Q-08 채팅 확정 후 "Approve revision 1" 선택으로 승인(구현·검사 완료). revision 2 — Q-09~Q-13 채팅 확정, 승인 대기. 그 외 기록 사항: Figma 에 없는 조합(필드 Label+Icon, 메뉴의 hover 견본·disabled 항목·아이콘 없는 메뉴·스크롤)은 합성 또는 스타터 보존으로 처리하고 일치를 주장하지 않음, 옵션 행의 pink 선택 스타일 → done 체크로 교체, 목록 안쪽 padding 제거, 필드-메뉴 4px 간격과 `max-height` 240px 은 스타터 보존.
- 승인한 revision: 1 (2026-12-12, 채팅 선택)
- 구현 전에 남은 조건: 학생이 revision 2 요약을 읽고 "Approve revision 2" 를 고르면 AI 가 `status: approved` 한 줄만 쓴다. 그 전에 구현 파일·토큰 입력을 고치지 않는다.
