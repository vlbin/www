import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
	// Each post is a folder: src/content/posts/<slug>/index.md (+ images)
	loader: glob({
		base: "./src/content/posts",
		pattern: "**/index.{md,mdx}",
		generateId: ({ entry }) => entry.split("/")[0],
	}),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		draft: z.boolean().default(false),
	}),
});

export const collections = { posts };
