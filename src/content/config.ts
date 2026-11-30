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

// Homepage copy, one JSON file per locale (src/content/landing/<locale>.json).
const block = z.object({ tag: z.string(), title: z.string(), body: z.string() });
const titled = z.object({ title: z.string(), body: z.string() });
const landingCollection = defineCollection({
  type: "data",
  schema: z.object({
    meta: z.object({ title: z.string(), description: z.string() }),
    nav: z.object({
      features: z.string(),
      tarot: z.string(),
      privacy: z.string(),
      faq: z.string(),
      download: z.string(),
      language: z.string(),
    }),
    hero: z.object({ eyebrow: z.string(), title: z.string(), sub: z.string(), cta: z.string(), note: z.string() }),
    jar: block,
    write: block,
    ritual: block,
    shelf: block,
    letter: block,
    insight: block,
    tarot: z.object({
      tag: z.string(),
      title: z.string(),
      sub: z.string(),
      steps: z.array(titled).length(5),
      get_title: z.string(),
      get: z.array(titled).length(4),
      facts: z.array(z.string()),
      horoscope: titled,
    }),
    devices: block,
    privacy: z.object({
      tag: z.string(),
      title: z.string(),
      body: z.string(),
      points: z.array(z.string()),
      link: z.string(),
    }),
    news: z.object({ tag: z.string(), title: z.string(), items: z.array(z.string()) }),
    faq: z.object({ title: z.string(), items: z.array(z.object({ q: z.string(), a: z.string() })) }),
    download: z.object({ title: z.string(), sub: z.string(), cta: z.string(), note: z.string() }),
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
    alt: z.object({ screenshot: z.string(), app_store: z.string() }),
  }),
});

// Export collections
export const collections = {
  blog: blogCollection,
  pages: pagesCollection,
  landing: landingCollection,
};
