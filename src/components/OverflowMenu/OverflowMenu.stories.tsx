/* @ds-generated d53aa0d736c050b5 — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: OverflowMenu (standard)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, waitFor, within } from "@storybook/test";
import { OverflowMenu } from "./OverflowMenu";
import type { OverflowMenuEntry } from "./OverflowMenu";

const FIGMA_URL =
  "https://www.figma.com/design/oEQtDIgOmB5BLhwmF30WfD/Airbnb-UI-Kit--Community-?node-id=237-2184&m=dev";

/** The exact rows, order and weights Figma draws in 237:2184. */
const SIGN_UP = "Sign up";
const LOG_IN = "Log in";
const HOST_HOME = "Host your home";
const HOST_EXPERIENCE = "Host an experience";
const HELP = "Help";
const LABELS = [SIGN_UP, LOG_IN, HOST_HOME, HOST_EXPERIENCE, HELP];

const INK = "rgb(34, 34, 34)"; // Shade 02 — --color-text
const HAIRLINE = "rgb(221, 221, 221)"; // Neutral 03 — --color-border

const figmaItems = (): OverflowMenuEntry[] => [
  { id: "signup", label: SIGN_UP, emphasis: true, onSelect: fn() },
  { id: "login", label: LOG_IN, onSelect: fn() },
  { id: "separator", label: "", divider: true },
  { id: "host-home", label: HOST_HOME, onSelect: fn() },
  { id: "host-experience", label: HOST_EXPERIENCE, onSelect: fn() },
  { id: "help", label: HELP, onSelect: fn() },
];

const meta = {
  title: "Components/OverflowMenu",
  component: OverflowMenu,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      story: { inline: false, iframeHeight: 440 },
      description: {
        component:
          "A menu that opens from a button: Figma `Drop down / Open` (237:2184). Inside `role=\"menu\"` you move with the arrow keys, not Tab, and a `divider` entry is skipped by them. Hover and Focus keep the starter's visuals — Figma draws no specimen for them.",
      },
    },
  },
  args: { size: "md", align: "start", flipped: false },
  argTypes: {
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    align: { control: "inline-radio", options: ["start", "end"] },
    flipped: { control: "boolean" },
  },
} satisfies Meta<typeof OverflowMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The closed part: Figma 237:2184 draws only the open panel, so the three-dot trigger keeps the
    starter's look and size. This story is first on purpose — the kit's real-pointer check
    (`verify-interactions.mjs`) opens the first story and clicks the trigger itself. */
export const Trigger: Story = {
  args: { items: figmaItems() },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-overflowmenu");
    const trigger = canvas.getByRole("button");
    await expect(root.firstElementChild).toBe(trigger);
    await expect(trigger).toHaveAttribute("aria-haspopup", "menu");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger.getAttribute("aria-label")).toBeTruthy();
    const box = trigger.getBoundingClientRect();
    await expect(Math.round(box.width)).toBe(32);
    await expect(Math.round(box.height)).toBe(32);
    await expect(trigger.querySelectorAll("circle").length).toBe(3);
    await expect(canvas.getByRole("menu", { hidden: true })).not.toBeVisible();
  },
};

/** Figma 237:2184 · 243×254 — the open panel: white, no border, 16 corners, Elevation 01, 24 padding top
    and bottom, 24 between rows, five 14px Shade 02 rows ("Sign up" in Semibold) and a full-width 1px
    Neutral 03 hairline after "Log in". (Figma's 254 assumes SF Pro's 17px line box; the fallback font
    here is taller, so the gaps and the width are asserted, not the total.) */
export const OpenMenu: Story = {
  args: { items: figmaItems() },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-overflowmenu");
    await userEvent.click(canvas.getByRole("button"));

    const panel = canvas.getByRole("menu");
    await expect(panel).toBeVisible();
    // 캔버스(부모 배경)와 패널 fill 을 구분해서 실제 iframe 값을 잰다 — 계획 §6.
    await expect(window.getComputedStyle(document.body).backgroundColor).toBe("rgb(247, 247, 247)");

    const panelBox = panel.getBoundingClientRect();
    await expect(Math.round(panelBox.width)).toBe(243);
    const panelStyles = window.getComputedStyle(panel);
    await expect(panelStyles.backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(panelStyles.borderTopWidth).toBe("0px");
    await expect(panelStyles.borderRadius).toBe("16px");
    await expect(panelStyles.boxShadow).toContain("0px 4px 18px");
    await expect(panelStyles.paddingTop).toBe("24px");
    await expect(panelStyles.paddingBottom).toBe("24px");
    await expect(panelStyles.paddingLeft).toBe("0px");
    await expect(panelStyles.gap).toBe("24px");

    const rows = canvas.getAllByRole("menuitem");
    await expect(rows.length).toBe(5);
    await expect(rows.map((row) => row.textContent)).toEqual(LABELS);

    for (const row of rows) {
      const styles = window.getComputedStyle(row);
      await expect(styles.fontSize).toBe("14px");
      await expect(styles.color).toBe(INK);
      await expect(styles.paddingLeft).toBe("24px");
      await expect(styles.paddingTop).toBe("0px");
      await expect(row).toHaveAttribute("tabindex", "-1");
    }
    // 237:2178 "Sign up" 만 Semibold(590), 나머지는 Regular(400).
    await expect(rows.map((row) => window.getComputedStyle(row).fontWeight)).toEqual([
      "590",
      "400",
      "400",
      "400",
      "400",
    ]);

    // 237:2183 hairline — 패널 폭 전체, 1px, "Log in" 과 "Host your home" 사이.
    const divider = canvas.getByRole("separator");
    const dividerBox = divider.getBoundingClientRect();
    await expect(Math.round(dividerBox.width)).toBe(243);
    await expect(Math.round(dividerBox.height)).toBe(1);
    await expect(window.getComputedStyle(divider).backgroundColor).toBe(HAIRLINE);
    await expect(divider.previousElementSibling!.textContent).toBe(LOG_IN);
    await expect(divider.nextElementSibling!.textContent).toBe(HOST_HOME);

    // 세로 리듬: 인접 행 사이 24, 행과 hairline 사이 24.
    const gap = (a: Element, b: Element) =>
      Math.round(b.getBoundingClientRect().top - a.getBoundingClientRect().bottom);
    await expect(gap(rows[0]!, rows[1]!)).toBe(24);
    await expect(gap(rows[1]!, divider)).toBe(24);
    await expect(gap(divider, rows[2]!)).toBe(24);
    await expect(gap(rows[3]!, rows[4]!)).toBe(24);
    await expect(Math.round(panelBox.top - rows[0]!.getBoundingClientRect().top)).toBe(-24);
    await expect(root.querySelector(".ds-overflowmenu__item--emphasis")).not.toBeNull();
  },
};

/** The adopted contract (plan Q-02): a row runs its own `onSelect`, the menu closes and focus goes back
    to the trigger. Arrow keys move inside the menu and skip the hairline; Escape closes it. */
export const SelectsAndCloses: Story = {
  args: { items: figmaItems() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button");

    await userEvent.click(trigger);
    const panel = canvas.getByRole("menu");
    await expect(panel).toBeVisible();
    const rows = canvas.getAllByRole("menuitem");
    await waitFor(() => expect(rows[0]).toHaveFocus());

    // 화살표 이동은 hairline 을 건너뛴다: Sign up → Log in → Host your home.
    await userEvent.keyboard("{ArrowDown}");
    await expect(rows[1]).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(rows[2]).toHaveFocus();
    await expect(rows[2]!.textContent).toBe(HOST_HOME);
    await userEvent.keyboard("{End}");
    await expect(rows[4]).toHaveFocus();

    await userEvent.keyboard("{Escape}");
    await expect(panel).not.toBeVisible();
    await expect(trigger).toHaveFocus();

    // 행 클릭 → 그 행의 onSelect 만 한 번.
    await userEvent.click(trigger);
    await userEvent.click(canvas.getAllByRole("menuitem")[1]!);
    await expect(args.items?.[1]?.onSelect).toHaveBeenCalledTimes(1);
    await expect(args.items?.[0]?.onSelect).toHaveBeenCalledTimes(0);
    await expect(panel).not.toBeVisible();
    await expect(trigger).toHaveFocus();
  },
};

/** Starter API kept — Figma 237:2184 draws no disabled or danger specimen, so this only shows that both
    still behave: a disabled row cannot be picked and is skipped by the arrow keys. */
export const DisabledAndDanger: Story = {
  args: {
    items: [
      { id: "edit", label: "Edit", onSelect: fn() },
      { id: "locked", label: "Locked", disabled: true, onSelect: fn() },
      { id: "delete", label: "Delete", danger: true, onSelect: fn() },
    ] as OverflowMenuEntry[],
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button");
    await userEvent.click(trigger);
    const rows = canvas.getAllByRole("menuitem");
    await waitFor(() => expect(rows[0]).toHaveFocus());

    await expect(rows[1]).toHaveAttribute("disabled");
    await expect(window.getComputedStyle(rows[2]!).color).toBe("rgb(193, 53, 21)");

    // 화살표가 disabled 행을 건너뛴다.
    await userEvent.keyboard("{ArrowDown}");
    await expect(rows[2]).toHaveFocus();

    await userEvent.click(rows[1]!);
    await expect(canvas.getByRole("menu")).toBeVisible();

    await userEvent.click(rows[2]!);
    await expect(canvas.getByRole("menu", { hidden: true })).not.toBeVisible();
    void args;
  },
};

/** Starter API kept — Figma defines no flipped specimen; the panel opens above the trigger. */
export const Flipped: Story = {
  args: { items: figmaItems(), flipped: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button");
    await userEvent.click(trigger);
    const panel = canvas.getByRole("menu");
    await expect(panel).toBeVisible();
    // flipped — 패널이 트리거 아래가 아니라 위에 뜬다. abspos 라서 computed top 은 used value(px)로
    // 해석되므로 위치는 실제 상자로 잰다: 트리거 위쪽 4px(기존 `bottom: calc(100% + var(--spacing))`).
    const panelBox = panel.getBoundingClientRect();
    const triggerBox = trigger.getBoundingClientRect();
    await expect(panelBox.bottom).toBeLessThanOrEqual(triggerBox.top);
    await expect(Math.round(triggerBox.top - panelBox.bottom)).toBe(4);
    await expect(Math.round(panelBox.width)).toBe(243);
  },
};

/** Starter API kept — `size` changes only the three-dot trigger; Figma defines one panel size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  args: { items: figmaItems() },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {(["start", "end"] as const).map((align) => (
            <OverflowMenu key={align} {...args} size={size} align={align} />
          ))}
        </div>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const roots = canvas.getAllByTestId("ds-overflowmenu");
    await expect(roots.length).toBe(6);
    const triggers = roots.map((root) => root.querySelector("button")!);
    await expect(triggers.map((t) => Math.round(t.getBoundingClientRect().width))).toEqual([
      28, 28, 32, 32, 40, 40,
    ]);
  },
};

/* Figma 의 이 노드는 열린 패널 하나다(237:2184). hover·focus·disabled·danger·size·align·flipped 견본이
   없어서 기존 스타터 값을 보존하고 새 시각을 만들지 않는다(계획 Q-08·§5).
   divider·emphasis 는 지속 상태라 items 의 필드이고, 열림/닫힘은 CSS 가 아니라 실제 상태로 처리한다. */
