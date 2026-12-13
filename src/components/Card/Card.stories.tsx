/* @ds-generated 4650abfccde1267b — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Card (0:5400)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/SAMPLEKEY123/?node-id=0-5400";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "A presentational listing card: Figma `Card` (238:2378) with six `Card type` variants. Every prop is optional and an omitted prop renders no element, so the component carries no invented copy. Nothing in it is clickable — the Reserve block of the Reservation Card is a drawn gradient block, not a button.",
      },
    },
  },
  args: { variant: "default" },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["default", "sleep", "reservation", "reservation-confirmation", "discount", "map"],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 238:2494 · 303×387 — picture area, heart, title + two details, price, rating, carousel dots. */
export const DefaultCard: Story = {
  args: {
    variant: "default",
    title: "Groveland, California",
    details: ["Yosemite National Park", "Oct 23 - 28"],
    price: "$289",
    priceUnit: "night",
    rating: "4.91",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    const box = card.getBoundingClientRect();
    await expect(Math.round(box.width)).toBe(303);
    await expect(Math.round(box.height)).toBe(387);

    const image = card.querySelector(".ds-card__image");
    await expect(image).not.toBeNull();
    const imageStyles = window.getComputedStyle(image!);
    await expect(imageStyles.backgroundColor).toBe("rgb(176, 176, 176)");
    await expect(imageStyles.borderRadius).toBe("12px");
    await expect(Math.round(image!.getBoundingClientRect().height)).toBe(287);

    // The heart keeps Figma's own values: no token can express the 30% wash (plan Q-07).
    const heartPath = card.querySelector(".ds-card__heart path");
    await expect(heartPath).not.toBeNull();
    await expect(window.getComputedStyle(heartPath!).fill).toBe("rgb(34, 34, 34)");
    await expect(window.getComputedStyle(heartPath!).fillOpacity).toBe("0.3");
    await expect(window.getComputedStyle(heartPath!).stroke).toBe("rgb(255, 255, 255)");

    const dots = Array.from(card.querySelectorAll(".ds-card__dot"));
    await expect(dots.length).toBe(5);
    await expect(window.getComputedStyle(dots[0]!).fill).toBe("rgb(255, 255, 255)");
    await expect(window.getComputedStyle(dots[1]!).fill).toBe("rgb(221, 221, 221)");
    await expect(window.getComputedStyle(dots[4]!).fill).toBe("rgb(221, 221, 221)");

    const title = card.querySelector(".ds-card__title")!;
    await expect(title.textContent).toBe("Groveland, California");
    await expect(window.getComputedStyle(title).fontSize).toBe("14px");
    await expect(window.getComputedStyle(title).fontWeight).toBe("590");
    await expect(window.getComputedStyle(title).color).toBe("rgb(34, 34, 34)");

    const details = Array.from(card.querySelectorAll(".ds-card__detail"));
    await expect(details.length).toBe(2);
    await expect(window.getComputedStyle(details[0]!).color).toBe("rgb(94, 94, 94)");
    await expect(window.getComputedStyle(details[0]!).fontWeight).toBe("400");

    await expect(window.getComputedStyle(card.querySelector(".ds-card__price-amount")!).fontWeight).toBe("590");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__price-unit")!).fontWeight).toBe("400");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__price")!).color).toBe("rgb(34, 34, 34)");

    const starBox = card.querySelector(".ds-card__star-box")!;
    await expect(Math.round(starBox.getBoundingClientRect().width)).toBe(16);
    await expect(Math.round(starBox.getBoundingClientRect().height)).toBe(16);
    await expect(window.getComputedStyle(card.querySelector(".ds-card__star path")!).fill).toBe("rgb(34, 34, 34)");
    await expect(card.querySelector(".ds-card__rating-value")!.textContent).toBe("4.91");

    // Presentational (plan Q-03): nothing to click and nothing to focus.
    await expect(card.querySelector("button, a, [tabindex]")).toBeNull();
    await userEvent.tab();
    await expect(card).not.toHaveFocus();
  },
};

/** Figma 238:2379 · 319×268 — picture area, a 16pt title and one detail line. No heart, star or dots. */
export const SleepCard: Story = {
  args: {
    variant: "sleep",
    title: "Bedroom 2",
    details: ["2 single beds"],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(Math.round(card.getBoundingClientRect().width)).toBe(319);
    await expect(Math.round(card.getBoundingClientRect().height)).toBe(268);
    await expect(Math.round(card.querySelector(".ds-card__image")!.getBoundingClientRect().height)).toBe(212);

    const title = card.querySelector(".ds-card__title")!;
    await expect(title.textContent).toBe("Bedroom 2");
    await expect(window.getComputedStyle(title).fontSize).toBe("16px");
    // Figma draws this line at weight 510; the palette has no 510 token (plan Q-06).
    await expect(window.getComputedStyle(title).fontWeight).toBe("500");
    await expect(window.getComputedStyle(title).color).toBe("rgb(34, 34, 34)");

    const details = Array.from(card.querySelectorAll(".ds-card__detail"));
    await expect(details.length).toBe(1);
    await expect(details[0]!.textContent).toBe("2 single beds");
    await expect(window.getComputedStyle(details[0]!).color).toBe("rgb(94, 94, 94)");

    await expect(card.querySelector(".ds-card__heart")).toBeNull();
    await expect(card.querySelector(".ds-card__star")).toBeNull();
    await expect(card.querySelector(".ds-card__dots")).toBeNull();
    await expect(card.querySelector(".ds-card__price")).toBeNull();
  },
};

/** Figma 238:2383 · 373×532 — price head, rating, the date / guests box, the gradient Reserve block,
    the price table and the total. The Reserve block is not a button (plan Q-03). */
export const ReservationCard: Story = {
  args: {
    variant: "reservation",
    originalPrice: "$500",
    price: "$440",
    priceUnit: "night",
    rating: "4.99",
    reviews: "337 reviews",
    checkIn: "2/6/2023",
    checkOut: "2/11/2023",
    guests: "1 guest",
    reserveLabel: "Reserve",
    chargeNote: "You won’t be charged yet",
    priceRows: [
      { label: "500 x 5 nights", amount: "$2,500" },
      { label: "Long stay discount", amount: "-$300", discount: true },
      { label: "Cleaning fee", amount: "$200" },
      { label: "Service fee", amount: "$0" },
    ],
    total: { label: "Total before taxes", amount: "$2,400" },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(Math.round(card.getBoundingClientRect().width)).toBe(373);
    await expect(Math.round(card.getBoundingClientRect().height)).toBe(532);

    const panel = card.querySelector(".ds-card__panel")!;
    const panelStyles = window.getComputedStyle(panel);
    await expect(panelStyles.backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(panelStyles.borderTopWidth).toBe("1px");
    await expect(panelStyles.borderTopColor).toBe("rgb(221, 221, 221)");
    await expect(panelStyles.borderRadius).toBe("12px");
    await expect(panelStyles.boxShadow).toContain("6px 16px");

    const original = card.querySelector(".ds-card__original")!;
    await expect(original.textContent).toBe("$500");
    await expect(window.getComputedStyle(original).fontSize).toBe("22px");
    await expect(window.getComputedStyle(original).fontWeight).toBe("590");
    await expect(window.getComputedStyle(original).color).toBe("rgb(113, 113, 113)");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__strike line")!).stroke).toBe(
      "rgb(113, 113, 113)",
    );

    await expect(window.getComputedStyle(card.querySelector(".ds-card__price-amount")!).fontSize).toBe("22px");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__price-unit")!).fontSize).toBe("16px");

    const fields = card.querySelector(".ds-card__fields")!;
    const fieldBox = fields.getBoundingClientRect();
    await expect(Math.round(fieldBox.width)).toBe(325);
    await expect(Math.round(fieldBox.height)).toBe(112);
    await expect(window.getComputedStyle(fields).borderTopColor).toBe("rgb(113, 113, 113)");
    await expect(window.getComputedStyle(fields).borderRadius).toBe("12px");
    const cells = Array.from(card.querySelectorAll(".ds-card__field"));
    await expect(cells.length).toBe(3);
    await expect(
      Array.from(card.querySelectorAll(".ds-card__field-caption")).map((node) => node.textContent),
    ).toEqual(["CHECK-IN", "CHECKOUT", "GUESTS"]);
    await expect(window.getComputedStyle(card.querySelector(".ds-card__field-caption")!).fontSize).toBe("10px");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__field-caption")!).fontWeight).toBe("590");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__field-value")!).color).toBe("rgb(94, 94, 94)");

    const reserve = card.querySelector(".ds-card__reserve")!;
    const reserveStyles = window.getComputedStyle(reserve);
    await expect(Math.round(reserve.getBoundingClientRect().width)).toBe(325);
    await expect(Math.round(reserve.getBoundingClientRect().height)).toBe(51);
    await expect(reserveStyles.borderRadius).toBe("8px");
    await expect(reserveStyles.backgroundImage).toContain("url(");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__reserve-label")!).color).toBe(
      "rgb(255, 255, 255)",
    );
    // It looks like a button but is not one (plan Q-03): no element, no focus stop.
    await expect(reserve.closest("button, a")).toBeNull();
    await expect(reserve.getAttribute("tabindex")).toBeNull();

    const note = card.querySelector(".ds-card__note")!;
    await expect(note.textContent).toBe("You won’t be charged yet");
    await expect(window.getComputedStyle(note).textAlign).toBe("center");
    await expect(window.getComputedStyle(note).color).toBe("rgb(94, 94, 94)");

    const rows = Array.from(card.querySelectorAll(".ds-card__row"));
    await expect(rows.length).toBe(4);
    const labels = Array.from(card.querySelectorAll(".ds-card__row-label"));
    await expect(window.getComputedStyle(labels[0]!).textDecorationLine).toContain("underline");
    await expect(window.getComputedStyle(labels[0]!).fontSize).toBe("16px");
    const amounts = Array.from(card.querySelectorAll(".ds-card__row-amount"));
    await expect(amounts.map((node) => node.textContent)).toEqual(["$2,500", "-$300", "$200", "$0"]);
    await expect(window.getComputedStyle(amounts[0]!).color).toBe("rgb(34, 34, 34)");
    await expect(window.getComputedStyle(amounts[1]!).color).toBe("rgb(0, 138, 5)");
    // Every amount ends on the same right edge as Figma measures it (24 + 325).
    const rightEdges = amounts.map((node) => Math.round(node.getBoundingClientRect().right));
    await expect(new Set(rightEdges).size).toBe(1);
    await expect(rightEdges[0]).toBe(Math.round(fields.getBoundingClientRect().right));

    const divider = card.querySelector(".ds-card__divider")!;
    await expect(window.getComputedStyle(divider).borderTopWidth).toBe("1px");
    await expect(window.getComputedStyle(divider).borderTopColor).toBe("rgb(221, 221, 221)");
    await expect(Math.round(divider.getBoundingClientRect().width)).toBe(325);

    await expect(card.querySelector(".ds-card__total-label")!.textContent).toBe("Total before taxes");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__total-label")!).fontWeight).toBe("590");
    // 238:2395 — this card's total amount is Regular, the Confirmation Card's is Semibold.
    await expect(window.getComputedStyle(card.querySelector(".ds-card__total-amount")!).fontWeight).toBe("400");

    await expect(window.getComputedStyle(card.querySelector(".ds-card__separator circle")!).fill).toBe(
      "rgb(34, 34, 34)",
    );
    await expect(card.querySelector(".ds-card__reviews")!.textContent).toBe("337 reviews");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__reviews")!).color).toBe("rgb(94, 94, 94)");

    await expect(card.querySelector(".ds-card__heart")).toBeNull();
    await expect(card.querySelector(".ds-card__dots")).toBeNull();
    await expect(card.querySelector("button, a, [tabindex]")).toBeNull();
  },
};

/** Figma 238:2420 · 477×509 — thumbnail, "Entire cabin" + title, the rating row with the Superhost medal,
    the AirCover row, "Price details", the price table and the total. */
export const ReservationConfirmationCard: Story = {
  args: {
    variant: "reservation-confirmation",
    subtitle: "Entire cabin",
    title: "Glacier Pines Cabin (New Hot Tub Installed!)",
    rating: "4.66",
    reviews: "(110 reviews)",
    superhost: "Superhost",
    protectedBy: "Your booking is protected by",
    priceDetailsTitle: "Price details",
    priceRows: [
      { label: "500 x 5 nights", amount: "$2,500" },
      { label: "Long stay discount", amount: "$2,500" },
      { label: "Cleaning fee", amount: "$200" },
      { label: "Service fee", amount: "$0" },
    ],
    total: { label: "Total (USD)", amount: "$2,400" },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(Math.round(card.getBoundingClientRect().width)).toBe(477);
    await expect(Math.round(card.getBoundingClientRect().height)).toBe(509);
    await expect(window.getComputedStyle(card.querySelector(".ds-card__panel")!).boxShadow).toContain("6px 16px");

    const thumbnail = card.querySelector(".ds-card__thumbnail")!;
    await expect(Math.round(thumbnail.getBoundingClientRect().width)).toBe(124);
    await expect(Math.round(thumbnail.getBoundingClientRect().height)).toBe(106);
    await expect(window.getComputedStyle(thumbnail).backgroundColor).toBe("rgb(176, 176, 176)");
    await expect(window.getComputedStyle(thumbnail).borderRadius).toBe("12px");

    const subtitle = card.querySelector(".ds-card__subtitle")!;
    await expect(subtitle.textContent).toBe("Entire cabin");
    await expect(window.getComputedStyle(subtitle).fontSize).toBe("12px");
    await expect(window.getComputedStyle(subtitle).color).toBe("rgb(113, 113, 113)");

    const title = card.querySelector(".ds-card__title")!;
    await expect(window.getComputedStyle(title).fontSize).toBe("14px");
    await expect(window.getComputedStyle(title).fontWeight).toBe("400");
    await expect(window.getComputedStyle(title).color).toBe("rgb(34, 34, 34)");

    await expect(card.querySelector(".ds-card__rating-value")!.textContent).toBe("4.66");
    await expect(card.querySelector(".ds-card__reviews")!.textContent).toBe("(110 reviews)");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__reviews")!).color).toBe("rgb(94, 94, 94)");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__separator circle")!).fill).toBe(
      "rgb(94, 94, 94)",
    );

    const medalBox = card.querySelector(".ds-card__medal-box")!;
    await expect(Math.round(medalBox.getBoundingClientRect().width)).toBe(16);
    await expect(window.getComputedStyle(medalBox).backgroundColor).toBe("rgb(255, 255, 255)");
    const medal = card.querySelector(".ds-card__medal")!;
    await expect(Math.round(medal.getBoundingClientRect().width)).toBe(12);
    await expect(Math.round(medal.getBoundingClientRect().height)).toBe(15);
    await expect(medal.getAttribute("alt")).toBe("");
    await expect(card.querySelector(".ds-card__superhost-label")!.textContent).toBe("Superhost");

    // The AirCover wordmark keeps both of its Figma colours (plan §7).
    const ink = Array.from(card.querySelectorAll(".ds-card__logo-ink"));
    const brand = Array.from(card.querySelectorAll(".ds-card__logo-brand"));
    await expect(ink.length).toBe(5);
    await expect(brand.length).toBe(3);
    await expect(window.getComputedStyle(ink[0]!).fill).toBe("rgb(34, 34, 34)");
    await expect(window.getComputedStyle(brand[0]!).fill).toBe("rgb(255, 56, 92)");
    await expect(card.querySelector(".ds-card__protected-text")!.textContent).toBe("Your booking is protected by");

    const detailsTitle = card.querySelector(".ds-card__details-title")!;
    await expect(detailsTitle.textContent).toBe("Price details");
    await expect(window.getComputedStyle(detailsTitle).fontSize).toBe("22px");
    await expect(window.getComputedStyle(detailsTitle).fontWeight).toBe("590");

    await expect(card.querySelectorAll(".ds-card__divider").length).toBe(3);
    const amounts = Array.from(card.querySelectorAll(".ds-card__row-amount"));
    await expect(amounts.length).toBe(4);
    // 238:2430 — this card's discount row is ink, not green, and no row carries the discount modifier.
    await expect(card.querySelectorAll(".ds-card__row-amount--discount").length).toBe(0);
    await expect(window.getComputedStyle(amounts[1]!).color).toBe("rgb(34, 34, 34)");
    const rightEdges = amounts.map((node) => Math.round(node.getBoundingClientRect().right));
    await expect(new Set(rightEdges).size).toBe(1);
    await expect(rightEdges[0]).toBe(Math.round(card.querySelector(".ds-card__divider")!.getBoundingClientRect().right));

    await expect(card.querySelector(".ds-card__total-label")!.textContent).toBe("Total (USD)");
    // 238:2424 — Semibold here, unlike the Reservation Card's total amount.
    await expect(window.getComputedStyle(card.querySelector(".ds-card__total-amount")!).fontWeight).toBe("590");

    await expect(card.querySelector(".ds-card__heart")).toBeNull();
    await expect(card.querySelector(".ds-card__dots")).toBeNull();
    await expect(card.querySelector("button, a, [tabindex]")).toBeNull();
  },
};

/** Figma 238:2461 · 324×429 — Superhost badge, four text lines, a struck price, the total note and
    the review count next to the rating. */
export const DiscountCard: Story = {
  args: {
    variant: "discount",
    badge: "Superhost",
    title: "Private room in San Francisco",
    details: ["Private Room & Balcony-Connected...", "1 queen bed", "Oct 23 - 28"],
    originalPrice: "$289",
    price: "$289",
    priceUnit: "night",
    totalNote: "$120 total",
    rating: "4.91",
    reviews: "(484)",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(Math.round(card.getBoundingClientRect().width)).toBe(324);
    await expect(Math.round(card.getBoundingClientRect().height)).toBe(429);
    await expect(Math.round(card.querySelector(".ds-card__image")!.getBoundingClientRect().height)).toBe(308);

    const badge = card.querySelector(".ds-card__badge")!;
    await expect(badge.textContent).toBe("Superhost");
    await expect(window.getComputedStyle(badge).backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(window.getComputedStyle(badge).borderRadius).toBe("4px");
    await expect(window.getComputedStyle(badge).fontWeight).toBe("590");
    await expect(window.getComputedStyle(badge).color).toBe("rgb(34, 34, 34)");
    await expect(card.querySelector(".ds-card__heart")).not.toBeNull();

    await expect(card.querySelectorAll(".ds-card__detail").length).toBe(3);

    const original = card.querySelector(".ds-card__original")!;
    await expect(original.textContent).toBe("$289");
    await expect(window.getComputedStyle(original).color).toBe("rgb(94, 94, 94)");
    await expect(window.getComputedStyle(original).fontWeight).toBe("590");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__strike line")!).stroke).toBe(
      "rgb(94, 94, 94)",
    );
    await expect(Math.round(card.querySelector(".ds-card__strike")!.getBoundingClientRect().height)).toBe(1);

    await expect(card.querySelector(".ds-card__meta-text")!.textContent).toBe("$120 total");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__meta-text")!).color).toBe("rgb(94, 94, 94)");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__separator circle")!).fill).toBe(
      "rgb(94, 94, 94)",
    );

    await expect(card.querySelector(".ds-card__rating-value")!.textContent).toBe("4.91");
    await expect(card.querySelector(".ds-card__reviews")!.textContent).toBe("(484)");
    // 238:2484 — this card's review count is ink, not the detail tone.
    await expect(window.getComputedStyle(card.querySelector(".ds-card__reviews")!).color).toBe("rgb(34, 34, 34)");
    await expect(card.querySelectorAll(".ds-card__dot").length).toBe(5);
  },
};

/** Figma 238:2517 · 327×289 — the picture fills the card, a white panel carries the text, and the card
    shows both the heart and the clear button. */
export const MapCard: Story = {
  args: {
    variant: "map",
    title: "Groveland, California",
    price: "$289",
    priceUnit: "night",
    dates: "Apr 17-22",
    rating: "4.91",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    const box = card.getBoundingClientRect();
    await expect(Math.round(box.width)).toBe(327);
    await expect(Math.round(box.height)).toBe(289);

    const image = card.querySelector(".ds-card__image")!;
    await expect(Math.round(image.getBoundingClientRect().height)).toBe(289);
    await expect(window.getComputedStyle(image).backgroundColor).toBe("rgb(176, 176, 176)");
    // Figma puts the shadow on this variant's root; the picture layer is what has the rounded shape (plan Q-08).
    await expect(window.getComputedStyle(image).boxShadow).toContain("6px 16px");

    const panel = card.querySelector(".ds-card__map-panel")!;
    await expect(Math.round(panel.getBoundingClientRect().height)).toBe(78);
    await expect(Math.round(panel.getBoundingClientRect().top - box.top)).toBe(211);
    await expect(window.getComputedStyle(panel).backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(window.getComputedStyle(panel).borderRadius).toBe("0px 0px 12px 12px");

    // The clear button keeps Figma's 30% wash and white glyph (plan Q-07).
    const clearScrim = card.querySelector(".ds-card__clear circle")!;
    await expect(window.getComputedStyle(clearScrim).fill).toBe("rgb(34, 34, 34)");
    await expect(window.getComputedStyle(clearScrim).fillOpacity).toBe("0.3");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__clear path")!).fill).toBe("rgb(255, 255, 255)");
    await expect(card.querySelector(".ds-card__heart")).not.toBeNull();
    await expect(card.querySelectorAll(".ds-card__dot").length).toBe(5);

    await expect(window.getComputedStyle(card.querySelector(".ds-card__title")!).fontWeight).toBe("590");
    await expect(card.querySelector(".ds-card__meta-text")!.textContent).toBe("Apr 17-22");
    await expect(window.getComputedStyle(card.querySelector(".ds-card__meta-text")!).color).toBe("rgb(94, 94, 94)");

    const rating = card.querySelector(".ds-card__rating")!;
    await expect(Math.round(box.right - rating.getBoundingClientRect().right)).toBe(16);
    await expect(card.querySelector(".ds-card__rating-value")!.textContent).toBe("4.91");
    await expect(card.querySelector("button, a, [tabindex]")).toBeNull();
  },
};

/** Every prop left out: the variant's own artwork stays, no text is invented (plan Q-10). */
export const NoContent: Story = {
  args: { variant: "default" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card.textContent).toBe("");
    await expect(card.querySelector(".ds-card__image")).not.toBeNull();
    await expect(card.querySelector(".ds-card__heart")).not.toBeNull();
    await expect(card.querySelector(".ds-card__dots")).not.toBeNull();
    await expect(card.querySelector(".ds-card__info")).toBeNull();
    await expect(card.querySelector(".ds-card__rating")).toBeNull();
    await expect(card.querySelector(".ds-card__price")).toBeNull();
  },
};

/** All six `Card type` variants side by side at their Figma sizes and copy, to compare with the design. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "flex-start" }}>
      <Card
        variant="default"
        title="Groveland, California"
        details={["Yosemite National Park", "Oct 23 - 28"]}
        price="$289"
        priceUnit="night"
        rating="4.91"
      />
      <Card variant="sleep" title="Bedroom 2" details={["2 single beds"]} />
      <Card
        variant="discount"
        badge="Superhost"
        title="Private room in San Francisco"
        details={["Private Room & Balcony-Connected...", "1 queen bed", "Oct 23 - 28"]}
        originalPrice="$289"
        price="$289"
        priceUnit="night"
        totalNote="$120 total"
        rating="4.91"
        reviews="(484)"
      />
      <Card
        variant="map"
        title="Groveland, California"
        price="$289"
        priceUnit="night"
        dates="Apr 17-22"
        rating="4.91"
      />
      <Card
        variant="reservation"
        originalPrice="$500"
        price="$440"
        priceUnit="night"
        rating="4.99"
        reviews="337 reviews"
        checkIn="2/6/2023"
        checkOut="2/11/2023"
        guests="1 guest"
        reserveLabel="Reserve"
        chargeNote="You won’t be charged yet"
        priceRows={[
          { label: "500 x 5 nights", amount: "$2,500" },
          { label: "Long stay discount", amount: "-$300", discount: true },
          { label: "Cleaning fee", amount: "$200" },
          { label: "Service fee", amount: "$0" },
        ]}
        total={{ label: "Total before taxes", amount: "$2,400" }}
      />
      <Card
        variant="reservation-confirmation"
        subtitle="Entire cabin"
        title="Glacier Pines Cabin (New Hot Tub Installed!)"
        rating="4.66"
        reviews="(110 reviews)"
        superhost="Superhost"
        protectedBy="Your booking is protected by"
        priceDetailsTitle="Price details"
        priceRows={[
          { label: "500 x 5 nights", amount: "$2,500" },
          { label: "Long stay discount", amount: "$2,500" },
          { label: "Cleaning fee", amount: "$200" },
          { label: "Service fee", amount: "$0" },
        ]}
        total={{ label: "Total (USD)", amount: "$2,400" }}
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const cards = canvas.getAllByTestId("ds-card");
    await expect(cards.length).toBe(6);
    await expect(
      cards.map((card) => [
        Math.round(card.getBoundingClientRect().width),
        Math.round(card.getBoundingClientRect().height),
      ]),
    ).toEqual([
      [303, 387],
      [319, 268],
      [324, 429],
      [327, 289],
      [373, 532],
      [477, 509],
    ]);
  },
};

/* Figma 의 State variant 는 이 세트에 없다 — 238:2378 은 `Card type` 한 축만 가지고,
   Hover · Pressed · Focus · Disabled 변형이 없어서 그런 story 를 만들지 않는다(계획 §5). */
