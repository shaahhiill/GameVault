# Product requirements

What GameVault is, who it serves and what it must do. Last updated 26 December 2026.

## Summary

GameVault sells games, consoles and PC parts from two stores in Colombo, Sri Lanka. The website lets people browse the catalogue, fill a bag and go through checkout.

**Checkout is a demonstration.** It takes no payment, sends nothing to a server and never asks for card details. Taking real orders is future work, listed in [Tasks.md](Tasks.md).

## Who it is for

| Visitor | Wants to |
| --- | --- |
| Player | Find a game for their platform, check the price, buy or collect it |
| PC builder | Filter parts by type and brand, and compare specifications |
| Gift buyer | Search by name and trust that the price is right |
| Local customer | Find a store, its hours and a phone number |

Every page must work fully on a phone, from 320px wide.

## What the site does

| Area | Requirement |
| --- | --- |
| Catalogue | 66 products: 31 games, 5 consoles and 30 PC parts. Each has its own page |
| Filters | Games by genre and platform, parts by type and brand, with sorting. Choices stay in the address, so a filtered list can be shared or reloaded |
| Search | Covers every product. Shows pictures and prices while typing, and works with the arrow keys. Understands short names such as "gta 5", "ps5" and "gpu" |
| PC builder | One processor, motherboard, memory, graphics card and drive. Says which parts do not fit and why, shows the total, and adds the build to the bag. Kept on the device |
| Compare | Two to four consoles, or PC parts of one kind, side by side. Marks what is the same and can show only the differences |
| Bag | Available on every page. Up to 10 of each item. Kept on the visitor's device |
| Saved items | A list kept on the device, with "Add all to bag" |
| Checkout | Delivery, or pickup from either store. Errors say how to fix the problem. Clearly labelled as a demo |
| Upcoming | Titles without an announced release date. They cannot be bought |
| Stores | Photo, address, hours and map for both stores |
| Help | Common questions, plus phone and email |
| Theme | Follows the device's light or dark setting. A switch overrides it, and the choice is remembered |

## Pages

| Address | Page |
| --- | --- |
| `/` | Home |
| `/games/`, `/consoles/`, `/pc-parts/`, `/upcoming/` | Catalogue |
| `/pc-builder/`, `/compare/` | PC builder, comparison |
| `/product/<name>/` | One page per product |
| `/search/`, `/saved/` | Search results, saved items |
| `/checkout/`, `/checkout/confirmed/` | Checkout and demo confirmation |
| `/stores/`, `/help/` | Store details, questions |

Addresses from the first GameVault site redirect to these.

## Quality targets

| Target | Status on 26 December 2026 |
| --- | --- |
| No sideways scrolling or cut-off text from 320px to 2560px, in both themes | Met, tested at 12 widths |
| Main flows work in Chromium, Firefox and WebKit (Safari's engine) | Met |
| No automated accessibility errors on any kind of page | Met |
| Buttons at least 44px high | Met |
| Lighthouse accessibility and best practices at 100 | Met on the 4 pages measured |
| Lighthouse mobile performance at 95 or more | **Not met.** Most pages measured 89 to 94, home varied from 80 to 93, and checkout last measured 70 |

## Not included

- Real payments, orders, customer accounts and stock levels
- An admin area. Products are edited in code
- Analytics and cookies
- Languages other than English
