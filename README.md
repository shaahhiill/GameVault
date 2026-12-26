# GameVault

An online shop for games, consoles and PC parts, with two stores in Colombo.

The checkout is a demonstration. It takes no payment, sends nothing to a server and asks for no card details.

## What it does

- Lists 66 products, with search, filters, sorting and a page for each product
- Checks whether PC parts fit together in the PC builder
- Compares up to four consoles or parts side by side
- Keeps the shopping bag and saved items on the visitor's device
- Offers delivery or store pickup at checkout
- Follows the device's light or dark setting, with a switch to choose one
- Works from 320px phones to very wide monitors, and with a keyboard alone

## Run it

You need [Node.js](https://nodejs.org) 22.13 or newer.

```
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Change it

| To change | Edit |
| --- | --- |
| Products and prices | `src/data/products.ts` |
| Phone, email, social links | `src/data/site.ts` |
| Stores, hours and maps | `src/data/stores.ts` |
| Questions, testimonials | `src/data/faqs.ts`, `src/data/testimonials.ts` |
| Colours, corner sizes, control heights | `src/theme/gamevault.ts`, then `npm run theme` |

To add a product picture, put a WebP file in `assets/originals/covers` (games) or `assets/originals/hardware`, then run `npm run images`. Use the file name as the image key in `products.ts`, for example `covers/elden-ring`.

Prices with an `estimate` note were not on the original site. The note says where each one came from. Check them before taking real orders.

## Put it online

The site is hosted on [Cloudflare](https://dash.cloudflare.com), on the free plan.

1. In the Cloudflare dashboard, open **Workers & Pages**, create an application and import this GitHub repository.
2. Use these settings:

   | Setting | Value |
   | --- | --- |
   | Project name | `gamevault` |
   | Production branch | `main` |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |
   | Build variable | `NEXT_PUBLIC_SITE_URL`, set to the site's full address |

3. Deploy. Every later push to `main` updates the site.

The address is needed for the sitemap and link previews. If you only learn it after the first deploy, add the variable then and deploy again.

The project name must match `name` in `wrangler.jsonc`. Redirects from the old addresses are in `public/_redirects`, and the security headers are in `public/_headers`.

## Check it

| Command | Checks |
| --- | --- |
| `npm run typecheck` | Types |
| `npm run lint` | Code style and common mistakes |
| `npm test` | Prices, bag, search, filters and form rules |
| `npm run test:e2e` | The built site: buying flows in Chromium, Firefox, WebKit and iPhone size, twelve screen widths, both themes, accessibility |

Run `npm run build` before the browser tests. The first time, also run `npx playwright install`.

## Structure

| Path | Contents |
| --- | --- |
| `src/app` | One folder per page |
| `src/components` | Header, product cards, bag, checkout |
| `src/data` | Everything the shop sells and says |
| `src/lib` | Bag, search, filter and checkout rules |
| `src/theme` | Design tokens |
| `assets/originals` | Master pictures, not published |
| `public` | Published pictures, icons, redirects and headers |
| `scripts` | Picture, icon, build and preview tools |
| `tests` | Unit and browser tests |
| `Docs` | Requirements, architecture, rules, design, tasks and decisions |

## Built with

[Next.js](https://nextjs.org), [React](https://react.dev), TypeScript, [Astryx](https://www.npmjs.com/package/@astryxdesign/core) components, [Hairline](https://www.npmjs.com/package/@lucasmarkes/hairline) figures and the Schibsted Grotesk typeface.

Game artwork and product photos belong to their owners.
