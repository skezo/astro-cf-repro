# Repro: `@astrojs/cloudflare` dep scan breaks on a frontmatter line that opens with `import.meta`

`src/pages/index.astro` has a wrapped assignment whose second line starts with `import.meta` (the shape Prettier produces for a long expression). The adapter's dev dependency-scan transform treats that line as an import statement, hoists it out, and leaves `const assetBase =` dangling, so the scan fails and dev skips dependency pre-bundling.

```sh
pnpm install
pnpm dev       # (!) Failed to run dependency scan. Skipping dependency pre-bundling … [PARSE_ERROR] … src/pages/index.astro:6:1
pnpm wrapped   # prints what the transform hands the scanner
```

`pnpm wrapped` output:

```js
import.meta.env.BASE_URL.replace(/\/$/, "") + "/assets/some-long-asset-dir";
async function __astro__() {
// A long expression that Prettier wraps so `import.meta` opens its own line.
const assetBase =

const label = "repro";
}
```

`IMPORT_STMT_RE` in [`packages/integrations/cloudflare/src/rolldown-plugin-astro-frontmatter.ts#L8`](https://github.com/withastro/astro/blob/main/packages/integrations/cloudflare/src/rolldown-plugin-astro-frontmatter.ts#L8) is `/^\s*import\b[\s\S]*?(?:from\s+['"][^'"]*['"]|['"][^'"]*['"]);?\s*$/gm`. `\b` matches between `import` and `.`, so `import.meta` (and `import(`) at the start of a line counts as an import, and the lazy `[\s\S]*?` then runs to the next line ending in a string literal.
