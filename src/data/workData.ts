export type ProjectType =
  | "Production Build"
  | "Client Project"
  | "Internal Build"
  | "Product Exploration"
  | "Prototype"
  | "Technical Architecture"
  | "Design System"
  | "Example Project"
  | "Self-Initiated Concept Project"
  | "Self-Initiated Campaign Concept";

export type SolutionArea =
  | "Digital Presence"
  | "Customer & Lead Systems"
  | "Internal Business Tools"
  | "AI & Automation";

export type WorkCategory =
  | "Websites & E-commerce"
  | "Mobile Apps"
  | "AI Automation"
  | "SEO"
  | "Social Media Marketing"
  | "Paid Advertising";

export interface WorkProject {
  slug: string;
  title: string;
  clientType: string;
  projectType: ProjectType;
  solutionArea: SolutionArea;
  solutionAreaSlug: string;
  image: string;
  homeImage?: string;
  summary: string;
  timeline: string;
  primaryMetric: string;
  primaryMetricLabel: string;
  context: string;
  challenge: string[];
  approach: string[];
  solution: string[];
  technology: string[];
  outcome: string[];

  businessType?: string;
  industry?: string;
  primaryNeed?: string;
  aboutBusiness?: string;
  category?: WorkCategory;
  categorySlug?: string;
  analysis?: {
    situation: string;
    analysis: string;
    opportunity: string;
  };
  features?: Array<{
    title: string;
    desc: string;
  }>;
  workflowSteps?: Array<{
    step: string;
    title: string;
    desc: string;
  }>;
  beforeAfter?: Array<{
    before: string;
    after: string;
  }>;
  businessValues?: Array<{
    title: string;
    desc: string;
  }>;
  relatedService?: {
    title: string;
    href: string;
    description: string;
  };
}

export const workProjects: WorkProject[] = [
  // 1. ROYAL MARBLE INDUSTRIES
  {
    slug: "royal-marble-industries-website",
    title: "Royal Marble Industries",
    clientType: "Web Development — Self-Initiated Concept",
    projectType: "Self-Initiated Concept Project",
    solutionArea: "Digital Presence",
    solutionAreaSlug: "business-websites",
    category: "Websites & E-commerce",
    categorySlug: "websites-ecommerce",
    businessType: "Marble and Stone Manufacturing / B2B Export (Concept)",
    industry: "Natural Stone & Architecture Supply",
    primaryNeed:
      "Structured stone catalogue, manufacturing visibility, and B2B quotation enquiries",
    image: "/images/portfolio/royal-marble/desktop-collections.png",
    summary:
      "A business website designed to showcase marble and stone collections, present product details, and help potential buyers explore options and send quotation enquiries.",
    timeline: "Concept Prototype",
    primaryMetric: "Concept Build",
    primaryMetricLabel: "Project Format",
    context:
      "A self-initiated B2B concept website prototype designed to show how a natural stone and marble exporter can present material families, processing stages, architectural applications, and quotation intake cleanly online.",
    aboutBusiness:
      "Conceptual B2B stone manufacturing and export storefront aimed at architects, interior designers, commercial developers, and trade buyers.",
    challenge: [
      "B2B stone buyers need clear material categorization across marble, granite, onyx, quartz, travertine, and sandstone rather than unstructured PDFs.",
      "Architects and procurement teams evaluate finish options and application fit before requesting slab quotations.",
      "Manufacturing stages and quality checkpoints are often buried in dense text instead of scannable visual timelines.",
    ],
    approach: [
      "Structured a multi-category stone catalogue (/collections) with interactive filtering across eight material families.",
      "Built dedicated manufacturing (/manufacturing) and industry application sections illustrating processing sequence and project suitability.",
      "Connected each stone card directly to the quotation form (/contact?product=...) so selected materials pre-fill automatically.",
    ],
    features: [
      {
        title: "Product Catalogue",
        desc: "A filterable product catalogue organizing eight stone categories, including Italian Marble, Indian Marble, Granite, Onyx, and Quartz, helping buyers find relevant materials easily.",
      },
      {
        title: "Product Presentation",
        desc: "Stone imagery presented with origin information, available surface finishes, and recommended applications to help buyers evaluate materials.",
      },
      {
        title: "Manufacturing & Quality Sections",
        desc: "A visual timeline showing manufacturing stages, from quarry selection and cutting to resin treatment and polishing.",
      },
      {
        title: "Quotation Enquiry",
        desc: "A contact enquiry form with automatic material pre-selection through product-specific enquiry links, making it easier for buyers to enquire about selected materials.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Explore Collections",
        desc: "Buyer browses the homepage or filters the /collections catalogue by stone family.",
      },
      {
        step: "02",
        title: "Review Finishes & Use Cases",
        desc: "Inspects available finishes, suitability, and project application areas.",
      },
      {
        step: "03",
        title: "Check Process Transparency",
        desc: "Reviews the manufacturing stages and quality checkpoints on /manufacturing.",
      },
      {
        step: "04",
        title: "Request a Quotation",
        desc: "Clicks Request Quote on a stone card to open /contact with the material pre-selected.",
      },
    ],
    solution: [
      "B2B stone storefront with eight filterable material families on /collections.",
      "Process timeline (/manufacturing) and project applications (/projects) pages.",
      "Product-aware frontend quotation enquiry layout (/contact).",
    ],
    technology: [
      "React",
      "TanStack Router",
      "Tailwind CSS",
      "Framer Motion",
      "Lucide Icons",
      "Vite",
    ],
    outcome: [
      "Demonstrates a structured B2B manufacturing and product showcase architecture.",
      "Connects material discovery directly to quotation enquiry pre-selection.",
      "Serves as an interactive Web Development concept reference for industrial & export businesses.",
    ],
    relatedService: {
      title: "Web Development",
      href: "/services/web-development-company-in-udaipur",
      description:
        "Custom B2B websites and product catalogues built around your materials, buyers, and enquiry workflows.",
    },
  },

  // 2. AUREN LUXURY REAL ESTATE WEBSITE
  {
    slug: "auren-luxury-real-estate-website",
    title: "Auren – Luxury Real Estate Website",
    clientType: "Web Development — Self-Initiated Concept",
    projectType: "Self-Initiated Concept Project",
    solutionArea: "Digital Presence",
    solutionAreaSlug: "business-websites",
    category: "Websites & E-commerce",
    categorySlug: "websites-ecommerce",
    businessType: "Luxury Real Estate Platform (Concept)",
    industry: "Residential Real Estate",
    primaryNeed:
      "Refined property discovery, multi-criteria filtering, and enquiry capture",
    image: "/images/portfolio/auren/desktop-home.png",
    summary:
      "A luxury real estate website concept designed to help users explore premium properties, compare listings and enquire about residences through a refined browsing experience.",
    timeline: "Concept Prototype",
    primaryMetric: "Concept Build",
    primaryMetricLabel: "Project Format",
    context:
      "A self-initiated concept prototype branded as Auren – Private Residences, built to demonstrate how high-value property collections can be presented with quiet visual hierarchy, structured filtering, and an integrated shortlist enquiry flow.",
    aboutBusiness:
      "Self-initiated luxury real estate showcase concept designed around browsing villas, penthouses, estates, and chalets across international locations.",
    challenge: [
      "Many property listing websites feel cluttered with repetitive ads and dense tables, distracting visitors from architectural photography and key residence specifications.",
      "Prospective buyers need an intuitive way to filter residences by location, property type, budget range, and bedrooms without losing visual context.",
      "Shortlisting multiple properties before submitting a single enquiry is often unsupported on standard listing templates.",
    ],
    approach: [
      "Designed a minimal editorial browsing layout anchored by full-bleed property photography and a structured hero search bar.",
      "Implemented multi-criteria listing filters across location, property type, price range, and bedrooms on the catalog page.",
      "Added a dedicated selection bag and private enquiry form so visitors can shortlist residences and submit a consolidated request.",
    ],
    features: [
      {
        title: "Property Discovery",
        desc: "Hero search entry and curated featured residence cards displaying guide price, location, and core specifications.",
      },
      {
        title: "Listing Filters",
        desc: "Client-side filtering across location, property type, price range slider, bedrooms, and sorting across 30 sample listings.",
      },
      {
        title: "Property Detail Pages",
        desc: "Multi-photo gallery, architectural overview, amenities checklist, nearby highlights, and indicative mortgage estimator.",
      },
      {
        title: "Selection & Enquiry Workflow",
        desc: "Interactive shortlist selection (/cart) connected to a frontend demo enquiry form (/checkout).",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Search & Discovery",
        desc: "Visitor enters location, property type, or budget from the homepage search bar or browses featured residences.",
      },
      {
        step: "02",
        title: "Filter & Compare",
        desc: "Refines the 30-property catalog using location, type pills, price slider, and bedroom filters.",
      },
      {
        step: "03",
        title: "Inspect Residence Details",
        desc: "Reviews multi-image gallery, specifications, amenities, and indicative payment estimates on the detail page.",
      },
      {
        step: "04",
        title: "Shortlist & Enquire",
        desc: "Adds preferred residences to their selection and submits contact details through the demo enquiry form.",
      },
    ],
    solution: [
      "Editorial homepage with hero search and featured private residences grid.",
      "Dedicated /listings catalog with multi-criteria client-side filtering.",
      "Property detail pages (/properties/:id) paired with shortlist selection (/cart) and demo enquiry workflow (/checkout).",
    ],
    technology: [
      "React",
      "TanStack Router",
      "Tailwind CSS",
      "Motion",
      "Radix UI",
      "Lucide Icons",
      "Vite",
      "Vercel",
    ],
    outcome: [
      "Demonstrates a cohesive, responsive frontend architecture for luxury property discovery.",
      "Combines multi-criteria listing filters, rich property detail views, and shortlist enquiry capture in one flow.",
      "Serves as an interactive concept reference for Aetibar's custom Web Development capabilities.",
    ],
    relatedService: {
      title: "Web Development",
      href: "/services/web-development-company-in-udaipur",
      description:
        "Custom business websites and interactive web platforms designed around your services, customers, and business requirements.",
    },
  },

  // 3. PREMIUM COLLECTIONS – LUXURY E-COMMERCE STORE
  {
    slug: "premium-collections-ecommerce-website",
    title: "Premium Collections – Luxury E-commerce Store",
    clientType: "Web Development — Self-Initiated Concept",
    projectType: "Self-Initiated Concept Project",
    solutionArea: "Digital Presence",
    solutionAreaSlug: "business-websites",
    category: "Websites & E-commerce",
    categorySlug: "websites-ecommerce",
    businessType: "Luxury Retail & E-commerce Storefront (Concept)",
    industry: "Luxury Consumer Retail",
    primaryNeed:
      "Curated product discovery, category browsing, and frontend shopping cart experience",
    image: "/images/portfolio/premium-collections/desktop-featured.png",
    summary:
      "A luxury e-commerce storefront concept designed to present curated products through an elegant shopping experience, with organised product collections, featured products and a customer-friendly browsing interface.",
    timeline: "Concept Prototype",
    primaryMetric: "Concept Build",
    primaryMetricLabel: "Project Format",
    context:
      "A self-initiated e-commerce concept prototype exploring how a multi-category luxury retail storefront can structure editorial collections, featured picks, product cards, and a client-side shopping cart and checkout UI.",
    aboutBusiness:
      "Conceptual multi-category online retail storefront covering Watches, Jewelry, Accessories, Home & Lifestyle, and Collectibles.",
    challenge: [
      "Multi-category retail catalogs become overwhelming when products are not clearly segmented by category, popularity, and price.",
      "Shoppers evaluating premium items need clean product imagery, variant clarity, and concise specifications before adding items to a cart.",
      "Storefront navigation should connect category discovery directly to filtering, cart review, and checkout UI without friction.",
    ],
    approach: [
      "Organized the storefront into clear collection categories (Watches, Jewelry, Accessories, Home & Lifestyle, Collectibles) linking directly to filtered /products views.",
      "Structured dedicated Featured Products and Best Sellers sections with consistent product cards showing price, discount tags, and cart actions.",
      "Implemented client-side /products filtering, /products/[slug] detail views, /cart state management, and a frontend /checkout UI.",
    ],
    features: [
      {
        title: "Product Categories",
        desc: "Structured storefront categories across Watches, Jewelry, Accessories, Home & Lifestyle, and Collectibles.",
      },
      {
        title: "Featured Products & Best Sellers",
        desc: "Dedicated editorial merchandising sections highlighting selected and popular products with clear pricing.",
      },
      {
        title: "Product Cards & Detail Pages",
        desc: "Product imagery, ratings, discount labels, and individual /products/[slug] views with color and quantity controls.",
      },
      {
        title: "Frontend Shopping & Cart Flow",
        desc: "Client-side Add to Cart state, /cart order summary, and /checkout UI layout (without live payment or backend order processing).",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Browse Collections",
        desc: "Visitor explores the hero banner and jumps into a category such as Watches, Jewelry, or Accessories.",
      },
      {
        step: "02",
        title: "Filter & Compare Products",
        desc: "Uses /products filters across category, price, and rating or browses Featured Products and Best Sellers.",
      },
      {
        step: "03",
        title: "Inspect Product Details",
        desc: "Opens a product detail page to review images, description, color selection, and quantity.",
      },
      {
        step: "04",
        title: "Review Cart & Checkout UI",
        desc: "Adds items to the frontend cart (/cart) and proceeds to the /checkout form layout.",
      },
    ],
    solution: [
      "Multi-category luxury storefront homepage with collections, featured picks, best sellers, and newsletter UI.",
      "Interactive /products catalogue with Category, Price, Rating, and sort filters.",
      "Client-side /cart and /checkout UI flow built as a frontend concept demonstration.",
    ],
    technology: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Motion",
      "Lucide Icons",
      "Vercel",
    ],
    outcome: [
      "Demonstrates an organised, visual-first e-commerce storefront architecture.",
      "Unifies category merchandising, product filtering, detail pages, and frontend cart state.",
      "Serves as a Web Development concept reference for retail and D2C storefronts.",
    ],
    relatedService: {
      title: "Web Development",
      href: "/services/web-development-company-in-udaipur",
      description:
        "Custom e-commerce storefronts and business websites built around your catalog, customers, and business requirements.",
    },
  },

  // 4. IRONVAULT – FITNESS & NUTRITION PLATFORM (MOBILE CONCEPT)
  {
    slug: "ironvault-fitness-mobile-app-concept",
    title: "IRONVAULT – Fitness & Nutrition Platform",
    clientType: "Mobile App Development — Self-Initiated Concept",
    projectType: "Self-Initiated Concept Project",
    solutionArea: "Customer & Lead Systems",
    solutionAreaSlug: "customer-systems",
    category: "Mobile Apps",
    categorySlug: "mobile-apps",
    businessType: "Fitness & Performance Nutrition Storefront (Concept)",
    industry: "Fitness, Gym & Sports Nutrition",
    primaryNeed:
      "Mobile-friendly gym showcase, supplement discovery, and sample shopping flow",
    image: "/images/portfolio/ironvault/mobile-hero.png",
    summary:
      "A fitness and nutrition platform concept combining gym information, performance supplements and product discovery in a mobile-friendly shopping experience.",
    timeline: "Concept Prototype",
    primaryMetric: "Concept Build",
    primaryMetricLabel: "Project Format",
    context:
      "A self-initiated mobile experience concept presenting the responsive mobile screens of IRONVAULT (https://lift-and-leaf-market.lovable.app/) inside smartphone frames, showcasing gym information paired with sample supplement shopping.",
    aboutBusiness:
      "Conceptual fitness floor and performance supplement store covering Protein, Creatine, Pre-Workout, and Hydration categories.",
    challenge: [
      "Fitness and nutrition brands often split training floor information and supplement shopping across disconnected pages that feel crowded on smartphones.",
      "Mobile shoppers evaluating supplements need clear category filters, readable packaging cards, pricing, and quick bag actions without cluttered screens.",
      "Demonstrating gym philosophy and product browsing cleanly together requires strong hierarchy across narrow viewports.",
    ],
    approach: [
      "Captured the actual mobile-responsive views (390×844) of the IRONVAULT web prototype across /, /supplements, /supplements/whey-protein, /gym, /story, and /cart.",
      "Presented each core screen inside smartphone mockups highlighting homepage positioning, category filtering, product cards, gym pillars, and shopping bag flow.",
      "Kept all product samples, demo pricing, and fictional testimonials explicitly marked as concept demonstration content.",
    ],
    features: [
      {
        title: "Fitness-Focused Homepage",
        desc: "High-contrast hero with direct Explore The Gym and Shop Supplements entry points on mobile.",
      },
      {
        title: "Supplement Discovery",
        desc: "Category filter pills (All, Protein, Creatine, Pre-Workout, Hydration) alongside search and sort on /supplements.",
      },
      {
        title: "Product Presentation",
        desc: "Two-column mobile cards and product detail screens showing titles, variant details, sample ₹ pricing, and Add to Bag actions.",
      },
      {
        title: "Gym Information & Shopping Bag",
        desc: "Dedicated /gym and /story views paired with a mobile slide-out menu and interactive /cart demo bag summary.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Mobile Homepage Entry",
        desc: "Visitor opens IRONVAULT on mobile and chooses between Explore The Gym or Shop Supplements.",
      },
      {
        step: "02",
        title: "Browse Supplements",
        desc: "Filters supplements by goal or keyword search and inspects product cards on /supplements.",
      },
      {
        step: "03",
        title: "Review Product & Gym Info",
        desc: "Opens supplement detail views or explores /gym and /story sections.",
      },
      {
        step: "04",
        title: "Manage Demo Bag",
        desc: "Adds sample supplements via Add to Bag and reviews quantities inside /cart.",
      },
    ],
    solution: [
      "Genuine 390×844 mobile-responsive screens captured from the IRONVAULT prototype.",
      "Covers homepage hero, navigation drawer, supplement catalogue, product detail page, gym info, story, and shopping bag.",
      "Explicitly framed as a Mobile App Development concept based on responsive web screens.",
    ],
    technology: ["React", "Tailwind CSS", "Vite", "Space Grotesk", "Lovable"],
    outcome: [
      "Demonstrates a cohesive mobile-friendly fitness and supplement discovery flow using verified prototype captures.",
      "Highlights visual storytelling, nutrition merchandising, and gym positioning in one concept.",
      "Serves as a self-initiated Mobile App Development concept reference in Aetibar's portfolio.",
    ],
    relatedService: {
      title: "Mobile App Development",
      href: "/services/mobile-app-development-company-in-udaipur",
      description:
        "Custom mobile applications and mobile-first product experiences built around your customers and brand.",
    },
  },

  // 5. OAK & HAVEN – PAID ADVERTISING CAMPAIGN
  {
    slug: "oak-haven-paid-advertising-campaign",
    title: "Oak & Haven – Paid Advertising Campaign",
    clientType: "Paid Advertising — Self-Initiated Campaign Concept",
    projectType: "Self-Initiated Campaign Concept",
    solutionArea: "Customer & Lead Systems",
    solutionAreaSlug: "customer-systems",
    category: "Paid Advertising",
    categorySlug: "paid-advertising",
    businessType: "Premium Furniture & Home Decor Brand (Concept)",
    industry: "Luxury Furniture & Interior Living",
    primaryNeed:
      "Full-funnel awareness, search intent capture, and retargeting strategy",
    image: "/images/portfolio/oak-haven/oak-haven-cover.png",
    summary:
      "A conceptual advertising campaign combining Meta and Google Ads strategies to promote a premium furniture brand.",
    timeline: "Campaign Concept",
    primaryMetric: "₹50,000 / mo",
    primaryMetricLabel: "Proposed Media Plan",
    context:
      "A self-initiated Paid Advertising strategy concept created to showcase how Aetibar plans full-funnel Meta Ads (Feed, Story, Carousel, Retargeting) and Google Ads (Search, Shopping Concept, Remarketing) for a high-ticket furniture brand—without live spend or fabricated performance claims.",
    aboutBusiness:
      "Hypothetical architectural furniture & home decor brand specializing in handcrafted white oak dining tables, fluted American walnut credenzas, and sculptural bouclé seating.",
    challenge: [
      "Premium furniture carries longer consideration cycles where cold clicks rarely convert without repeated visual inspiration and transparent material proof.",
      "High-intent Google search queries need tight keyword selection and message-matched landing destinations rather than generic homepage traffic.",
      "Allocated monthly media budgets (₹50,000/month planning assumption) must balance discovery on Meta with active commercial intent capture on Google.",
    ],
    approach: [
      "Designed a 4-tier Meta Ads structure (Brand Awareness, Product Discovery Carousel, Website Traffic, 30-Day Retargeting) with custom furniture photography.",
      "Paired Google High-Intent Search, Shopping Feed concept, and Display Remarketing to capture active furniture purchase queries.",
      "Mapped the ad-to-landing-page conversion journey and a 9-metric KPI reporting simulation model strictly labeled as illustrative.",
    ],
    features: [
      {
        title: "Meta Ads Funnel & Creatives",
        desc: "Custom Feed, Story (9:16), Multi-Product Carousel, and Retargeting creatives aligned to living, dining, and storage collections.",
      },
      {
        title: "Google Search & Shopping Preview",
        desc: "Responsive Search Ad preview with sitelinks paired alongside Merchant feed Shopping and remarketing structure.",
      },
      {
        title: "₹50,000 Monthly Planning Split",
        desc: "Proposed 64% Meta (₹32,000) / 36% Google (₹18,000) distribution matching visual discovery with search intent.",
      },
      {
        title: "KPI Measurement Framework",
        desc: "Simulated reporting dashboard tracking Impressions, Reach, Clicks, CTR, CPC, CPM, Leads, Conversion Rate, and Cost Per Lead.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Ad Impression",
        desc: "Target homeowners discover Oak & Haven furniture through Meta Feed/Story or Google Search.",
      },
      {
        step: "02",
        title: "Ad Click",
        desc: "Interested visitors click curated creatives or high-intent query sitelinks.",
      },
      {
        step: "03",
        title: "Matched Landing Page",
        desc: "Traffic lands on the matching Dining, Living, or Credenza collection page.",
      },
      {
        step: "04",
        title: "Enquiry & Retargeting",
        desc: "Visitors submit studio/swatch enquiries or re-enter through 30-day retargeting ads.",
      },
    ],
    solution: [
      "Meta Ads Manager and Google Ads campaign blueprint dashboards with clearly marked simulated benchmarks.",
      "Custom photographic ad creatives across Feed, Story, Carousel, Search, and Retargeting placements.",
      "End-to-end audience segmentation, ₹50,000 budget planning, and KPI reporting dashboard.",
    ],
    technology: [
      "Meta Ads Manager",
      "Google Ads",
      "Search & Shopping",
      "GA4 & UTM Tracking",
      "Campaign Creative Suite",
    ],
    outcome: [
      "Demonstrates Aetibar's structured approach to multi-channel paid acquisition without claiming real client ad spend or fabricated ROAS.",
      "Connects audience targeting, high-craft creatives, landing-page message match, and transparent measurement.",
      "Serves as the Paid Advertising concept reference in Aetibar's portfolio.",
    ],
    relatedService: {
      title: "Paid Advertising",
      href: "/services/performance-marketing-company-in-udaipur",
      description:
        "Data-driven Meta Ads and Google Search campaigns designed around audience intent, creatives, and measurable leads.",
    },
  },

  // 6. PAID ADVERTISING – CREATIVE & CAMPAIGN SHOWCASE
  {
    slug: "paid-advertising-creative-showcase",
    title: "Paid Advertising – Creative & Campaign Showcase",
    clientType: "Paid Advertising — Self-Initiated Concept",
    projectType: "Self-Initiated Concept Project",
    solutionArea: "Customer & Lead Systems",
    solutionAreaSlug: "customer-systems",
    category: "Paid Advertising",
    categorySlug: "paid-advertising",
    businessType: "Multi-Industry Advertising Creative Showcase (Concept)",
    industry: "E-Commerce, Real Estate, Education & Local Business",
    primaryNeed:
      "Visual ad creative concepts, placement adaptations, and campaign execution showcase",
    image: "/images/portfolio/paid-ads-showcase/visual-1-main-showcase.png",
    homeImage: "/images/portfolio/paid-ads-showcase/card-portrait.png",
    summary:
      "A look at the advertising creatives and campaign experiences Aetibar can create to help businesses reach the right audience across Meta and Google placements.",
    timeline: "Creative Concept Showcase",
    primaryMetric: "Concept Suite",
    primaryMetricLabel: "Project Format",
    context:
      "A self-initiated creative portfolio project showcasing the breadth of sample advertisement creatives, platform formats (Feed, Story/Reels, Carousel, Search, Display), and campaign angles Aetibar can design for businesses across E-commerce, Real Estate, Education, and Local Services.",
    aboutBusiness:
      "Multi-sector concept creative showcase featuring fictional brands across consumer products, residential property, design education, hospitality, boutique Pilates studios, and seasonal gifting.",
    challenge: [
      "Businesses considering Paid Advertising want to see concrete examples of how their ads would look across different platforms rather than reading abstract promises.",
      "Single-style poster templates fail across varied sectors—e-commerce needs product clarity, real estate needs lead forms, education needs clear syllabus value, and local venues need radius-relevant offers.",
      "A single campaign needs multiple creative variations (product-focused, offer-led, lifestyle, and retargeting) adapted to each placement ratio.",
    ],
    approach: [
      "Produced bespoke concept creatives across four industry verticals using dedicated category photography with zero reused stock across unrelated ads.",
      "Demonstrated how one unified concept adapts across Instagram/Facebook Feed, Stories & Reels, Carousel, Google Search, and Google Display formats.",
      "Showcased four distinct creative testing variations for a single offer alongside Aetibar's 5-stage workflow and end-to-end execution scope.",
    ],
    features: [
      {
        title: "E-Commerce, Real Estate, Education & Local Creatives",
        desc: "Sector-specific sample advertisements built with custom typography, visual hierarchy, and targeted CTAs.",
      },
      {
        title: "Cross-Platform Placement Formats",
        desc: "Side-by-side Feed, 9:16 Story/Reels, Facebook Carousel, Google Search, and Google Display previews.",
      },
      {
        title: "Multi-Angle Creative Variations",
        desc: "Product-focused, Discount-focused, Lifestyle, and Retargeting creative examples tailored to one product.",
      },
      {
        title: "End-to-End Campaign Scope",
        desc: "Covers Creative Design, Campaign Setup, Audience Targeting, Meta & Google Management, Retargeting, Optimization, and Reporting.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Offer & Goal Alignment",
        desc: "Define target product or service, audience focus, and conversion objective.",
      },
      {
        step: "02",
        title: "Creative & Copy Design",
        desc: "Develop bespoke visuals, headlines, and multiple creative variations.",
      },
      {
        step: "03",
        title: "Placement Formatting",
        desc: "Adapt assets cleanly for Feed, Stories/Reels, Carousel, Search, and Display specs.",
      },
      {
        step: "04",
        title: "Launch & Optimization",
        desc: "Configure targeting, retargeting pools, ongoing testing, and reporting.",
      },
    ],
    solution: [
      "Multi-industry concept ad creative showcase across 7 cohesive light-themed editorial visuals.",
      "Placement-specific mockups without fabricating ad account performance or client results.",
      "Concise overview of Aetibar's Paid Advertising creative and campaign execution workflow.",
    ],
    technology: [
      "Meta Ad Formats",
      "Google Search & Display",
      "Creative Direction",
      "Copy & Offer Strategy",
      "Retargeting Architecture",
    ],
    outcome: [
      "Gives prospective businesses an immediate visual preview of Aetibar's ad creative craft across industries.",
      "Clarifies platform adaptations and creative testing variations alongside Oak & Haven's strategy deep dive.",
      "Strictly framed as a self-initiated concept portfolio without fabricated metrics.",
    ],
    relatedService: {
      title: "Paid Advertising",
      href: "/services/performance-marketing-company-in-udaipur",
      description:
        "Custom ad creatives, Meta & Google campaign setup, retargeting, and performance reporting built for your business.",
    },
  },

  // 7. SEO – SEARCH VISIBILITY & OPTIMIZATION SHOWCASE
  {
    slug: "seo-search-visibility-showcase",
    title: "SEO – Search Visibility & Optimization Showcase",
    clientType: "SEO — Self-Initiated Concept",
    projectType: "Self-Initiated Concept Project",
    solutionArea: "Digital Presence",
    solutionAreaSlug: "business-websites",
    category: "SEO",
    categorySlug: "seo",
    businessType: "Multi-Deliverable Search Optimization Showcase (Concept)",
    industry: "Search Engine Optimization & Technical Architecture",
    primaryNeed:
      "Structured website audits, on-page/technical optimization, keyword mapping, local SEO & reporting",
    image:
      "/images/portfolio/seo-showcase/visual-7-seo-reporting-dashboard.png",
    homeImage: "/images/portfolio/seo-showcase/card-portrait.png",
    summary:
      "A practical showcase of Aetibar's SEO capabilities—covering website audits, before-and-after on-page optimization, technical checks, local SEO, keyword research, and sample analytics reporting.",
    timeline: "SEO Deliverables Concept",
    primaryMetric: "Concept Suite",
    primaryMetricLabel: "Project Format",
    context:
      "A self-initiated concept showcase illustrating the real types of SEO work Aetibar delivers to improve website structure, search visibility, content relevance, and technical health without claiming fabricated client rankings or live analytics.",
    aboutBusiness:
      "Educational SEO capabilities portfolio using fictional demo domains and clearly labeled illustrative sample data.",
    challenge: [
      "Business owners considering SEO often hear vague promises instead of seeing what an audit, page rewrite, or technical fix actually looks like.",
      "Effective search visibility requires coordinating technical indexing, on-page structure, local business signals, and intent-led content together.",
      "Monthly reporting should make organic clicks, impressions, indexed coverage, and landing-page goals easy to read without jargon.",
    ],
    approach: [
      "Created visual deliverable mockups covering Website SEO Audits, On-Page before-and-after rewrites, Technical SEO diagnostics, and Local Google Business Profile setup.",
      "Mapped sample keyword research clusters by commercial, comparison, and informational intent paired with content restructure comparisons.",
      "Designed a light-themed SEO & Search Analytics reporting dashboard clearly marked as illustrative sample data alongside a 7-step execution workflow.",
    ],
    features: [
      {
        title: "Website & Technical SEO Audits",
        desc: "Prioritized inspection across metadata, headings, broken links, XML sitemaps, canonicals, Core Web Vitals, and schema markup.",
      },
      {
        title: "On-Page & Content Optimization",
        desc: "Practical before-and-after rewrites aligning page titles, headings, internal links, and copy with real search intent.",
      },
      {
        title: "Local SEO & Keyword Strategy",
        desc: "Sample Google Business Profile optimization, NAP citation consistency, and intent-grouped keyword roadmaps.",
      },
      {
        title: "Transparent Reporting Mockups",
        desc: "Monthly visibility templates tracking clicks, impressions, indexed pages, and priority landing URLs.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Website & Technical Audit",
        desc: "Diagnose metadata, headings, broken links, indexing rules, and Core Web Vitals.",
      },
      {
        step: "02",
        title: "Keyword & Strategy Mapping",
        desc: "Assign commercial and informational queries cleanly to dedicated site URLs.",
      },
      {
        step: "03",
        title: "On-Page, Technical & Content Fixes",
        desc: "Implement clean H1-H3 structure, canonical tags, schema, and intent-matched copy.",
      },
      {
        step: "04",
        title: "Monitoring & Monthly Reporting",
        desc: "Track indexed coverage, search visibility, and priority page engagement over time.",
      },
    ],
    solution: [
      "Complete visual walkthrough of Aetibar's 8 core SEO deliverables and 7-stage execution process.",
      "Clearly labeled concept examples with zero fabricated rankings or live analytics claims.",
      "Owner-friendly SEO and search analytics dashboard mockup explaining key reporting metrics.",
    ],
    technology: [
      "Technical SEO & Schema",
      "On-Page Optimization",
      "Local Business Profiles",
      "Keyword Intent Mapping",
      "Search Visibility Reporting",
    ],
    outcome: [
      "Gives prospective businesses concrete visibility into Aetibar's exact SEO audits, page optimizations, and reporting structure.",
      "Establishes transparent expectations without unrealistic ranking guarantees.",
      "Completes the SEO category showcase inside Aetibar's portfolio.",
    ],
    relatedService: {
      title: "SEO Services",
      href: "/services/seo-service-in-udaipur",
      description:
        "Structured website SEO audits, technical fixes, local search visibility, and intent-led content optimization.",
    },
  },

  // 8. SOCIAL MEDIA MARKETING – CONTENT & BRAND PRESENCE SHOWCASE
  {
    slug: "social-media-marketing-showcase",
    title: "Social Media Marketing – Content & Brand Presence Showcase",
    clientType: "Social Media Marketing — Self-Initiated Concept",
    projectType: "Self-Initiated Concept Project",
    solutionArea: "Customer & Lead Systems",
    solutionAreaSlug: "customer-systems",
    category: "Social Media Marketing",
    categorySlug: "social-media-marketing",
    businessType:
      "Multi-Industry Social Content & Page Presence Showcase (Concept)",
    industry: "Skincare, Architecture, Hospitality, Real Estate & Fitness",
    primaryNeed:
      "Cohesive social feeds, multi-slide carousels, reel storyboards, profile optimization & content calendars",
    image: "/images/portfolio/smm-showcase/visual-1-main-showcase.png",
    homeImage: "/images/portfolio/smm-showcase/card-portrait.png",
    summary:
      "A visual showcase demonstrating how Aetibar helps businesses build consistent social media presences through post design, multi-slide carousels, reel concepts, profile optimization, and monthly content calendars.",
    timeline: "Creative Content Concept",
    primaryMetric: "Concept Suite",
    primaryMetricLabel: "Project Format",
    context:
      "A self-initiated concept portfolio project showcasing the breadth of Instagram and Facebook post creatives, educational swipe carousels, 9:16 Reel storyboards, profile makeovers, and monthly publishing calendars Aetibar creates for different business categories.",
    aboutBusiness:
      "Multi-sector concept showcase featuring fictional businesses across skincare, spatial advisory, artisan baking, furniture craft, real estate, acoustic hardware, and boutique fitness.",
    challenge: [
      "Businesses often post disconnected visuals across random promotions without unified typography, color discipline, or repeatable content pillars.",
      "Single-template graphics fail across varied industries—D2C products, advisory firms, hospitality, and real estate each demand distinct tone and structure.",
      "Profiles frequently miss clear bio positioning, actionable CTA links, structured Highlight covers, and balanced format planning across weeks.",
    ],
    approach: [
      "Designed category-authentic post formats across 7 distinct goals (product promo, education, craft story, Facebook service highlight, FAQ, bundle offer, and festival gifting).",
      "Created complete 4-slide Instagram carousel narratives, 9:16 Reel cover/storyboard concepts, and a side-by-side Instagram profile before-and-after makeover.",
      "Mapped a balanced 4-week content calendar and a single-brand visual consistency guide paired with Aetibar's 6-stage social workflow.",
    ],
    features: [
      {
        title: "Feed Posts & Multi-Slide Carousels",
        desc: "Custom-designed Instagram and Facebook creatives plus complete 4-slide educational and problem-solution swipe carousels.",
      },
      {
        title: "9:16 Reel Covers & Storyboards",
        desc: "Opening hooks, cover typography, and timed shot beats planned across product, studio craft, service explainer, and cafe themes.",
      },
      {
        title: "Profile Optimization & Content Calendar",
        desc: "Before-and-after bio/highlight/grid structure paired with a 4-week multi-format publishing schedule.",
      },
      {
        title: "Brand Consistency & Ongoing Management",
        desc: "Typography, palette rules, campaign collections, and consistent weekly page execution tailored per business.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Business & Audience Understanding",
        desc: "Align visual identity and messaging tone around how real buyers browse social feeds.",
      },
      {
        step: "02",
        title: "Content Strategy & Calendar",
        desc: "Establish repeatable pillars and balance posts, carousels, reels, and stories each month.",
      },
      {
        step: "03",
        title: "Creative Design & Production",
        desc: "Craft bespoke post visuals, multi-slide carousels, and short-form reel storyboards.",
      },
      {
        step: "04",
        title: "Publishing & Monitoring",
        desc: "Maintain cohesive feed quality, refine creative angles, and support ongoing management.",
      },
    ],
    solution: [
      "9 bespoke showcase visuals demonstrating post variety, complete carousels, reel concepts, profile redesign, calendar planning, and brand rules.",
      "Category-appropriate color palettes across every fictional brand with zero fabricated likes or growth figures.",
      "Clear walkthrough of Aetibar's 9 social media service capabilities and 6-step process.",
    ],
    technology: [
      "Instagram Feed & Carousels",
      "9:16 Reels Storyboards",
      "Profile Bio & Grid UX",
      "Monthly Content Calendars",
      "Multi-Format Brand Systems",
    ],
    outcome: [
      "Gives prospective businesses clear visual proof of Aetibar's social creative quality and planning rigor.",
      "Separates distinct industry aesthetics instead of forcing one repetitive agency template.",
      "Completes the Social Media Marketing category inside Aetibar's portfolio.",
    ],
    relatedService: {
      title: "Social Media Marketing",
      href: "/services/social-media-marketing-service-in-udaipur",
      description:
        "Consistent social media strategy, custom creatives, reels planning, profile optimization, and monthly content calendars.",
    },
  },

  // 9. SOCIAL MEDIA MANAGEMENT – MONTHLY BRAND CAMPAIGN
  {
    slug: "social-media-management-monthly-campaign",
    title: "Social Media Management – Monthly Brand Campaign",
    clientType: "Social Media Management — Self-Initiated Concept",
    projectType: "Self-Initiated Concept Project",
    solutionArea: "Customer & Lead Systems",
    solutionAreaSlug: "customer-systems",
    category: "Social Media Marketing",
    categorySlug: "social-media-marketing",
    businessType:
      "Artisan Cafe & Bakery Monthly Retainer Concept (Fictional Brand)",
    industry: "Specialty Hospitality & Artisan Bakehouse",
    primaryNeed:
      "End-to-end 30-day calendar planning, feed/story/reel production, community replies & monthly reporting",
    image: "/images/portfolio/smm-monthly/visual-04-coordinated-feed-grid.png",
    summary:
      "A complete one-month Instagram management concept for fictional bakery Malt & Crumb Bakehouse—showing 30-day content planning, coordinated feeds, story sequences, reels scripts, inbox replies, and monthly reporting.",
    timeline: "30-Day Retainer Concept",
    primaryMetric: "Concept Campaign",
    primaryMetricLabel: "Project Format",
    context:
      "A self-initiated concept project demonstrating how Aetibar manages a business's ongoing monthly social presence from strategy, 30-day calendar preparation, creative design, and scheduled publishing to comment moderation and reporting.",
    aboutBusiness:
      "Fictional specialty sourdough bakery and pour-over cafe (Malt & Crumb Bakehouse) styled with its own warm roasted-espresso, terracotta crust, wheat gold, and oat cream visual system.",
    challenge: [
      "Hospitality brands need far more than isolated one-off graphics—they need cohesive month-long storytelling balancing daily menu items, seasonal launches, atmosphere, and regular table prompts.",
      "Without a documented 30-day plan and approval cycle, posting becomes irregular and customer DM questions around opening hours or pre-orders go unanswered.",
      "Monthly reports should translate reach, impressions, saves, and profile visits into clear editorial decisions for next month.",
    ],
    approach: [
      "Created an independent visual identity and voice guide for Malt & Crumb Bakehouse paired with a tightened Instagram profile foundation.",
      "Planned a 30-day publishing calendar spanning product highlights, menu drops, BTS craft, courtyard atmosphere, educational carousels, polls, and weekday pairing offers.",
      "Paired a 9-tile coordinated feed grid, 5-screen Story sequences, 3 Reel script storyboards, sample community DM/comment replies, and an illustrative monthly review.",
    ],
    features: [
      {
        title: "30-Day Multi-Format Calendar",
        desc: "Distinguishes planned schedule items across Feed, Carousels, Stories, and Reels with creative direction per post.",
      },
      {
        title: "Coordinated Feed, Stories & Reels",
        desc: "Balanced 9-post visual grid, interactive Story polls and Q&A chains, and 3 pre-production Reel scripts.",
      },
      {
        title: "Community & Inbox Moderation",
        desc: "Mock customer enquiry replies handling sourdough pre-orders, morning opening hours, allergens, and guest compliments.",
      },
      {
        title: "7-Step Retainer Workflow & Reporting",
        desc: "Monthly planning through approval, publishing, community care, and illustrative visibility reporting.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Planning & 30-Day Calendar",
        desc: "Align monthly menu highlights, seasonal events, and creative themes prior to production.",
      },
      {
        step: "02",
        title: "Design, Storyboards & Approval",
        desc: "Produce cohesive feed creatives, Story sequences, and Reel plans for client review.",
      },
      {
        step: "03",
        title: "Scheduling & Community Care",
        desc: "Publish on schedule and handle routine menu, hours, and booking enquiries in comments and DMs.",
      },
      {
        step: "04",
        title: "Monthly Performance Review",
        desc: "Summarize visibility, interactions, and top-performing topics cleanly with honest metrics.",
      },
    ],
    solution: [
      "Ten cohesive visual deliverables spanning brand identity, profile setup, 30-day calendar, grid, Stories, Reels, inbox moderation, and monthly report.",
      "Clearly labels all counts, package cadences, and reporting metrics as illustrative concept demonstrations.",
      "Demonstrates ongoing end-to-end social management alongside Aetibar's Creative & Brand Presence showcase.",
    ],
    technology: [
      "30-Day Content Calendar",
      "Instagram Feed & Stories",
      "Reels Storyboarding",
      "Community Moderation",
      "Monthly Reporting Mockups",
    ],
    outcome: [
      "Shows prospective business owners exactly how Aetibar runs recurring monthly social media management.",
      "Separates day-to-day campaign operations cleanly from design-only portfolios.",
      "Expands the Social Media Marketing category alongside the existing showcase without modifying homepage cards.",
    ],
    relatedService: {
      title: "Social Media Marketing",
      href: "/services/social-media-marketing-service-in-udaipur",
      description:
        "Full-service monthly social media planning, content calendars, reels storyboarding, community support, and reporting.",
    },
  },

  // 10. AI LEAD MANAGEMENT & FOLLOW-UP AUTOMATION
  {
    slug: "ai-lead-management-automation",
    title: "AI Lead Management & Follow-Up Automation",
    clientType: "AI Automation — Self-Initiated Concept",
    projectType: "Self-Initiated Concept Project",
    solutionArea: "AI & Automation",
    solutionAreaSlug: "ai-automation",
    category: "AI Automation",
    categorySlug: "ai-automation",
    businessType:
      "Service-Business Intake, Triage & Follow-Up System (Concept)",
    industry: "Agencies, Real Estate, Clinics & Advisory Firms",
    primaryNeed:
      "Automated lead capture, AI enquiry parsing, follow-up draft preparation, reminders & central dashboard",
    image: "/images/portfolio/ai-lead-automation/visual-1-main-dashboard.png",
    homeImage: "/images/portfolio/ai-lead-automation/card-portrait.png",
    summary:
      "An interactive SaaS workflow concept demonstrating how Aetibar helps service businesses capture enquiries, extract requirements with AI, organize leads, prepare follow-up drafts, and surface priority notifications.",
    timeline: "Interactive SaaS Concept",
    primaryMetric: "Concept System",
    primaryMetricLabel: "Project Format",
    context:
      "A self-initiated concept project demonstrating practical business workflow automation—connecting website enquiry capture, simulated AI requirement parsing, central pipeline filtering, follow-up draft sequencing, and owner notifications without claiming real integrations or sales numbers.",
    aboutBusiness:
      "Designed for service-based teams such as agencies, real estate firms, dental/medical clinics, and consultants managing incoming multi-channel enquiries.",
    challenge: [
      "Service teams often track enquiries across disconnected contact forms, spreadsheets, and email threads where requirements get skimmed too quickly.",
      "Delayed acknowledgements or forgotten 48-hour follow-ups cause warm prospects to move on before a consultation is even scheduled.",
      "Unstructured enquiry paragraphs take manual reading time before staff can prioritize high-urgency requests.",
    ],
    approach: [
      "Built an interactive prototype SaaS dashboard featuring pipeline KPIs, filterable lead queues, and live status controls.",
      "Demonstrated AI enquiry parsing using predefined examples separating verified customer input from simulated AI-suggested summaries and actions.",
      "Mapped a transparent 8-stage workflow diagram and simulated 4-step follow-up draft templates alongside a live prototype Notification Center.",
    ],
    features: [
      {
        title: "Central Lead Dashboard & Filtering",
        desc: "Live KPI overview plus filter controls across Status, Priority, Service Category, and clickable lead inspectors.",
      },
      {
        title: "AI Enquiry Parsing & Categorization",
        desc: "Clearly separates verified form inputs from simulated AI-detected intent, service tags, urgency, and suggested actions.",
      },
      {
        title: "Contextual Follow-Up Draft Sequences",
        desc: "Shows Initial Acknowledgement, 48h No-Response Check-In, Details Request, and Consultation Reminder templates.",
      },
      {
        title: "Notification Center & 8-Step Pipeline",
        desc: "Visualizes new lead alerts, high-priority flags, status change logs, and non-technical system workflow steps.",
      },
    ],
    workflowSteps: [
      {
        step: "01",
        title: "Enquiry Capture & AI Analysis",
        desc: "Capture raw form details, parse customer intent, and assign service & urgency categories.",
      },
      {
        step: "02",
        title: "Database Storage & Notification",
        desc: "Store full enquiry details cleanly and alert the team immediately on high-priority requests.",
      },
      {
        step: "03",
        title: "Follow-Up Draft Preparation",
        desc: "Generate context-specific acknowledgements and detail requests tailored to the enquiry.",
      },
      {
        step: "04",
        title: "Reminder & Status Tracking",
        desc: "Schedule 48-hour no-response reminders and update pipeline status inside one workspace.",
      },
    ],
    solution: [
      "Working interactive React SaaS prototype using mock data with zero fake external WhatsApp, Gmail, or AI API claims.",
      "Visual system workflow diagram explaining end-to-end lead handling clearly for non-technical owners.",
      "Transparent separation of functional UI state vs simulated AI/messaging outputs.",
    ],
    technology: [
      "Next.js Interactive Prototype",
      "Workflow Automation Architecture",
      "AI Enquiry Triage",
      "Follow-Up Scheduling Logic",
      "Centralized Lead Pipeline",
    ],
    outcome: [
      "Gives service businesses an interactive hands-on view of how Aetibar designs practical AI workflow systems.",
      "Fulfills the AI Automation category showcase cleanly inside Aetibar's portfolio.",
      "Maintains strict honesty with fictional leads and zero fabricated client hours or conversion rates.",
    ],
    relatedService: {
      title: "AI & Workflow Automation",
      href: "/services/ai-automation-company-in-udaipur",
      description:
        "Custom intake workflows, CRM syncing, enquiry categorization, and automated follow-up systems built around your tools.",
    },
  },
];

export const getAllWorkProjects = () => workProjects;

export const getWorkProjectBySlug = (slug: string) =>
  workProjects.find((p) => p.slug === slug);

export const getWorkProjectsByArea = (areaSlug: string) =>
  workProjects.filter((p) => p.solutionAreaSlug === areaSlug);

export const getWorkProjectsByCategory = (category: string) =>
  workProjects.filter(
    (p) => p.category === category || p.categorySlug === category,
  );
