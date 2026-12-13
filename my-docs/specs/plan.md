# Plan

<!--
The AI writes this file from spec.md and my-docs/inbox when you ask it to organize your documents. To change something, tell the AI in the chat.
HOW we build it: the Storybook design system and the website pages.
When you ask for your website, the AI uses the Website part to write the page plan (docs/plans/pages/<Site>.md).
Missing facts: write [NEEDS CLARIFICATION: your question]. Never guess.
-->

## Design system (Storybook)

### Brand

- Figma file (Home page): https://www.figma.com/design/7fUC4nJHIcbUDESaMks0ii/Airbnb-Redesign-page-Cheuk-Tze-Yiu?node-id=4-2884&m=dev
- Figma links for the Detail and Booking pages, now planned: Detail https://www.figma.com/design/7fUC4nJHIcbUDESaMks0ii/Airbnb-Redesign-page-Cheuk-Tze-Yiu?node-id=4-2612&m=dev · Booking https://www.figma.com/design/7fUC4nJHIcbUDESaMks0ii/Airbnb-Redesign-page-Cheuk-Tze-Yiu?node-id=4-2433&m=dev (the "saved for later — no page planned or built" note is replaced by the two pages below; chosen in chat 2026-12-13)
- The exact words of the Detail and Booking pages were read from the kit's saved Figma pictures `my-website/figma/Detail.png` and `my-website/figma/Booking.png` (chosen in chat 2026-12-13); copy below marked "from Detail.png" / "from Booking.png" comes from those pictures.
- The same designs are also exported as `my-docs/Home.svg`, `my-docs/Detail.svg` and `my-docs/Booking.svg`; the words marked "from Home.svg" in this plan and in `spec.md` were read from a rendered picture of `Home.svg`. Colors and fonts come from the Figma file through the kit's tokens, not from the SVGs.
- Mood words: clean, simple, plain (chosen in chat 2026-12-13)

### Token intent

<!-- What colors and text should DO, in words. Real values come from Figma (the AI brings them in). -->

- Main action: the round search button in the hero search bar — it is the only action that changes what is shown. "Show more" and the header buttons are shown only, so they must not look like the main action. In Home.svg the search button and the logo are red, and the selected chip is dark.
- Text: the hero title "Start Your Trip with Airbnb", the section titles "Stay in Seoul" and "Inspiration for future getaways", the tab and chip words, the card words, and the footer bottom line.
- Notes from the documents: one thing is selected at a time in each group — service tab "All" at the start, chip "Hotels" at the start, Inspiration tab "Popular" at the start, payment option "Pay £340.91 now" at the start — so a selected state must be visible without color alone. Status words ("CANCELED") sit on the reservation cards. No color or font is named in the documents; they come from Figma.
- Money and status on the new pages (from Detail.png and Booking.png): the struck old price "$500", the green discount "-$300", the pink "Rare find!" callout and the red border of the selected payment option are the only extra colour roles; the red "Reserve" and "Next" buttons are the one main action of their page.

### Parts

<!-- Only the parts the Sections tables below use. Use kit parts first: `node scripts/catalog-cli.mjs` lists them (name | role). If no kit part fits, write the part as [NEEDS CLARIFICATION: No kit part for …: build one from Figma, or leave it out?] — never plan a new part on your own. -->

| Part | Used for | Stories / FR |
|---|---|---|
| Text | The hero title, the section titles, the tab and chip words, the card words, the status words, the footer bottom line | Stories 2–4 / FR-004, FR-008, FR-009, FR-012, FR-014, FR-016 |
| Card | The stay cards and the reservation cards | Stories 2, 3 / FR-008, FR-009, FR-016 |
| Tabs | The 5 service tabs in the hero and the 6 Inspiration tabs — selection only, the plan says nothing else changes | Stories 3, 4 / FR-005, FR-013 |
| Tag | The 4 chips in "Stay in Seoul" ("Hotels", "Motel", "Guesthouse", "Resort") — selection only, the cards don't change | Story 3 / FR-010 |
| Search | The "Where" field in the hero search bar | Story 1 / FR-006 |
| TextInput | "Check-in", "Check-out" and "Who" — shown only, so no date picker or people picker is used | Story 4 / FR-007 |
| Button | The round search button (the one main action); "Show more" (shown only) | Stories 1, 4 / FR-006, FR-015 |
| IconButton | The globe icon, the menu button with the profile picture, the heart on a stay card | Stories 3, 4 / FR-003, FR-011 |
| Icon | The globe, heart, search and logo glyphs inside those parts | Stories 3, 4 / FR-003, FR-006, FR-011 |
| Link | The logo (goes to "/"), "Become a Host", the Inspiration place links, the footer links, and the shown-only underlined texts on Detail and Booking ("Reviews", "337 reviews", the price-row labels, "Report this listing", "More info", "Full policy", "Price breakdown", "GBP") | Stories 3–7 / FR-003, FR-014, FR-015, FR-021, FR-026 |
| RadioButton | The 3 payment options in "1. Choose when to pay" — selection only, nothing else changes | Story 6 / FR-024 |
| Accordion | The collapsed "2. Add a payment method" and "3. Review your reservation" rows — shown only, never opened | Story 6 / FR-026 |
| Badge | The "Guest favourite" badge on Detail and in the Booking summary | Stories 5, 6 / FR-019, FR-023 |
| Notification | The pink "Rare find! This place is usually booked" callout on Booking | Story 6 / FR-023 |

The rounded bar around "Where", "Check-in", "Check-out", "Who" and the round search button, the sideways-scrolling reservation row, the 4-cards-in-a-row grid, the header and the footer are page layout, not parts — they are made from the parts above. So are the Detail booking card, the Guest favourite badge card, the photo gallery bento, the two-column layouts on Detail and Booking, the payment option boxes and the Booking summary card.

## Website

### Pages

<!-- 3–4 pages. Name: one word in PascalCase (Home, Menu). Route: "/" for Home, then "/menu" … Title: the exact page title from your documents, or [NEEDS CLARIFICATION]. -->

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | The first page people see: the search bar, my reservations and stays in Seoul | Stories 1–4 / FR-001…FR-017 |
| Detail | /detail | Detail | One listing: photos, highlights, host, price and the way into booking | Stories 5, 7 / FR-018…FR-021 |
| Booking | /booking | Booking | Confirm and pay: choose when to pay, with the reservation summary | Stories 6, 7 / FR-022…FR-027 |

**Layout rules (from the plan):** 80px page margin left and right, except the Inspiration and Footer part at 48px; 80px between sections; 4 stay cards in one row; computer only, 1440px. The same margins and section spacing apply to Detail and Booking (chosen in chat 2026-12-13). Gap between cards: 24px, measured in Home.svg (cards at x=40, 346, 652, 958, each 282 wide). Widest content: 1280px — the 80px margins at 1440px win over Home.svg's 1200px column (chosen in chat 2026-12-13).

### Sections and copy

<!-- One block per page. Copy = only exact words from your documents. Headings, labels, location text and the like that the documents don't give: [NEEDS CLARIFICATION]. Pictures: name a file in my-assets/images only if you named it; otherwise [NEEDS CLARIFICATION: Which picture in my-assets/images, or no picture?]. -->

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| 1. Header | Link (logo → "/"), Icon, Text, Link, IconButton (globe), IconButton (menu with profile picture) | Logo: the Airbnb mark with the word "airbnb" (from Home.svg); right side "Become a Host". Profile picture: no picture for now (chosen in chat 2026-12-13). |
| 2. Hero | Text, Tabs (5), Search, TextInput (3), Button (round search) | Title "Start Your Trip with Airbnb"; tabs "All" (selected), "Homes", "Hotels", "Experiences", "Services"; fields "Where" with sub-label "Search destinations", "Check-in" with "Add dates", "Check-out" with "Add dates", "Who" with "Add guests" (sub-labels from Home.svg). Background photo: no picture for now (chosen in chat 2026-12-13). Home.svg shows a flat dark block there. |
| 3. Your reservations | Card (4), Text | No heading above the row (neither document shows one). 4 identical cards: "Your reservation", "CANCELED", "tiny house, tiny farm", "Reservation code: XMPQKAPZ6D". The row scrolls sideways because the 4th card doesn't fit. |
| 4. Stay in Seoul | Text, Tag (4), Card (12), IconButton (heart), Icon | Title "Stay in Seoul"; chips "Hotels" (selected), "Motel", "Guesthouse", "Resort"; 12 identical cards: "Groveland, California", "Yosemite National Park", "Oct 23 - 28", "$289 night", rating "4.91". No pictures. |
| 5. Inspiration | Text, Tabs (6), Link, Button | Title "Inspiration for future getaways"; tabs "Popular" (selected), "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do" (from Home.svg); button "Show more"; places (from Home.svg): "Washington / Apartment rentals", "West Palm Beach / Cottage rentals", "Savannah / Villa rentals", "Manhattan / Vacation rentals", "Kansas City / Apartment rentals", "Destin / House rentals", "Amsterdam / Cabin rentals", "St. Petersburg / Vacation rentals", "Las Vegas / House rentals", "Cartagena / Villa rentals", "Milan / Condo rentals", "Osaka / House rentals". |
| 6. Footer | Text, Link | Columns and links (from Home.svg): "Support": "Help Center", "AirCover", "Disability support", "Cancellation options"; "Hosting": "Airbnb your home", "AirCover for Hosts", "Hosting resources", "Community Center"; "Airbnb": "Newsroom", "Careers", "Investors", "Gift cards". Bottom line: "© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices", with "English (US)" and "KRW" on the right. |

#### Detail (/detail)

| Section | Parts | Copy (exact words) |
|---|---|---|
| 1. Header | Link (logo → "/"), TextInput (3, shown only), Button (round search, shown only), Link, IconButton (globe), IconButton (menu) | Same header as Home but with the compact search bar: "Anywhere", "Any week", "Add guests" (from Detail.png); right side "Become a Host". |
| 2. Title row | Text, Button ("Share"), Button ("Save") | "Kalani's guesthouse TAHAA"; buttons "Share" and "Save" (from Detail.png). |
| 3. Gallery | 5 empty picture boxes, Button | "Show all photos" (from Detail.png). |
| 4. Left column | Text, Badge, Icon, Link, Button | "Entire home in Gangneung-si, South Korea"; "4 guests · 2 bedrooms · 2 beds · 2 bathrooms"; badge "Guest favourite" + "One of the most loved homes on Airbnb, according to guests" + "4.98" with 5 stars + "487" + "Reviews"; highlights "Top 10% of homes" / "This home is highly ranked based on ratings, reviews and reliability.", "Near Anmok Beach" / "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing.", "Roomy home with a full kitchen" / "A roomy private home with a full kitchen gives your group space to cook and settle in.", "Guests praise the cleanliness" / "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home."; "Hosted by Jun-gu" / "Superhost · 6 years hosting"; "Some info has been automatically translated." + "Show original"; "This is Stay 2572, located on the way to Anmok Coffee Street. We provide a complete, calm rest for our guests in a private 40-pyeong space curated for up to 4 people." + "Show more"; "Where you'll sleep" with "Bedroom 1" / "1 queen bed" and "Bedroom 2" / "1 queen bed" (all from Detail.png). |
| 5. Booking card | Text, Link, Button | "$500" struck + "$440" + "night"; "4.99 · 337 reviews"; "CHECK-IN" "2/6/2026"; "CHECKOUT" "2/11/2026"; "GUESTS" "1 guest"; "Reserve"; "You won't be charged yet"; "$500 x 5 nights" "$2,500"; "Long stay discount" "-$300"; "Cleaning fee" "$200"; "Service fee" "$0"; "Total before taxes" "$2,400"; "Report this listing" (all from Detail.png). |
| 6. Footer | Text, Link | Same 3 columns and bottom line as Home. |

#### Booking (/booking)

| Section | Parts | Copy (exact words) |
|---|---|---|
| 1. Header | Link (logo → "/"), Link, IconButton (globe), IconButton (menu) | Same as Home but with no search bar (from Booking.png). |
| 2. Title row | IconButton (back arrow → "/detail"), Text | "Confirm and pay" (from Booking.png). |
| 3. Payment steps | Text, RadioButton (3), Button, Accordion (2 rows) | "1. Choose when to pay"; "Pay £340.91 now" (selected); "Pay £0 now" + "£340.91 charged on 13 Jan 2027. No extra fees. More info"; "Pay in 3 payments with Klarna" + "3 payments of £113.63 each (0% APR). 18+, T&C apply, Credit subject to status. More info"; "Next"; "2. Add a payment method"; "3. Review your reservation" (all from Booking.png). |
| 4. Summary | Text, Badge, Button, Link | Thumbnail: empty box; "STAY 2572"; "4.98 (487)"; "Guest favourite"; "Free cancellation" + "Cancel before 21 January for a full refund. Full policy"; "Dates" "22–24 Jan 2027" + "Change"; "Guests" "1 adult" + "Change"; "Price details" "2 nights x £170.46" "£340.91"; "Total GBP" "£340.91" + "Price breakdown"; callout "Rare find! This place is usually booked" (all from Booking.png). |
| 5. Footer | Text, Link | Same 3 columns and bottom line as Home. |

### Data and actions

<!-- For each button or form: what happens, and is it demo data or real? Delete if none. -->

- All data is demo data written into the page. Nothing is fetched, booked, sent or saved.
- Hero, "Where" + round search button: typing a place and pressing the button shows only the stay cards with that place; with no match the page shows "No stays found."
- Hero, service tabs: selection only — the clicked tab becomes selected, nothing else changes.
- Hero, "Check-in", "Check-out", "Who": shown only, no action.
- Your reservations, cards: 4 identical demo cards ("tiny house, tiny farm", "CANCELED", "Reservation code: XMPQKAPZ6D"). The row scrolls sideways because the 4th card doesn't fit; clicking a card does nothing.
- Stay in Seoul, chips: selection only — the clicked chip becomes selected, the 12 cards don't change.
- Stay in Seoul, heart: turns full or empty when clicked; not saved, so no storage and no account.
- Stay in Seoul, stay card: 12 identical demo cards ("Groveland, California · Yosemite National Park · Oct 23 - 28 · $289 night · rating 4.91"). Clicking a card goes to "/detail" (changed in chat 2026-12-13, when the Detail page was planned).
- Detail, "Reserve": goes to "/booking". Everything else on Detail — "Share", "Save", "Show all photos", "Show more", "Show original", the compact search bar, the GUESTS chevron, the underlined texts, the header buttons and the footer links — is shown only, no action (chosen in chat 2026-12-13).
- Booking, payment options: selection only — the clicked option becomes selected, nothing else changes; "Pay £340.91 now" is selected at the start.
- Booking, "Next": shows "Thanks! This is a demo — nothing was paid."; nothing is paid, sent or saved.
- Booking, back arrow: goes to "/detail". "More info", "Full policy", "Price breakdown", "GBP", the two "Change" buttons and the step 2 and step 3 rows: shown only, no action (chosen in chat 2026-12-13).
- Pictures: `my-assets/images` holds no pictures, so the Detail gallery, the host portrait, the bedroom boxes and the Booking thumbnail render as empty grey boxes, like Home's card pictures (chosen in chat 2026-12-13).
- Inspiration, tabs: selection only — the clicked tab becomes selected, the list stays the same.
- Header, logo: goes to "/". Everything else in the header, the Inspiration place links, "Show more" and the footer links: shown only, no action.
