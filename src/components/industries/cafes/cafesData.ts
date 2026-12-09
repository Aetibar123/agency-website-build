export interface CafeChallenge {
  num: string;
  title: string;
  desc: string;
  iconKey: "search" | "menu" | "social" | "interior" | "engagement";
}

export interface CafeSolution {
  num: string;
  title: string;
  desc: string;
  href: string;
  linkLabel: string;
  iconKey: "web" | "seo" | "social" | "ads" | "design" | "automation";
}

export interface CafeWebsiteTab {
  id: "homepage" | "menu" | "location";
  tabLabel: string;
  title: string;
  desc: string;
}

export interface CafeCampaignConcept {
  id: string;
  num: string;
  title: string;
  desc: string;
  adFormat: "Meta Feed Ad Concept" | "Instagram Story Concept" | "Google Search Ad Concept";
}

export interface CafeProcessStep {
  num: string;
  title: string;
  desc: string;
}

export interface CafeFaq {
  q: string;
  a: string;
}

export const cafeTypesServed = [
  "Independent cafes",
  "Specialty coffee shops",
  "Premium cafes",
  "Bakery cafes",
  "Dessert cafes",
  "Small cafe chains",
  "Restaurant-cafe businesses",
];

export const cafeChallenges: CafeChallenge[] = [
  {
    num: "01",
    title: "Difficult to Get Discovered Locally",
    desc: "People searching for cafes, coffee shops, or specific food and drinks nearby may not easily find your business.",
    iconKey: "search",
  },
  {
    num: "02",
    title: "Menu Is Not Easily Accessible",
    desc: "Customers may have to search through social media posts or contact your cafe just to understand the menu and available items.",
    iconKey: "menu",
  },
  {
    num: "03",
    title: "Inconsistent Social Media Presence",
    desc: "Irregular posts and limited visual content can make it difficult to keep your cafe visible and recognizable online.",
    iconKey: "social",
  },
  {
    num: "04",
    title: "Cafe Experience Is Not Reflected Online",
    desc: "Your interiors, food presentation, ambience, and overall brand identity may not be communicated effectively through your digital presence.",
    iconKey: "interior",
  },
  {
    num: "05",
    title: "Limited Customer Engagement",
    desc: "Without convenient contact options, updated information, and engaging content, it can be harder to turn online interest into visits and enquiries.",
    iconKey: "engagement",
  },
];

export const cafeSolutions: CafeSolution[] = [
  {
    num: "01",
    title: "Cafe Website Development",
    desc: "Showcase your cafe, menu, food and beverages, ambience, location, opening hours, and contact information through a professional website.",
    href: "/services/web-development-company-in-udaipur",
    linkLabel: "Explore Web Development",
    iconKey: "web",
  },
  {
    num: "02",
    title: "Local SEO",
    desc: "Improve your cafe's visibility in relevant local searches through website optimization, location-focused content, and Google Business Profile improvements.",
    href: "/services/seo-service-in-udaipur",
    linkLabel: "Explore SEO Services",
    iconKey: "seo",
  },
  {
    num: "03",
    title: "Social Media Marketing",
    desc: "Create attractive food posts, menu highlights, promotional creatives, reels, stories, and regular content that reflects your cafe's identity.",
    href: "/services/social-media-marketing-service-in-udaipur",
    linkLabel: "Explore Social Media Marketing",
    iconKey: "social",
  },
  {
    num: "04",
    title: "Paid Advertising",
    desc: "Plan and manage Google and Meta advertising campaigns to promote your cafe, highlight selected menu items, and reach relevant local audiences.",
    href: "/services/performance-marketing-company-in-udaipur",
    linkLabel: "Explore Paid Advertising",
    iconKey: "ads",
  },
  {
    num: "05",
    title: "Graphic Design & Brand Communication",
    desc: "Create consistent visual content for social media, promotions, seasonal offers, menu highlights, and other digital communication.",
    href: "/services/social-media-marketing-service-in-udaipur",
    linkLabel: "Explore Creative Services",
    iconKey: "design",
  },
  {
    num: "06",
    title: "AI Automation",
    desc: "Explore practical automation for handling website enquiries, responding to common business questions, and organizing incoming customer enquiries.",
    href: "/services/ai-automation-company-in-udaipur",
    linkLabel: "Explore AI Automation",
    iconKey: "automation",
  },
];

export const cafeWebsiteHighlights = [
  {
    title: "Digital Menu",
    desc: "Organize food, beverages, desserts, and special items into clear categories with images and descriptions.",
    tabId: "menu" as const,
  },
  {
    title: "Cafe Story & About Section",
    desc: "Introduce your cafe, its concept, atmosphere, and what makes its experience distinctive.",
    tabId: "homepage" as const,
  },
  {
    title: "Food & Beverage Highlights",
    desc: "Showcase signature dishes, coffee selections, desserts, seasonal specials, and popular menu items.",
    tabId: "menu" as const,
  },
  {
    title: "Gallery & Ambience",
    desc: "Present cafe interiors, seating areas, food photography, and the overall dining atmosphere.",
    tabId: "homepage" as const,
  },
  {
    title: "Location & Opening Hours",
    desc: "Display the cafe's address, business hours, map location, and contact details.",
    tabId: "location" as const,
  },
  {
    title: "Contact & Visit Options",
    desc: "Provide convenient phone, WhatsApp, directions, and enquiry options.",
    tabId: "location" as const,
  },
];

export const cafeWebsiteTabs: CafeWebsiteTab[] = [
  {
    id: "homepage",
    tabLabel: "Homepage & Ambience",
    title: "Cafe Story, Ambience & Signature Highlights",
    desc: "Introduce your coffee house identity, interior seating atmosphere, and flagship coffee & food pairings on desktop and mobile.",
  },
  {
    id: "menu",
    tabLabel: "Digital Menu",
    title: "Organized Categories With Appetizing Previews",
    desc: "Present specialty coffees, bakery items, all-day plates, and seasonal desserts clearly so guests browse effortlessly before visiting.",
  },
  {
    id: "location",
    tabLabel: "Location & Contact",
    title: "Opening Hours, Directions & Group Enquiries",
    desc: "Put your address, daily opening hours, Google Maps directions, phone/WhatsApp links, and group reservation enquiries front and center.",
  },
];

export const cafeLocalSearchFocusAreas = [
  {
    num: "01",
    title: "Google Business Profile",
    desc: "Improve cafe information, categories, menu details, opening hours, photos, contact information, and profile content.",
  },
  {
    num: "02",
    title: "Local SEO",
    desc: "Optimize relevant website pages around cafe-related searches, menu categories, and the locations your business serves.",
  },
  {
    num: "03",
    title: "Customer Search Experience",
    desc: "Make it easier for people to find your cafe's location, opening hours, menu, and contact details through relevant search results.",
  },
];

export const cafeAdCampaignConcepts: CafeCampaignConcept[] = [
  {
    id: "awareness",
    num: "01",
    title: "Local Awareness Campaigns",
    desc: "Introduce your cafe to people in selected nearby areas.",
    adFormat: "Meta Feed Ad Concept",
  },
  {
    id: "menu-promo",
    num: "02",
    title: "Menu & Product Promotions",
    desc: "Highlight signature beverages, popular dishes, new arrivals, and seasonal specials.",
    adFormat: "Instagram Story Concept",
  },
  {
    id: "offers-events",
    num: "03",
    title: "Special Offers & Events",
    desc: "Promote limited-time offers, festive menus, cafe events, and special experiences.",
    adFormat: "Google Search Ad Concept",
  },
];

export const cafeProcessSteps: CafeProcessStep[] = [
  {
    num: "01",
    title: "Understand Your Cafe",
    desc: "We learn about your cafe concept, menu, location, audience, and current online presence.",
  },
  {
    num: "02",
    title: "Plan the Right Solutions",
    desc: "We identify which digital services and improvements are relevant to your business goals.",
  },
  {
    num: "03",
    title: "Design & Implement",
    desc: "We work on the agreed website, SEO, social media, advertising, or automation requirements.",
  },
  {
    num: "04",
    title: "Review & Improve",
    desc: "We review the work and identify further improvements based on your business needs and available performance data.",
  },
];

export const cafeFaqs: CafeFaq[] = [
  {
    q: "Can you build a website for my cafe?",
    a: "Yes. We can create a cafe website that showcases your menu, food and beverages, interiors, location, opening hours, and contact details.",
  },
  {
    q: "Can customers view our menu on the website?",
    a: "Yes. We can organize your menu into categories with item descriptions, images, and other relevant details.",
  },
  {
    q: "Can you help my cafe appear on Google?",
    a: "We provide local SEO and website optimization services to improve your cafe's visibility in relevant local search results. Rankings are not guaranteed.",
  },
  {
    q: "Can you manage our cafe's Instagram account?",
    a: "We can help with content planning, graphic design, posts, stories, reels, and ongoing social media management.",
  },
  {
    q: "Can you promote our cafe through paid ads?",
    a: "Yes. We can plan and manage Google and Meta advertising campaigns based on your location, audience, and promotional requirements.",
  },
  {
    q: "Can you update our existing cafe website?",
    a: "Yes. We can review your existing website and suggest improvements to its design, menu presentation, mobile experience, content, and search visibility.",
  },
  {
    q: "Do you offer monthly digital marketing services?",
    a: "We can discuss ongoing SEO, social media management, and advertising requirements based on your cafe's needs.",
  },
  {
    q: "How do we get started?",
    a: "Contact Aetibar and share some details about your cafe. We can discuss your current online presence and identify relevant improvements.",
  },
];
