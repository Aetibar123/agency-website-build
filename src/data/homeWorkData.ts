import type { WorkCategory } from "./workData";

export interface HomeFeaturedWorkItem {
  slug: string;
  title: string;
  category?: WorkCategory;
  image: string;
  homeImage?: string;
  summary: string;
}

/**
 * Lightweight 8-card homepage showcase data extracted so HomeWork does not
 * pull the full 1,000+ line case-study dataset into the homepage client bundle.
 */
export const homeFeaturedWork: HomeFeaturedWorkItem[] = [
  {
    slug: "royal-marble-industries-website",
    title: "Royal Marble Industries",
    category: "Websites & E-commerce",
    image: "/images/portfolio/royal-marble/desktop-collections.png",
    summary:
      "A business website designed to showcase marble and stone collections, present product details, and help potential buyers explore options and send quotation enquiries.",
  },
  {
    slug: "auren-luxury-real-estate-website",
    title: "Auren – Luxury Real Estate Website",
    category: "Websites & E-commerce",
    image: "/images/portfolio/auren/desktop-home.png",
    summary:
      "A luxury real estate website concept designed to help users explore premium properties, compare listings and enquire about residences through a refined browsing experience.",
  },
  {
    slug: "premium-collections-ecommerce-website",
    title: "Premium Collections – Luxury E-commerce Store",
    category: "Websites & E-commerce",
    image: "/images/portfolio/premium-collections/desktop-featured.png",
    summary:
      "A luxury e-commerce storefront concept designed to present curated products through an elegant shopping experience, with organised product collections, featured products and a customer-friendly browsing interface.",
  },
  {
    slug: "ironvault-fitness-mobile-app-concept",
    title: "IRONVAULT – Fitness & Nutrition Platform",
    category: "Mobile Apps",
    image: "/images/portfolio/ironvault/mobile-hero.png",
    summary:
      "A fitness and nutrition platform concept combining gym information, performance supplements and product discovery in a mobile-friendly shopping experience.",
  },
  {
    slug: "ai-lead-management-automation",
    title: "AI Lead Management & Follow-Up Automation",
    category: "AI Automation",
    image: "/images/portfolio/ai-lead-automation/visual-1-main-dashboard.png",
    homeImage: "/images/portfolio/ai-lead-automation/card-portrait.png",
    summary:
      "An interactive SaaS workflow concept demonstrating how Aetibar helps service businesses capture enquiries, extract requirements with AI, organize leads, prepare follow-up drafts, and surface priority notifications.",
  },
  {
    slug: "seo-search-visibility-showcase",
    title: "SEO – Search Visibility & Optimization Showcase",
    category: "SEO",
    image: "/images/portfolio/seo-showcase/visual-7-seo-reporting-dashboard.png",
    homeImage: "/images/portfolio/seo-showcase/card-portrait.png",
    summary:
      "A practical showcase of Aetibar's SEO capabilities—covering website audits, before-and-after on-page optimization, technical checks, local SEO, keyword research, and sample analytics reporting.",
  },
  {
    slug: "paid-advertising-creative-showcase",
    title: "Paid Advertising – Creative & Campaign Showcase",
    category: "Paid Advertising",
    image: "/images/portfolio/paid-ads-showcase/visual-1-main-showcase.png",
    homeImage: "/images/portfolio/paid-ads-showcase/card-portrait.png",
    summary:
      "A look at the advertising creatives and campaign experiences Aetibar can create to help businesses reach the right audience across Meta and Google placements.",
  },
  {
    slug: "social-media-marketing-showcase",
    title: "Social Media Marketing – Content & Brand Presence Showcase",
    category: "Social Media Marketing",
    image: "/images/portfolio/smm-showcase/visual-1-main-showcase.png",
    homeImage: "/images/portfolio/smm-showcase/card-portrait.png",
    summary:
      "A visual showcase demonstrating how Aetibar helps businesses build consistent social media presences through post design, multi-slide carousels, reel concepts, profile optimization, and monthly content calendars.",
  },
];
