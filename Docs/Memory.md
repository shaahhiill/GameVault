# Memory

Decisions and lessons worth remembering, so nobody has to work them out again. Add new entries at the top of each section, with a date.

## Where things stand

**26 December 2026:** the rebuild is finished and tested on the `redesign` branch. It is not deployed. Next steps are in [Tasks.md](Tasks.md).

## Decisions

| Date | Decision | Reason |
| --- | --- | --- |
| 26 Dec 2026 | The search field has its own list of matches | Astryx's Typeahead always picks the first match on Enter, which would stop people searching for what they typed |
| 26 Dec 2026 | Compare one kind of product at a time | Different kinds share almost no details. Games have too few to be worth comparing |
| 26 Dec 2026 | Host on Cloudflare only | Vercel's free plan is for non-commercial use, and one host is simpler to look after |
| 26 Dec 2026 | Keep the git history as it is | Rewriting it to save about 24 MB was not worth the risk. The old site stays recoverable |
| 26 Dec 2026 | Keep AI tool files out of git | They are not part of the website |
| 26 Dec 2026 | Checkout is a demo without card fields | There is no server or payment provider, so card details would not be safe |
| 26 Dec 2026 | Theme follows the device, with a switch | Most people never change it, and those who do keep their choice |
| 26 Dec 2026 | Use market prices where the old site had none | Each one has an `estimate` note so it can be reviewed |
| 26 Dec 2026 | Keep the testimonials, store photos and contact details | The owner confirmed they are genuine |
| 26 Dec 2026 | Hide the social links | The old ones led to Xbox's accounts |
| 26 Dec 2026 | Static site, no database | Free to host, fast and little to maintain |

## Lessons

- **Resizing in tests:** Chromium can report a new window width before applying its styles. The layout tests wait for two frames after each resize.
- **WebKit is slow on a busy computer.** Tests wait up to 15 seconds for a result. If many fail at once, run fewer browsers at a time with `--workers=1`.
- **`useSearchParams` removes static HTML** from whatever calls it. That is why `AddressQuery` exists.
- **`Intl.NumberFormat` took phones about 100ms to start**, so `formatPrice` uses a simple pattern.
- **Astryx sets the colour scheme on its own wrapper**, so the saved theme needs `!important` in `globals.css`.
- **A small screen with a full bag** is the tightest header case. Test at 320px with 10 or more items.
- **Astryx commands can recreate `AGENTS.md`.** Git ignores it, so it is safe to delete.

## Finding the old site

The first GameVault site is in git history. The last commit that has it is `41f78dd`. To look at one of its files:

```
git show "41f78dd:Games.html"
```
