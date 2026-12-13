/* @ds-generated 094a2fb345fadbdc — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Dropdown (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, waitFor, within } from "@storybook/test";
import { Dropdown } from "./Dropdown";

const FIGMA_URL =
  "https://www.figma.com/design/oEQtDIgOmB5BLhwmF30WfD/Airbnb-UI-Kit--Community-?node-id=233-1865&m=dev";

/** The exact copy Figma draws in 233:1865. */
const PLACEHOLDER = "Placeholder text";
const LABEL = "Label";
const ITEMS = [
  { value: "figma", label: "Figma" },
  { value: "tokens", label: "Design tokens" },
  { value: "storybook", label: "Storybook" },
  { value: "codeconnect", label: "Code Connect" },
];

const BORDER = "rgb(176, 176, 176)"; // Neutral 06 — --color-border-strong
const INK = "rgb(34, 34, 34)"; // Shade 02 — --color-text / --color-focus-ring
const LABEL_INK = "rgb(113, 113, 113)"; // Neutral 07 — --color-text-secondary

const meta = {
  title: "Components/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      story: { inline: false, iframeHeight: 560 },
      description: {
        component:
          "A field that opens a list and picks one option: Figma `Drop Down` (233:1865). The whole box is one real button, so keyboard and screen-reader behaviour stay native. Hover and Focus are CSS pseudo-states; Label, Icon and Loading are props. Figma draws no Disabled variant, so `disabled` is native-only.",
      },
    },
  },
  // Figma 의 필드는 520px 다. 부품은 컨테이너를 채우므로(계획 Q-07) story 가 그 폭을 재현한다.
  decorators: [
    (Story) => (
      <div style={{ width: 520 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    items: ITEMS,
    placeholder: PLACEHOLDER,
    type: "default",
    size: "md",
    disabled: false,
    invalid: false,
    hasIcon: false,
    isLoading: false,
    onValueChange: fn(),
  },
  argTypes: {
    type: { control: "inline-radio", options: ["default", "inline"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    disabled: { control: "boolean" },
    invalid: { control: "boolean" },
    hasIcon: { control: "boolean" },
    isLoading: { control: "boolean" },
    label: { control: "text" },
    placeholder: { control: "text" },
  },
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 233:1856 · 520×51 — Label=Off, Icon=Off: 1px Neutral 06 border, radius 8, 12px side padding,
    transparent fill, 16px Shade 02 text and the 16×16 chevron at the right. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-dropdown");
    const trigger = canvas.getByRole("combobox");

    // 캔버스(부모 배경)와 부품 fill 을 구분해서 실제 iframe 값을 잰다 — 계획 §6.
    await expect(window.getComputedStyle(document.body).backgroundColor).toBe("rgb(247, 247, 247)");

    const box = trigger.getBoundingClientRect();
    await expect(Math.round(root.getBoundingClientRect().width)).toBe(520);
    await expect(Math.round(box.width)).toBe(520);
    await expect(Math.round(box.height)).toBe(51);

    const styles = window.getComputedStyle(trigger);
    await expect(styles.borderTopWidth).toBe("1px");
    await expect(styles.borderTopColor).toBe(BORDER);
    await expect(styles.borderRadius).toBe("8px");
    await expect(styles.paddingLeft).toBe("12px");
    await expect(styles.paddingTop).toBe("0px");
    await expect(styles.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(styles.gap).toBe("16px");

    const value = root.querySelector(".ds-dropdown__placeholder")!;
    await expect(value.textContent).toBe(PLACEHOLDER);
    const valueStyles = window.getComputedStyle(value);
    await expect(valueStyles.fontSize).toBe("16px");
    await expect(valueStyles.fontWeight).toBe("400");
    await expect(valueStyles.color).toBe(INK);

    const chevron = root.querySelector(".ds-dropdown__chevron")!;
    const chevronBox = chevron.getBoundingClientRect();
    await expect(Math.round(chevronBox.width)).toBe(16);
    await expect(Math.round(chevronBox.height)).toBe(16);
    await expect(window.getComputedStyle(chevron.querySelector("path")!).stroke).toBe(INK);

    await expect(root.querySelector(".ds-dropdown__label")).toBeNull();
    await expect(root.querySelector(".ds-dropdown__cc")).toBeNull();
    await expect(root.querySelector(".ds-dropdown__dots")).toBeNull();
  },
};

/** Figma 233:1857 · 520×69 — Label=On: the 12px Neutral 07 label sits inside the border, 4px above the
    16px value line, and gives the combobox its accessible name. */
export const WithLabel: Story = {
  args: { label: LABEL },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-dropdown");
    const trigger = canvas.getByRole("combobox");
    await expect(Math.round(trigger.getBoundingClientRect().height)).toBe(69);

    const label = root.querySelector(".ds-dropdown__label")!;
    await expect(trigger.contains(label)).toBe(true);
    await expect(label.textContent).toBe(LABEL);
    const labelStyles = window.getComputedStyle(label);
    await expect(labelStyles.fontSize).toBe("12px");
    await expect(labelStyles.fontWeight).toBe("400");
    await expect(labelStyles.color).toBe(LABEL_INK);
    await expect(window.getComputedStyle(root.querySelector(".ds-dropdown__text")!).gap).toBe("4px");
    await expect(trigger.getAttribute("aria-labelledby")).toBe(label.id);
    await expect(window.getComputedStyle(root.querySelector(".ds-dropdown__placeholder")!).fontSize).toBe("16px");
  },
};

/** Figma 233:1858 · 520×61 — Icon=On: the 40×29 card icon (2px Neutral 06 strokes) comes first, the side
    padding grows to 16px and the box grows to 61. */
export const WithLeadingIcon: Story = {
  args: { hasIcon: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-dropdown");
    const trigger = canvas.getByRole("combobox");
    await expect(Math.round(trigger.getBoundingClientRect().height)).toBe(61);
    await expect(window.getComputedStyle(trigger).paddingLeft).toBe("16px");

    const cc = root.querySelector(".ds-dropdown__cc")!;
    const ccBox = cc.getBoundingClientRect();
    await expect(Math.round(ccBox.width)).toBe(40);
    await expect(Math.round(ccBox.height)).toBe(29);
    await expect(window.getComputedStyle(cc).color).toBe(BORDER);
    await expect(window.getComputedStyle(cc.querySelector("rect")!).stroke).toBe(BORDER);
    await expect(cc.querySelectorAll("circle").length).toBe(2);
    // 아이콘이 문단 앞에 온다.
    await expect(trigger.firstElementChild).toBe(cc);
    await expect(root.querySelector(".ds-dropdown__chevron")).not.toBeNull();
  },
};

/** Figma 233:1853 · 520×51 — State=Loading: only the 36×8 `ellipses` asset, centred; the chevron, the
    label and the card icon are not drawn, the border stays 1px Neutral 06, `aria-busy` is set, and a
    click neither opens the list nor calls the callback. Focus is kept (Loading is not disabled). */
export const Loading: Story = {
  args: { isLoading: true, label: LABEL, hasIcon: true, onValueChange: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await expect(Math.round(trigger.getBoundingClientRect().height)).toBe(51);
    await expect(trigger).toHaveAttribute("aria-busy", "true");
    await expect(window.getComputedStyle(trigger).justifyContent).toBe("center");
    await expect(window.getComputedStyle(trigger).borderTopColor).toBe(BORDER);

    // 필드 안에 chevron·라벨·카드 아이콘이 없다(닫힌 목록의 행 아이콘은 다른 레이어다).
    await expect(trigger.querySelector(".ds-dropdown__chevron")).toBeNull();
    await expect(trigger.querySelector(".ds-dropdown__label")).toBeNull();
    await expect(trigger.querySelector(".ds-dropdown__cc")).toBeNull();

    const dots = trigger.querySelector(".ds-dropdown__dots")!;
    const dotsBox = dots.getBoundingClientRect();
    await expect(Math.round(dotsBox.width)).toBe(36);
    await expect(Math.round(dotsBox.height)).toBe(8);
    const circles = dots.querySelectorAll("circle");
    await expect(circles.length).toBe(3);
    await expect(window.getComputedStyle(circles[0]!).fill).toBe("rgb(255, 255, 255)");
    await expect(window.getComputedStyle(circles[1]!).fill).toBe(BORDER);
    await expect(window.getComputedStyle(circles[2]!).fill).toBe(INK);

    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.getByRole("listbox", { hidden: true })).not.toBeVisible();
    await expect(args.onValueChange).toHaveBeenCalledTimes(0);
  },
};

/** Figma 233:1854 — Focus thickens the box's own border to 2px Shade 02; the outer 520×51 does not move
    and no band appears outside it. Enter opens the list, Escape closes it. */
export const Focus: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    const before = Math.round(trigger.getBoundingClientRect().height);
    await userEvent.tab();
    await expect(trigger).toHaveFocus();

    await expect(window.getComputedStyle(trigger).borderTopWidth).toBe("2px");
    await expect(window.getComputedStyle(trigger).outlineStyle).toBe("none");
    // border-color 는 150ms 전환이 끝난 뒤 값으로 읽는다(V03).
    await waitFor(() => expect(window.getComputedStyle(trigger).borderTopColor).toBe(INK));
    await expect(Math.round(trigger.getBoundingClientRect().height)).toBe(before);
    await expect(before).toBe(51);

    await userEvent.keyboard("{Enter}");
    const list = canvas.getByRole("listbox");
    await expect(list).toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Escape}");
    await expect(list).not.toBeVisible();
    await expect(trigger).toHaveFocus();
  },
};

/** Figma 233:1855 — Label=On focused: the label is inside the box, so the 2px Shade 02 border surrounds
    it too, and the 520×69 box does not change size. */
export const FocusWithLabel: Story = {
  args: { label: LABEL },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-dropdown");
    const trigger = canvas.getByRole("combobox");
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await expect(window.getComputedStyle(trigger).borderTopWidth).toBe("2px");
    await waitFor(() => expect(window.getComputedStyle(trigger).borderTopColor).toBe(INK));
    await expect(Math.round(trigger.getBoundingClientRect().height)).toBe(69);
    await expect(trigger.contains(root.querySelector(".ds-dropdown__label"))).toBe(true);
  },
};

/** Figma 233:1864 — Icon=On focused: 2px Shade 02 border, 16px padding, the box stays 520×61. */
export const FocusWithIcon: Story = {
  args: { hasIcon: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await expect(window.getComputedStyle(trigger).borderTopWidth).toBe("2px");
    await waitFor(() => expect(window.getComputedStyle(trigger).borderTopColor).toBe(INK));
    await expect(window.getComputedStyle(trigger).paddingLeft).toBe("16px");
    await expect(Math.round(trigger.getBoundingClientRect().height)).toBe(61);
  },
};

/** Figma 233:1859 / 233:1861 / 233:1862 — Hover carries exactly the Default values, so the part has no
    `:hover` rule at all and the starter's pink hover border is gone (plan Q-06). `userEvent.hover` does
    not switch on CSS `:hover`; the real-pointer look is the student's Storybook review. */
export const Hover: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await userEvent.hover(trigger);
    await expect(window.getComputedStyle(trigger).borderTopWidth).toBe("1px");
    await expect(window.getComputedStyle(trigger).borderTopColor).toBe(BORDER);
    await expect(Math.round(trigger.getBoundingClientRect().height)).toBe(51);
  },
};

/** The adopted behaviour (plan Q-02): a click opens the listbox, picking an option calls
    `onValueChange` once, shows the chosen label in the field, closes the list and returns focus. */
export const OpensAndSelects: Story = {
  args: { onValueChange: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-dropdown");
    const trigger = canvas.getByRole("combobox");

    await userEvent.click(trigger);
    const list = canvas.getByRole("listbox");
    await expect(list).toBeVisible();
    const options = canvas.getAllByRole("option");
    await expect(options.length).toBe(ITEMS.length);

    await userEvent.click(options[1]!);
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    await expect(args.onValueChange).toHaveBeenCalledWith(ITEMS[1]!.value);
    await expect(list).not.toBeVisible();
    await expect(trigger).toHaveFocus();
    await expect(root.querySelector(".ds-dropdown__value")!.textContent).toBe(ITEMS[1]!.label);
    await expect(root.querySelector(".ds-dropdown__placeholder")).toBeNull();

    // 키보드: Space 로 열고 ArrowDown + Space 로 고른다.
    await userEvent.keyboard(" ");
    await expect(list).toBeVisible();
    await userEvent.keyboard("{ArrowDown}{ }");
    await expect(list).not.toBeVisible();
    await expect(args.onValueChange).toHaveBeenCalledTimes(2);
  },
};

/** Figma 233:1943 · 520×183 — the open menu: a white panel, thin Neutral 06 border, radius 8 and the
    Elevation 01 shadow; three rows of 16px padding around the 40×29 card icon + 16px gap + 16px Shade 02
    text. The row the pointer or the arrow keys are on gets the Neutral 01 tint, and the picked row gets
    Figma's 24×24 `done` check in Neutral 08. (Figma's 183 includes its inside stroke; a CSS border sits
    outside the rows, so the panel measures 185 with the same three 61px rows.) */
export const OpenMenu: Story = {
  args: { hasIcon: true, defaultValue: ITEMS[0]!.value, items: ITEMS.slice(0, 3) },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await userEvent.click(trigger);

    const list = canvas.getByRole("listbox");
    await expect(list).toBeVisible();
    const panel = list.getBoundingClientRect();
    await expect(Math.round(panel.width)).toBe(520);
    await expect(Math.round(panel.height)).toBe(185);

    const panelStyles = window.getComputedStyle(list);
    await expect(panelStyles.backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(panelStyles.borderTopWidth).toBe("1px");
    await expect(panelStyles.borderTopColor).toBe(BORDER);
    await expect(panelStyles.borderRadius).toBe("8px");
    await expect(panelStyles.paddingTop).toBe("0px");
    await expect(panelStyles.boxShadow).toContain("0px 4px 18px");

    const options = canvas.getAllByRole("option");
    await expect(options.length).toBe(3);
    await expect(options.map((o) => Math.round(o.getBoundingClientRect().height))).toEqual([61, 61, 61]);

    for (const option of options) {
      const styles = window.getComputedStyle(option);
      await expect(styles.paddingTop).toBe("16px");
      await expect(styles.paddingLeft).toBe("16px");
      await expect(styles.gap).toBe("16px");

      const cc = option.querySelector(".ds-dropdown__cc")!;
      const ccBox = cc.getBoundingClientRect();
      await expect(Math.round(ccBox.width)).toBe(40);
      await expect(Math.round(ccBox.height)).toBe(29);
      await expect(window.getComputedStyle(cc).color).toBe(BORDER);

      const label = option.querySelector(".ds-dropdown__option-label")!;
      await expect(window.getComputedStyle(label).fontSize).toBe("16px");
      await expect(window.getComputedStyle(label).color).toBe(INK);
    }

    // 행 1 = 활성(tint) + 선택(체크) — Figma 233:1899 의 그 행.
    const first = options[0]!;
    await expect(first).toHaveAttribute("aria-selected", "true");
    await expect(first).toHaveAttribute("data-active");
    await expect(window.getComputedStyle(first).backgroundColor).toBe("rgb(247, 247, 247)");
    const check = first.querySelector(".ds-dropdown__check")!;
    const checkBox = check.getBoundingClientRect();
    await expect(Math.round(checkBox.width)).toBe(24);
    await expect(Math.round(checkBox.height)).toBe(24);
    await expect(window.getComputedStyle(check).color).toBe("rgb(94, 94, 94)");
    await expect(window.getComputedStyle(check.querySelector("path")!).fill).toBe("rgb(94, 94, 94)");
    // 체크는 행의 오른쪽 끝에 붙는다(문단이 남은 폭을 쓴다).
    await expect(Math.round(first.getBoundingClientRect().right - checkBox.right)).toBe(16);

    // 행 2·3 은 바탕도 체크도 없다(233:1906 / 233:1928).
    for (const option of options.slice(1)) {
      await expect(option).toHaveAttribute("aria-selected", "false");
      await expect(window.getComputedStyle(option).backgroundColor).toBe("rgba(0, 0, 0, 0)");
      await expect(option.querySelector(".ds-dropdown__check")).toBeNull();
    }

    // 화살표 키가 tint 를 옮긴다 — 체크는 선택된 행에 남는다.
    await userEvent.keyboard("{ArrowDown}");
    await expect(options[1]!).toHaveAttribute("data-active");
    await expect(window.getComputedStyle(options[1]!).backgroundColor).toBe("rgb(247, 247, 247)");
    await expect(window.getComputedStyle(first).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(first.querySelector(".ds-dropdown__check")).not.toBeNull();
  },
};

/** Figma draws no Disabled variant: the attribute stays native — no focus, no click, no callback — and
    keeps the starter's existing muted colours (plan §2). */
export const Disabled: Story = {
  args: { disabled: true, onValueChange: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await expect(trigger).toHaveAttribute("disabled");
    await userEvent.tab();
    await expect(trigger).not.toHaveFocus();
    await userEvent.click(trigger);
    await expect(canvas.getByRole("listbox", { hidden: true })).not.toBeVisible();
    await expect(args.onValueChange).toHaveBeenCalledTimes(0);
  },
};

/** Starter API kept unchanged — Figma 233:1865 defines no Invalid variant, so this only shows that the
    preserved prop still marks the field. */
export const Invalid: Story = {
  args: { invalid: true, helperText: "Pick a tool" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await expect(trigger).toHaveAttribute("aria-invalid", "true");
    await expect(window.getComputedStyle(trigger).borderTopWidth).toBe("2px");
    await expect(canvas.getByText("Pick a tool")).toBeInTheDocument();
  },
};

/** Starter API kept unchanged — Figma defines no inline variant. */
export const Inline: Story = {
  args: { type: "inline" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("combobox");
    await expect(window.getComputedStyle(trigger).borderTopColor).toBe("rgba(0, 0, 0, 0)");
  },
};

/** The six persistent Figma combinations, each in a 520px box: the three content variants at rest
    (233:1856 / 233:1858 / 233:1857) and the same three while loading (233:1853 / 233:1860 / 233:1863).
    Hover and Focus are event states, so they have their own stories above. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: "flex-start" }}>
      <Dropdown {...args} />
      <Dropdown {...args} hasIcon />
      <Dropdown {...args} label={LABEL} />
      <Dropdown {...args} isLoading />
      <Dropdown {...args} hasIcon isLoading />
      <Dropdown {...args} label={LABEL} isLoading />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const roots = canvas.getAllByTestId("ds-dropdown");
    await expect(roots.length).toBe(6);
    const triggers = canvas.getAllByRole("combobox");
    await expect(triggers.map((t) => Math.round(t.getBoundingClientRect().height))).toEqual([51, 61, 69, 51, 51, 51]);
    await expect(triggers.map((t) => Math.round(t.getBoundingClientRect().width))).toEqual([520, 520, 520, 520, 520, 520]);
    // 로딩 중인 세 상자는 chevron·라벨·카드 아이콘이 없고 dots 만 있다.
    for (const trigger of triggers.slice(3)) {
      await expect(trigger.querySelector(".ds-dropdown__dots")).not.toBeNull();
      await expect(trigger.querySelector(".ds-dropdown__chevron")).toBeNull();
      await expect(trigger.querySelector(".ds-dropdown__label")).toBeNull();
      await expect(trigger.querySelector(".ds-dropdown__cc")).toBeNull();
      await expect(trigger.getAttribute("aria-busy")).toBe("true");
    }
    for (const trigger of triggers.slice(0, 3)) {
      await expect(trigger.querySelector(".ds-dropdown__chevron")).not.toBeNull();
      await expect(trigger.querySelector(".ds-dropdown__dots")).toBeNull();
    }
    await expect(roots[1]!.querySelector(".ds-dropdown__cc")).not.toBeNull();
    await expect(roots[2]!.querySelector(".ds-dropdown__label")!.textContent).toBe(LABEL);
  },
};

/* Figma 의 State variant(Hover, Focus)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:focus-visible)가 처리하고, Hover 는 원본에 시각 변화가 없어 규칙이 없다.
   Label·Icon·Loading 은 지속 상태라 prop 이다(계획 §8). Disabled 변형은 Figma 에 없어서 네이티브 속성만
   전달하고 새 시각을 만들지 않는다. */
