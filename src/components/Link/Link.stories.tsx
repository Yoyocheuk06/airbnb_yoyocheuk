/* @ds-generated bdf1c6cef5079ffb — `pnpm ds:gen` 이 만든 파일입니다.
   기준선: Link (core)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Link } from "./Link";

/** Figma "Links" 238:2309 — Type=Subtle Link|Legal Link · Size=Small|Medium · Icon=On|Off · State=Default|Focus.
    Copy is the source copy of each variant: Show (238:2310), Cleaning fee (238:2325), Show more (238:2314),
    Terms of Service (238:2329). */
const FIGMA_URL =
  "https://www.figma.com/design/oEQtDIgOmB5BLhwmF30WfD/Airbnb-UI-Kit--Community-?node-id=238-2309";

const meta = {
  title: "Components/Link",
  component: Link,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "A text link. Use it only to go to another page — to run an action, use Button. Size sets the text style (sm = 12pt Semibold underlined, md = 14pt Semibold plain), Type sets the colour.",
      },
    },
  },
  args: {
    href: "#",
    children: "Cleaning fee",
    variant: "subtle",
    size: "md",
    hasIcon: false,
    disabled: false,
    external: false,
    onClick: fn(),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["subtle", "legal"] },
    size: { control: "inline-radio", options: ["sm", "md"] },
    hasIcon: { control: "boolean" },
    disabled: { control: "boolean" },
    external: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 238:2325 — Default · Medium · Subtle Link · Icon=Off: 14px/590 "Cleaning fee" in #222222, no
    underline, no fill, and a real href. The box height is not asserted: Figma's `line-height: normal` is
    defined by SF Pro (17px there), which is not installed here, so the fallback font decides it. */
export const Default: Story = {
  args: { variant: "subtle", size: "md", onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await expect(link).toBeInTheDocument();
    await expect(link).toHaveAttribute("href", "#");
    const styles = window.getComputedStyle(link);
    await expect(styles.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(styles.backgroundImage).toBe("none");
    await expect(styles.color).toBe("rgb(34, 34, 34)");
    await expect(styles.fontSize).toBe("14px");
    await expect(styles.fontWeight).toBe("590");
    await expect(styles.lineHeight).toBe("normal");
    await expect(styles.textDecorationLine).toBe("none");
    await expect(styles.outlineStyle).toBe("none");
    await expect(link.querySelector(".ds-link__icon")).toBeNull();
    await userEvent.click(link);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

/** Figma 238:2310 — Default · Small · Subtle Link: 12px/590 underlined "Show" in #222222. */
export const SmallSubtle: Story = {
  args: { variant: "subtle", size: "sm", children: "Show" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    const styles = window.getComputedStyle(link);
    await expect(styles.fontSize).toBe("12px");
    await expect(styles.fontWeight).toBe("590");
    await expect(styles.textDecorationLine).toBe("underline");
    await expect(styles.color).toBe("rgb(34, 34, 34)");
    await expect(styles.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(styles.outlineStyle).toBe("none");
  },
};

/** Figma 238:2329 — Default · Small · Legal Link: the same 12px/590 underlined text in #004CC4. */
export const Legal: Story = {
  args: { variant: "legal", size: "sm", children: "Terms of Service" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    const styles = window.getComputedStyle(link);
    await expect(styles.color).toBe("rgb(0, 76, 196)");
    await expect(styles.fontSize).toBe("12px");
    await expect(styles.fontWeight).toBe("590");
    await expect(styles.textDecorationLine).toBe("underline");
    await expect(styles.backgroundColor).toBe("rgba(0, 0, 0, 0)");
  },
};

/** Figma 238:2314 — Icon=On: the 16×16 `Keyboard arrow right` 4px after the label, drawn from the Figma
    SVG, in the label's own colour. Per the plan (Q-04) hasIcon draws it for any Type/Size combination. */
export const HasIcon: Story = {
  args: { variant: "subtle", size: "md", hasIcon: true, children: "Show more" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await expect(link).toHaveClass("ds-link--hasicon");
    const icon = link.querySelector<SVGSVGElement>(".ds-link__icon");
    await expect(icon).not.toBeNull();
    await expect(icon!.getAttribute("viewBox")).toBe("0 0 16 16");
    await expect(icon!.getAttribute("aria-hidden")).toBe("true");
    const path = icon!.querySelector<SVGPathElement>("path");
    await expect(path).not.toBeNull();
    await expect(path!.getAttribute("d")).toBe("M6 12L10 8L6 4");
    await expect(path!.getAttribute("stroke-width")).toBe("1.33333");
    await expect(path!.getAttribute("stroke-linecap")).toBe("round");
    await expect(path!.getAttribute("stroke-linejoin")).toBe("round");
    await expect(window.getComputedStyle(path!).stroke).toBe("rgb(34, 34, 34)");
    const box = icon!.getBoundingClientRect();
    await expect(Math.round(box.width)).toBe(16);
    await expect(Math.round(box.height)).toBe(16);
    await expect(window.getComputedStyle(link).gap).toBe("4px");
    // Figma's order in 238:2314: the label first, then the arrow.
    await expect(link.lastElementChild).toBe(icon);
    await expect(link.textContent).toBe("Show more");
  },
};

/** Figma 238:2312 / 238:2319 / 238:2327 / 238:2331 — keyboard focus draws the ring around the link's own
    box with 2px of space on every side: 1.5px at Small Subtle, 2px at Medium Subtle (arrow included) and
    2px in #004CC4 at Legal. An outline never moves the layout, so the boxes are measured before and after. */
export const Focus: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 24, justifyItems: "start" }}>
      <Link {...args} variant="subtle" size="sm">Show</Link>
      <Link {...args} variant="subtle" size="md" hasIcon>Show more</Link>
      <Link {...args} variant="legal" size="sm">Terms of Service</Link>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const links = canvas.getAllByTestId("ds-link");
    await expect(links.length).toBe(3);
    const before = links.map((link) => link.getBoundingClientRect());
    // Figma draws each ring so that its outer edge sits 2px from the content (the focus frame's border plus
    // its 2px padding). The CSS declares Figma's own numbers — a 1.5px ring 0.5px out for Small Subtle — but
    // Blink snaps an outline's width and offset to whole device pixels (the same thing Button's 2.5px focus
    // border does), so at a device pixel ratio of 1 that ring computes as 1px wide 1px out. Its outer edge
    // still lands on Figma's 2px; only the stroke is thinner than the 1.5px Figma measures.
    const rings = [
      { width: "1px", offset: "1px", outer: 2, color: "rgb(34, 34, 34)", radius: "4px" },
      { width: "2px", offset: "0px", outer: 2, color: "rgb(34, 34, 34)", radius: "4px" },
      { width: "2px", offset: "0px", outer: 2, color: "rgb(0, 76, 196)", radius: "2px" },
    ];
    for (const [index, link] of links.entries()) {
      const ring = rings[index]!;
      const box = before[index]!;
      await userEvent.tab();
      await expect(link).toHaveFocus();
      const styles = window.getComputedStyle(link);
      await expect(styles.outlineStyle).toBe("solid");
      await expect(styles.outlineWidth).toBe(ring.width);
      await expect(styles.outlineOffset).toBe(ring.offset);
      await expect(styles.outlineColor).toBe(ring.color);
      await expect(styles.borderRadius).toBe(ring.radius);
      await expect(parseFloat(styles.outlineOffset) + parseFloat(styles.outlineWidth)).toBe(ring.outer);
      const after = link.getBoundingClientRect();
      await expect(Math.round(after.width)).toBe(Math.round(box.width));
      await expect(Math.round(after.height)).toBe(Math.round(box.height));
    }
  },
};

/** Figma 238:2331 — the Legal ring on its own: 2px #004CC4 with a 2px radius, 2px away from the label. */
export const FocusLegal: Story = {
  args: { variant: "legal", size: "sm", children: "Terms of Service" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    const before = link.getBoundingClientRect();
    await expect(window.getComputedStyle(link).outlineStyle).toBe("none");
    await userEvent.tab();
    await expect(link).toHaveFocus();
    const styles = window.getComputedStyle(link);
    await expect(styles.outlineStyle).toBe("solid");
    await expect(styles.outlineWidth).toBe("2px");
    await expect(styles.outlineOffset).toBe("0px");
    await expect(styles.outlineColor).toBe("rgb(0, 76, 196)");
    await expect(styles.borderRadius).toBe("2px");
    await expect(styles.color).toBe("rgb(0, 76, 196)");
    await expect(styles.textDecorationLine).toBe("underline");
    const after = link.getBoundingClientRect();
    await expect(Math.round(after.width)).toBe(Math.round(before.width));
    await expect(Math.round(after.height)).toBe(Math.round(before.height));
  },
};

/** No Figma specimen — the adopted starter contract: `disabled` removes href, so the link goes nowhere,
    and an anchor without href is not a Tab stop. */
export const Disabled: Story = {
  args: { disabled: true, onClick: fn() },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await expect(link).not.toHaveAttribute("href");
    await expect(link).toHaveAttribute("aria-disabled", "true");
    await expect(link).toHaveAttribute("role", "link");
    const styles = window.getComputedStyle(link);
    await expect(styles.color).toBe("rgb(194, 194, 194)");
    await expect(styles.textDecorationLine).toBe("none");
    await expect(styles.cursor).toBe("not-allowed");
    await userEvent.tab();
    await expect(link).not.toHaveFocus();
  },
};

/** No Figma specimen — the adopted starter contract: a new window plus the screen-reader note. */
export const External: Story = {
  args: { external: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const link = canvas.getByTestId("ds-link");
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    await expect(link.querySelector(".ds-link__external")).not.toBeNull();
    const note = link.querySelector(".ds-link__sr");
    await expect(note).not.toBeNull();
    await expect((note!.textContent ?? "").length).toBeGreaterThan(0);
  },
};

/** Every Figma variant side by side, to compare with Figma — Type × Size × Icon, at the source copy.
    Figma declares Icon=On only for Medium Subtle and Legal only at Small; the other cells follow the same
    two shared rules (plan Q-04) and are marked as extrapolated. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => {
    const cells: Array<{ variant: "subtle" | "legal"; size: "sm" | "md"; hasIcon?: boolean; label: string; note: string }> = [
      { variant: "subtle", size: "sm", label: "Show", note: "238:2310" },
      { variant: "subtle", size: "md", label: "Cleaning fee", note: "238:2325" },
      { variant: "subtle", size: "md", hasIcon: true, label: "Show more", note: "238:2314" },
      { variant: "legal", size: "sm", label: "Terms of Service", note: "238:2329" },
      { variant: "legal", size: "md", label: "Terms of Service", note: "not in Figma" },
      { variant: "legal", size: "md", hasIcon: true, label: "Terms of Service", note: "not in Figma" },
    ];
    return (
      <div style={{ display: "grid", gap: 12, justifyItems: "start" }}>
        {cells.map((cell) => (
          <div key={`${cell.variant}-${cell.size}-${cell.hasIcon ? "icon" : "noicon"}`} style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <Link {...args} variant={cell.variant} size={cell.size} hasIcon={cell.hasIcon}>{cell.label}</Link>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: "var(--text-type-body-copy-12pt-regular)", color: "var(--color-text-secondary)" }}>{cell.note}</span>
          </div>
        ))}
      </div>
    );
  },
};

/* Figma 의 State variant(Focus)는 prop 이 아니다. 코드에서는 CSS :focus-visible 이 처리하고,
   Figma 에 Hover·Pressed·Visited 견본이 없어 그 규칙은 없다(plan Q-04).
   Disabled 는 네이티브 속성(href 제거 + aria-disabled)으로 연결한다. */
