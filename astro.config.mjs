// @ts-check
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import tailwindcss from "@tailwindcss/vite";

// All pages prerender by default (static output). The adapter gives workerd
// parity in dev and lets individual routes opt into SSR with
// `export const prerender = false`.
export default defineConfig({
	site: "https://albinlandgren.com",
	adapter: cloudflare(),
	vite: {
		plugins: [tailwindcss()],
	},
});
