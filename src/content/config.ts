import { defineCollection, z } from "astro:content";

// Blog collection schema
const blogCollection = defineCollection({
  schema: z.object({
    id: z.string().optional(),
    title: z.string(),
    subtitle: z.string().optional(),
    date: z.date().optional(),
    image: z.string().optional(),
    author: z.string().optional(),
    categories: z.array(z.string()).default(["others"]),
    draft: z.boolean().optional(),
    featured: z.boolean().optional(),
  }),
});

// Pages collection schema
const pagesCollection = defineCollection({
  schema: z.object({
    id: z.string().optional(),
    title: z.string(),
    meta_title: z.string().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
    layout: z.string().optional(),
    draft: z.boolean().optional(),
  }),
});

// Landing page copy, one JSON file per locale (src/content/landing/<locale>.json).
// Generated from the marketing copy file by scripts/import-copy.mjs.
const landingCollection = defineCollection({
  type: "data",
  schema: z.object({
    meta: z.object({ title: z.string(), description: z.string() }),
    hero: z.object({ eyebrow: z.string(), title: z.string(), sub: z.string(), cta: z.string() }),
    features: z.array(
      z.object({
        id: z.enum(["jar", "write", "cabinet", "letter", "insight", "everywhere"]),
        title: z.string(),
        body: z.string(),
      }),
    ),
    privacy: z.object({
      title: z.string(),
      body: z.string(),
      points: z.array(z.string()),
      link_label: z.string(),
      link: z.string(),
    }),
    whats_new: z.object({ title: z.string(), intro: z.string(), items: z.array(z.string()) }),
    faq: z.array(z.object({ q: z.string(), a: z.string() })),
  }),
});

// Site chrome strings per locale (src/content/ui/<locale>.json), edited by hand.
const featureTags = z.object({
  jar: z.string(),
  write: z.string(),
  cabinet: z.string(),
  letter: z.string(),
  insight: z.string(),
  everywhere: z.string(),
});
const uiCollection = defineCollection({
  type: "data",
  schema: z.object({
    nav: z.object({
      features: z.string(),
      privacy: z.string(),
      whats_new: z.string(),
      faq: z.string(),
      download: z.string(),
      language: z.string(),
    }),
    hero_note: z.string(),
    feature_tags: featureTags,
    sections: z.object({
      features_eyebrow: z.string(),
      features_title: z.string(),
      features_sub: z.string(),
      privacy_eyebrow: z.string(),
      whats_new_eyebrow: z.string(),
      faq_title: z.string(),
    }),
    download: z.object({ title: z.string(), subtitle: z.string(), cta: z.string(), note: z.string() }),
    footer: z.object({
      tagline: z.string(),
      product: z.string(),
      story: z.string(),
      newsletter: z.string(),
      legal: z.string(),
      privacy: z.string(),
      terms: z.string(),
      subscription: z.string(),
      delete_account: z.string(),
      legal_note: z.string(),
      contact: z.string(),
      disclaimer: z.string(),
    }),
    alt: z.object({ screenshot: z.string(), ipad: z.string(), app_store: z.string() }),
  }),
});

// Export collections
export const collections = {
  blog: blogCollection,
  pages: pagesCollection,
  landing: landingCollection,
  ui: uiCollection,
};
