# www

Astro + Tailwind v4, deployed to Cloudflare Workers. Every page prerenders; opt a route into SSR with `export const prerender = false`.

```sh
bun install
bun dev          # astro dev server
bun run build    # cf build (astro build + Cloudflare build output)
bun run preview  # serve the build on workerd
bun run deploy   # cf build + cf deploy --prebuilt
```

- Posts: `src/content/posts/<slug>/index.md`, images colocated and referenced relatively (optimized by `astro:assets`).
- Styles: `src/styles/global.css` (Tailwind import + `@theme` tokens + legacy CSS).
- Worker config: `cloudflare.config.ts`. For Workers Builds CI use build `npx cf build`, deploy `npx cf deploy --prebuilt`.
