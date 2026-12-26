# Architecture

How the site is built and why. For setup and commands, see the [README](../README.md).

## In short

GameVault is a static website. The build turns every page into plain files in `out/`, and any static host can serve them. There is no server, database or API.

```
src/data + assets/originals
        |
        v
npm run images  ->  public/images + src/data/images.json
        |
        v
npm run build   ->  out/  ->  Cloudflare
```

## Technology

| Part | Choice | Reason |
| --- | --- | --- |
| Framework | Next.js 16, static export | Real HTML for every page, and free to host |
| Interface | React 19, TypeScript | Types catch mistakes in the catalogue |
| Components | Astryx | Accessible buttons, fields and drawers with one theme file |
| Icons, figures | Lucide, Hairline | One line style throughout |
| Typeface | Schibsted Grotesk, self-hosted | No requests to other companies |
| Tests | Vitest, Playwright, axe | Rules, real browsers, accessibility |

## Folders

| Path | Contents | May import from |
| --- | --- | --- |
| `src/app` | One folder per page, global styles | Everything below |
| `src/components` | `layout`, `home`, `product`, `builder`, `compare`, `cart`, `checkout`, `ui` | `lib`, `data`, `theme` |
| `src/lib` | Shop rules and saved data | `data` |
| `src/data` | Products, stores, questions, testimonials, site details | Nothing |
| `src/theme` | `gamevault.ts` and the files built from it | Nothing |

## Saved data

Six items live in the visitor's browser (`localStorage`). Nothing leaves the device.

| Key | Holds |
| --- | --- |
| `gamevault:bag` | Product name and quantity. Never the price |
| `gamevault:saved` | Saved product names |
| `gamevault:build` | The PC builder: one part name for each place |
| `gamevault:compare` | Up to four product names |
| `gamevault:last-order` | The demo confirmation. Leaves out email and phone |
| `gamevault:theme` | `system`, `light` or `dark` |

All six use `createStore` in `src/lib/storage.ts`. It checks every value it reads, because saved data can be old or edited. Open tabs stay in step with each other.

Prices always come from `src/data/products.ts`, so a changed price reaches every bag, and nobody can edit the price in theirs.

## How the main parts work

- **Static HTML first:** pages arrive with their content, then React adds the bag, filters and theme. `useIsReady` stops an empty bag from flashing up before saved data is read.
- **Filters and search:** the address holds the state (`?genre=Racing`). Next.js drops the static HTML of any component that reads the address, so only the empty `AddressQuery` component does.
- **PC builder:** `buildIssues` in `src/lib/builder.ts` holds every rule about what fits. It reads `Socket`, `Memory`, `Type` and `Built-in graphics` from the specifications in `products.ts`, so new parts need those filled in. A unit test checks for them.
- **Compare:** rows come from the same `facts` list as the product page, so a new specification appears in both.
- **Theme:** a short script in the page head applies a saved choice before the first paint, so there is no flash.
- **Style order:** `src/app/layers.css` sets it as reset, site, Astryx, then theme.
- **Pictures:** each master becomes AVIF files in up to three sizes, plus one WebP for older browsers.

## Hosting

The site runs on Cloudflare (Workers static assets). Its free plan allows a business site, which Vercel's does not, and Cloudflare recommends it for new static sites.

| File | Sets |
| --- | --- |
| `wrangler.jsonc` | Project name, the folder to publish and the 404 page |
| `public/_redirects` | Redirects from the old addresses |
| `public/_headers` | Security headers and caching |

The site is plain files, so it can move to another host. Only these three files would need replacing.

The security policy allows only the site's own files, plus Google Maps in a frame. **A new outside service, such as analytics or payments, is blocked until it is added in `_headers`.**

## Known workaround

On Windows, Next.js 16 names its link-prefetch files incorrectly. `scripts/fix-windows-export.mjs` corrects them after each build and does nothing on other systems. Remove it once Next.js fixes the problem.

## Adding real orders later

Real orders need a server to recheck prices and stock, a payment provider's hosted page so card details never touch GameVault, and somewhere to store orders. `createOrder` in `src/lib/checkout.ts` is where the demo stops and a real request would begin. A Cloudflare Worker in this same project can do that.
