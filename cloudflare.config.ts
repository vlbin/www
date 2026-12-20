import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "www",
		compatibilityDate: "2026-12-20",
		assets: {
			notFoundHandling: "404-page",
		},
	},
});
