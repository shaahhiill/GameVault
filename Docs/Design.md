# Design

How GameVault looks and behaves. The values live in `src/theme/gamevault.ts` and `src/app/globals.css`. If this page and the code disagree, the code is right.

## Idea

The shield from the GameVault logo is the window onto the games. On the home page, game artwork shows through it. That is the one bold element, and everything around it stays quiet.

## Colour

One cool grey range and one accent.

| Role | Light | Dark |
| --- | --- | --- |
| Page | `#F4F5F7` | `#121316` |
| Surface | `#FFFFFF` | `#1B1D21` |
| Text | `#15171A` | `#F1F2F4` |
| Secondary text | `#5A6068` | `#A3A8B0` |
| Accent | `#FF9800` | `#FF9800` |
| Text on accent | `#15171A` | `#15171A` |
| Accent used as text | `#8F4A00` | `#FFB04A` |

- Orange marks the main action and the current page. It is not decoration.
- Keyboard focus uses the text colour, because orange on white is too faint.
- Product photos have white backgrounds, so they sit on a white tile in both themes.

## Type

One family, Schibsted Grotesk. Headings use weight 600.

| Use | Size |
| --- | --- |
| Home headline | 40 to 68px |
| Page title | 36 to 52px |
| Section title | 30 to 42px |
| Card title | 20px |
| Body | 16px |

Sizes grow smoothly with the screen. A fallback font matched in size prevents text from jumping while the typeface loads.

## Size and shape

| Item | Value |
| --- | --- |
| Buttons and fields | 44px high, 52px for the main action |
| Corners | 6px inner, 10px controls, 16px containers, 24px large areas |
| Content width | 1200px at most, centred |
| Side margins | 16 to 40px |
| Header | 72px high |

## Layout by screen

| Screen | Behaviour |
| --- | --- |
| Up to 336px | Header shows the shield without the name, so a full bag count fits |
| Under 1024px | Main links move into a menu drawer |
| 1024px and up | Full navigation |
| 1232px and up | Search field in the header |

Product grids have 2 columns on phones, 3 from 640px and 5 from 1024px. Buttons and fields keep the same height everywhere.

## Motion

- Buttons shrink slightly when pressed (140ms).
- The bag and menu slide in from the side.
- Changing the featured game moves the shields.
- With reduced motion switched on, changes are immediate.

## Pictures

| Kind | Notes |
| --- | --- |
| Game covers | Portrait, 3:4. Many masters are small, so they are shown small |
| Game artwork | Landscape, up to 1920px wide |
| Hardware | Trimmed and centred on a white square, so every item looks the same size |
| Icons | Lucide lines. No emoji |
| Empty pages | Hairline figures |

## Accessibility

- Text meets 4.5:1 contrast in both themes.
- Every page works with a keyboard and starts with a link to skip to the content.
- Icon buttons have spoken names.
- Nothing depends on colour or hover alone.
