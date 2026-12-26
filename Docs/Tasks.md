# Tasks

What is done and what is left. Tick items off as you go. Last updated 26 December 2026.

## Before launch

- [ ] Review the 18 prices marked `estimate` in `src/data/products.ts`. 11 had no local listing to compare with
- [ ] Check game release dates against the publishers, especially Grand Theft Auto VI, listed as released on 19 November 2026
- [ ] Say whether the MSI MAG Z790 Tomahawk WiFi you stock takes DDR4 or DDR5, in `src/data/products.ts`. The PC builder tells people to ask until then
- [ ] Check which console editions you stock. The details list every edition the makers sell
- [ ] Confirm the weekday hours at Horton Place. "10 a.m. to 12 p.m." means it closes at noon
- [ ] Confirm the maps. They point to Liberty Plaza and Unity Plaza, while the addresses say Union Place and Horton Place
- [ ] Confirm the phone number and email in `src/data/site.ts`
- [ ] Add GameVault's social accounts in `src/data/site.ts`. The footer hides them until then
- [ ] Review the help answers on online payments and pre-orders. The site cannot do either yet
- [ ] Confirm permission to use the game artwork and product photos
- [ ] Set `NEXT_PUBLIC_SITE_URL` in Cloudflare's build variables to the real address

## Launch

- [ ] Commit and push the `redesign` branch, then merge it into `main`
- [ ] Connect the repository to Cloudflare (steps are in the README)
- [ ] Open the live site on a real iPhone and a real Android phone
- [ ] Try an old address, such as `/Games.html`, and check that it redirects
- [ ] Submit `/sitemap.xml` to Google Search Console

## Later

- [ ] Real orders: server, payment provider, order emails, stock levels
- [ ] Privacy, returns and delivery policy pages, needed before real orders
- [ ] Sharper game covers. Many masters are only about 210 by 285px
- [ ] Improve mobile speed. The target is 95, and checkout last measured 70
- [ ] Run the checks automatically on every push
- [ ] Remove `scripts/fix-windows-export.mjs` once Next.js fixes its Windows export

## Done

- [x] Rebuild every page with one design, in light and dark
- [x] Search, filters, sorting, bag, saved items and demo checkout
- [x] A page for every product
- [x] Redirects from the old addresses, and security headers
- [x] PC builder, product comparison and matches while typing
- [x] Tests: 25 for shop rules, 152 in browsers
- [x] Remove the old site and unused files
- [x] Project documents
