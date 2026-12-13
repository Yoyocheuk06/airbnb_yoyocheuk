# Spec: Airbnb

<!--
The AI writes this file from my-docs/inbox when you ask it to organize your documents. To change something, tell the AI in the chat.
WHAT the website does and WHY — not how it is built.
Missing facts: write [NEEDS CLARIFICATION: your question]. Never guess.
-->

## User stories

<!-- Most important first. P1 = must have. Each story alone is a useful part of the site. -->

### Story 1 — Search for a place (Priority: P1)

As a traveller, I want to type a place in "Where" and press the round search button so that I see only the stays in that place.

Why P1: it is the one action on the page that changes what is shown (from: "show only the stay cards with that place").

Acceptance scenarios:

1. Given the Home page, When I type a place in "Where" and press the round search button, Then only the stay cards with that place are shown.
2. Given a place that no stay card has, When I press the round search button, Then the page shows "No stays found."

### Story 2 — See my reservations (Priority: P1)

As a traveller, I want to see my reservations in a row so that I can read each stay name, its status and its reservation code.

Why P1: it is a section the plan asks for by name, with its own data and its own sideways scrolling (from: "Your reservations: 4 cards in a row").

Acceptance scenarios:

1. Given the Home page, When I look at the reservations row, Then 4 cards are shown, each with "Your reservation", then "CANCELED", the stay name "tiny house, tiny farm" and the reservation code "XMPQKAPZ6D".
2. Given the row is too narrow for the 4th card, When I scroll the row sideways, Then the 4th card comes into view.
3. Given a reservation card, When I click it, Then nothing happens.

### Story 3 — Browse stays in Seoul (Priority: P1)

As a traveller, I want to see the stays in Seoul with 4 chips so that I can browse the stays and pick a chip.

Why P1: it is the biggest section of the page and the heart works here (from: "Stay in Seoul: the title "Stay in Seoul", 4 chips … and 12 stay cards").

Acceptance scenarios:

1. Given the Home page, When I look at "Stay in Seoul", Then the title "Stay in Seoul", the 4 chips ("Hotels", "Motel", "Guesthouse", "Resort") with "Hotels" selected, and 12 stay cards are shown, all 12 with the same words.
2. Given the 4 chips, When I click another chip, Then that chip becomes selected and the cards don't change.
3. Given a stay card, When I click its heart, Then the heart turns full or empty, and the choice is not saved.
4. Given a stay card, When I click the card itself, Then nothing happens for now.

### Story 4 — See the rest of the page (Priority: P2)

As a traveller, I want to see the header, the hero, Inspiration and the footer so that the page is complete and looks like my design.

Why P2: everything here is shown only — no data changes (from: "nothing, just show them").

Acceptance scenarios:

1. Given the Home page, When it loads, Then the sections are shown top to bottom: Header, Hero, Your reservations, Stay in Seoul, Inspiration, Footer.
2. Given the header, When I click the logo, Then I go to "/". The logo is the Airbnb mark with the word "airbnb" (from Home.svg).
3. Given the header, When I look at its right side, Then "Become a Host", a globe icon and the menu button with my profile picture are shown, and clicking them does nothing.
4. Given the hero, When it loads, Then a big background photo, the title "Start Your Trip with Airbnb", the 5 service tabs with "All" selected, and the search bar with "Where" ("Search destinations"), "Check-in" ("Add dates"), "Check-out" ("Add dates"), "Who" ("Add guests") and the round search button are shown. The sub-labels in brackets are from Home.svg.
5. Given the 5 service tabs, When I click one, Then it becomes selected and nothing else changes.
6. Given "Check-in", "Check-out" and "Who", When I click or type in them, Then nothing happens — they are only shown.
7. Given the Inspiration section, When it loads, Then the title "Inspiration for future getaways", the 6 tabs — "Popular" (selected), "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", from Home.svg —, the list of places and a "Show more" button are shown.
8. Given the Inspiration tabs, When I click one, Then it becomes selected and the list stays the same.
9. Given the footer, When it loads, Then 3 columns of links and the bottom line are shown, and clicking the links does nothing. The column words are from Home.svg: "Support" (Help Center, AirCover, Disability support, Cancellation options), "Hosting" (Airbnb your home, AirCover for Hosts, Hosting resources, Community Center), "Airbnb" (Newsroom, Careers, Investors, Gift cards). The bottom line is "© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices" with "English (US)" and "KRW" on the right.

### Story 5 — Read a listing (Priority: P1)

As a traveller, I want to open a stay from Home and read its title, photos, highlights, host and price so that I can decide whether to book it.

Why P1: it is the page the Home stay cards now lead to, and it carries the one link into booking (from: "Yes, every stay card goes to /detail" and "Reserve: goes to /booking", chosen in chat 2026-12-13).

Acceptance scenarios:

1. Given a stay card on Home, When I click it, Then I go to "/detail".
2. Given the Detail page, When it loads, Then the sections show top to bottom: Header, title row, photo gallery, left column (subtitle, Guest favourite badge, 4 highlights, host block, translation bar, description, "Where you'll sleep"), booking card, Footer.
3. Given the Detail page, When I click "Reserve", Then I go to "/booking".
4. Given "Share", "Save", "Show all photos", "Show more", "Show original", the header search bar, the GUESTS chevron or any underlined text on Detail, When I click it, Then nothing happens.

### Story 6 — Choose when to pay (Priority: P1)

As a traveller, I want to pick one of the three payment options on Booking so that I know what I would pay and when.

Why P1: it is the one choice on the page, and the page ends in a demo message instead of a real payment (from: "3 radio options (first selected)" and "Shows a demo message", chosen in chat 2026-12-13).

Acceptance scenarios:

1. Given the Booking page, When it loads, Then "Pay £340.91 now" is selected, and the summary card shows "STAY 2572", "4.98 (487)", "Guest favourite", the cancellation line, the dates, the guests, the price details and the total.
2. Given the three payment options, When I click another one, Then that one becomes selected and nothing else changes.
3. Given "Next", When I press it, Then the page shows "Thanks! This is a demo — nothing was paid." and nothing is paid, sent or saved.
4. Given the back arrow next to "Confirm and pay", When I click it, Then I go to "/detail".
5. Given "More info", "Full policy", "Price breakdown", "GBP", the two "Change" buttons or the step 2 and step 3 rows, When I click them, Then nothing happens.

### Story 7 — See the rest of Detail and Booking (Priority: P2)

As a traveller, I want to see the headers, the footers and the shown-only parts of both pages so that they look like my design.

Why P2: everything here is shown only (from: "Yes, shown only like Home", chosen in chat 2026-12-13).

Acceptance scenarios:

1. Given the Detail header, When it loads, Then the logo, the compact search bar ("Anywhere", "Any week", "Add guests" and the round button), "Become a Host", the globe button and the menu button are shown, and clicking them does nothing.
2. Given the Booking header, When it loads, Then the logo, "Become a Host", the globe button and the menu button are shown with no search bar, and clicking them does nothing.
3. Given the footer on either page, When it loads, Then the same 3 columns and bottom line as Home are shown, and clicking the links does nothing.

## Edge cases

<!-- What happens when something goes wrong or is empty? -->

- The search matches no stay card → the page shows "No stays found."
- The reservations row doesn't fit the 4th card → the row scrolls sideways.
- The plan and Home.svg disagreed on the cards, the Inspiration tabs and the footer line → decided in the chat on 2026-12-13: the written card data wins (12 identical stay cards, 4 identical reservation cards), the Inspiration tab words come from Home.svg (6 tabs) with the "Show more" button kept, and the footer bottom line is the whole line from Home.svg.
- The heart is not saved → its state is only for the moment it is clicked.
- No pictures are named for the hero background photo, the logo or the profile picture, and `my-assets/images` is empty → no picture is used for them for now (chosen in chat 2026-12-13). Home.svg shows a flat dark block for the hero and grey boxes for the card pictures.
- The plan gives no heading above the reservation cards, and Home.svg shows none either → no heading is shown.
- Detail and Booking have no pictures in `my-assets/images` → the 5 gallery photos, the host portrait, the two bedroom boxes and the Booking thumbnail render as empty grey boxes, like Home's card pictures (chosen in chat 2026-12-13).
- "Next" on Booking is a demo action → it shows "Thanks! This is a demo — nothing was paid." and nothing is paid, sent or saved (chosen in chat 2026-12-13).
- The three payment options select one at a time and change nothing else, like Home's tabs and chips; "Pay £340.91 now" is selected at the start (chosen in chat 2026-12-13).
- Detail and Booking use the same layout rules as Home: 80px side margins, 48px for the footer, 80px between sections, on a computer at 1440px (chosen in chat 2026-12-13).
- Booking's step 2 and step 3 rows stay collapsed and shown only, so their contents are never shown (chosen in chat 2026-12-13).

## Functional requirements

- FR-001: The site MUST show one page, Home, at "/", with the tab title "Home".
- FR-002: The Home page MUST show these sections top to bottom: Header, Hero, Your reservations, Stay in Seoul, Inspiration, Footer.
- FR-003: The header MUST show the logo on the left and, on the right, "Become a Host", a globe icon and the menu button with the profile picture. The logo MUST go to "/".
- FR-004: The hero MUST show a big background photo, the title "Start Your Trip with Airbnb", the 5 service tabs ("All", "Homes", "Hotels", "Experiences", "Services") with "All" selected, and the search bar with "Where", "Check-in", "Check-out", "Who" and a round search button.
- FR-005: Clicking a service tab MUST make that tab selected and MUST change nothing else.
- FR-006: Users MUST be able to type a place in "Where" and press the round search button to see only the stay cards with that place; with no match the page MUST show "No stays found."
- FR-007: "Check-in", "Check-out" and "Who" MUST be shown only, with no behaviour.
- FR-008: The reservations row MUST show 4 cards, each with "Your reservation", then "CANCELED", the stay name "tiny house, tiny farm" and the reservation code "XMPQKAPZ6D", and the row MUST scroll sideways when the 4th card doesn't fit. Clicking a card MUST do nothing.
- FR-009: "Stay in Seoul" MUST show the title "Stay in Seoul", the 4 chips ("Hotels", "Motel", "Guesthouse", "Resort") with "Hotels" selected, and 12 stay cards in rows of 4, all 12 with the same words.
- FR-010: Clicking a chip MUST make that chip selected and MUST NOT change the cards.
- FR-011: Clicking the heart on a stay card MUST turn it full or empty, and the state MUST NOT be saved. Clicking the stay card itself MUST do nothing for now.
- FR-012: The Inspiration section MUST show the title "Inspiration for future getaways", the 6 tabs ("Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do"), the list of places and a "Show more" button.
- FR-013: Clicking an Inspiration tab MUST make that tab selected and MUST leave the list the same.
- FR-014: The footer MUST show 3 columns of links ("Support", "Hosting", "Airbnb") and the bottom line "© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices", with "English (US)" and "KRW" on the right.
- FR-015: The header buttons, the place links, "Show more" and the footer links MUST be shown only, with no behaviour.
- FR-016: Every stay card MUST show "Groveland, California · Yosemite National Park · Oct 23 - 28 · $289 night · rating 4.91", and every reservation card MUST show "tiny house, tiny farm", "CANCELED" and "Reservation code: XMPQKAPZ6D".
- FR-017: The page MUST use an 80px left and right margin (48px for the Inspiration and Footer part), 80px between sections and 4 stay cards in one row, on a computer at 1440px.
- FR-018: The site MUST show a Detail page at "/detail" with the tab title "Detail".
- FR-019: The Detail page MUST show, top to bottom: a header with the compact search bar, the title row ("Kalani's guesthouse TAHAA" with "Share" and "Save"), the photo gallery with "Show all photos", the left column (subtitle, Guest favourite badge, 4 highlight rows, host block, translation bar, description with "Show more", "Where you'll sleep" with Bedroom 1 and Bedroom 2), the booking card and the footer.
- FR-020: Clicking a stay card on Home MUST go to "/detail", and clicking "Reserve" on Detail MUST go to "/booking".
- FR-021: On Detail, "Share", "Save", "Show all photos", "Show more", "Show original", the compact search bar, the GUESTS chevron and every underlined text MUST be shown only, with no behaviour.
- FR-022: The site MUST show a Booking page at "/booking" with the tab title "Booking".
- FR-023: The Booking page MUST show a plain header with no search bar, the back arrow with "Confirm and pay", the left column ("1. Choose when to pay" with the 3 payment options and "Next", then the collapsed "2. Add a payment method" and "3. Review your reservation" rows), the summary card, the "Rare find!" callout and the footer.
- FR-024: Clicking a payment option MUST make it selected and MUST change nothing else; "Pay £340.91 now" MUST be selected at the start.
- FR-025: Pressing "Next" MUST show "Thanks! This is a demo — nothing was paid." and MUST pay, send or save nothing.
- FR-026: Clicking the back arrow on Booking MUST go to "/detail"; "More info", "Full policy", "Price breakdown", "GBP", the two "Change" buttons and the step 2 and step 3 rows MUST be shown only, with no behaviour.
- FR-027: Detail and Booking MUST use the same layout rules as Home (80px side margins, 48px for the footer, 80px between sections, on a computer at 1440px) and MUST show empty grey boxes where pictures go.

## Key entities

<!-- Things the site shows or keeps, e.g. "Menu item: name, price, photo". Delete if none. -->

- Stay: place ("Groveland, California"), area ("Yosemite National Park"), dates ("Oct 23 - 28"), price per night ("$289 night"), rating (4.91), heart (full or empty, not saved), picture (none yet). All 12 cards the same.
- Reservation: label ("Your reservation"), status ("CANCELED"), stay name ("tiny house, tiny farm"), reservation code ("XMPQKAPZ6D"), picture (none yet). All 4 cards the same.
- Service tab: name ("All", "Homes", "Hotels", "Experiences", "Services"), selected — one at a time, "All" at the start.
- Stay-type chip: name ("Hotels", "Motel", "Guesthouse", "Resort"), selected — one at a time, "Hotels" at the start.
- Inspiration tab: name ("Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", from Home.svg), selected — one at a time, "Popular" at the start.
- Inspiration place: name and rental kind, from Home.svg — "Washington · Apartment rentals", "West Palm Beach · Cottage rentals", "Savannah · Villa rentals", "Manhattan · Vacation rentals", "Kansas City · Apartment rentals", "Destin · House rentals", "Amsterdam · Cabin rentals", "St. Petersburg · Vacation rentals", "Las Vegas · House rentals", "Cartagena · Villa rentals", "Milan · Condo rentals", "Osaka · House rentals".
- Footer column: title and links, from Home.svg — "Support": "Help Center", "AirCover", "Disability support", "Cancellation options"; "Hosting": "Airbnb your home", "AirCover for Hosts", "Hosting resources", "Community Center"; "Airbnb": "Newsroom", "Careers", "Investors", "Gift cards".
- Listing (Detail, from Detail.png): title ("Kalani's guesthouse TAHAA"), subtitle ("Entire home in Gangneung-si, South Korea"), capacity line ("4 guests · 2 bedrooms · 2 beds · 2 bathrooms"), badge ("Guest favourite", "One of the most loved homes on Airbnb, according to guests", 4.98 with 5 stars, "487 Reviews"), 4 highlights (title + description), host ("Hosted by Jun-gu", "Superhost · 6 years hosting"), translation bar ("Some info has been automatically translated.", "Show original"), description ("This is Stay 2572, located on the way to Anmok Coffee Street. We provide a complete, calm rest for our guests in a private 40-pyeong space curated for up to 4 people."), bedrooms ("Bedroom 1 · 1 queen bed", "Bedroom 2 · 1 queen bed"), 5 photos (empty boxes), price ("$500" struck, "$440" + "night", "4.99 · 337 reviews"), dates (CHECK-IN 2/6/2026, CHECKOUT 2/11/2026), guests ("1 guest"), price rows ("$500 x 5 nights" $2,500; "Long stay discount" -$300; "Cleaning fee" $200; "Service fee" $0; "Total before taxes" $2,400).
- Payment option (Booking, from Booking.png): title and description — "Pay £340.91 now"; "Pay £0 now" + "£340.91 charged on 13 Jan 2027. No extra fees. More info"; "Pay in 3 payments with Klarna" + "3 payments of £113.63 each (0% APR). 18+, T&C apply, Credit subject to status. More info"; selected one at a time, the first at the start.
- Booking summary (from Booking.png): stay ("STAY 2572", "4.98 (487)", "Guest favourite"), cancellation ("Free cancellation", "Cancel before 21 January for a full refund. Full policy"), dates ("22–24 Jan 2027"), guests ("1 adult"), price details ("2 nights x £170.46", "£340.91"), total ("Total GBP", "£340.91", "Price breakdown"), callout ("Rare find! This place is usually booked"), thumbnail (empty box).

## Success criteria

<!-- Only goals written in your documents, as things you can check. If there are none, write one line: [NEEDS CLARIFICATION: How will you know the website works?] -->

- SC-001: The Home page at "/" shows all 6 sections top to bottom — Header, Hero, Your reservations, Stay in Seoul, Inspiration, Footer — with the exact words written in this spec (chosen in chat 2026-12-13).
- SC-002: Every action in the plan behaves as written: the service tabs, chips and Inspiration tabs select one at a time, "Where" + the round search button filters the stay cards and shows "No stays found." with no match, the heart turns full or empty, the reservations row scrolls sideways, and everything marked "shown only" does nothing (chosen in chat 2026-12-13).
- SC-003: The Detail page at "/detail" and the Booking page at "/booking" show every section with the exact words read from the saved Figma pictures, the Home stay cards go to "/detail", "Reserve" goes to "/booking", the back arrow returns to "/detail", the payment options select one at a time, and "Next" shows "Thanks! This is a demo — nothing was paid." (chosen in chat 2026-12-13).

## Clarifications

<!-- The AI adds each answered question here. Your answers in the chat count. -->

### Session 2026-12-13

- Q: What is the name of your website? → A: Airbnb (chosen in chat)
- Q: Who are the main users of the website? → A: Travellers planning a trip (chosen in chat)
- Q: How should the website talk — plain, friendly, or formal? → A: Plain and short (chosen in chat)
- Q: How do I get your colors, fonts and the missing page words? → A: Read my Home.svg as a picture (chosen in chat); the words above marked "from Home.svg" were read from a rendered picture of that file.
- Q: Stay cards — the 12 identical "Groveland, California" cards you wrote, or the 8 different Seoul cards in Home.svg? → A: 12 identical cards, as written (chosen in chat)
- Q: Reservation cards — the 4 identical cards you wrote, or the 3 different cards in Home.svg? → A: 4 identical cards, as written (chosen in chat)
- Q: Inspiration — the 8 tabs and "Show more" button you wrote, or the 6 tabs and no button in Home.svg? → A: 6 tabs from Home.svg, keep "Show more" (chosen in chat)
- Q: Footer bottom line — only "© 2026 Airbnb, Inc." as you wrote, or the whole line from Home.svg? → A: Whole line from Home.svg (chosen in chat)
- Q: Do you have a Figma link for the Home page? → A: Yes — https://www.figma.com/design/7fUC4nJHIcbUDESaMks0ii/Airbnb-Redesign-page-Cheuk-Tze-Yiu?node-id=4-2884&m=dev (given in chat; recorded in plan.md → Brand, because my-docs/inbox is read-only for the AI)
- Q: What should I do with your Detail and Booking Figma links, when only the Home page is planned? → A: Save them in my-docs/specs for later — no page planned or built for them now (chosen in chat)
- Q: Which three mood words describe the look? → A: Clean, simple, plain (chosen in chat)
- Q: Which picture in my-assets/images for the hero background photo, the logo and the profile picture — or no picture? → A: No pictures for now (chosen in chat)
- Q: How will you know the website works? → A: All 6 sections show on "/" with my exact words, and every action from section 4 of my plan works (chosen in chat) → written as SC-001 and SC-002
- Q: What is the widest content? Home.svg's content column is 1200px inside its 1280px artboard, while your 80px margins at 1440px leave 1280px — which one wins? → A: 1280px, the 80px margins at 1440px (chosen in chat)
- Q: my-docs/inbox/page-2-detail.md and page-3-booking.md are exact copies of page-1-home.md (they still say "Page 1: Home") — what should I do? → A: Wait, the student will fill them in first (chosen in chat). Superseded later the same day: the student rewrote both files as the Detail and Booking page documents, and both pages are now planned (chosen in chat).
- Q: How should I get the exact words for the Detail and Booking pages? → A: Read the kit's saved Figma pictures my-website/figma/Detail.png and my-website/figma/Booking.png; the words are marked "from Detail.png" / "from Booking.png" (chosen in chat)
- Q: How do I get what each thing does on Detail and Booking? → A: Ask me in batches (chosen in chat)
- Q: What addresses should Detail and Booking have? → A: /detail and /booking (chosen in chat)
- Q: What tab titles should the two pages have? → A: "Detail" and "Booking" (chosen in chat)
- Q: On Detail and Booking, do "Become a Host", the globe button, the menu button and every footer link behave like on Home? → A: Yes, shown only like Home (chosen in chat)
- Q: What does the "Reserve" button on Detail do? → A: Goes to /booking (chosen in chat)
- Q: What do "Show all photos", "Show more" and "Show original" on Detail do? → A: Nothing, just show them (chosen in chat)
- Q: What do the underlined texts on Detail do — "Reviews", "337 reviews", the four price-row labels and "Report this listing"? → A: Nothing, just show them (chosen in chat)
- Q: What do "Share" and "Save" on Detail do? → A: Nothing, just show them (chosen in chat)
- Q: What does the compact search bar in the Detail header do? → A: Nothing, just show it (chosen in chat)
- Q: Now that the Detail page exists, should the 12 stay cards on Home link to it? → A: Yes, every stay card goes to /detail (chosen in chat)
- Q: Where does the back arrow next to "Confirm and pay" on Booking go? → A: /detail (chosen in chat)
- Q: What do the three payment options on Booking do when clicked? → A: Selection only — the clicked one becomes selected, nothing else changes (chosen in chat)
- Q: What does "Next" on Booking do? → A: Shows a demo message (chosen in chat)
- Q: What do the "2. Add a payment method" and "3. Review your reservation" rows do? → A: Nothing, just show them collapsed (chosen in chat)
- Q: What does the chevron on the "GUESTS / 1 guest" row in the Detail booking card do? → A: Nothing, just show it (chosen in chat)
- Q: What do "More info", "Full policy", "Price breakdown", "GBP" and the two "Change" buttons on Booking do? → A: Nothing, just show them (chosen in chat)
- Q: What layout rules should Detail and Booking use? → A: Same as Home — 80px side margins, 48px for the footer, 80px between sections, at 1440px (chosen in chat)
- Q: What shows where the gallery photos, the host portrait, the bedroom boxes and the Booking thumbnail go? → A: Empty grey boxes like Home (chosen in chat)
- Q: What exact words should the demo message show when "Next" is pressed? → A: "Thanks! This is a demo — nothing was paid." (chosen in chat)
