/* @ds-generated 40e7c3a660d685af — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Button (0:4856)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

const FIGMA_URL =
  "https://www.figma.com/design/SAMPLEKEY123/?node-id=0-4856";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A button that runs the main action. Use only one Primary button per screen." } },
  },
  args: { variant: "primary", size: "m", hasIcon: false, isLoading: false, children: "Button", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "outline", "tertiary"] },
    size: { control: "inline-radio", options: ["l", "m", "s"] },
    hasIcon: { control: "boolean" },
    isLoading: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

/** Figma 238:2189 / 238:2223 — flat #222222 fill with a white label. Figma draws no hover or pressed
    difference (238:2191 / 238:2193 / 238:2225 / 238:2227 are identical to Default), so there is no rule. */
export const Secondary: Story = {
  args: { variant: "secondary", onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    const styles = window.getComputedStyle(button);
    await expect(styles.backgroundColor).toBe("rgb(34, 34, 34)");
    await expect(styles.backgroundImage).toBe("none");
    await expect(styles.color).toBe("rgb(255, 255, 255)");
    await expect(styles.borderRadius).toBe("8px");
    await expect(Math.round(button.getBoundingClientRect().height)).toBe(48);
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Outline: Story = {
  args: { variant: "outline" },
};

/** Figma 238:2273 — Size=Small: transparent fill, a 1px #222222 outline, a #222222 13px label, 48px tall.
    The width hugs the label, so it is not asserted: "SF Pro" is not installed here and the fallback font is
    a different width than the 91px Figma measured. */
export const Tertiary: Story = {
  args: { variant: "tertiary", onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    const styles = window.getComputedStyle(button);
    await expect(styles.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(styles.backgroundImage).toBe("none");
    await expect(styles.borderTopWidth).toBe("1px");
    await expect(styles.borderTopStyle).toBe("solid");
    await expect(styles.borderTopColor).toBe("rgb(34, 34, 34)");
    await expect(styles.color).toBe("rgb(34, 34, 34)");
    await expect(styles.borderRadius).toBe("8px");
    await expect(styles.fontSize).toBe("13px");
    await expect(styles.fontWeight).toBe("590");
    await expect(styles.lineHeight).toBe("normal");
    await expect(Math.round(button.getBoundingClientRect().height)).toBe(48);
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

/** The camera belongs to the secondary set only (Q-18): set 238:2153 has no Icon=On variant, so with
    variant="primary" hasIcon still adds just the class and draws nothing. */
export const HasIcon: Story = {
  args: { hasIcon: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toHaveClass("ds-button--hasicon");
    await expect(button.querySelector(".ds-button__icon")).toBeNull();
  },
};

/** Every Figma variant side by side, to compare with Figma — Type × Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["primary","secondary","outline","tertiary"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {(["l","m","s"] as const).map((size) => (
            <Button key={size} {...args} variant={variant} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};

/** Figma 238:2180 / 238:2183 — keyboard focus paints a 2px light border inside the box
    and a 4px dark band outside it, without moving the layout. */
export const Focus: Story = {
  args: { variant: "primary", size: "m" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    const before = button.getBoundingClientRect();
    await userEvent.tab();
    await expect(button).toHaveFocus();
    const styles = window.getComputedStyle(button);
    await expect(styles.outlineStyle).toBe("solid");
    await expect(styles.outlineWidth).toBe("4px");
    await expect(styles.outlineColor).toBe("rgb(34, 34, 34)");
    await expect(styles.boxShadow).toContain("inset");
    await expect(styles.boxShadow).toContain("rgb(211, 211, 211)");
    const after = button.getBoundingClientRect();
    await expect(after.width).toBe(before.width);
    await expect(after.height).toBe(before.height);
  },
};

/** Figma 238:2186 / 238:2158 — native disabled: flat #DDDDDD fill, white label, no callback. */
export const Disabled: Story = {
  args: { variant: "primary", size: "m", disabled: true, onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toHaveAttribute("disabled");
    const styles = window.getComputedStyle(button);
    await expect(styles.backgroundColor).toBe("rgb(221, 221, 221)");
    await expect(styles.backgroundImage).toBe("none");
    await expect(styles.color).toBe("rgb(255, 255, 255)");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(0);
  },
};

/** Figma 238:2168 / 238:2174 — isLoading swaps the label for the 36×8 `ellipses` asset,
    keeps the 48px box, stays focusable and swallows the click. */
export const Loading: Story = {
  args: { variant: "primary", size: "m", isLoading: true, onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button.textContent).toBe("");
    const dots = Array.from(button.querySelectorAll<SVGCircleElement>(".ds-button__spinner-dot"));
    await expect(dots.length).toBe(3);
    await expect(dots.map((dot) => dot.getAttribute("cx"))).toEqual(["4", "18", "32"]);
    await expect(dots.map((dot) => dot.getAttribute("r"))).toEqual(["4", "4", "4"]);
    await expect(dots.map((dot) => window.getComputedStyle(dot).fill)).toEqual([
      "rgb(235, 235, 235)",
      "rgb(255, 255, 255)",
      "rgb(255, 255, 255)",
    ]);
    await expect(Math.round(button.getBoundingClientRect().height)).toBe(48);
    // Loading is not disabled: Tab still reaches the button, but the click is swallowed.
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(0);
  },
};

/** Figma 238:2203 — Icon=On: the 16×16 `Camera alt` asset 4px before the label, drawn from Figma's SVG. */
export const SecondaryIcon: Story = {
  args: { variant: "secondary", size: "l", hasIcon: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    const icon = button.querySelector<SVGSVGElement>(".ds-button__icon");
    await expect(icon).not.toBeNull();
    await expect(icon!.getAttribute("viewBox")).toBe("0 0 16 16");
    await expect(icon!.getAttribute("aria-hidden")).toBe("true");
    const glyphs = Array.from(button.querySelectorAll<SVGPathElement>(".ds-button__icon-glyph"));
    await expect(glyphs.length).toBe(2);
    await expect(glyphs.map((glyph) => window.getComputedStyle(glyph).fill)).toEqual([
      "rgb(255, 255, 255)",
      "rgb(255, 255, 255)",
    ]);
    const iconBox = icon!.getBoundingClientRect();
    await expect(Math.round(iconBox.width)).toBe(16);
    await expect(Math.round(iconBox.height)).toBe(16);
    await expect(window.getComputedStyle(button).gap).toBe("4px");
    // Figma's order in 238:2203: the icon first, then the label.
    await expect(button.firstElementChild).toBe(icon);
    await expect(button.textContent).toBe("Button");
  },
};

/** Figma 238:2237 / 238:2253 — keyboard focus paints the light border inside the unchanged box and the
    dark band outside it; on the dark secondary fill only the light border is visible. */
export const SecondaryFocus: Story = {
  args: { variant: "secondary", size: "m" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    const before = button.getBoundingClientRect();
    await userEvent.tab();
    await expect(button).toHaveFocus();
    const styles = window.getComputedStyle(button);
    await expect(styles.outlineStyle).toBe("solid");
    await expect(styles.outlineWidth).toBe("4px");
    await expect(styles.outlineColor).toBe("rgb(34, 34, 34)");
    await expect(styles.boxShadow).toContain("inset");
    await expect(styles.boxShadow).toContain("rgb(211, 211, 211)");
    await expect(styles.backgroundColor).toBe("rgb(34, 34, 34)");
    const after = button.getBoundingClientRect();
    await expect(after.width).toBe(before.width);
    await expect(after.height).toBe(before.height);
  },
};

/** Figma 238:2195 / 238:2221 — native disabled: flat #DDDDDD, white label, no camera icon, no callback. */
export const SecondaryDisabled: Story = {
  args: { variant: "secondary", size: "m", hasIcon: true, disabled: true, onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toHaveAttribute("disabled");
    await expect(button.querySelector(".ds-button__icon")).toBeNull();
    const styles = window.getComputedStyle(button);
    await expect(styles.backgroundColor).toBe("rgb(221, 221, 221)");
    await expect(styles.backgroundImage).toBe("none");
    await expect(styles.color).toBe("rgb(255, 255, 255)");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(0);
  },
};

/** Figma 238:2197 / 238:2247 — loading keeps the dark fill (primary turns #DDDDDD), swaps the label and
    the icon for the three dots, stays focusable and swallows the click. */
export const SecondaryLoading: Story = {
  args: { variant: "secondary", size: "m", hasIcon: true, isLoading: true, onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button.querySelector(".ds-button__icon")).toBeNull();
    await expect(button.textContent).toBe("");
    await expect(window.getComputedStyle(button).backgroundColor).toBe("rgb(34, 34, 34)");
    const dots = Array.from(button.querySelectorAll<SVGCircleElement>(".ds-button__spinner-dot"));
    await expect(dots.length).toBe(3);
    await expect(dots.map((dot) => dot.getAttribute("cx"))).toEqual(["4", "18", "32"]);
    await expect(dots.map((dot) => window.getComputedStyle(dot).fill)).toEqual([
      "rgb(235, 235, 235)",
      "rgb(255, 255, 255)",
      "rgb(255, 255, 255)",
    ]);
    await expect(Math.round(button.getBoundingClientRect().height)).toBe(48);
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(0);
  },
};

/** Figma 238:2271 — Size=Full Width fills its container, 47px tall, 14px vertical padding and no horizontal
    padding, with the 16pt Semibold label. The 520px wrapper is the width of the sheet Figma measured it in. */
export const TertiaryFullWidth: Story = {
  args: { variant: "tertiary", size: "l" },
  render: (args) => (
    <div style={{ width: 520 }}>
      <Button {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    const styles = window.getComputedStyle(button);
    const box = button.getBoundingClientRect();
    await expect(Math.round(box.width)).toBe(520);
    await expect(Math.round(box.height)).toBe(47);
    await expect(styles.paddingTop).toBe("14px");
    await expect(styles.paddingBottom).toBe("14px");
    await expect(styles.paddingLeft).toBe("0px");
    await expect(styles.paddingRight).toBe("0px");
    await expect(styles.fontSize).toBe("16px");
    await expect(styles.fontWeight).toBe("590");
    await expect(styles.borderTopWidth).toBe("1px");
    await expect(styles.borderTopColor).toBe("rgb(34, 34, 34)");
    await expect(styles.color).toBe("rgb(34, 34, 34)");
    await expect(styles.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(button.textContent).toBe("Button");
  },
};

/** Figma 238:2273 — Size=Small hugs its content: 48px tall, 16px vertical and 24px horizontal padding, with
    the 13pt Semibold label. */
export const TertiarySmall: Story = {
  args: { variant: "tertiary", size: "s" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    const styles = window.getComputedStyle(button);
    await expect(styles.paddingTop).toBe("16px");
    await expect(styles.paddingBottom).toBe("16px");
    await expect(styles.paddingLeft).toBe("24px");
    await expect(styles.paddingRight).toBe("24px");
    await expect(styles.fontSize).toBe("13px");
    await expect(styles.fontWeight).toBe("590");
    await expect(Math.round(button.getBoundingClientRect().height)).toBe(48);
  },
};

/** Figma 238:2294 — keyboard focus only thickens the button's own border, 1px to 2.5px, same colour. Figma
    draws no wrapper, no outer band and no light inner border here, so the starter outline is replaced rather
    than added to, and the 520×47 box does not move. Browsers snap a border width to whole device pixels, so
    the 2.5px the CSS specifies computes as 2px at a device pixel ratio of 1. */
export const TertiaryFocus: Story = {
  args: { variant: "tertiary", size: "l" },
  render: (args) => (
    <div style={{ width: 520 }}>
      <Button {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    const before = button.getBoundingClientRect();
    await expect(window.getComputedStyle(button).borderTopWidth).toBe("1px");
    await userEvent.tab();
    await expect(button).toHaveFocus();
    const styles = window.getComputedStyle(button);
    await expect(styles.outlineStyle).toBe("none");
    await expect(styles.borderTopWidth).toBe("2px");
    await expect(styles.borderTopStyle).toBe("solid");
    await expect(styles.borderTopColor).toBe("rgb(34, 34, 34)");
    await expect(styles.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    const after = button.getBoundingClientRect();
    await expect(Math.round(after.width)).toBe(Math.round(before.width));
    await expect(Math.round(after.height)).toBe(Math.round(before.height));
  },
};

/** Figma 238:2283 draws the Small focus state as a #2222220D wash — Shade 02 at 5% alpha, which no token in
    the palette can express (plan Q-21). Rather than leave a keyboard user with no indicator, size="m" and
    size="s" keep the starter outline (plan Q-26). This story pins that deliberate deviation. */
export const TertiarySmallFocus: Story = {
  args: { variant: "tertiary", size: "m" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await userEvent.tab();
    await expect(button).toHaveFocus();
    const styles = window.getComputedStyle(button);
    await expect(styles.outlineStyle).toBe("solid");
    await expect(styles.outlineWidth).toBe("2px");
    await expect(styles.outlineColor).toBe("rgb(255, 56, 92)");
    await expect(styles.borderTopWidth).toBe("1px");
    await expect(styles.backgroundColor).toBe("rgba(0, 0, 0, 0)");
  },
};

/** Figma 238:2257 / 246:6117 — native disabled: flat #DDDDDD, white label, the outline gone, no callback.
    238:2307 (Disabled + Small) holds a pasted Secondary Buttons instance in Figma; per plan Q-23 it is a
    source error and the small size takes these same values through the shared size rule. */
export const TertiaryDisabled: Story = {
  args: { variant: "tertiary", size: "m", disabled: true, onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toHaveAttribute("disabled");
    const styles = window.getComputedStyle(button);
    await expect(styles.backgroundColor).toBe("rgb(221, 221, 221)");
    await expect(styles.backgroundImage).toBe("none");
    await expect(styles.color).toBe("rgb(255, 255, 255)");
    await expect(styles.borderTopColor).toBe("rgba(0, 0, 0, 0)");
    await expect(Math.round(button.getBoundingClientRect().height)).toBe(48);
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(0);
  },
};

/** Figma 238:2259 / 238:2265 — isLoading drops the outline, paints #DDDDDD and swaps the label for the same
    36×8 `ellipses` asset the other variants use. The dots keep primary's roles because the fill underneath is
    the same #DDDDDD. Loading is not disabled: Tab still reaches it, the click is swallowed. */
export const TertiaryLoading: Story = {
  args: { variant: "tertiary", size: "m", isLoading: true, onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(button.textContent).toBe("");
    const styles = window.getComputedStyle(button);
    await expect(styles.backgroundColor).toBe("rgb(221, 221, 221)");
    await expect(styles.backgroundImage).toBe("none");
    await expect(styles.borderTopColor).toBe("rgba(0, 0, 0, 0)");
    const dots = Array.from(button.querySelectorAll<SVGCircleElement>(".ds-button__spinner-dot"));
    await expect(dots.length).toBe(3);
    await expect(dots.map((dot) => dot.getAttribute("cx"))).toEqual(["4", "18", "32"]);
    await expect(dots.map((dot) => dot.getAttribute("r"))).toEqual(["4", "4", "4"]);
    await expect(dots.map((dot) => window.getComputedStyle(dot).fill)).toEqual([
      "rgb(235, 235, 235)",
      "rgb(255, 255, 255)",
      "rgb(255, 255, 255)",
    ]);
    await expect(Math.round(button.getBoundingClientRect().height)).toBe(48);
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(0);
  },
};

/** The five Icon=On variants of set 238:2256 hold a 24×24 frame whose asset is a cropped raster PNG, not
    vector geometry, and my-assets/icons/ holds no such file, so they are out of scope (plan Q-22). hasIcon
    keeps today's behaviour for tertiary: the class is added and nothing is drawn. */
export const TertiaryHasIcon: Story = {
  args: { variant: "tertiary", hasIcon: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toHaveClass("ds-button--hasicon");
    await expect(button.querySelector(".ds-button__icon")).toBeNull();
    await expect(button.textContent).toBe("Button");
  },
};

/* Figma 의 State variant(hover, pressed, disabled)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
