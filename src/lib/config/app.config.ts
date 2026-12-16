/**
 * Application configuration.
 */
const app = {
  /**
   * Product id in the omni-api catalog SSOT (`catalog/products.ts` `id`).
   * `bun brand:sync` pulls this product's logo kit into `public/brand`
   */
  productId: "mantle",
  /** App name */
  name: "Mantle",
  /** Product symbol (mirrors the Omni product catalog SSOT) */
  icon: "🌋",
  /** App description (used in SEO meta tags) */
  description:
    "Open-source, self-hostable relationship management (CRM), quote to cash, invoicing, and inventory for small businesses.",
  /** Search keywords (used in SEO meta tags) */
  keywords:
    "crm, relationship management, quote to cash, invoicing, billing, quotes, contracts, inventory management, small business, back office, business operations, open source, self-hosted",
  /** App tagline */
  tagline: "Forged under pressure",
  /** Production URL */
  url: "https://mantle.omni.dev",
  /** Organization info */
  organization: {
    name: "Omni",
    url: "https://omni.dev",
    website: "https://omni.dev",
    discord: "https://discord.gg/omnidotdev",
    x: "https://x.com/omnidotdev",
    linkedin: "https://www.linkedin.com/company/omnidotdev",
    threads: "https://www.threads.com/@omnidotdev",
  },
  /** External links */
  links: {
    docs: "https://docs.omni.dev/products/mantle",
    github: "https://github.com/omnidotdev/mantle-stack",
    feedback: "https://backfeed.omni.dev/workspaces/omni/projects/mantle",
  },
  /**
   * Module configuration: the build switch for each module. Core modules show
   * whenever they are enabled here; optional ones (Partners) also need the
   * workspace to turn them on in Settings
   */
  modules: {
    people: { enabled: true, label: "People", icon: "👥" },
    invoices: { enabled: true, label: "Invoices", icon: "🧾" },
    quotes: { enabled: true, label: "Quotes & Contracts", icon: "📝" },
    inventory: { enabled: true, label: "Inventory", icon: "📦" },
    campaigns: { enabled: true, label: "Campaigns", icon: "✉️" },
    // off until the Partners screens ship
    partners: { enabled: false, label: "Partners", icon: "🤝" },
  },
};

export default app;
