# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
HOW TO USE THIS FILE
1. Put this file in my-docs/inbox/.
2. Write your answers after the colons ( : ) and on the empty lines. One thing per line.
3. Not sure? Leave it empty. The AI will ask you.
4. In the Qwen chat, ask: "Organize my documents into specs."

ANOTHER WAY: ONE FILE PER PAGE
You can also make one file for each page, for example page-1-home.md and later page-2-stay.md.
- Write only the pages that are ready. Delete the empty blocks of the other pages
  (empty lines become questions, and the website waits until no questions are left).
  If the AI asks about other pages, choose "Leave it out for now".
- When the Figma of the next page is ready, copy this file, fill in only that page,
  put it in my-docs/inbox/ and ask in a new chat: "I changed my documents. Update my specs."
  The AI reads only the new or changed files.
- Then ask: "Make my website from my specs." The AI adds the new page and keeps the pages you already have.
- Use a new page name and address. Don't use one you already have.

The grey boxes like this one are help and examples. You can leave them. The AI doesn't use them.
The examples are a made-up site called "Weekend Stays", made with the class Figma file (Airbnb UI Kit).
Don't write real names, phone numbers or passwords. Your site can become public.
-->

## 1. What pages are you building?

<!--
Make 3–4 pages. Change "Page 1" to the page name. Need a 4th page? Copy the 4 lines of a page.

EXAMPLE
- Home
  - Address: /
  - Tab title: Weekend Stays
  - For: showing stays you can book this weekend
- Stay details
  - Address: /stay
  - Tab title: Stay details · Weekend Stays
  - For: showing one stay with its price and rating
-->

- Home
  - Address: /
  - Tab title: Home
  - For: the first page people see. It has the search bar, my reservations and stays in Seoul.

## 2. Do you have a Figma link for each page?

<!--
Paste the link to the WHOLE PAGE FRAME, not to one part.
In Figma: select the page frame → right-click → Copy/Paste as → Copy link to selection.
No link for a page? Write: none

EXAMPLE
- Home: https://www.figma.com/design/XXXX/Airbnb-UI-Kit?node-id=000-000
- Stay details: https://www.figma.com/design/XXXX/Airbnb-UI-Kit?node-id=000-000
- About: none
-->

- Home: https://www.figma.com/design/7fUC4nJHIcbUDESaMks0ii/Airbnb-Redesign-page-Cheuk-Tze-Yiu?node-id=4-2884&m=dev
- Detail: https://www.figma.com/design/7fUC4nJHIcbUDESaMks0ii/Airbnb-Redesign-page-Cheuk-Tze-Yiu?node-id=4-2612&m=dev
- Booking: https://www.figma.com/design/7fUC4nJHIcbUDESaMks0ii/Airbnb-Redesign-page-Cheuk-Tze-Yiu?node-id=4-2433&m=devFigma home page is in these files: my-docs/Home.svg, my-docs/Detail.svg, my-docs/Booking.svg

## 3. What sections does each page have?

<!--
Write the sections from top to bottom. Put the EXACT WORDS you want on the page in quotes.

EXAMPLE
Home
1. Header: logo text "Weekend Stays", links "Home" and "About"
2. Hero: big title "Find a quiet weekend", small text "Small stays, two hours from the city.", a search box, a "Dates" button
3. Stay list: 4 stay cards (picture, place, dates, price, rating, heart)
4. Footer: "© 2026 Weekend Stays"
-->

**Page 1: Home**

1. Header: logo on the left. On the right: "Become a Host", a globe icon and the menu button with my profile picture.
2. Hero: a big photo in the background with the title "Start Your Trip with Airbnb". Under it there are 5 service tabs: "All", "Homes", "Hotels", "Experiences", "Services". "All" is selected. Then the search bar with "Where", "Check-in", "Check-out", "Who" and a round search button.
3. Your reservations: 4 cards in a row. Each card says "Your reservation", then "CANCELED", the stay name and the reservation code.
4. Stay in Seoul: the title "Stay in Seoul", 4 chips ("Hotels", "Motel", "Guesthouse", "Resort") and 12 stay cards. "Hotels" is selected.
5. Inspiration: the title "Inspiration for future getaways", 8 tabs, a list of places and a "Show more" button. Use the same words as my Figma.
6. Footer: 3 columns of links ("Support", "Hosting", "Airbnb") and a bottom line with "© 2026 Airbnb, Inc.". Use the same words as my Figma.

**Things the pages show** (stays, menu items, products…)

<!--
Write each item on one line. The AI uses only these and never makes up items.
Pictures go in my-assets/images with exactly the names you write. A missing picture → the item is made without it.

EXAMPLE
- Gangneung, Korea · Nov 28–30 · $89 night · rating 4.91 · picture stay-1.jpg
- Jeonju, Korea · Dec 5–7 · $64 night · rating 4.78 · picture stay-2.jpg
-->

- Stay card: Groveland, California · Yosemite National Park · Oct 23 - 28 · $289 night · rating 4.91. All 12 cards are the same for now. No pictures yet.
- Reservation card: tiny house, tiny farm · CANCELED · Reservation code: XMPQKAPZ6D. All 4 cards are the same. No picture yet.

## 4. What does each section do?

<!--
For each thing people can click or type in, write what happens: "section, thing: what it does".
"Nothing, just shows it" is a fine answer. Going to another page is a LINK, not a button.
A demo action only shows a message. Nothing is really booked or sent.

EXAMPLE
Home
- Header, "About" link: goes to /about
- Hero, search box: shows only the cards whose place has the typed word. If nothing matches, shows "No stays found."
- Hero, "Dates" button: (left empty on purpose → the AI asks about it)
- Stay list, a stay card: goes to /stay
- Stay list, heart: turns full or empty when clicked. Not saved after the page reloads.
Stay details
- Book, "Reserve" button: shows "Thanks! This is a demo — no booking was made."
-->

**Page 1: Home**

- Header, logo: goes to /.
- Hero, service tabs: when I click a tab it becomes selected. Nothing else changes.
- Hero, search: I can type a place in "Where". When I press the search button, show only the stay cards with that place. If there are none, show "No stays found."
- Hero, "Check-in", "Check-out" and "Who": nothing, just show them.
- Your reservations, cards: the row scrolls sideways because the 4th card doesn't fit. Clicking a card does nothing.
- Stay in Seoul, chips: the chip I click becomes selected. The cards don't change.
- Stay in Seoul, heart on a stay card: turns full or empty when I click it. It doesn't need to be saved.
- Stay in Seoul, stay card: nothing for now. I will link it to the listing page later.
- Inspiration, tabs: the tab I click becomes selected. The list stays the same.
- Everything else (header buttons, place links, "Show more", footer links): nothing, just show them.

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question (`[NEEDS CLARIFICATION]`) and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5. Do you have design rules?

<!--
Write only the rules you care about. Leave the rest empty: the AI follows your Figma design.
The kit uses spaces in multiples of 4px (like 24px, 64px, 80px). If a value doesn't fit, the AI asks you first.

EXAMPLE
- Left and right page margin: 80px on a computer, 24px on a phone
- Space between sections: 64px
- Space between cards (gap): 24px
- Widest content: 1120px
- Cards in one row: 4 on a computer, 2 on a tablet, 1 on a phone
-->

- Left and right page margin: 80px. Only the Inspiration and Footer part is 48px.
- Space between sections: 80px
- Space between cards (gap):
- Widest content:
- Cards in one row: 4 stay cards in one row. Computer only, 1440px.
- Other rules: For the rest, follow my Figma.

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.
