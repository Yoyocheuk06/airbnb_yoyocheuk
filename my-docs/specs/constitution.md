# Constitution

<!--
The AI writes this file from my-docs/inbox when you ask it to organize your documents. To change something, tell the AI in the chat.
The rules every later step must follow. Keep it short.
Missing facts: write [NEEDS CLARIFICATION: your question]. Never guess.
-->

## Project

- Name: Airbnb
- In one sentence: Three pages — Home (the search bar, my reservations and stays in Seoul), Detail (one listing with its photos, highlights, host and price) and Booking (confirm and pay).

## Audience

- Main users: Travellers planning a trip.
- What they want to do: type a place in "Where" and search, read their own reservations, browse the stays in Seoul, mark a stay with the heart, look at inspiration for future getaways, open a stay to read its listing, and choose when to pay.

## Principles

<!-- 3–5 rules your documents say or clearly show. End each with the words it comes from, e.g. Ordering takes 3 taps or fewer (from: "ordering must be quick"). No rule the documents don't support. -->

1. Three pages are built — Home, Detail and Booking — and the Home stay cards lead into them (from: page-2-detail.md, page-3-booking.md and "Yes, every stay card goes to /detail", chosen in chat 2026-12-13).
2. Anything the plan doesn't write down follows the Figma design (from: "For the rest, follow my Figma.").
3. Nothing is made up: the stay and reservation cards show only the written data, with no pictures yet (from: "All 12 cards are the same for now. No pictures yet.").
4. Computer screens only, 1440px (from: "Computer only, 1440px").
5. Most clicks only change what is selected — nothing is booked, sent or saved (from: "when I click a tab it becomes selected. Nothing else changes." and "It doesn't need to be saved.").
6. Nothing is really paid: "Next" on Booking only shows a demo message (from: "Shows a demo message" and "Thanks! This is a demo — nothing was paid.", chosen in chat 2026-12-13).

## Voice and tone

<!-- How the website talks, only in words from your documents. -->

- Plain and short, like the page words: "Stay in Seoul", "Show more", "Your reservation". Page copy stays exactly as written in the plan or in the Figma design.

## Look and feel

- Figma file (Home page): https://www.figma.com/design/7fUC4nJHIcbUDESaMks0ii/Airbnb-Redesign-page-Cheuk-Tze-Yiu?node-id=4-2884&m=dev — the Detail and Booking links are now planned in `plan.md` → Brand. The same designs are also exported as `my-docs/Home.svg`, `my-docs/Detail.svg` and `my-docs/Booking.svg`; the Home words were read from a rendered picture of `Home.svg`, and the Detail and Booking words from the kit's saved Figma pictures `my-website/figma/Detail.png` and `my-website/figma/Booking.png` (chosen in chat 2026-12-13). Colors and fonts come from the Figma file through the kit's tokens, not from the SVGs or PNGs.
- Mood words: clean, simple, plain (chosen in chat 2026-12-13)
- Notes from the documents: <!-- Colors and fonts come from your Figma file. Copy any color or font named in the documents here as a note only. --> no color or font is named in the documents. `Home.svg` shows a red logo and search button, a dark hero block where the plan says a big photo goes, and grey placeholder boxes where card pictures go. Layout notes: 80px page margin left and right, 48px for the Inspiration and Footer part, 80px between sections, 4 stay cards in one row, computer only at 1440px.

## Out of scope

- Pictures anywhere: the stay and reservation cards, the hero background, the logo, the profile picture, the Detail gallery, the host portrait, the two bedroom boxes and the Booking thumbnail all render as empty grey boxes (from: "No pictures yet." and "Empty grey boxes like Home", chosen in chat 2026-12-13; `my-assets/images` holds no pictures yet).
- The contents of booking steps 2 and 3 — the rows stay collapsed and shown only, so nothing inside them is built (chosen in chat 2026-12-13).
- Saving the heart after the page reloads (from: "It doesn't need to be saved.").
- Phone and tablet layouts (from: "Computer only, 1440px").
- Any real booking, sending, payment or account: "Check-in", "Check-out" and "Who" are shown only, and the header buttons, place links, "Show more" and footer links do nothing (from: "nothing, just show them"). On Detail and Booking the same rule covers the compact search bar, "Share", "Save", "Show all photos", "Show more", "Show original", the GUESTS chevron, the underlined texts, "More info", "Full policy", "Price breakdown", "GBP", the two "Change" buttons and the step 2 and step 3 rows (chosen in chat 2026-12-13).

## Kit rules

These come from the starter kit. Don't change them.

- Build pages from the kit's parts: unchanged starter parts, or parts you changed and checked with `pnpm ds:review`.
- Use only design tokens from Figma. No made-up colors, sizes or fonts.
- Never invent facts. If something is missing, ask.
