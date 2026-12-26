# Rules

What to follow when changing this project, whether you are a person or an AI tool.

## Always

1. **Run the checks before you commit:** `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, then `npm run test:e2e`.
2. **Keep facts honest.** Do not invent prices, reviews, stock levels, customer numbers or release dates. Record where a new price came from in its `estimate` note.
3. **Never ask for card details** while checkout is a demo, and keep the demo label visible.
4. **Fix the cause.** Do not loosen a test to make it pass unless the test itself is wrong.

## Design

- Colours, control heights, corner sizes and component styles belong in `src/theme/gamevault.ts`. Run `npm run theme` afterwards. Page measurements and heading sizes are the variables at the top of `src/app/globals.css`.
- Do not write colour codes in components or page styles. Use the tokens.
- Do not restyle a button, field or card on one page. Change it for the whole site.
- Use Astryx components before writing your own. Avoid plain `<div>` and `<span>`.
- Orange always carries dark text. White on orange is too faint to read.
- Everything you can press is at least 44px high and shows a visible keyboard focus.
- Animate only `transform` and `opacity`, and respect the reduced-motion setting.

See [Design.md](Design.md) for the values.

## Code

- Shop rules go in `src/lib` as plain functions with a unit test. Components display results.
- Read and write saved data only through `createStore`, with a function that checks the value.
- Never save a price. Look it up from the catalogue.
- Let React display typed text. Never insert it as HTML.
- Use `AddressQuery` to read the address. Calling `useSearchParams` anywhere else removes that part from the static page.
- Import Astryx per component, for example `@astryxdesign/core/Button`, to keep pages small.
- Add a package only if a few lines of code cannot do the job.

## Do not edit by hand

| Generated file | Change this instead |
| --- | --- |
| `src/theme/gamevault.css`, `gamevault.js` and the `.d.ts` files | `src/theme/gamevault.ts`, then `npm run theme` |
| `src/data/images.json`, `public/images/` | `assets/originals/`, then `npm run images` |

`npm run images` deletes and rebuilds `public/images/`, so never put a file there yourself.

## Writing

- Plain, short sentences in sentence case. No exclamation marks or hype.
- Buttons say what happens, such as "Add to bag".
- Error messages say how to fix the problem.
- Prices look like `Rs 9,500`.

## Git

- One topic per commit, with a message that says what changed.
- Work on a branch and merge into `main` when the checks pass.
- Never commit passwords, keys or `.env` files.
- If you add a page, also add it to `tests/e2e/routes.ts`, so it is tested at every width.
