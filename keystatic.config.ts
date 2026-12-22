import { createElement } from "react";
import { collection, config, fields, singleton } from "@keystatic/core";

/**
 * Content model for scool-cambodia.com.
 *
 * NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO unset → "local" mode: edits write to disk (developers).
 * NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO set   → "github" mode: editors sign in with GitHub at
 * /keystatic and every save is a commit, which triggers CI → build → deploy.
 */
const githubRepo = process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO; // "owner/name"

const storage = githubRepo
  ? ({ kind: "github", repo: githubRepo as `${string}/${string}` } as const)
  : ({ kind: "local" } as const);

/**
 * Local mode reads and writes the server's disk with no login, so a production build serves the
 * editor only in GitHub mode. KEYSTATIC_LOCAL_EDITOR=1 opts back in (E2E tests only; never on a public host).
 */
export const editorEnabled =
  storage.kind === "github" || process.env.NODE_ENV !== "production" || process.env.KEYSTATIC_LOCAL_EDITOR === "1";

const seo = fields.object(
  {
    title: fields.text({
      label: "Meta title",
      description: "Shown in Google results and browser tabs. Leave empty to use the page title.",
      validation: { length: { max: 60 } },
    }),
    description: fields.text({
      label: "Meta description",
      description: "One or two sentences for Google results (max 160 characters).",
      multiline: true,
      validation: { length: { max: 160 } },
    }),
  },
  { label: "SEO" },
);

const richText = (label: string, directory: string) =>
  fields.markdoc({
    label,
    options: {
      image: { directory: `public/images/${directory}`, publicPath: `/images/${directory}/` },
    },
  });

const image = (label: string, directory: string) =>
  fields.image({ label, directory: `public/images/${directory}`, publicPath: `/images/${directory}/` });

export default config({
  storage,
  ui: {
    brand: {
      // Keystatic falls back to "Keystatic" when name is empty, so a zero-width space hides it.
      name: "\u200B",
      // The mark is solid black (tagline removed), so dark mode just inverts it.
      mark: ({ colorScheme }) =>
        createElement(
          "span",
          {
            // Offsets keep the logo centred on the sidebar: 8px for the hidden name's gap, plus
            // 42px in local mode, where Keystatic puts the theme button beside the brand.
            style: {
              flex: 1,
              display: "flex",
              justifyContent: "center",
              paddingInlineStart: storage.kind === "local" ? 50 : 8,
            },
          },
          createElement("img", {
            src: "/brand/logo-mark.svg",
            alt: "S-COOL Cambodia",
            height: 24,
            width: 51,
            style: colorScheme === "dark" ? { filter: "invert(1)" } : undefined,
          }),
        ),
    },
    navigation: {
      Pages: ["homepage", "about", "technology", "warranty"],
      Catalogue: ["products"],
      Stories: ["projects", "news"],
      Company: ["careers", "settings"],
    },
  },

  singletons: {
    settings: singleton({
      label: "Site settings & contact",
      path: "content/settings",
      format: { data: "json" },
      schema: {
        companyName: fields.text({ label: "Company name", defaultValue: "S-COOL Cambodia" }),
        tagline: fields.text({ label: "Tagline" }),
        description: fields.text({ label: "Default meta description", multiline: true, validation: { length: { max: 160 } } }),
        phones: fields.array(fields.text({ label: "Phone" }), { label: "Phone numbers", itemLabel: (p) => p.value }),
        email: fields.text({ label: "Email" }),
        hours: fields.text({
          label: "Default opening hours",
          description: "Used when a branch location doesn't specify its own opening hours.",
          multiline: true,
        }),
        locations: fields.array(
          fields.object({
            name: fields.text({
              label: "Branch name",
              description: 'e.g. "Phnom Penh — Main Branch"',
              validation: { isRequired: true },
            }),
            address: fields.text({ label: "Address", multiline: true }),
            phone: fields.text({
              label: "Branch phone (optional)",
              description: "Leave empty to rely on the main phone numbers above.",
            }),
            hours: fields.text({
              label: "Opening hours (optional)",
              multiline: true,
              description: "Leave empty if same as the default opening hours.",
            }),
            mapUrl: fields.url({
              label: "Google Maps link",
              description: 'Used for the "Open in Google Maps" link.',
            }),
            mapEmbedUrl: fields.text({
              label: "Google Maps embed URL or iframe (optional)",
              multiline: true,
              description: "From Google Maps → Share → Embed a map, paste the iframe code or just the src URL (https://www.google.com/maps/embed?...).",
            }),
          }),
          {
            label: "Branch locations",
            itemLabel: (p) => p.fields.name.value || "New branch",
          },
        ),
        social: fields.array(
          fields.object({
            network: fields.select({
              label: "Network",
              options: [
                { label: "Facebook", value: "facebook" },
                { label: "Telegram", value: "telegram" },
                { label: "TikTok", value: "tiktok" },
                { label: "Instagram", value: "instagram" },
                { label: "YouTube", value: "youtube" },
              ],
              defaultValue: "facebook",
            }),
            url: fields.url({ label: "URL", validation: { isRequired: true } }),
          }),
          { label: "Social links", itemLabel: (p) => p.fields.network.value },
        ),
      },
    }),

    homepage: singleton({
      label: "Homepage",
      path: "content/homepage",
      format: { data: "json" },
      schema: {
        heroTitle: fields.text({ label: "Hero title", validation: { isRequired: true } }),
        heroText: fields.text({ label: "Hero text", multiline: true }),
        heroImage: image("Hero image (optional): landscape, at least 2400px wide, subject on the right; darker photos blend best", "home"),
        stats: fields.array(
          fields.object({ value: fields.text({ label: "Value" }), label: fields.text({ label: "Label" }) }),
          { label: "Proof figures (value like \"99%\", label starting \"of …\"; use datasheet numbers only)", itemLabel: (p) => `${p.fields.value.value} ${p.fields.label.value}` },
        ),
        pillarsTitle: fields.text({ label: "Brand promise title" }),
        pillars: fields.array(
          fields.object({ title: fields.text({ label: "Title" }), text: fields.text({ label: "Text", multiline: true }) }),
          { label: "Brand promise pillars", itemLabel: (p) => p.fields.title.value },
        ),
        featuredProducts: fields.array(
          fields.relationship({ label: "Product", collection: "products" }),
          { label: "Featured products", itemLabel: (p) => p.value ?? "Select a product" },
        ),
        ctaTitle: fields.text({ label: "Closing call to action title" }),
        ctaText: fields.text({ label: "Closing call to action text", multiline: true }),
        seo,
      },
    }),

    about: singleton({
      label: "About",
      path: "content/about",
      format: { contentField: "story" },
      schema: {
        title: fields.text({ label: "Title", validation: { isRequired: true } }),
        intro: fields.text({ label: "Intro", multiline: true }),
        image: image("Image", "about"),
        story: richText("Our story", "about"),
        statements: fields.array(
          fields.object({ title: fields.text({ label: "Title" }), text: fields.text({ label: "Text", multiline: true }) }),
          { label: "Vision, mission, DNA, purpose", itemLabel: (p) => p.fields.title.value },
        ),
        seo,
      },
    }),

    technology: singleton({
      label: "Technology",
      path: "content/technology",
      format: { contentField: "body" },
      schema: {
        title: fields.text({ label: "Title", validation: { isRequired: true } }),
        intro: fields.text({ label: "Intro", multiline: true }),
        image: image("Image", "technology"),
        body: richText("Body", "technology"),
        seo,
      },
    }),

    warranty: singleton({
      label: "Warranty",
      path: "content/warranty",
      format: { contentField: "body" },
      schema: {
        title: fields.text({ label: "Title", validation: { isRequired: true } }),
        intro: fields.text({ label: "Intro", multiline: true }),
        body: richText("Body", "warranty"),
        seo,
      },
    }),
  },

  collections: {
    products: collection({
      label: "Products",
      path: "content/products/*",
      slugField: "title",
      format: { contentField: "body" },
      columns: ["category", "order"],
      schema: {
        title: fields.slug({ name: { label: "Name" } }),
        category: fields.select({
          label: "Category",
          options: [
            { label: "Automotive", value: "automotive" },
            { label: "Architectural", value: "architectural" },
          ],
          defaultValue: "automotive",
        }),
        order: fields.integer({ label: "Sort order", defaultValue: 0 }),
        summary: fields.text({ label: "Summary", description: "One sentence shown on product cards.", multiline: true, validation: { isRequired: true } }),
        image: image("Main image", "products"),
        features: fields.array(fields.text({ label: "Feature" }), { label: "Key features", itemLabel: (p) => p.value }),
        specs: fields.array(
          fields.object({ label: fields.text({ label: "Label" }), value: fields.text({ label: "Value" }) }),
          { label: "Specifications", description: "Copy exactly from the official datasheet.", itemLabel: (p) => `${p.fields.label.value}: ${p.fields.value.value}` },
        ),
        gallery: fields.array(image("Image", "products"), { label: "Gallery" }),
        body: richText("Description", "products"),
        seo,
      },
    }),

    projects: collection({
      label: "Projects",
      path: "content/projects/*",
      slugField: "title",
      format: { contentField: "body" },
      columns: ["sector", "date"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        sector: fields.select({
          label: "Sector",
          options: [
            { label: "Automotive", value: "automotive" },
            { label: "Residential", value: "residential" },
            { label: "Commercial", value: "commercial" },
            { label: "Government & institutions", value: "institutional" },
          ],
          defaultValue: "automotive",
        }),
        location: fields.text({ label: "Location" }),
        date: fields.date({ label: "Date" }),
        cover: image("Cover image", "projects"),
        summary: fields.text({ label: "Summary", multiline: true }),
        products: fields.array(fields.relationship({ label: "Product", collection: "products" }), {
          label: "Products used",
          itemLabel: (p) => p.value ?? "Select a product",
        }),
        gallery: fields.array(image("Image", "projects"), { label: "Gallery" }),
        body: richText("Story", "projects"),
        seo,
      },
    }),

    news: collection({
      label: "News & events",
      path: "content/news/*",
      slugField: "title",
      format: { contentField: "body" },
      columns: ["date"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        date: fields.date({ label: "Date", validation: { isRequired: true } }),
        cover: image("Cover image", "news"),
        summary: fields.text({ label: "Summary", multiline: true }),
        body: richText("Body", "news"),
        seo,
      },
    }),

    careers: collection({
      label: "Careers",
      path: "content/careers/*",
      slugField: "title",
      format: { contentField: "body" },
      columns: ["open", "location"],
      schema: {
        title: fields.slug({ name: { label: "Job title" } }),
        open: fields.checkbox({ label: "Accepting applications", defaultValue: true }),
        location: fields.text({ label: "Location", defaultValue: "Phnom Penh" }),
        type: fields.select({
          label: "Type",
          options: [
            { label: "Full-time", value: "Full-time" },
            { label: "Part-time", value: "Part-time" },
            { label: "Contract", value: "Contract" },
          ],
          defaultValue: "Full-time",
        }),
        summary: fields.text({ label: "Summary", multiline: true }),
        body: richText("Description", "careers"),
      },
    }),
  },
});
