---
kind: page
site: Airbnb
revision: 8
status: approved
source_ref: my-docs/specs/plan.md; my-docs/specs/spec.md; my-website/figma/Home.png + Home.layers.xml (Figma frame "Home" 4:2884, 1280x2171, saved 2026-12-13 with pnpm web:figma); my-website/figma/Detail.png + Detail.layers.xml (Figma frame "Detail" 4:2612, 1280x2089, saved 2026-12-13); my-website/figma/Booking.png + Booking.layers.xml (Figma frame "Booking" 4:2433, 1280x1168, saved 2026-12-13)
facts_complete: true
open_questions: 0
---

# Website assembly plan — Airbnb (reduced first build)

Sourced facts: `my-docs/specs/plan.md` and `my-docs/specs/spec.md` (pages, routes, sections, exact copy, behaviors, layout rules), written by `/my-docs` from `my-docs/inbox/page-1-home.md` and answered in chat 2026-12-13. Screen evidence: `my-website/figma/Home.png` / `Home.layers.xml`, frame "Home" node 4:2884, 1280x2171 (the link recorded in plan.md; it includes the header, unlike node 4:2907 "Main").

Reduced scope (student choice in chat 2026-12-13): `Card`, `Button` and `Link` have no student review record yet, so this revision does not use them. Cards become `Tile` containers with `Text` lines (no card borders/backgrounds), the round search button becomes an `IconButton` with the kit's `search` glyph, and the logo mark, globe, heart, menu button and "Show more" are left out. A later revision adds the real parts after `pnpm ds:review Card|Button|Link` (and an Icon plan for the three exported glyphs) exist.

Revision 2 changes only one thing: the search glyph moves from `props.children` to the item's `children`, because revision 1 made the generator emit it as raw JSON inside a prop instead of rendering a real `Icon` child. Everything else is identical to the revision 1 you approved.

Revision 3 adds the two pages your rewritten inbox documents describe — Detail at `/detail` and Booking at `/booking` — with every word read from the saved Figma pictures `Detail.png` and `Booking.png` (chosen in chat 2026-12-13), and it changes one thing on Home: the 12 stay cards become clickable tiles that go to `/detail` (chosen in chat 2026-12-13). Like revision 2, it stays reduced: `Button`, `Link` and `Card` still have no review record, so navigations use clickable `Tile`s, shown-only "buttons" are plain `Text`, and the items listed in Q-10 are left out. Home's own sections, copy and layout are otherwise byte-identical to the revision 2 you approved.

Revision 5 adds the four pictures you exported from Figma into `my-assets/images/` (stay-1…stay-4, chosen in chat 2026-12-13): the Detail gallery becomes the Figma bento — stay-1 large on the left spanning both rows, stay-2 and stay-3 top right, stay-4 bottom middle, "Show all photos" bottom right — with the fifth empty box removed, and the Booking summary card gets stay-1 as its 80px thumbnail, matching the Figma thumbnail. Each picture carries the alt sentence you chose in chat. Nothing else changes; the icon placement still waits for your `pnpm ds:review Icon` record.

Revision 7 places the icons your review unlocked (Icon revision 3, reviewed by you on 2026-12-13): the red logo mark inside the logo link and a ghost globe IconButton in all three headers, and the outline heart next to "Save" on Detail. The globe button's accessible name "Language" is an AI proposal because the glyph has no visible word in your documents; it is a screen-reader name, not visible copy. Everything else is revision 6.

Revision 8 adds your re-exported hero photo (`my-assets/images/start-your-trip-with-airbnb.png`, the photo-only export of Figma node 4-2884's hero background) as the first block of the Home hero section, above the live title, tabs and search bar, at full content width with its natural 1440×426 ratio. The kit's layout-only CSS cannot place an image behind live parts (no z-index/object-fit), so the photo is a block above them, as chosen in chat 2026-12-13. The earlier baked-UI export remains in my-assets/images as `hero.png`, unused. Everything else is revision 7.

```page-spec
{
  "title": "Airbnb",
  "locale": "en",
  "catalog": {
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3b562897692b43aa4ec86a90f417f3033b6ef19273dab6f6dc048eaf2d9dc12d"
    },
    "Tabs": {
      "codeHash": "17af55844dab84a292b5a4b3ea3587668bca8655d20a3e1cb3856d96a4963ba4",
      "cssHash": "0a09328c73b881c3275b61a03e9b0608101c65241adda164c5ffa3901f110398",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "3b562897692b43aa4ec86a90f417f3033b6ef19273dab6f6dc048eaf2d9dc12d"
    },
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a",
      "tokensHash": "3b562897692b43aa4ec86a90f417f3033b6ef19273dab6f6dc048eaf2d9dc12d"
    },
    "TextInput": {
      "codeHash": "ea7aa66f550dfb462c51c3a8bba93d44925e424fd360d5579c01af4550d4561d",
      "cssHash": "390cc18d732cd02b6ca7808d86443abf2c24fc98af785fbd95a03823aeab00b2",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3b562897692b43aa4ec86a90f417f3033b6ef19273dab6f6dc048eaf2d9dc12d"
    },
    "IconButton": {
      "codeHash": "74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068",
      "cssHash": "a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3b562897692b43aa4ec86a90f417f3033b6ef19273dab6f6dc048eaf2d9dc12d"
    },
    "Icon": {
      "codeHash": "b1dea3d1ba435fed9971acfdfcfabc13406de26beaf0b48f038178cceeb3a525",
      "cssHash": "90618475f26ad96e8828c508cc9ea804b463da82c89814896a777d24834fe580",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3b562897692b43aa4ec86a90f417f3033b6ef19273dab6f6dc048eaf2d9dc12d"
    },
    "Tile": {
      "codeHash": "e24b336b4990f4656b9fedfa1383c65fbcc844a9fb4b6c9576c814876150ec51",
      "cssHash": "8f1cc36dcd38fcae79b9245961b46325495f46df43e1f0fd7792fb79f8e33140",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3b562897692b43aa4ec86a90f417f3033b6ef19273dab6f6dc048eaf2d9dc12d"
    },
    "RadioButton": {
      "codeHash": "ee5ee3f7c7df2dc195275c28ed8dd3362d881e0b747ef648a32e658f8560b53b",
      "cssHash": "c90a941dc80141a4087e87014e83aff99869ce726e870b0f5cd5592cbdff3fec",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3b562897692b43aa4ec86a90f417f3033b6ef19273dab6f6dc048eaf2d9dc12d"
    },
    "Accordion": {
      "codeHash": "28e0f1fad8b614f12934b4fe481fc3213efadd00806c3769381463a77e199d0f",
      "cssHash": "e5c96b95941b5e9e61d46e150e41eee69f01a24df4c0791aa0512144ae875689",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3b562897692b43aa4ec86a90f417f3033b6ef19273dab6f6dc048eaf2d9dc12d"
    },
    "Badge": {
      "codeHash": "bd4b1f60d93a1493a1e93452adce5d856eb57eb30a10759a5b7e71fc2bff6dd2",
      "cssHash": "0a37288200cbb51f69f1b15709d6a9dd9c010208494a2c701c87f682786837e4",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3b562897692b43aa4ec86a90f417f3033b6ef19273dab6f6dc048eaf2d9dc12d"
    },
    "Icon": {
      "codeHash": "7fbe2eeb46c2a407d4c253f25dd38924a028edccf096997736833f1ed2431a87",
      "cssHash": "c384cf29bda0cc38e33fd2a86fdedec644c54eeb4e2c60b8f76c7afdf6dffecf",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "3b562897692b43aa4ec86a90f417f3033b6ef19273dab6f6dc048eaf2d9dc12d"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Home",
      "evidence": "Copy/sections/behaviors: my-docs/specs/plan.md + spec.md (inbox page-1-home.md, chat answers 2026-12-13). Screen: my-website/figma/Home.png + Home.layers.xml, Figma frame Home 4:2884, 1280x2171, saved 2026-12-13. Reduced part set and left-out items: chat 2026-12-13 (Card/Button/Link have no review record).",
      "responsive": "Source defines computer only at 1440px (inbox rule 'Computer only, 1440px'); no breakpoint is declared in the source, so the plan has no media entries and the page is checked at 1440px.",
      "sections": [
        {
          "id": "header",
          "tag": "div",
          "items": [
            {
              "id": "logo-link",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/" },
              "children": [
                { "id": "logo-mark", "component": "Icon", "props": { "name": "logo", "size": "xl", "tone": "brand", "decorative": true }, "states": ["default"] },
                { "id": "logo-word", "component": "Text", "props": { "as": "span", "variant": "title" }, "children": ["airbnb"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            { "id": "become-host", "component": "Text", "props": { "as": "span" }, "children": ["Become a Host"], "states": ["default"] },
            {
              "id": "globe-button",
              "component": "IconButton",
              "props": { "label": "Language", "variant": "ghost", "size": "md" },
              "children": [{ "id": "globe-glyph", "component": "Icon", "props": { "name": "globe", "decorative": true }, "states": ["default"] }],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "hero",
          "tag": "div",
          "items": [
            { "id": "hero-photo", "image": "start-your-trip-with-airbnb", "alt": "A modern villa with a pool, palm trees and a beach parasol under a blue sky" },
            { "id": "hero-title", "component": "Text", "props": { "as": "h1", "variant": "title" }, "children": ["Start Your Trip with Airbnb"], "states": ["default"] },
            {
              "id": "service-tabs",
              "component": "Tabs",
              "props": {
                "variant": "line",
                "size": "md",
                "label": "Trip categories",
                "defaultTab": "all",
                "items": [
                  { "id": "all", "label": "All", "content": null },
                  { "id": "homes", "label": "Homes", "content": null },
                  { "id": "hotels", "label": "Hotels", "content": null },
                  { "id": "experiences", "label": "Experiences", "content": null },
                  { "id": "services", "label": "Services", "content": null }
                ]
              },
              "states": ["default", "selected"]
            }
          ]
        },
        {
          "id": "search-bar",
          "tag": "div",
          "items": [
            { "id": "where", "component": "Search", "props": { "label": "Where", "placeholder": "Search destinations" }, "states": ["default"] },
            { "id": "check-in", "component": "TextInput", "props": { "label": "Check-in", "placeholder": "Add dates", "readOnly": true }, "states": ["default"] },
            { "id": "check-out", "component": "TextInput", "props": { "label": "Check-out", "placeholder": "Add dates", "readOnly": true }, "states": ["default"] },
            { "id": "who", "component": "TextInput", "props": { "label": "Who", "placeholder": "Add guests", "readOnly": true }, "states": ["default"] },
            {
              "id": "search-button",
              "component": "IconButton",
              "props": {
                "label": "Search stays",
                "variant": "primary",
                "size": "lg"
              },
              "bindings": { "onClick": { "name": "handleSearchPress", "purpose": "Reduced build: nothing visible changes; real filtering waits for a card-list part and the Card/Button reviews" } },
              "children": [{ "id": "search-glyph", "component": "Icon", "props": { "name": "search", "decorative": true }, "states": ["default"] }],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "reservations",
          "tag": "div",
          "items": [
            {
              "id": "reservation-1",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "reservation-1-label", "component": "Text", "props": { "as": "p" }, "children": ["Your reservation"], "states": ["default"] },
                { "id": "reservation-1-status", "component": "Text", "props": { "as": "p" }, "children": ["CANCELED"], "states": ["default"] },
                { "id": "reservation-1-name", "component": "Text", "props": { "as": "p" }, "children": ["tiny house, tiny farm"], "states": ["default"] },
                { "id": "reservation-1-code", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Reservation code: XMPQKAPZ6D"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "reservation-2",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "reservation-2-label", "component": "Text", "props": { "as": "p" }, "children": ["Your reservation"], "states": ["default"] },
                { "id": "reservation-2-status", "component": "Text", "props": { "as": "p" }, "children": ["CANCELED"], "states": ["default"] },
                { "id": "reservation-2-name", "component": "Text", "props": { "as": "p" }, "children": ["tiny house, tiny farm"], "states": ["default"] },
                { "id": "reservation-2-code", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Reservation code: XMPQKAPZ6D"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "reservation-3",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "reservation-3-label", "component": "Text", "props": { "as": "p" }, "children": ["Your reservation"], "states": ["default"] },
                { "id": "reservation-3-status", "component": "Text", "props": { "as": "p" }, "children": ["CANCELED"], "states": ["default"] },
                { "id": "reservation-3-name", "component": "Text", "props": { "as": "p" }, "children": ["tiny house, tiny farm"], "states": ["default"] },
                { "id": "reservation-3-code", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Reservation code: XMPQKAPZ6D"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "reservation-4",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "reservation-4-label", "component": "Text", "props": { "as": "p" }, "children": ["Your reservation"], "states": ["default"] },
                { "id": "reservation-4-status", "component": "Text", "props": { "as": "p" }, "children": ["CANCELED"], "states": ["default"] },
                { "id": "reservation-4-name", "component": "Text", "props": { "as": "p" }, "children": ["tiny house, tiny farm"], "states": ["default"] },
                { "id": "reservation-4-code", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Reservation code: XMPQKAPZ6D"], "states": ["default"] }
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "seoul-head",
          "tag": "div",
          "items": [
            { "id": "seoul-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["Stay in Seoul"], "states": ["default"] },
            {
              "id": "seoul-chips",
              "component": "Tabs",
              "props": {
                "variant": "contained",
                "size": "sm",
                "label": "Property type",
                "defaultTab": "hotels",
                "items": [
                  { "id": "hotels", "label": "Hotels", "content": null },
                  { "id": "motel", "label": "Motel", "content": null },
                  { "id": "guesthouse", "label": "Guesthouse", "content": null },
                  { "id": "resort", "label": "Resort", "content": null }
                ]
              },
              "states": ["default", "selected"]
            }
          ]
        },
        {
          "id": "seoul-grid",
          "tag": "div",
          "items": [
            {
              "id": "stay-1",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/detail" },
              "children": [
                { "id": "stay-1-place", "component": "Text", "props": { "as": "h3" }, "children": ["Groveland, California"], "states": ["default"] },
                { "id": "stay-1-area", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Yosemite National Park"], "states": ["default"] },
                { "id": "stay-1-dates", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Oct 23 - 28"], "states": ["default"] },
                { "id": "stay-1-price", "component": "Text", "props": { "as": "p" }, "children": ["$289 night"], "states": ["default"] },
                { "id": "stay-1-rating", "component": "Text", "props": { "as": "p" }, "children": ["4.91"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-2",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/detail" },
              "children": [
                { "id": "stay-2-place", "component": "Text", "props": { "as": "h3" }, "children": ["Groveland, California"], "states": ["default"] },
                { "id": "stay-2-area", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Yosemite National Park"], "states": ["default"] },
                { "id": "stay-2-dates", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Oct 23 - 28"], "states": ["default"] },
                { "id": "stay-2-price", "component": "Text", "props": { "as": "p" }, "children": ["$289 night"], "states": ["default"] },
                { "id": "stay-2-rating", "component": "Text", "props": { "as": "p" }, "children": ["4.91"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-3",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/detail" },
              "children": [
                { "id": "stay-3-place", "component": "Text", "props": { "as": "h3" }, "children": ["Groveland, California"], "states": ["default"] },
                { "id": "stay-3-area", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Yosemite National Park"], "states": ["default"] },
                { "id": "stay-3-dates", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Oct 23 - 28"], "states": ["default"] },
                { "id": "stay-3-price", "component": "Text", "props": { "as": "p" }, "children": ["$289 night"], "states": ["default"] },
                { "id": "stay-3-rating", "component": "Text", "props": { "as": "p" }, "children": ["4.91"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-4",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/detail" },
              "children": [
                { "id": "stay-4-place", "component": "Text", "props": { "as": "h3" }, "children": ["Groveland, California"], "states": ["default"] },
                { "id": "stay-4-area", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Yosemite National Park"], "states": ["default"] },
                { "id": "stay-4-dates", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Oct 23 - 28"], "states": ["default"] },
                { "id": "stay-4-price", "component": "Text", "props": { "as": "p" }, "children": ["$289 night"], "states": ["default"] },
                { "id": "stay-4-rating", "component": "Text", "props": { "as": "p" }, "children": ["4.91"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-5",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/detail" },
              "children": [
                { "id": "stay-5-place", "component": "Text", "props": { "as": "h3" }, "children": ["Groveland, California"], "states": ["default"] },
                { "id": "stay-5-area", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Yosemite National Park"], "states": ["default"] },
                { "id": "stay-5-dates", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Oct 23 - 28"], "states": ["default"] },
                { "id": "stay-5-price", "component": "Text", "props": { "as": "p" }, "children": ["$289 night"], "states": ["default"] },
                { "id": "stay-5-rating", "component": "Text", "props": { "as": "p" }, "children": ["4.91"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-6",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/detail" },
              "children": [
                { "id": "stay-6-place", "component": "Text", "props": { "as": "h3" }, "children": ["Groveland, California"], "states": ["default"] },
                { "id": "stay-6-area", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Yosemite National Park"], "states": ["default"] },
                { "id": "stay-6-dates", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Oct 23 - 28"], "states": ["default"] },
                { "id": "stay-6-price", "component": "Text", "props": { "as": "p" }, "children": ["$289 night"], "states": ["default"] },
                { "id": "stay-6-rating", "component": "Text", "props": { "as": "p" }, "children": ["4.91"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-7",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/detail" },
              "children": [
                { "id": "stay-7-place", "component": "Text", "props": { "as": "h3" }, "children": ["Groveland, California"], "states": ["default"] },
                { "id": "stay-7-area", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Yosemite National Park"], "states": ["default"] },
                { "id": "stay-7-dates", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Oct 23 - 28"], "states": ["default"] },
                { "id": "stay-7-price", "component": "Text", "props": { "as": "p" }, "children": ["$289 night"], "states": ["default"] },
                { "id": "stay-7-rating", "component": "Text", "props": { "as": "p" }, "children": ["4.91"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-8",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/detail" },
              "children": [
                { "id": "stay-8-place", "component": "Text", "props": { "as": "h3" }, "children": ["Groveland, California"], "states": ["default"] },
                { "id": "stay-8-area", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Yosemite National Park"], "states": ["default"] },
                { "id": "stay-8-dates", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Oct 23 - 28"], "states": ["default"] },
                { "id": "stay-8-price", "component": "Text", "props": { "as": "p" }, "children": ["$289 night"], "states": ["default"] },
                { "id": "stay-8-rating", "component": "Text", "props": { "as": "p" }, "children": ["4.91"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-9",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/detail" },
              "children": [
                { "id": "stay-9-place", "component": "Text", "props": { "as": "h3" }, "children": ["Groveland, California"], "states": ["default"] },
                { "id": "stay-9-area", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Yosemite National Park"], "states": ["default"] },
                { "id": "stay-9-dates", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Oct 23 - 28"], "states": ["default"] },
                { "id": "stay-9-price", "component": "Text", "props": { "as": "p" }, "children": ["$289 night"], "states": ["default"] },
                { "id": "stay-9-rating", "component": "Text", "props": { "as": "p" }, "children": ["4.91"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-10",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/detail" },
              "children": [
                { "id": "stay-10-place", "component": "Text", "props": { "as": "h3" }, "children": ["Groveland, California"], "states": ["default"] },
                { "id": "stay-10-area", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Yosemite National Park"], "states": ["default"] },
                { "id": "stay-10-dates", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Oct 23 - 28"], "states": ["default"] },
                { "id": "stay-10-price", "component": "Text", "props": { "as": "p" }, "children": ["$289 night"], "states": ["default"] },
                { "id": "stay-10-rating", "component": "Text", "props": { "as": "p" }, "children": ["4.91"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-11",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/detail" },
              "children": [
                { "id": "stay-11-place", "component": "Text", "props": { "as": "h3" }, "children": ["Groveland, California"], "states": ["default"] },
                { "id": "stay-11-area", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Yosemite National Park"], "states": ["default"] },
                { "id": "stay-11-dates", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Oct 23 - 28"], "states": ["default"] },
                { "id": "stay-11-price", "component": "Text", "props": { "as": "p" }, "children": ["$289 night"], "states": ["default"] },
                { "id": "stay-11-rating", "component": "Text", "props": { "as": "p" }, "children": ["4.91"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "stay-12",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/detail" },
              "children": [
                { "id": "stay-12-place", "component": "Text", "props": { "as": "h3" }, "children": ["Groveland, California"], "states": ["default"] },
                { "id": "stay-12-area", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Yosemite National Park"], "states": ["default"] },
                { "id": "stay-12-dates", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Oct 23 - 28"], "states": ["default"] },
                { "id": "stay-12-price", "component": "Text", "props": { "as": "p" }, "children": ["$289 night"], "states": ["default"] },
                { "id": "stay-12-rating", "component": "Text", "props": { "as": "p" }, "children": ["4.91"], "states": ["default"] }
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "inspiration",
          "tag": "div",
          "items": [
            { "id": "inspiration-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["Inspiration for future getaways"], "states": ["default"] },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": {
                "variant": "line",
                "size": "sm",
                "label": "Inspiration categories",
                "defaultTab": "popular",
                "items": [
                  { "id": "popular", "label": "Popular", "content": null },
                  { "id": "arts-culture", "label": "Arts & culture", "content": null },
                  { "id": "beach", "label": "Beach", "content": null },
                  { "id": "mountains", "label": "Mountains", "content": null },
                  { "id": "outdoors", "label": "Outdoors", "content": null },
                  { "id": "things-to-do", "label": "Things to do", "content": null }
                ]
              },
              "states": ["default", "selected"]
            }
          ]
        },
        {
          "id": "inspiration-places",
          "tag": "div",
          "items": [
            {
              "id": "place-1",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "place-1-name", "component": "Text", "props": { "as": "p" }, "children": ["Washington"], "states": ["default"] },
                { "id": "place-1-kind", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Apartment rentals"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "place-2",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "place-2-name", "component": "Text", "props": { "as": "p" }, "children": ["West Palm Beach"], "states": ["default"] },
                { "id": "place-2-kind", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Cottage rentals"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "place-3",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "place-3-name", "component": "Text", "props": { "as": "p" }, "children": ["Savannah"], "states": ["default"] },
                { "id": "place-3-kind", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Villa rentals"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "place-4",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "place-4-name", "component": "Text", "props": { "as": "p" }, "children": ["Manhattan"], "states": ["default"] },
                { "id": "place-4-kind", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Vacation rentals"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "place-5",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "place-5-name", "component": "Text", "props": { "as": "p" }, "children": ["Kansas City"], "states": ["default"] },
                { "id": "place-5-kind", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Apartment rentals"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "place-6",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "place-6-name", "component": "Text", "props": { "as": "p" }, "children": ["Destin"], "states": ["default"] },
                { "id": "place-6-kind", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["House rentals"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "place-7",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "place-7-name", "component": "Text", "props": { "as": "p" }, "children": ["Amsterdam"], "states": ["default"] },
                { "id": "place-7-kind", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Cabin rentals"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "place-8",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "place-8-name", "component": "Text", "props": { "as": "p" }, "children": ["St. Petersburg"], "states": ["default"] },
                { "id": "place-8-kind", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Vacation rentals"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "place-9",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "place-9-name", "component": "Text", "props": { "as": "p" }, "children": ["Las Vegas"], "states": ["default"] },
                { "id": "place-9-kind", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["House rentals"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "place-10",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "place-10-name", "component": "Text", "props": { "as": "p" }, "children": ["Cartagena"], "states": ["default"] },
                { "id": "place-10-kind", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Villa rentals"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "place-11",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "place-11-name", "component": "Text", "props": { "as": "p" }, "children": ["Milan"], "states": ["default"] },
                { "id": "place-11-kind", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Condo rentals"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "place-12",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "place-12-name", "component": "Text", "props": { "as": "p" }, "children": ["Osaka"], "states": ["default"] },
                { "id": "place-12-kind", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["House rentals"], "states": ["default"] }
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "footer-columns",
          "tag": "div",
          "items": [
            {
              "id": "footer-support",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "footer-support-title", "component": "Text", "props": { "as": "h3" }, "children": ["Support"], "states": ["default"] },
                { "id": "footer-support-1", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Help Center"], "states": ["default"] },
                { "id": "footer-support-2", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["AirCover"], "states": ["default"] },
                { "id": "footer-support-3", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Disability support"], "states": ["default"] },
                { "id": "footer-support-4", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Cancellation options"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "footer-hosting",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "footer-hosting-title", "component": "Text", "props": { "as": "h3" }, "children": ["Hosting"], "states": ["default"] },
                { "id": "footer-hosting-1", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Airbnb your home"], "states": ["default"] },
                { "id": "footer-hosting-2", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["AirCover for Hosts"], "states": ["default"] },
                { "id": "footer-hosting-3", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Hosting resources"], "states": ["default"] },
                { "id": "footer-hosting-4", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Community Center"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "footer-airbnb",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "footer-airbnb-title", "component": "Text", "props": { "as": "h3" }, "children": ["Airbnb"], "states": ["default"] },
                { "id": "footer-airbnb-1", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Newsroom"], "states": ["default"] },
                { "id": "footer-airbnb-2", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Careers"], "states": ["default"] },
                { "id": "footer-airbnb-3", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Investors"], "states": ["default"] },
                { "id": "footer-airbnb-4", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Gift cards"], "states": ["default"] }
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "footer-bottom",
          "tag": "div",
          "items": [
            { "id": "footer-legal", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices"], "states": ["default"] },
            { "id": "footer-language", "component": "Text", "props": { "as": "span", "tone": "secondary" }, "children": ["English (US)"], "states": ["default"] },
            { "id": "footer-currency", "component": "Text", "props": { "as": "span", "tone": "secondary" }, "children": ["KRW"], "states": ["default"] }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "grid",
          "row-gap": "calc(var(--spacing) * 20)"
        },
        "header": {
          "display": "flex",
          "justify-content": "space-between",
          "align-items": "center",
          "padding-inline": "calc(var(--spacing) * 20)",
          "padding-block": "calc(var(--spacing) * 6)"
        },
        "hero": {
          "display": "grid",
          "row-gap": "calc(var(--spacing) * 6)",
          "padding-inline": "calc(var(--spacing) * 20)"
        },
        "hero-photo": {
          "width": "100%"
        },
        "search-bar": {
          "display": "grid",
          "grid-template-columns": "minmax(0, 2fr) minmax(0, 1.5fr) minmax(0, 1fr) minmax(0, 1fr) auto",
          "column-gap": "calc(var(--spacing) * 4)",
          "align-items": "center",
          "padding-inline": "calc(var(--spacing) * 20)"
        },
        "reservations": {
          "display": "grid",
          "grid-template-columns": "repeat(4, calc(var(--spacing) * 97))",
          "column-gap": "calc(var(--spacing) * 4)",
          "overflow": "auto",
          "padding-inline": "calc(var(--spacing) * 20)"
        },
        "seoul-head": {
          "display": "grid",
          "row-gap": "calc(var(--spacing) * 4)",
          "padding-inline": "calc(var(--spacing) * 20)"
        },
        "seoul-grid": {
          "display": "grid",
          "grid-template-columns": "repeat(4, minmax(0, 1fr))",
          "column-gap": "calc(var(--spacing) * 6)",
          "row-gap": "calc(var(--spacing) * 8)",
          "padding-inline": "calc(var(--spacing) * 20)"
        },
        "inspiration": {
          "display": "grid",
          "row-gap": "calc(var(--spacing) * 4)",
          "padding-inline": "calc(var(--spacing) * 12)"
        },
        "inspiration-places": {
          "display": "grid",
          "grid-template-columns": "repeat(6, minmax(0, 1fr))",
          "column-gap": "calc(var(--spacing) * 6)",
          "row-gap": "calc(var(--spacing) * 6)",
          "padding-inline": "calc(var(--spacing) * 12)"
        },
        "footer-columns": {
          "display": "grid",
          "grid-template-columns": "repeat(3, minmax(0, 1fr))",
          "column-gap": "calc(var(--spacing) * 6)",
          "padding-inline": "calc(var(--spacing) * 12)"
        },
        "footer-bottom": {
          "display": "flex",
          "justify-content": "space-between",
          "align-items": "center",
          "padding-inline": "calc(var(--spacing) * 12)",
          "padding-block": "calc(var(--spacing) * 6)"
        }
      },
      "media": []
    },
    {
      "name": "Detail",
      "path": "/detail",
      "title": "Detail",
      "evidence": "Copy/sections/behaviors: my-docs/specs/plan.md + spec.md (inbox page-2-detail.md, chat answers 2026-12-13). Screen: my-website/figma/Detail.png + Detail.layers.xml, Figma frame Detail 4:2612, 1280x2089, saved 2026-12-13 with pnpm web:figma. Reduced part set and left-out items: chat 2026-12-13 (Card/Button/Link have no review record).",
      "responsive": "Source defines computer only at 1440px (inbox rule 'Computer only, 1440px'); no breakpoint is declared in the source, so the plan has no media entries and the page is checked at 1440px.",
      "sections": [
        {
          "id": "header",
          "tag": "div",
          "items": [
            {
              "id": "logo-link",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/" },
              "children": [
                { "id": "logo-mark", "component": "Icon", "props": { "name": "logo", "size": "xl", "tone": "brand", "decorative": true }, "states": ["default"] },
                { "id": "logo-word", "component": "Text", "props": { "as": "span", "variant": "title" }, "children": ["airbnb"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            { "id": "become-host", "component": "Text", "props": { "as": "span" }, "children": ["Become a Host"], "states": ["default"] },
            {
              "id": "globe-button",
              "component": "IconButton",
              "props": { "label": "Language", "variant": "ghost", "size": "md" },
              "children": [{ "id": "globe-glyph", "component": "Icon", "props": { "name": "globe", "decorative": true }, "states": ["default"] }],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "search-bar",
          "tag": "div",
          "items": [
            { "id": "anywhere", "component": "TextInput", "props": { "label": "Anywhere", "placeholder": "Anywhere", "readOnly": true }, "states": ["default"] },
            { "id": "any-week", "component": "TextInput", "props": { "label": "Any week", "placeholder": "Any week", "readOnly": true }, "states": ["default"] },
            { "id": "add-guests", "component": "TextInput", "props": { "label": "Add guests", "placeholder": "Add guests", "readOnly": true }, "states": ["default"] },
            {
              "id": "search-button",
              "component": "IconButton",
              "props": { "label": "Search", "variant": "primary", "size": "md" },
              "children": [{ "id": "search-glyph", "component": "Icon", "props": { "name": "search", "decorative": true }, "states": ["default"] }],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "title-row",
          "tag": "div",
          "items": [
            { "id": "listing-title", "component": "Text", "props": { "as": "h1", "variant": "title" }, "children": ["Kalani's guesthouse TAHAA"], "states": ["default"] },
            { "id": "share-word", "component": "Text", "props": { "as": "span" }, "children": ["Share"], "states": ["default"] },
            { "id": "save-heart", "component": "Icon", "props": { "name": "heart", "decorative": true }, "states": ["default"] },
            { "id": "save-word", "component": "Text", "props": { "as": "span" }, "children": ["Save"], "states": ["default"] }
          ]
        },
        {
          "id": "gallery",
          "tag": "div",
          "items": [
            { "id": "photo-1", "image": "stay-1", "alt": "Two guests at the wooden dining table under a paper lantern" },
            { "id": "photo-2", "image": "stay-2", "alt": "The wooden corridor with lattice doors opening to the garden" },
            { "id": "photo-3", "image": "stay-3", "alt": "The sitting room with sheer curtains and a low table" },
            { "id": "photo-4", "image": "stay-4", "alt": "The bedroom with a white bed and a wooden bedside table" },
            { "id": "show-all-photos", "component": "Text", "props": { "as": "span" }, "children": ["Show all photos"], "states": ["default"] }
          ]
        },
        {
          "id": "listing-head",
          "tag": "div",
          "items": [
            { "id": "listing-subtitle", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["Entire home in Gangneung-si, South Korea"], "states": ["default"] },
            { "id": "listing-capacity", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["4 guests · 2 bedrooms · 2 beds · 2 bathrooms"], "states": ["default"] }
          ]
        },
        {
          "id": "badge-row",
          "tag": "div",
          "items": [
            { "id": "guest-favourite", "component": "Badge", "props": { "tone": "neutral" }, "children": [{ "id": "guest-favourite-word", "component": "Text", "props": { "as": "span" }, "children": ["Guest favourite"], "states": ["default"] }], "states": ["default"] },
            { "id": "badge-reason", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["One of the most loved homes on Airbnb, according to guests"], "states": ["default"] },
            { "id": "badge-rating", "component": "Text", "props": { "as": "span" }, "children": ["4.98"], "states": ["default"] },
            { "id": "badge-reviews", "component": "Text", "props": { "as": "span" }, "children": ["487"], "states": ["default"] },
            { "id": "badge-reviews-word", "component": "Text", "props": { "as": "span" }, "children": ["Reviews"], "states": ["default"] }
          ]
        },
        {
          "id": "highlights",
          "tag": "div",
          "items": [
            { "id": "highlight-1-title", "component": "Text", "props": { "as": "h3" }, "children": ["Top 10% of homes"], "states": ["default"] },
            { "id": "highlight-1-text", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["This home is highly ranked based on ratings, reviews and reliability."], "states": ["default"] },
            { "id": "highlight-2-title", "component": "Text", "props": { "as": "h3" }, "children": ["Near Anmok Beach"], "states": ["default"] },
            { "id": "highlight-2-text", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing."], "states": ["default"] },
            { "id": "highlight-3-title", "component": "Text", "props": { "as": "h3" }, "children": ["Roomy home with a full kitchen"], "states": ["default"] },
            { "id": "highlight-3-text", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["A roomy private home with a full kitchen gives your group space to cook and settle in."], "states": ["default"] },
            { "id": "highlight-4-title", "component": "Text", "props": { "as": "h3" }, "children": ["Guests praise the cleanliness"], "states": ["default"] },
            { "id": "highlight-4-text", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home."], "states": ["default"] }
          ]
        },
        {
          "id": "host",
          "tag": "div",
          "items": [
            { "id": "host-name", "component": "Text", "props": { "as": "h3" }, "children": ["Hosted by Jun-gu"], "states": ["default"] },
            { "id": "host-meta", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Superhost · 6 years hosting"], "states": ["default"] }
          ]
        },
        {
          "id": "translation",
          "tag": "div",
          "items": [
            { "id": "translation-note", "component": "Text", "props": { "as": "p" }, "children": ["Some info has been automatically translated."], "states": ["default"] },
            { "id": "show-original", "component": "Text", "props": { "as": "span" }, "children": ["Show original"], "states": ["default"] }
          ]
        },
        {
          "id": "description",
          "tag": "div",
          "items": [
            { "id": "description-text", "component": "Text", "props": { "as": "p" }, "children": ["This is Stay 2572, located on the way to Anmok Coffee Street. We provide a complete, calm rest for our guests in a private 40-pyeong space curated for up to 4 people."], "states": ["default"] },
            { "id": "show-more", "component": "Text", "props": { "as": "span" }, "children": ["Show more"], "states": ["default"] }
          ]
        },
        {
          "id": "sleep",
          "tag": "div",
          "items": [
            { "id": "sleep-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["Where you'll sleep"], "states": ["default"] },
            { "id": "bedroom-1-box", "component": "Tile", "props": { "variant": "base" }, "states": ["default"] },
            { "id": "bedroom-1-name", "component": "Text", "props": { "as": "h3" }, "children": ["Bedroom 1"], "states": ["default"] },
            { "id": "bedroom-1-bed", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["1 queen bed"], "states": ["default"] },
            { "id": "bedroom-2-box", "component": "Tile", "props": { "variant": "base" }, "states": ["default"] },
            { "id": "bedroom-2-name", "component": "Text", "props": { "as": "h3" }, "children": ["Bedroom 2"], "states": ["default"] },
            { "id": "bedroom-2-bed", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["1 queen bed"], "states": ["default"] }
          ]
        },
        {
          "id": "booking-card",
          "tag": "div",
          "items": [
            {
              "id": "booking-card-box",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "price-old", "component": "Text", "props": { "as": "span", "tone": "secondary" }, "children": ["$500"], "states": ["default"] },
                { "id": "price-now", "component": "Text", "props": { "as": "span", "variant": "title" }, "children": ["$440"], "states": ["default"] },
                { "id": "price-unit", "component": "Text", "props": { "as": "span" }, "children": ["night"], "states": ["default"] },
                { "id": "card-rating", "component": "Text", "props": { "as": "span" }, "children": ["4.99 · 337 reviews"], "states": ["default"] },
                { "id": "checkin-label", "component": "Text", "props": { "as": "span" }, "children": ["CHECK-IN"], "states": ["default"] },
                { "id": "checkin-value", "component": "Text", "props": { "as": "span" }, "children": ["2/6/2026"], "states": ["default"] },
                { "id": "checkout-label", "component": "Text", "props": { "as": "span" }, "children": ["CHECKOUT"], "states": ["default"] },
                { "id": "checkout-value", "component": "Text", "props": { "as": "span" }, "children": ["2/11/2026"], "states": ["default"] },
                { "id": "guests-label", "component": "Text", "props": { "as": "span" }, "children": ["GUESTS"], "states": ["default"] },
                { "id": "guests-value", "component": "Text", "props": { "as": "span" }, "children": ["1 guest"], "states": ["default"] },
                {
                  "id": "reserve-link",
                  "component": "Tile",
                  "props": { "variant": "clickable", "href": "/booking" },
                  "children": [{ "id": "reserve-word", "component": "Text", "props": { "as": "span" }, "children": ["Reserve"], "states": ["default"] }],
                  "states": ["default"]
                },
                { "id": "not-charged", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["You won't be charged yet"], "states": ["default"] },
                { "id": "row-nights", "component": "Text", "props": { "as": "p" }, "children": ["$500 x 5 nights"], "states": ["default"] },
                { "id": "row-nights-value", "component": "Text", "props": { "as": "p" }, "children": ["$2,500"], "states": ["default"] },
                { "id": "row-discount", "component": "Text", "props": { "as": "p" }, "children": ["Long stay discount"], "states": ["default"] },
                { "id": "row-discount-value", "component": "Text", "props": { "as": "p" }, "children": ["-$300"], "states": ["default"] },
                { "id": "row-cleaning", "component": "Text", "props": { "as": "p" }, "children": ["Cleaning fee"], "states": ["default"] },
                { "id": "row-cleaning-value", "component": "Text", "props": { "as": "p" }, "children": ["$200"], "states": ["default"] },
                { "id": "row-service", "component": "Text", "props": { "as": "p" }, "children": ["Service fee"], "states": ["default"] },
                { "id": "row-service-value", "component": "Text", "props": { "as": "p" }, "children": ["$0"], "states": ["default"] },
                { "id": "row-total", "component": "Text", "props": { "as": "p" }, "children": ["Total before taxes"], "states": ["default"] },
                { "id": "row-total-value", "component": "Text", "props": { "as": "p" }, "children": ["$2,400"], "states": ["default"] },
                { "id": "report-listing", "component": "Text", "props": { "as": "span", "tone": "secondary" }, "children": ["Report this listing"], "states": ["default"] }
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "footer-columns",
          "tag": "div",
          "items": [
            {
              "id": "footer-support",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "footer-support-title", "component": "Text", "props": { "as": "h3" }, "children": ["Support"], "states": ["default"] },
                { "id": "footer-support-1", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Help Center"], "states": ["default"] },
                { "id": "footer-support-2", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["AirCover"], "states": ["default"] },
                { "id": "footer-support-3", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Disability support"], "states": ["default"] },
                { "id": "footer-support-4", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Cancellation options"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "footer-hosting",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "footer-hosting-title", "component": "Text", "props": { "as": "h3" }, "children": ["Hosting"], "states": ["default"] },
                { "id": "footer-hosting-1", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Airbnb your home"], "states": ["default"] },
                { "id": "footer-hosting-2", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["AirCover for Hosts"], "states": ["default"] },
                { "id": "footer-hosting-3", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Hosting resources"], "states": ["default"] },
                { "id": "footer-hosting-4", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Community Center"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "footer-airbnb",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "footer-airbnb-title", "component": "Text", "props": { "as": "h3" }, "children": ["Airbnb"], "states": ["default"] },
                { "id": "footer-airbnb-1", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Newsroom"], "states": ["default"] },
                { "id": "footer-airbnb-2", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Careers"], "states": ["default"] },
                { "id": "footer-airbnb-3", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Investors"], "states": ["default"] },
                { "id": "footer-airbnb-4", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Gift cards"], "states": ["default"] }
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "footer-bottom",
          "tag": "div",
          "items": [
            { "id": "footer-legal", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices"], "states": ["default"] },
            { "id": "footer-language", "component": "Text", "props": { "as": "span", "tone": "secondary" }, "children": ["English (US)"], "states": ["default"] },
            { "id": "footer-currency", "component": "Text", "props": { "as": "span", "tone": "secondary" }, "children": ["KRW"], "states": ["default"] }
          ]
        }
      ],
      "layout": {
        "root": { "display": "grid", "row-gap": "calc(var(--spacing) * 20)" },
        "header": { "display": "flex", "justify-content": "space-between", "align-items": "center", "padding-inline": "calc(var(--spacing) * 20)", "padding-block": "calc(var(--spacing) * 6)" },
        "search-bar": { "display": "grid", "grid-template-columns": "minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr) auto", "column-gap": "calc(var(--spacing) * 4)", "align-items": "center", "padding-inline": "calc(var(--spacing) * 20)" },
        "title-row": { "display": "flex", "justify-content": "space-between", "align-items": "center", "padding-inline": "calc(var(--spacing) * 20)" },
        "gallery": { "display": "grid", "grid-template-columns": "minmax(0, 2fr) minmax(0, 1fr) minmax(0, 1fr)", "grid-template-rows": "repeat(2, calc(var(--spacing) * 48))", "column-gap": "calc(var(--spacing) * 4)", "row-gap": "calc(var(--spacing) * 4)", "padding-inline": "calc(var(--spacing) * 20)" },
        "photo-1": { "grid-column": "1", "grid-row": "1 / span 2" },
        "photo-2": { "grid-column": "2", "grid-row": "1" },
        "photo-3": { "grid-column": "3", "grid-row": "1" },
        "photo-4": { "grid-column": "2", "grid-row": "2" },
        "listing-head": { "display": "grid", "row-gap": "calc(var(--spacing) * 2)", "padding-inline": "calc(var(--spacing) * 20)" },
        "badge-row": { "display": "flex", "align-items": "center", "gap": "calc(var(--spacing) * 6)", "padding-inline": "calc(var(--spacing) * 20)" },
        "highlights": { "display": "grid", "row-gap": "calc(var(--spacing) * 6)", "padding-inline": "calc(var(--spacing) * 20)" },
        "host": { "display": "grid", "row-gap": "calc(var(--spacing) * 2)", "padding-inline": "calc(var(--spacing) * 20)" },
        "translation": { "display": "flex", "justify-content": "space-between", "align-items": "center", "padding-inline": "calc(var(--spacing) * 20)", "padding-block": "calc(var(--spacing) * 4)" },
        "description": { "display": "grid", "row-gap": "calc(var(--spacing) * 4)", "padding-inline": "calc(var(--spacing) * 20)" },
        "sleep": { "display": "grid", "grid-template-columns": "repeat(2, minmax(0, 1fr))", "column-gap": "calc(var(--spacing) * 6)", "row-gap": "calc(var(--spacing) * 4)", "padding-inline": "calc(var(--spacing) * 20)" },
        "booking-card": { "display": "grid", "row-gap": "calc(var(--spacing) * 3)", "padding-inline": "calc(var(--spacing) * 20)" },
        "footer-columns": { "display": "grid", "grid-template-columns": "repeat(3, minmax(0, 1fr))", "column-gap": "calc(var(--spacing) * 6)", "padding-inline": "calc(var(--spacing) * 12)" },
        "footer-bottom": { "display": "flex", "justify-content": "space-between", "align-items": "center", "padding-inline": "calc(var(--spacing) * 12)", "padding-block": "calc(var(--spacing) * 6)" }
      },
      "media": []
    },
    {
      "name": "Booking",
      "path": "/booking",
      "title": "Booking",
      "evidence": "Copy/sections/behaviors: my-docs/specs/plan.md + spec.md (inbox page-3-booking.md, chat answers 2026-12-13). Screen: my-website/figma/Booking.png + Booking.layers.xml, Figma frame Booking 4:2433, 1280x1168, saved 2026-12-13 with pnpm web:figma. Reduced part set and left-out items: chat 2026-12-13 (Card/Button/Link have no review record).",
      "responsive": "Source defines computer only at 1440px (inbox rule 'Computer only, 1440px'); no breakpoint is declared in the source, so the plan has no media entries and the page is checked at 1440px.",
      "sections": [
        {
          "id": "header",
          "tag": "div",
          "items": [
            {
              "id": "logo-link",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/" },
              "children": [
                { "id": "logo-mark", "component": "Icon", "props": { "name": "logo", "size": "xl", "tone": "brand", "decorative": true }, "states": ["default"] },
                { "id": "logo-word", "component": "Text", "props": { "as": "span", "variant": "title" }, "children": ["airbnb"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            { "id": "become-host", "component": "Text", "props": { "as": "span" }, "children": ["Become a Host"], "states": ["default"] },
            {
              "id": "globe-button",
              "component": "IconButton",
              "props": { "label": "Language", "variant": "ghost", "size": "md" },
              "children": [{ "id": "globe-glyph", "component": "Icon", "props": { "name": "globe", "decorative": true }, "states": ["default"] }],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "title-row",
          "tag": "div",
          "items": [
            {
              "id": "back-link",
              "component": "Tile",
              "props": { "variant": "clickable", "href": "/detail" },
              "children": [{ "id": "page-title", "component": "Text", "props": { "as": "h1", "variant": "title" }, "children": ["Confirm and pay"], "states": ["default"] }],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "payment",
          "tag": "div",
          "items": [
            { "id": "payment-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["1. Choose when to pay"], "states": ["default"] },
            {
              "id": "payment-options",
              "component": "RadioButton",
              "props": {
                "orientation": "vertical",
                "defaultSelected": "pay-now",
                "items": [
                  { "value": "pay-now", "label": "Pay £340.91 now" },
                  { "value": "pay-later", "label": "Pay £0 now" },
                  { "value": "klarna", "label": "Pay in 3 payments with Klarna" }
                ]
              },
              "states": ["default", "selected"]
            },
            { "id": "pay-later-note", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["£340.91 charged on 13 Jan 2027. No extra fees. More info"], "states": ["default"] },
            { "id": "klarna-note", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["3 payments of £113.63 each (0% APR). 18+, T&C apply, Credit subject to status. More info"], "states": ["default"] },
            {
              "id": "next-button",
              "component": "Tile",
              "props": { "variant": "clickable" },
              "bindings": { "onClick": { "name": "handleNextPress", "purpose": "Reduced build: nothing visible changes; the demo message \"Thanks! This is a demo — nothing was paid.\" waits for the Button review" } },
              "children": [{ "id": "next-word", "component": "Text", "props": { "as": "span" }, "children": ["Next"], "states": ["default"] }],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "steps",
          "tag": "div",
          "items": [
            {
              "id": "step-rows",
              "component": "Accordion",
              "props": {
                "disabled": true,
                "items": [
                  { "id": "step-2", "title": "2. Add a payment method", "content": null },
                  { "id": "step-3", "title": "3. Review your reservation", "content": null }
                ]
              },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "summary",
          "tag": "div",
          "items": [
            {
              "id": "summary-box",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "summary-thumb", "image": "stay-1", "alt": "Two guests at the wooden dining table under a paper lantern" },
                { "id": "summary-stay", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["STAY 2572"], "states": ["default"] },
                { "id": "summary-rating", "component": "Text", "props": { "as": "span" }, "children": ["4.98 (487)"], "states": ["default"] },
                { "id": "summary-badge", "component": "Badge", "props": { "tone": "neutral" }, "children": [{ "id": "summary-badge-word", "component": "Text", "props": { "as": "span" }, "children": ["Guest favourite"], "states": ["default"] }], "states": ["default"] },
                { "id": "summary-cancel-title", "component": "Text", "props": { "as": "h3" }, "children": ["Free cancellation"], "states": ["default"] },
                { "id": "summary-cancel-text", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Cancel before 21 January for a full refund. Full policy"], "states": ["default"] },
                { "id": "summary-dates-title", "component": "Text", "props": { "as": "h3" }, "children": ["Dates"], "states": ["default"] },
                { "id": "summary-dates-value", "component": "Text", "props": { "as": "p" }, "children": ["22–24 Jan 2027"], "states": ["default"] },
                { "id": "summary-dates-change", "component": "Text", "props": { "as": "span" }, "children": ["Change"], "states": ["default"] },
                { "id": "summary-guests-title", "component": "Text", "props": { "as": "h3" }, "children": ["Guests"], "states": ["default"] },
                { "id": "summary-guests-value", "component": "Text", "props": { "as": "p" }, "children": ["1 adult"], "states": ["default"] },
                { "id": "summary-guests-change", "component": "Text", "props": { "as": "span" }, "children": ["Change"], "states": ["default"] },
                { "id": "summary-price-title", "component": "Text", "props": { "as": "h3" }, "children": ["Price details"], "states": ["default"] },
                { "id": "summary-price-row", "component": "Text", "props": { "as": "p" }, "children": ["2 nights x £170.46"], "states": ["default"] },
                { "id": "summary-price-value", "component": "Text", "props": { "as": "p" }, "children": ["£340.91"], "states": ["default"] },
                { "id": "summary-total-title", "component": "Text", "props": { "as": "h3" }, "children": ["Total GBP"], "states": ["default"] },
                { "id": "summary-total-value", "component": "Text", "props": { "as": "p" }, "children": ["£340.91"], "states": ["default"] },
                { "id": "summary-breakdown", "component": "Text", "props": { "as": "span" }, "children": ["Price breakdown"], "states": ["default"] }
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "callout",
          "tag": "div",
          "items": [
            {
              "id": "callout-box",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [{ "id": "callout-text", "component": "Text", "props": { "as": "p" }, "children": ["Rare find! This place is usually booked"], "states": ["default"] }],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "footer-columns",
          "tag": "div",
          "items": [
            {
              "id": "footer-support",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "footer-support-title", "component": "Text", "props": { "as": "h3" }, "children": ["Support"], "states": ["default"] },
                { "id": "footer-support-1", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Help Center"], "states": ["default"] },
                { "id": "footer-support-2", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["AirCover"], "states": ["default"] },
                { "id": "footer-support-3", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Disability support"], "states": ["default"] },
                { "id": "footer-support-4", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Cancellation options"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "footer-hosting",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "footer-hosting-title", "component": "Text", "props": { "as": "h3" }, "children": ["Hosting"], "states": ["default"] },
                { "id": "footer-hosting-1", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Airbnb your home"], "states": ["default"] },
                { "id": "footer-hosting-2", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["AirCover for Hosts"], "states": ["default"] },
                { "id": "footer-hosting-3", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Hosting resources"], "states": ["default"] },
                { "id": "footer-hosting-4", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Community Center"], "states": ["default"] }
              ],
              "states": ["default"]
            },
            {
              "id": "footer-airbnb",
              "component": "Tile",
              "props": { "variant": "base" },
              "children": [
                { "id": "footer-airbnb-title", "component": "Text", "props": { "as": "h3" }, "children": ["Airbnb"], "states": ["default"] },
                { "id": "footer-airbnb-1", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Newsroom"], "states": ["default"] },
                { "id": "footer-airbnb-2", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Careers"], "states": ["default"] },
                { "id": "footer-airbnb-3", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Investors"], "states": ["default"] },
                { "id": "footer-airbnb-4", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["Gift cards"], "states": ["default"] }
              ],
              "states": ["default"]
            }
          ]
        },
        {
          "id": "footer-bottom",
          "tag": "div",
          "items": [
            { "id": "footer-legal", "component": "Text", "props": { "as": "p", "tone": "secondary" }, "children": ["© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices"], "states": ["default"] },
            { "id": "footer-language", "component": "Text", "props": { "as": "span", "tone": "secondary" }, "children": ["English (US)"], "states": ["default"] },
            { "id": "footer-currency", "component": "Text", "props": { "as": "span", "tone": "secondary" }, "children": ["KRW"], "states": ["default"] }
          ]
        }
      ],
      "layout": {
        "root": { "display": "grid", "row-gap": "calc(var(--spacing) * 20)" },
        "header": { "display": "flex", "justify-content": "space-between", "align-items": "center", "padding-inline": "calc(var(--spacing) * 20)", "padding-block": "calc(var(--spacing) * 6)" },
        "title-row": { "display": "grid", "row-gap": "calc(var(--spacing) * 2)", "padding-inline": "calc(var(--spacing) * 20)" },
        "payment": { "display": "grid", "row-gap": "calc(var(--spacing) * 4)", "padding-inline": "calc(var(--spacing) * 20)" },
        "steps": { "display": "grid", "row-gap": "calc(var(--spacing) * 4)", "padding-inline": "calc(var(--spacing) * 20)" },
        "summary": { "display": "grid", "row-gap": "calc(var(--spacing) * 3)", "padding-inline": "calc(var(--spacing) * 20)" },
        "summary-thumb": { "width": "calc(var(--spacing) * 20)", "height": "calc(var(--spacing) * 20)" },
        "callout": { "display": "grid", "padding-inline": "calc(var(--spacing) * 20)" },
        "footer-columns": { "display": "grid", "grid-template-columns": "repeat(3, minmax(0, 1fr))", "column-gap": "calc(var(--spacing) * 6)", "padding-inline": "calc(var(--spacing) * 12)" },
        "footer-bottom": { "display": "flex", "justify-content": "space-between", "align-items": "center", "padding-inline": "calc(var(--spacing) * 12)", "padding-block": "calc(var(--spacing) * 6)" }
      },
      "media": []
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | spec.md/plan.md sections 1-6 (Home) and the Detail/Booking section tables with exact copy; Home.png + Home.layers.xml frame 4:2884; Detail.png + Detail.layers.xml frame 4:2612 (1280x2089); Booking.png + Booking.layers.xml frame 4:2433 (1280x1168); four pictures exported by the student from Figma nodes 4-2666…4-2669 into my-assets/images as stay-1…stay-4, with alt sentences chosen in chat 2026-12-13 | The gallery uses image items with layout targets for the Figma bento (photo-1 spans both rows); card/reservation/place/footer/booking-card/summary groups stay Tile containers; the host portrait and the 2 bedroom boxes remain empty Tile bases because no picture was named for them | Reduced build chosen in chat 2026-12-13: no card borders/backgrounds (page CSS is layout-only); four gallery photos + Booking thumbnail chosen in chat 2026-12-13; fifth gallery box removed |
| Parts, public props, eligible scope and versions | ds:catalog 2026-12-13: Text, Tabs, Search, TextInput, IconButton, Icon, Tile, RadioButton, Accordion, Badge are starter/eligible; Card failed, Button and Link stale (no review record) | Cards as Tile base + Text lines; round search as IconButton + Icon search; chips as Tabs contained because Tag has no selected state; navigations (logo, stay cards, Reserve, back link) as Tile clickable with href because Link is blocked; shown-only "buttons" (Share, Save, Show all photos, Show more, Show original, Change, underlined texts) as plain Text; the 3 payment options as one RadioButton group with the two descriptions as Text lines under it; step 2/3 rows as Accordion with disabled=true so nothing opens | Chosen in chat 2026-12-13: reduced part set; chips use Tabs so selection works; starter-only build for Detail and Booking |
| Routes, events, and real/demo outcomes | plan.md: Home "/", Detail "/detail", Booking "/booking", tab titles Home/Detail/Booking; tabs/chips/payment options select one at a time; Check-in/Check-out/Who and the Detail search bar shown only; Home stay cards go to /detail; Reserve goes to /booking; back link goes to /detail; "Next" shows a demo message | readOnly on shown-only fields implements "typing does nothing"; Tabs and RadioButton internal selection implements select-one behavior; the kit page generator renders the approved static structure and rejects conditional UI, so card filtering and the "Next" demo message cannot live in a page | Chosen in chat 2026-12-13: keep the search bars, the round button and "Next" do nothing visible for now; filtering and the demo message wait for later parts; "Confirm and pay" carries the back link because the arrow has no glyph |
| Layout tokens, viewports and responsive behavior | inbox: 80px side margins, 48px for Inspiration and Footer, 80px between sections, 4 cards per row, computer only 1440px, same rules for Detail and Booking; layers.xml: reservation cards 389px wide with 16px gaps, Seoul grid 4 columns with 24px column gap | All lengths as calc(var(--spacing) * n) because tokens.css only ships --spacing: 4px; reservations row uses fixed 388px columns so the 4th card overflows and the row scrolls; Detail's two-column body and Booking's two-column body stack vertically and the gallery becomes a 3-column grid of equal boxes because layout can only target root/sections | 1280px widest content at 1440px chosen in chat 2026-12-13; no breakpoints (source is desktop-only); vertical stacking and equal gallery boxes chosen in chat 2026-12-13 |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | Which Home screen is the evidence: the link sent in chat (node 4-2907, frame "Main", no header) or the link recorded in plan.md (node 4-2884, full page)? Impact: header evidence and the compare picture. | Use the recorded link 4-2884; re-saved with pnpm web:figma --replace (chosen in chat) | answered |
| Q-02 | Card, Button and Link are blocked without your review. Impact: the page cannot use cards, the text buttons or any link. | Run the three reviews; until they exist, build the reduced page without them (chosen in chat) | answered |
| Q-03 | Globe, heart and logo mark have no icon source. Impact: header glyphs and the card heart. | Export the three SVGs into my-assets/icons (done, pnpm assets valid); they enter through a later Icon plan, not this revision (chosen in chat) | answered |
| Q-04 | The four chips must select but Tag cannot. Impact: chip look vs chip behavior. | Use Tabs (contained) so selection works (chosen in chat) | answered |
| Q-05 | A kit page cannot filter its cards. Impact: the P1 search story. | Keep the bar; the round button does nothing visible for now (chosen in chat) | answered |
| Q-06 | Left-out items in this revision: logo mark and link, globe button, menu button, profile picture, hero background photo, card pictures, heart, "Show more", card boxes, status colors. Impact: page looks plainer than Figma. | Leave them out for now; a later revision adds them with the real parts (chosen in chat) | answered |
| Q-07 | Button, Link and Card are still blocked for the two new pages. Impact: no red text buttons, no real links, no listing cards on Detail and Booking. | Build now with starter parts only, like Home: navigations as clickable Tiles, shown-only "buttons" as Text (chosen in chat) | answered |
| Q-08 | A generated page cannot show a message on press (event slots are plain functions, no conditional UI). Impact: the "Next" demo message "Thanks! This is a demo — nothing was paid." cannot appear. | "Next" does nothing visible for now; the message comes with the Button review (chosen in chat) | answered |
| Q-09 | The back arrow next to "Confirm and pay" is icon-only and the kit Icon ships only add/close/search. Impact: no way back from Booking to /detail. | Make the h1 "Confirm and pay" a clickable Tile link to /detail (chosen in chat) | answered |
| Q-10 | Left-out items on Detail and Booking: globe and menu buttons, host portrait, Booking thumbnail, the 5 gallery photo contents, the share/save/chevron/star/badge/callout glyphs, the struck and green money colors. Impact: both pages look plainer than Figma. | Leave them out for now; a later revision adds them with the real parts and exported icons (chosen in chat) | answered |
| Q-11 | Figma puts the Detail booking card and the Booking summary beside a left column, and the gallery is 1 large + 4 small photos; page layout targets only whole sections. Impact: the two-column and bento arrangements cannot be expressed. | Stack the sections vertically and make the gallery a 3-column grid of equal boxes for now (chosen in chat) | answered |
| Q-12 | Alt sentences for the four pictures. Impact: what a screen reader says for each photo. | "Two guests at the wooden dining table under a paper lantern", "The wooden corridor with lattice doors opening to the garden", "The sitting room with sheer curtains and a low table", "The bedroom with a white bed and a wooden bedside table" (chosen in chat) | answered |
| Q-13 | The Figma gallery has five photo boxes but only four pictures were exported. Impact: an empty box or a repeated photo. | Show only the four photos in the Figma bento arrangement; remove the fifth box (chosen in chat) | answered |
| Q-14 | The Booking summary thumbnail. Impact: empty box or a photo. | Use stay-1 as an 80px thumbnail, matching the Figma thumbnail (chosen in chat) | answered |
| Q-15 | The globe button has no visible word in your documents, but IconButton needs an accessible name. Impact: screen-reader name only, nothing visible. | "Language" (AI proposal, approved with revision 7) | answered |
| Q-16 | Alt sentence for the hero photo. Impact: what a screen reader says for it. | "A modern villa with a pool, palm trees and a beach parasol under a blue sky" (chosen in chat) | answered |
| Q-17 | The first hero export had the title, tabs and search bar baked into the pixels, and the kit's layout-only CSS cannot put an image behind live parts. Impact: duplicated words or lost search behavior. | Re-export the photo only (done, start-your-trip-with-airbnb.png) and show it as a block at the top of the hero, above the live title and tabs (chosen in chat) | answered |
