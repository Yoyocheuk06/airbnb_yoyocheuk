/* @ds-generated 1cd6efc8d8c89bbb — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Checkbox (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Checkbox } from "./Checkbox";

/** The exact copy Figma draws in 209:1419. */
const LABEL = "Shared room";
const DESCRIPTION = "A sleeping space and common areas that may be shared with others";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/oEQtDIgOmB5BLhwmF30WfD/Airbnb-UI-Kit--Community-?node-id=209-1419&m=dev",
    },
    docs: {
      description: {
        component:
          "A checkbox for turning one option on or off: Figma `Checkboxes with labels` (209:1419). The native input is the 24×24 box, so keyboard, form and screen-reader behaviour stay native. Hover and Focus are CSS pseudo-states; Figma declares no Disabled variant, so `disabled` is native-only.",
      },
    },
  },
  args: { size: "medium", label: LABEL, onChange: fn() },
  argTypes: {
    size: { control: "inline-radio", options: ["medium", "small"] },
    label: { control: "text" },
    description: { control: "text" },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 208:3816 · 356×59 — Medium with the Sub Text line: top-aligned row, 12px gap, 24×24 box. */
export const MediumUnchecked: Story = {
  args: { description: DESCRIPTION },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-checkbox");
    const input = canvas.getByRole("checkbox") as HTMLInputElement;
    const box = input.getBoundingClientRect();
    await expect(Math.round(box.width)).toBe(24);
    await expect(Math.round(box.height)).toBe(24);

    const styles = window.getComputedStyle(input);
    await expect(styles.backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(styles.borderTopWidth).toBe("1px");
    await expect(styles.borderTopColor).toBe("rgb(194, 194, 194)");
    await expect(styles.borderRadius).toBe("4px");
    await expect(window.getComputedStyle(root).gap).toBe("12px");
    await expect(window.getComputedStyle(root).alignItems).toBe("flex-start");

    const label = root.querySelector(".ds-checkbox__label")!;
    await expect(label.textContent).toBe(LABEL);
    await expect(window.getComputedStyle(label).fontSize).toBe("16px");
    await expect(window.getComputedStyle(label).color).toBe("rgb(34, 34, 34)");
    const description = root.querySelector(".ds-checkbox__description")!;
    await expect(description.textContent).toBe(DESCRIPTION);
    await expect(window.getComputedStyle(description).fontSize).toBe("14px");
    await expect(window.getComputedStyle(description).color).toBe("rgb(94, 94, 94)");
    await expect(window.getComputedStyle(description).maxWidth).toBe("320px");

    await expect(root.querySelector(".ds-checkbox__check")).not.toBeNull();
    await expect(window.getComputedStyle(root.querySelector(".ds-checkbox__check")!).display).toBe("none");

    await userEvent.click(input);
    await expect(args.onChange).toHaveBeenCalledTimes(1);
    await expect(input.checked).toBe(true);
  },
};

/** Figma 208:3829 — checked: solid ink box with the white check glyph from the Figma asset. */
export const MediumChecked: Story = {
  args: { description: DESCRIPTION, defaultChecked: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-checkbox");
    const input = canvas.getByRole("checkbox") as HTMLInputElement;
    await expect(input.checked).toBe(true);

    const styles = window.getComputedStyle(input);
    await expect(styles.backgroundColor).toBe("rgb(34, 34, 34)");
    await expect(styles.borderTopColor).toBe("rgb(34, 34, 34)");
    const check = root.querySelector(".ds-checkbox__check")!;
    await expect(window.getComputedStyle(check).display).toBe("block");
    await expect(window.getComputedStyle(check.querySelector("path")!).fill).toBe("rgb(255, 255, 255)");
  },
};

/** Figma 208:4023 · 133×24 — Medium without the Sub Text line: the row centres on the box. */
export const MediumNoDescription: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-checkbox");
    await expect(root.querySelector(".ds-checkbox__description")).toBeNull();
    await expect(window.getComputedStyle(root).alignItems).toBe("center");
    await expect(Math.round(root.getBoundingClientRect().height)).toBe(24);
    await expect(window.getComputedStyle(root.querySelector(".ds-checkbox__label")!).fontSize).toBe("16px");
  },
};

/** Figma 213:1757 · 109×24 — Size=Small: only the label shrinks to 12px; the box stays 24×24. */
export const SmallUnchecked: Story = {
  args: { size: "small" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-checkbox");
    const input = canvas.getByRole("checkbox") as HTMLInputElement;
    await expect(Math.round(input.getBoundingClientRect().width)).toBe(24);
    await expect(Math.round(root.getBoundingClientRect().height)).toBe(24);
    await expect(window.getComputedStyle(root).alignItems).toBe("center");
    const label = root.querySelector(".ds-checkbox__label")!;
    await expect(window.getComputedStyle(label).fontSize).toBe("12px");
    await expect(window.getComputedStyle(label).color).toBe("rgb(34, 34, 34)");
  },
};

/** Figma 213:1819 — Size=Small, checked: the same 24×24 ink box and glyph. */
export const SmallChecked: Story = {
  args: { size: "small", defaultChecked: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-checkbox");
    const input = canvas.getByRole("checkbox") as HTMLInputElement;
    await expect(input.checked).toBe(true);
    await expect(window.getComputedStyle(input).backgroundColor).toBe("rgb(34, 34, 34)");
    await expect(window.getComputedStyle(root.querySelector(".ds-checkbox__check")!).display).toBe("block");
    await expect(window.getComputedStyle(root.querySelector(".ds-checkbox__label")!).fontSize).toBe("12px");
  },
};

/** Figma 208:3828 — the hover look is a real pointer state, so the story only shows it; the border
    change is asserted by a Playwright run with a real mouse (plan §10), not by userEvent.hover. */
export const HoverUnchecked: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("checkbox") as HTMLInputElement;
    await expect(window.getComputedStyle(input).borderTopColor).toBe("rgb(194, 194, 194)");
  },
};

/** Figma 208:3873 / 208:3872 — keyboard focus paints the 2px band 2px outside the box (outer radius 8)
    and darkens the inner outline; Space toggles through the native input. */
export const FocusAndKeyboard: Story = {
  args: { onChange: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("checkbox") as HTMLInputElement;
    await userEvent.tab();
    await expect(input).toHaveFocus();

    const styles = window.getComputedStyle(input);
    await expect(styles.outlineStyle).toBe("solid");
    await expect(styles.outlineWidth).toBe("2px");
    await expect(styles.outlineColor).toBe("rgb(34, 34, 34)");
    await expect(styles.outlineOffset).toBe("2px");
    // 208:3563 — the focused unchecked box also darkens its own outline.
    await expect(styles.borderTopColor).toBe("rgb(34, 34, 34)");

    await userEvent.keyboard(" ");
    await expect(args.onChange).toHaveBeenCalledTimes(1);
    await expect(input.checked).toBe(true);
    // Checked keeps the ring but its own outline is the ink fill, not a darker border.
    await expect(window.getComputedStyle(input).borderTopColor).toBe("rgb(34, 34, 34)");
  },
};

/** The label is the input's <label htmlFor>, so clicking the text toggles the box. */
export const LabelClick: Story = {
  args: { onChange: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("checkbox") as HTMLInputElement;
    await userEvent.click(canvas.getByText(LABEL));
    await expect(args.onChange).toHaveBeenCalledTimes(1);
    await expect(input.checked).toBe(true);
  },
};

/** Figma declares no Disabled variant: the attribute stays native and adds no styling (plan Q-04). */
export const Disabled: Story = {
  args: { disabled: true, onChange: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("checkbox") as HTMLInputElement;
    await expect(input).toHaveAttribute("disabled");
    await expect(window.getComputedStyle(input).borderTopColor).toBe("rgb(194, 194, 194)");
    await userEvent.click(input);
    await expect(args.onChange).toHaveBeenCalledTimes(0);
    await expect(input.checked).toBe(false);
  },
};

/** The six Default combinations Figma draws: Medium with/without the Sub Text line and Small, each
    unchecked and checked. Hover and Focus rows are covered by their own stories above. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: "flex-start" }}>
      <Checkbox {...args} description={DESCRIPTION} />
      <Checkbox {...args} description={DESCRIPTION} defaultChecked />
      <Checkbox {...args} />
      <Checkbox {...args} defaultChecked />
      <Checkbox {...args} size="small" />
      <Checkbox {...args} size="small" defaultChecked />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const boxes = canvas.getAllByRole("checkbox") as HTMLInputElement[];
    await expect(boxes.length).toBe(6);
    await expect(boxes.map((box) => box.checked)).toEqual([false, true, false, true, false, true]);
    await expect(boxes.every((box) => Math.round(box.getBoundingClientRect().width) === 24)).toBe(true);
  },
};

/** Figma 209:1420 · 208:3598 — the bare control with no label at all: only the 24×24 box. */
export const ControlDefault: Story = {
  args: { label: undefined, description: undefined, onChange: fn() },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-checkbox");
    const input = canvas.getByRole("checkbox") as HTMLInputElement;
    await expect(root.querySelector("label")).toBeNull();
    const box = root.getBoundingClientRect();
    await expect(Math.round(box.width)).toBe(24);
    await expect(Math.round(box.height)).toBe(24);
    const styles = window.getComputedStyle(input);
    await expect(styles.backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(styles.borderTopColor).toBe("rgb(194, 194, 194)");
    await expect(styles.borderRadius).toBe("4px");
    await userEvent.click(input);
    await expect(input.checked).toBe(true);
  },
};

/** Figma 209:1420 · 208:3600 — bare and checked: solid ink box, white glyph, no label. */
export const ControlChecked: Story = {
  args: { label: undefined, description: undefined, defaultChecked: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-checkbox");
    const input = canvas.getByRole("checkbox") as HTMLInputElement;
    await expect(root.querySelector("label")).toBeNull();
    await expect(input.checked).toBe(true);
    await expect(window.getComputedStyle(input).backgroundColor).toBe("rgb(34, 34, 34)");
    await expect(window.getComputedStyle(root.querySelector(".ds-checkbox__check")!).display).toBe("block");
  },
};

/** Figma 209:1420 · 208:3597 / 208:3596 — bare and focused: the 2px band 2px outside the box. */
export const ControlFocus: Story = {
  args: { label: undefined, description: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("checkbox") as HTMLInputElement;
    await userEvent.tab();
    await expect(input).toHaveFocus();
    const styles = window.getComputedStyle(input);
    await expect(styles.outlineWidth).toBe("2px");
    await expect(styles.outlineColor).toBe("rgb(34, 34, 34)");
    await expect(styles.outlineOffset).toBe("2px");
    await expect(styles.borderTopColor).toBe("rgb(34, 34, 34)");
  },
};

/** Figma 209:1420 · 208:3599 / 208:3595 — bare hover is a real pointer state; the border change is
    asserted by the Playwright run with a real mouse (plan §10), this story only shows it. */
export const ControlHover: Story = {
  args: { label: undefined, description: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("checkbox") as HTMLInputElement;
    await expect(window.getComputedStyle(input).borderTopColor).toBe("rgb(194, 194, 194)");
  },
};

/** The two persistent statuses of 209:1420 side by side; Hover and Focus stay event stories above. */
export const ControlMatrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <Checkbox />
      <Checkbox defaultChecked />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const roots = canvas.getAllByTestId("ds-checkbox");
    await expect(roots.length).toBe(2);
    await expect(roots[0]!.querySelector("label")).toBeNull();
    await expect(roots[1]!.querySelector("label")).toBeNull();
    const boxes = canvas.getAllByRole("checkbox") as HTMLInputElement[];
    await expect(boxes.length).toBe(2);
    await expect(boxes.map((box) => box.checked)).toEqual([false, true]);
    await expect(boxes.every((box) => Math.round(box.getBoundingClientRect().width) === 24)).toBe(true);
  },
};

/* Figma 의 State variant(hover, focus) 는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:focus-visible)와 네이티브 checked·disabled 가 처리한다.
   Disabled 변형은 Figma 에 없어서 시각 story 를 만들지 않는다(계획 Q-04). */
