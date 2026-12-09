export interface ManufacturingIndustryCategory {
  id: string;
  title: string;
  items: string[];
  image: string;
  imageAlt: string;
}

export interface ManufacturingChallenge {
  num: string;
  title: string;
  desc: string;
  iconKey:
    | "visibility"
    | "catalogue"
    | "capabilities"
    | "traditional"
    | "brand"
    | "markets";
}

export interface ManufacturingSolution {
  num: string;
  title: string;
  desc: string;
  href: string;
  linkLabel: string;
  iconKey: "web" | "seo" | "social" | "ads" | "design" | "automation";
}

export interface ManufacturingWebsiteFeature {
  title: string;
  desc: string;
  tabId: "overview" | "catalogue" | "capabilities" | "enquiry";
}

export interface ManufacturingWebsiteTab {
  id: "overview" | "catalogue" | "capabilities" | "enquiry";
  tabLabel: string;
  title: string;
  desc: string;
}

export interface SampleManufacturingProduct {
  name: string;
  category:
    | "Metal & Engineering"
    | "Building Materials"
    | "Furniture & Interiors"
    | "Packaging & Containers"
    | "Electrical Products";
  sku: string;
  variations: string;
  specs: string;
  applications: string;
  image: string;
}

export interface ManufacturingProcessStep {
  num: string;
  title: string;
  desc: string;
}

export interface ManufacturingFaq {
  q: string;
  a: string;
}

export const manufacturingBusinessTypes = [
  "Small-scale manufacturers",
  "Large manufacturing companies",
  "Industrial suppliers",
  "B2B manufacturers",
  "Factories & production units",
  "Product manufacturers",
];

export const manufacturingIndustryCategories: ManufacturingIndustryCategory[] = [
  {
    id: "metal-engineering",
    title: "Metal & Engineering Manufacturing",
    items: [
      "Metal fabrication",
      "Industrial components",
      "Machinery and equipment",
      "Engineering products",
      "Metal processing businesses",
    ],
    image: "/images/industries/manufacturing/mfg-metal-engineering.jpg",
    imageAlt:
      "Precision CNC-machined steel gears and industrial metal components on a workshop bench",
  },
  {
    id: "building-materials",
    title: "Building Materials & Construction Products",
    items: [
      "Marble and stone manufacturers",
      "Tiles and ceramics",
      "Cement and concrete products",
      "Glass manufacturers",
      "Doors, windows, and architectural materials",
    ],
    image: "/images/industries/manufacturing/mfg-building-materials.jpg",
    imageAlt:
      "Polished marble slabs, ceramic tiles, and architectural building materials displayed in daylight",
  },
  {
    id: "furniture-interior",
    title: "Furniture & Interior Manufacturing",
    items: [
      "Furniture manufacturers",
      "Modular furniture",
      "Wooden products",
      "Interior fittings",
      "Home furnishing products",
    ],
    image: "/images/industries/manufacturing/mfg-furniture-interior.jpg",
    imageAlt:
      "Solid wood furniture craftsmanship and modular joinery in a clean manufacturing studio",
  },
  {
    id: "textile-garment",
    title: "Textile & Garment Manufacturing",
    items: [
      "Textile mills",
      "Garment manufacturers",
      "Fabric manufacturers",
      "Apparel and clothing production",
      "Textile processing businesses",
    ],
    image: "/images/industries/manufacturing/mfg-textile-garment.jpg",
    imageAlt:
      "Woven cotton and linen fabric rolls prepared for garment and textile production",
  },
  {
    id: "electrical-electronics",
    title: "Electrical & Electronics Manufacturing",
    items: [
      "Electrical equipment",
      "Electronic components",
      "Industrial control products",
      "Lighting products",
      "Electrical panels and accessories",
    ],
    image: "/images/industries/manufacturing/mfg-electrical-electronics.jpg",
    imageAlt:
      "Printed circuit boards, industrial electrical panels, and modern lighting assemblies",
  },
  {
    id: "plastic-packaging-chemical",
    title: "Plastic, Packaging & Chemical Products",
    items: [
      "Plastic product manufacturers",
      "Packaging manufacturers",
      "Industrial containers",
      "Paper and packaging products",
      "Chemical product manufacturers",
    ],
    image: "/images/industries/manufacturing/mfg-plastic-packaging.jpg",
    imageAlt:
      "Molded industrial containers, corrugated packaging boxes, and commercial bottles",
  },
  {
    id: "food-beverage",
    title: "Food & Beverage Manufacturing",
    items: [
      "Food processing companies",
      "Packaged food manufacturers",
      "Beverage manufacturers",
      "Food product brands",
      "Commercial food production businesses",
    ],
    image: "/images/industries/manufacturing/mfg-food-beverage.jpg",
    imageAlt:
      "Stainless steel food and beverage bottling and packaging line in a clean production facility",
  },
  {
    id: "automotive-industrial",
    title: "Automotive & Industrial Products",
    items: [
      "Automotive components",
      "Spare parts manufacturers",
      "Industrial tools",
      "Hardware products",
      "Industrial supplies",
    ],
    image: "/images/industries/manufacturing/mfg-automotive-industrial.jpg",
    imageAlt:
      "Precision automotive bearings, industrial fasteners, tools, and mechanical spare parts",
  },
  {
    id: "other-manufacturers",
    title: "Other Product Manufacturers",
    items: [
      "Handicrafts",
      "Jewellery manufacturing",
      "Consumer goods",
      "Agricultural equipment",
      "Custom and specialised products",
    ],
    image: "/images/industries/manufacturing/mfg-other-products.jpg",
    imageAlt:
      "Small-batch handcrafted brassware, consumer goods, and custom-manufactured products",
  },
];

export const manufacturingChallenges: ManufacturingChallenge[] = [
  {
    num: "01",
    title: "Limited Digital Visibility",
    desc: "Potential buyers may not easily discover the company when searching for specific products, manufacturers, or industrial suppliers.",
    iconKey: "visibility",
  },
  {
    num: "02",
    title: "Product Information Is Difficult to Access",
    desc: "Without a well-organised online catalogue, visitors may struggle to understand available products, specifications, applications, and variations.",
    iconKey: "catalogue",
  },
  {
    num: "03",
    title: "Manufacturing Capabilities Are Not Properly Presented",
    desc: "A company's machinery, production capabilities, facilities, product range, and processes may not be clearly communicated online.",
    iconKey: "capabilities",
  },
  {
    num: "04",
    title: "Dependence on Traditional Enquiries",
    desc: "Businesses may rely heavily on existing networks, referrals, or offline connections to reach new buyers.",
    iconKey: "traditional",
  },
  {
    num: "05",
    title: "Weak Digital Brand Presence",
    desc: "An outdated website or inconsistent online presence may make it difficult for potential buyers to evaluate the company.",
    iconKey: "brand",
  },
  {
    num: "06",
    title: "Difficulty Reaching New Markets",
    desc: "Manufacturers looking to expand their reach may need better product presentation, search visibility, and digital communication.",
    iconKey: "markets",
  },
];

export const manufacturingSolutions: ManufacturingSolution[] = [
  {
    num: "01",
    title: "Website Development",
    desc: "Build a professional manufacturing website that communicates your company profile, products, capabilities, industries served, and enquiry options.",
    href: "/services/web-development-company-in-udaipur",
    linkLabel: "Explore Web Development",
    iconKey: "web",
  },
  {
    num: "02",
    title: "Search Engine Optimisation (SEO)",
    desc: "Improve the visibility of your website for relevant product searches, manufacturing-related keywords, and industry-specific search terms.",
    href: "/services/seo-service-in-udaipur",
    linkLabel: "Explore SEO Services",
    iconKey: "seo",
  },
  {
    num: "03",
    title: "Social Media Marketing",
    desc: "Present your products, manufacturing capabilities, company updates, and business activities through consistent social media content.",
    href: "/services/social-media-marketing-service-in-udaipur",
    linkLabel: "Explore Social Media Marketing",
    iconKey: "social",
  },
  {
    num: "04",
    title: "Paid Advertising",
    desc: "Promote selected products, industrial solutions, and business offerings to relevant audiences through digital advertising.",
    href: "/services/performance-marketing-company-in-udaipur",
    linkLabel: "Explore Paid Advertising",
    iconKey: "ads",
  },
  {
    num: "05",
    title: "Graphic Design & Brand Communication",
    desc: "Create professional product brochures, catalogues, promotional creatives, company presentations, and digital marketing materials.",
    href: "/services/social-media-marketing-service-in-udaipur",
    linkLabel: "Explore Brand & Creative Support",
    iconKey: "design",
  },
  {
    num: "06",
    title: "AI Automation",
    desc: "Explore practical automation for handling repetitive enquiries, routing business enquiries, and improving communication workflows.",
    href: "/services/ai-automation-company-in-udaipur",
    linkLabel: "Explore AI Automation",
    iconKey: "automation",
  },
];

export const manufacturingWebsiteFeatures: ManufacturingWebsiteFeature[] = [
  {
    title: "Company Overview",
    desc: "Introduce the business, its background, product focus, and areas of operation.",
    tabId: "overview",
  },
  {
    title: "Product Catalogue",
    desc: "Organise products into categories for easy browsing.",
    tabId: "catalogue",
  },
  {
    title: "Product Details",
    desc: "Display product images, descriptions, available variations, specifications, and applications where relevant.",
    tabId: "catalogue",
  },
  {
    title: "Manufacturing Capabilities",
    desc: "Showcase machinery, production facilities, processes, and capabilities using verified business information.",
    tabId: "capabilities",
  },
  {
    title: "Industries Served",
    desc: "Highlight the industries and business segments the manufacturer supplies.",
    tabId: "overview",
  },
  {
    title: "Quality & Certifications",
    desc: "Display relevant certifications or quality information only when provided and verified by the business.",
    tabId: "capabilities",
  },
  {
    title: "Downloadable Brochures",
    desc: "Allow visitors to access product catalogues and company profiles.",
    tabId: "catalogue",
  },
  {
    title: "B2B Enquiry Forms",
    desc: "Let potential buyers request quotations or ask product-related questions.",
    tabId: "enquiry",
  },
  {
    title: "Contact Information",
    desc: "Provide business address, contact details, and enquiry options.",
    tabId: "enquiry",
  },
  {
    title: "Mobile-Friendly Design",
    desc: "Ensure buyers can explore the company and products on any device.",
    tabId: "overview",
  },
];

export const manufacturingWebsiteTabs: ManufacturingWebsiteTab[] = [
  {
    id: "overview",
    tabLabel: "Company & Industries",
    title: "Company Introduction & Industries Served",
    desc: "Present a clear company overview, core product focus, industries supplied, and mobile-ready navigation for B2B buyers.",
  },
  {
    id: "catalogue",
    tabLabel: "Catalogue & Specs",
    title: "Product Categories, Specifications & Brochure Access",
    desc: "Let buyers filter product categories, inspect variations and applications, and access downloadable brochures.",
  },
  {
    id: "capabilities",
    tabLabel: "Facility & Quality",
    title: "Manufacturing Facility, Processes & Verified Standards",
    desc: "Communicate verified production facilities, machinery, workflows, and quality documentation provided by your business.",
  },
  {
    id: "enquiry",
    tabLabel: "RFQ & Contact",
    title: "Product Enquiry Form & Direct Business Contact",
    desc: "Collect structured product enquiries, specifications, quantities, and contact details without friction.",
  },
];

export const sampleManufacturingProducts: SampleManufacturingProduct[] = [
  {
    name: "CNC Machined Steel Flanges & Shafts",
    category: "Metal & Engineering",
    sku: "IND-ME-204",
    variations: "SS 304 / SS 316 / Carbon Steel · Custom Diameters",
    specs: "Turning, milling, surface finishing (per client drawing)",
    applications: "Industrial machinery, pump assemblies, process equipment",
    image: "/images/industries/manufacturing/mfg-metal-engineering.jpg",
  },
  {
    name: "Architectural Stone & Ceramic Cladding",
    category: "Building Materials",
    sku: "ARC-BM-118",
    variations: "Honed, Polished & Matte Finishes · Multiple Sizes",
    specs: "Uniform thickness calibration & edge profiling",
    applications: "Commercial facades, flooring, interior wall surfaces",
    image: "/images/industries/manufacturing/mfg-building-materials.jpg",
  },
  {
    name: "Modular Solid Timber Joinery Units",
    category: "Furniture & Interiors",
    sku: "FUR-WD-310",
    variations: "Natural Oak, Ash & Walnut Finishes · Custom Sizing",
    specs: "Kiln-dried hardwood construction & concealed hardware",
    applications: "Hospitality interiors, workspaces, residential projects",
    image: "/images/industries/manufacturing/mfg-furniture-interior.jpg",
  },
  {
    name: "Corrugated Boxes & Molded Containers",
    category: "Packaging & Containers",
    sku: "PKG-HD-402",
    variations: "3-Ply / 5-Ply Cartons & HDPE Bottles (Custom Prints)",
    specs: "Food-grade & industrial barrier options",
    applications: "FMCG dispatch, shipping cartons, commercial bottling",
    image: "/images/industries/manufacturing/mfg-plastic-packaging.jpg",
  },
  {
    name: "Industrial Control Enclosures & LED Fixtures",
    category: "Electrical Products",
    sku: "ELC-PN-509",
    variations: "Powder-Coated Enclosures & Custom Panel Layouts",
    specs: "Modular DIN-rail mounting & thermal management",
    applications: "Factory automation panels, commercial lighting, warehouses",
    image: "/images/industries/manufacturing/mfg-electrical-electronics.jpg",
  },
];

export const b2bEnquiryOptions = [
  {
    title: "Product-specific enquiry forms",
    desc: "Capture product name, variant, and buyer contact details directly from product pages.",
  },
  {
    title: "Request for quotation (RFQ) forms",
    desc: "Structured fields for required specifications, dimensions, and estimated volume.",
  },
  {
    title: "Bulk purchase enquiries",
    desc: "Clear options for wholesalers, distributors, and commercial procurement teams.",
  },
  {
    title: "Custom manufacturing enquiries",
    desc: "Allow buyers to describe custom requirements, material preferences, or drawings.",
  },
  {
    title: "Technical and specification-related enquiries",
    desc: "Help engineers and buyers ask technical questions before requesting samples.",
  },
  {
    title: "Brochure and catalogue access",
    desc: "Offer downloadable product catalogues and company profiles for internal buyer review.",
  },
  {
    title: "Direct contact options",
    desc: "Clear phone, email, and office/factory address details for direct outreach.",
  },
];

export const seoSupportItems = [
  {
    num: "01",
    title: "Product-Focused SEO",
    desc: "Structure pages around the exact products, materials, and industrial goods you manufacture.",
  },
  {
    num: "02",
    title: "Industry-Specific Keyword Targeting",
    desc: "Align headings and copy with the B2B and commercial search terms buyers actually use.",
  },
  {
    num: "03",
    title: "Product Category Optimisation",
    desc: "Organise category pages so search engines and buyers can navigate your full product range.",
  },
  {
    num: "04",
    title: "Technical Product Content Optimisation",
    desc: "Present specifications, sizes, materials, and application contexts clearly on product pages.",
  },
  {
    num: "05",
    title: "Website Structure & On-Page SEO",
    desc: "Clean URL hierarchy, metadata, internal linking, and fast-loading mobile architecture.",
  },
  {
    num: "06",
    title: "Local SEO Where Relevant",
    desc: "Accurate location, factory address, and regional signals for domestic and nearby B2B buyers.",
  },
  {
    num: "07",
    title: "Manufacturing & Supplier Search Visibility",
    desc: "Help your business appear for relevant manufacturer, supplier, and product-type queries.",
  },
];

export const seoSearchExamples = [
  {
    query: "Marble manufacturers",
    category: "Building Materials",
    intent: "Stone slabs, finishes & commercial project supply",
  },
  {
    query: "Industrial equipment suppliers",
    category: "Metal & Engineering",
    intent: "Machinery specs, components & RFQ contact",
  },
  {
    query: "Furniture manufacturers",
    category: "Furniture & Interiors",
    intent: "Modular units, hospitality & bulk manufacturing",
  },
  {
    query: "Metal fabrication companies",
    category: "Metal & Engineering",
    intent: "Custom sheet metal, CNC parts & capabilities",
  },
  {
    query: "Packaging manufacturers",
    category: "Plastic & Packaging",
    intent: "Corrugated boxes, containers & custom printing",
  },
  {
    query: "Textile manufacturers",
    category: "Textile & Garment",
    intent: "Woven fabrics, apparel production & wholesale supply",
  },
];

export const socialContentPillars = [
  "Product showcases",
  "Manufacturing process highlights",
  "Machinery and equipment presentations",
  "Factory and facility visuals",
  "New product announcements",
  "Product applications and use cases",
  "Company updates",
  "Industry-specific educational content",
  "Exhibition and event announcements",
  "Business milestones",
];

export const paidAdvertisingAreas = [
  {
    num: "01",
    title: "Promoting specific product categories",
    desc: "Spotlight priority product lines or high-margin manufacturing categories to active buyers.",
  },
  {
    num: "02",
    title: "Reaching relevant business audiences",
    desc: "Align targeting with procurement managers, architects, dealers, or commercial buyers.",
  },
  {
    num: "03",
    title: "Introducing new products",
    desc: "Announce newly developed SKUs, updated specifications, or expanded product ranges.",
  },
  {
    num: "04",
    title: "Promoting industrial solutions",
    desc: "Highlight custom fabrication, OEM capabilities, or sector-specific manufacturing services.",
  },
  {
    num: "05",
    title: "Supporting exhibition & trade event announcements",
    desc: "Promote upcoming trade show booths, product demonstrations, and industry expos.",
  },
  {
    num: "06",
    title: "Generating product and quotation enquiries",
    desc: "Direct interested prospects to clear product pages and structured RFQ enquiry forms.",
  },
];

export const manufacturingProcessSteps: ManufacturingProcessStep[] = [
  {
    num: "01",
    title: "Understand Your Business",
    desc: "Learn about your manufacturing category, products, capabilities, target buyers, and business goals.",
  },
  {
    num: "02",
    title: "Plan the Right Approach",
    desc: "Identify relevant website, SEO, social media, and advertising requirements.",
  },
  {
    num: "03",
    title: "Create & Implement",
    desc: "Develop the website, content, SEO strategy, or advertising campaigns.",
  },
  {
    num: "04",
    title: "Review & Improve",
    desc: "Review the work and identify areas where the digital presence can be improved.",
  },
];

export const manufacturingFaqs: ManufacturingFaq[] = [
  {
    q: "Can you create a website for any type of manufacturing business?",
    a: "Yes. We can develop websites for different manufacturing sectors, including engineering, building materials, furniture, textiles, electronics, packaging, food products, and other manufacturing businesses. The website structure depends on the company's products and requirements.",
  },
  {
    q: "Can you showcase our complete product catalogue?",
    a: "Yes. We can organise products into categories and create individual product pages with images, descriptions, specifications, and enquiry options.",
  },
  {
    q: "Can potential buyers request quotations through the website?",
    a: "Yes. We can include product-specific enquiry forms and quotation request options to make it easier for buyers to contact your business.",
  },
  {
    q: "Can you showcase our manufacturing facility and capabilities?",
    a: "Yes. The website can include facility images, machinery, manufacturing processes, and capability information provided by your company.",
  },
  {
    q: "Can you help our manufacturing business appear on Google?",
    a: "We provide SEO services focused on relevant products, categories, and manufacturing-related searches.",
  },
  {
    q: "Do you provide social media marketing for industrial businesses?",
    a: "Yes. We can create product-focused content, company updates, promotional graphics, and social media campaigns.",
  },
  {
    q: "Can you promote our products through paid advertising?",
    a: "Yes. We can plan advertising campaigns based on your products, target buyers, market, and budget.",
  },
  {
    q: "Do we need all your services?",
    a: "No. We first understand your business and recommend the services that are relevant to your requirements.",
  },
];
