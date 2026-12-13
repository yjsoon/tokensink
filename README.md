# vocabmaxxer

A library of agent prompts. `seed/prompts/` holds the raw source notes (verbatim prompts, author/source frontmatter).

The palette uses the [logo library’s accent and ink](https://logos.tk.sg/styles.css). The library and glossary use the `point-left` and `handraise` [T Krobot stickers](https://stickers.tk.sg/), respectively.

Use Node 22.12+ and `npm ci`. Run `npm test` to build and check the library, then `npx wrangler dev --local` to preview it. Rebuild after edits.

`build.mjs` selects notes, assigns titles and categories, and extracts the original text. Add definitions in `terms.json`. Add model releases, each with a source, in `models.json`; cards use them to show which models were current when a prompt was posted. Only `dist/` is public. Notes without a URL link to a screenshot or a plain-text excerpt.

`npm run deploy` rebuilds, tests and publishes Workers Static Assets to https://vocabmaxxer.tk.sg using Wrangler's `CLOUDFLARE_API_TOKEN`. Check the account and domain before deployment. To revert an update, use `npx wrangler rollback <previous-version-id>` and verify `/` and `/glossary`. There is no earlier version on first launch.
