# Repro: `@astrojs/cloudflare` overrides an explicit `cache.enabled: false`

With `cache: { provider: cacheCloudflare() }` in `astro.config.mjs` and an explicit `"cache": { "enabled": false }` in `wrangler.jsonc`, the built `dist/server/wrangler.json` comes out with `"cache": { "enabled": true }`.

```sh
pnpm install
pnpm build
pnpm show   # emitted cache config: { enabled: true }
```

The customizer's check ([`packages/integrations/cloudflare/src/wrangler.ts#L73`](https://github.com/withastro/astro/blob/main/packages/integrations/cloudflare/src/wrangler.ts#L73)) uses `!config.cache?.enabled`, which can't tell "unset" apart from "explicitly false".
