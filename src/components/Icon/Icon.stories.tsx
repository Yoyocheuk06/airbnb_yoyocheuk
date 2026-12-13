import { createRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { IconButton } from "../IconButton";
import { Icon } from "./Icon";
import type { IconName, IconSize, IconTone, IconProps } from "./Icon";

const starterNames: IconName[] = ["add", "close", "search"];
const starterSizes: IconSize[] = ["sm", "md", "lg"];
const starterTones: IconTone[] = ["inherit", "default", "secondary"];
/** Student assets approved in Icon revision 3 (2026-12-13); geometry evidence is the plan's asset table. */
const studentNames: IconName[] = ["globe", "heart", "logo"];
const allNames: IconName[] = [...starterNames, ...studentNames];
const allSizes: IconSize[] = [...starterSizes, "xl"];
const allTones: IconTone[] = [...starterTones, "brand"];
const sizeMultiplier: Record<IconSize, number> = { sm: 3, md: 4, lg: 5, xl: 8 };
const studentViewBox: Record<string, string> = { globe: "0 0 14 14", heart: "0 0 14 13", logo: "0 0 32 32" };
const rootRef = createRef<SVGSVGElement>();
const onClick = fn();
const onDisabledClick = fn();

const meta = {
  title: "Components/Icon",
  component: Icon,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  decorators: [(Story) => <>
    <style>{"body { background: var(--color-bg); }"}</style>
    <div style={{ background: "var(--color-bg)", color: "var(--color-text)", padding: "calc(var(--spacing) * 4)" }}><Story /></div>
  </>],
  args: { name: "add" },
  argTypes: {
    name: { control: "inline-radio", options: allNames },
    size: { control: "inline-radio", options: allSizes },
    tone: { control: "inline-radio", options: allTones },
  },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

function toneProbeColor(tone: IconTone) {
  if (tone === "inherit") return "inherit";
  if (tone === "brand") return "var(--color-primary)";
  return `var(--color-text${tone === "secondary" ? "-secondary" : ""})`;
}

async function checkSizeAndColor(element: SVGSVGElement, size: IconSize, tone: IconTone) {
  const win = element.ownerDocument.defaultView!;
  const actual = win.getComputedStyle(element);
  const spacing = parseFloat(actual.getPropertyValue("--spacing"));
  const expectedSize = spacing * sizeMultiplier[size];
  await expect(parseFloat(actual.width)).toBe(expectedSize);
  await expect(parseFloat(actual.height)).toBe(expectedSize);
  const probe = element.ownerDocument.createElement("span");
  probe.style.color = toneProbeColor(tone);
  probe.style.backgroundColor = "var(--color-bg)";
  element.parentElement!.append(probe);
  try {
    await expect(actual.color).toBe(win.getComputedStyle(probe).color);
    await expect(win.getComputedStyle(element.ownerDocument.body).backgroundColor).toBe(win.getComputedStyle(probe).backgroundColor);
  }
  finally { probe.remove(); }
}

async function checkAria(element: SVGSVGElement, decorative: boolean, label?: string) {
  await expect(element).toHaveAttribute("fill", "currentColor");
  await expect(element).toHaveAttribute("focusable", "false");
  await expect(element).not.toHaveAttribute("tabindex");
  await expect(element).not.toHaveAttribute("transform");
  if (decorative) {
    await expect(element).toHaveAttribute("aria-hidden", "true");
    await expect(element).not.toHaveAttribute("role");
    await expect(element).not.toHaveAttribute("aria-label");
  } else {
    await expect(element).not.toHaveAttribute("aria-hidden");
    await expect(element).toHaveAttribute("role", "img");
    await expect(element).toHaveAccessibleName(label!);
  }
}

/** Checks the approved original's geometry and ARIA, and the standalone size and color worked out from tokens. */
async function checkIcon(element: SVGSVGElement, props: IconProps) {
  const { name, size = "md", tone = "inherit", decorative = true, label } = props;
  await expect(element).toHaveAttribute("viewBox", "0 0 16 16");
  await checkAria(element, decorative, label);
  const path = element.querySelector("path")!;
  await expect(element.querySelectorAll("path")).toHaveLength(1);
  await expect(path).toHaveAttribute("d", {
    add: "M8 3v10M3 8h10", close: "M4 4l8 8M12 4l-8 8", search: "M10.5 10.5L14 14",
  }[name as "add" | "close" | "search"]);
  await expect(path).toHaveAttribute("stroke", "currentColor");
  await expect(path).toHaveAttribute("stroke-width", name === "add" ? "1.6" : "1.5");
  await expect(path).toHaveAttribute("stroke-linecap", "round");
  await expect(path).not.toHaveAttribute("transform");
  if (name === "search") {
    const circle = element.querySelector("circle")!;
    await expect(element.querySelectorAll("circle")).toHaveLength(1);
    for (const [attr, value] of Object.entries({ cx: "7", cy: "7", r: "4.5", stroke: "currentColor", "stroke-width": "1.5", fill: "none" })) {
      await expect(circle).toHaveAttribute(attr, value);
    }
    await expect(path).not.toHaveAttribute("fill");
  } else {
    await expect(element.querySelector("circle")).toBeNull();
    await expect(path).toHaveAttribute("fill", "none");
  }
  await checkSizeAndColor(element, size, tone);
}

/** Checks the revision-3 student assets: their own viewBox, one filled path, no stroke, no redraw. */
async function checkStudentIcon(element: SVGSVGElement, props: IconProps) {
  const { name, size = "md", tone = "inherit", decorative = true, label } = props;
  await expect(element).toHaveAttribute("viewBox", studentViewBox[name]);
  await checkAria(element, decorative, label);
  const path = element.querySelector("path")!;
  await expect(element.querySelectorAll("path")).toHaveLength(1);
  await expect(element.querySelectorAll("circle")).toHaveLength(0);
  await expect(path).toHaveAttribute("fill", "currentColor");
  await expect(path).not.toHaveAttribute("stroke");
  await expect(path).not.toHaveAttribute("transform");
  await expect((path.getAttribute("d") ?? "").length).toBeGreaterThan(100);
  await checkSizeAndColor(element, size, tone);
}

export const Default: Story = {
  render: (args) => <Icon {...args} ref={rootRef} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const element = canvas.getByTestId("ds-icon") as unknown as SVGSVGElement;
    await expect(rootRef.current).toBe(element);
    await checkIcon(element, args);
    if (args.decorative !== false) await expect(canvas.queryByRole("img")).toBeNull();
  },
};

export const Close: Story = {
  args: { name: "close" },
  play: async ({ args, canvasElement }) => {
    await checkIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, args);
  },
};

export const Search: Story = {
  args: { name: "search" },
  play: async ({ args, canvasElement }) => {
    await checkIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, args);
  },
};

export const Assets: Story = {
  render: (args) => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {starterNames.map((name) => <Icon key={name} {...args} name={name} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    await expect(elements).toHaveLength(3);
    for (const [index, name] of starterNames.entries()) await checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, name });
  },
};

/** The three student assets from my-assets/icons, each with its own viewBox and filled path. */
export const StudentAssets: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)", alignItems: "center" }}>
    {studentNames.map((name) => <Icon key={name} name={name} />)}
  </div>,
  play: async ({ canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    await expect(elements).toHaveLength(3);
    for (const [index, name] of studentNames.entries()) {
      await checkStudentIcon(elements[index] as unknown as SVGSVGElement, { name });
    }
  },
};

/** The logo mark keeps its Figma red through the brand tone at its source size, 32px. */
export const LogoBrand: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Icon name="logo" size="xl" tone="brand" />,
  play: async ({ canvasElement }) => {
    await checkStudentIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, { name: "logo", size: "xl", tone: "brand" });
  },
};

export const HeartMeaningful: Story = {
  args: { name: "heart", decorative: false, label: "Save" },
  play: async ({ args, canvasElement }) => {
    const element = within(canvasElement).getByRole("img", { name: args.label }) as unknown as SVGSVGElement;
    await checkStudentIcon(element, args);
  },
};

export const Sizes: Story = {
  render: (args) => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)", alignItems: "center" }}>
    {allSizes.map((size) => <Icon key={size} {...args} size={size} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    for (const [index, size] of allSizes.entries()) await checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, size });
  },
};

export const Tones: Story = {
  render: (args) => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)", color: "var(--color-text-secondary)", alignItems: "center" }}>
    {allTones.map((tone) => <Icon key={tone} {...args} tone={tone} />)}
  </div>,
  play: async ({ args, canvasElement }) => {
    const elements = within(canvasElement).getAllByTestId("ds-icon");
    for (const [index, tone] of allTones.entries()) await checkIcon(elements[index] as unknown as SVGSVGElement, { ...args, tone });
  },
};

export const Meaningful: Story = {
  args: { name: "search", decorative: false, label: "Search" },
  play: async ({ args, canvasElement }) => {
    const element = within(canvasElement).getByRole("img", { name: args.label }) as unknown as SVGSVGElement;
    await checkIcon(element, args);
  },
};

/** 3 starter names × 3 sizes × 3 tones × 2 modes (decorative / meaningful). */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "grid", gap: "calc(var(--spacing) * 3)" }}>
    {starterNames.flatMap((name) => starterSizes.flatMap((size) => starterTones.flatMap((tone) => [true, false].map((decorative) => (
      <div key={`${name}-${size}-${tone}-${decorative}`}>
        <Icon name={name} size={size} tone={tone} decorative={decorative} label={decorative ? undefined : `${name} ${size} ${tone}`} />
        {` ${name} / ${size} / ${tone} / ${decorative ? "decorative" : "meaningful"}`}
      </div>
    )))))}
  </div>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const elements = canvas.getAllByTestId("ds-icon");
    await expect(elements).toHaveLength(54);
    await expect(canvas.getAllByRole("img")).toHaveLength(27);
    let index = 0;
    for (const name of starterNames) for (const size of starterSizes) for (const tone of starterTones) for (const decorative of [true, false]) {
      await checkIcon(elements[index++] as unknown as SVGSVGElement, { name, size, tone, decorative, label: decorative ? undefined : `${name} ${size} ${tone}` });
    }
  },
};

/** Wrong input is checked in an isolated server render, so no error screen is left on the normal canvas. */
export const InputContract: Story = {
  parameters: { controls: { disable: true } },
  render: () => <Icon name="add" />,
  play: async ({ canvasElement }) => {
    await checkIcon(within(canvasElement).getByTestId("ds-icon") as unknown as SVGSVGElement, { name: "add" });
    const invalidNames = ["missing", "toString", "__proto__"];
    for (const name of invalidNames) {
      await expect(() => renderToStaticMarkup(<Icon name={name as IconName} />)).toThrow("name is not registered");
    }
    for (const label of [undefined, "", "   "]) {
      await expect(() => renderToStaticMarkup(<Icon name="search" decorative={false} label={label} />)).toThrow("non-empty label");
    }
    await expect(() => renderToStaticMarkup(<Icon name="add" label="중복 이름" />)).toThrow("label in decorative mode");
    await expect(() => renderToStaticMarkup(<Icon name="close" decorative={false} label="닫기" />)).not.toThrow();
  },
};

/** Uses only the existing public IconButton API. The slot size and color, click, Tab and disabled belong to the parent. */
export const WithIconButton: Story = {
  parameters: { controls: { disable: true } },
  render: () => <div style={{ display: "flex", gap: "calc(var(--spacing) * 3)" }}>
    {(["sm", "md", "lg"] as const).map((size) => <IconButton key={size} size={size} label={`Search ${size}`} icon={<Icon name="search" />} onClick={onClick} />)}
    <IconButton disabled label="Search (disabled)" icon={<Icon name="search" />} onClick={onDisabledClick} />
    <IconButton label="Next action" icon={<Icon name="add" />} onClick={onClick} />
    <IconButton label="Language" icon={<Icon name="globe" />} onClick={onClick} />
  </div>,
  play: async ({ canvasElement }) => {
    onClick.mockClear();
    onDisabledClick.mockClear();
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole("button");
    await expect(buttons).toHaveLength(6);
    await expect(canvas.queryByRole("img")).toBeNull();
    for (const [index, button] of buttons.entries()) {
      const svg = button.querySelector("svg")!;
      const slot = svg.parentElement!;
      const win = button.ownerDocument.defaultView!;
      const expectedSize = parseFloat(win.getComputedStyle(button).getPropertyValue("--spacing")) * (index === 2 ? 5 : 4);
      await expect(parseFloat(win.getComputedStyle(svg).width)).toBe(expectedSize);
      await expect(parseFloat(win.getComputedStyle(svg).height)).toBe(expectedSize);
      await expect(svg.getBoundingClientRect().width).toBe(slot.getBoundingClientRect().width);
      await expect(win.getComputedStyle(svg).color).toBe(win.getComputedStyle(button).color);
      await expect(button).toHaveAccessibleName(button.getAttribute("aria-label")!);
      await expect(svg).toHaveAttribute("aria-hidden", "true");
      await expect(svg).not.toHaveAttribute("tabindex");
      await userEvent.click(button);
    }
    await expect(onClick).toHaveBeenCalledTimes(5);
    await expect(onDisabledClick).not.toHaveBeenCalled();
    await expect(buttons[3]).toBeDisabled();
    buttons[0]!.focus();
    await userEvent.tab();
    await expect(buttons[1]).toHaveFocus();
    await userEvent.tab();
    await expect(buttons[2]).toHaveFocus();
    await userEvent.tab();
    await expect(buttons[4]).toHaveFocus();
    await userEvent.tab();
    await expect(buttons[5]).toHaveFocus();
  },
};
