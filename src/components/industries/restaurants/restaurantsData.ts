export interface RestaurantChallenge {
  num: string;
  title: string;
  desc: string;
  iconKey: "search" | "menu" | "social" | "dining" | "promo";
}

export interface RestaurantSolution {
  num: string;
  title: string;
  desc: string;
  href: string;
  linkLabel: string;
  iconKey: "web" | "seo" | "social" | "ads" | "design" | "automation";
}

export interface RestaurantWebsiteTab {
  id: "menu-dishes" | "story-gallery" | "reserve-contact";
  tabLabel: string;
  title: string;
  desc: string;
}

export interface RestaurantProcessStep {
  num: string;
  title: string;
  desc: string;
}

export interface RestaurantFaq {
  q: string;
  a: string;
}

export const restaurantAudiences = [
  "Fine dining restaurants",
  "Family & casual dining",
  "Regional & specialty kitchens",
  "Bistros & brasseries",
  "Cloud & boutique dining",
  "Multi-location restaurant groups",
];

export const restaurantChallenges: RestaurantChallenge[] = [
  {
    num: "01",
    title: "Limited Local Visibility",
    desc: "People searching for restaurants nearby may not discover your restaurant easily.",
    iconKey: "search",
  },
  {
    num: "02",
    title: "Menu Is Not Easily Accessible",
    desc: "Potential customers often want to explore food options and prices before deciding where to dine.",
    iconKey: "menu",
  },
  {
    num: "03",
    title: "Inconsistent Social Media Presence",
    desc: "Without regular and appealing content, it can be difficult to keep your restaurant visible and communicate new dishes, offers, and experiences.",
    iconKey: "social",
  },
  {
    num: "04",
    title: "Dining Experience Is Not Communicated Online",
    desc: "Your food, ambience, interiors, and overall dining experience may not be properly represented through your online presence.",
    iconKey: "dining",
  },
  {
    num: "05",
    title: "Difficulty Promoting Special Offers",
    desc: "Seasonal menus, special events, discounts, and new dishes need effective communication to reach potential customers.",
    iconKey: "promo",
  },
];

export const restaurantSolutions: RestaurantSolution[] = [
  {
    num: "01",
    title: "Restaurant Website Development",
    desc: "Create a professional website where customers can explore your menu, discover your restaurant, view images, and find essential information.",
    href: "/services/web-development-company-in-udaipur",
    linkLabel: "Explore Web Development",
    iconKey: "web",
  },
  {
    num: "02",
    title: "Local SEO",
    desc: "Improve your restaurant's visibility when people search for restaurants, cuisines, and dining options in your area.",
    href: "/services/seo-service-in-udaipur",
    linkLabel: "Explore SEO Services",
    iconKey: "seo",
  },
  {
    num: "03",
    title: "Social Media Marketing",
    desc: "Build a consistent social presence through food photography, reels, promotional creatives, menu highlights, and engaging content.",
    href: "/services/social-media-marketing-service-in-udaipur",
    linkLabel: "Explore Social Media Marketing",
    iconKey: "social",
  },
  {
    num: "04",
    title: "Paid Advertising",
    desc: "Promote your restaurant, signature dishes, special offers, and events through targeted digital advertising.",
    href: "/services/performance-marketing-company-in-udaipur",
    linkLabel: "Explore Paid Advertising",
    iconKey: "ads",
  },
  {
    num: "05",
    title: "Graphic Design & Brand Communication",
    desc: "Create attractive visual content that communicates your restaurant's identity, menu, offers, and promotions.",
    href: "/services/social-media-marketing-service-in-udaipur",
    linkLabel: "Explore Creative Services",
    iconKey: "design",
  },
  {
    num: "06",
    title: "AI Automation",
    desc: "Explore practical automation for handling common enquiries, responding to customer questions, and managing repetitive communication where appropriate.",
    href: "/services/ai-automation-company-in-udaipur",
    linkLabel: "Explore AI Automation",
    iconKey: "automation",
  },
];

export const restaurantWebsiteFeatures = [
  {
    title: "Digital Menu",
    desc: "Organised food categories, dish names, descriptions, and prices.",
    tabId: "menu-dishes" as const,
  },
  {
    title: "Signature Dishes",
    desc: "Highlight popular dishes and restaurant specialities.",
    tabId: "menu-dishes" as const,
  },
  {
    title: "Food Gallery",
    desc: "Showcase food presentation, interiors, ambience, and dining experiences.",
    tabId: "story-gallery" as const,
  },
  {
    title: "About the Restaurant",
    desc: "Communicate the restaurant's story, concept, and identity.",
    tabId: "story-gallery" as const,
  },
  {
    title: "Reservation Enquiries",
    desc: "Allow customers to enquire about table reservations.",
    tabId: "reserve-contact" as const,
  },
  {
    title: "Location & Contact",
    desc: "Display address, opening hours, contact information, and map access.",
    tabId: "reserve-contact" as const,
  },
  {
    title: "Offers & Events",
    desc: "Highlight seasonal menus, special occasions, and current promotions.",
    tabId: "reserve-contact" as const,
  },
  {
    title: "Mobile-Friendly Experience",
    desc: "Make the website easy to browse on smartphones.",
    tabId: "menu-dishes" as const,
  },
];

export const restaurantWebsiteTabs: RestaurantWebsiteTab[] = [
  {
    id: "menu-dishes",
    tabLabel: "Digital Menu & Signature Dishes",
    title: "Organised Menu Categories, Dish Descriptions & Pricing",
    desc: "Present curated starters, signature mains, shared platters, and desserts with transparent pricing so diners explore your kitchen before visiting.",
  },
  {
    id: "story-gallery",
    tabLabel: "About & Food Gallery",
    title: "Restaurant Story, Culinary Identity & Dining Ambience",
    desc: "Pair your restaurant's story with sunlit photography of plated dishes, seating spaces, and dining atmosphere.",
  },
  {
    id: "reserve-contact",
    tabLabel: "Reservations, Offers & Location",
    title: "Table Enquiries, Seasonal Events, Hours & Directions",
    desc: "Provide simple table reservation enquiry forms, seasonal promotion highlights, opening hours, and map access without complex portal software.",
  },
];

export const restaurantLocalSeoPoints = [
  {
    title: "Google Business Profile Optimisation",
    desc: "Present accurate categories, cuisines, photos, hours, and booking links on your listing.",
  },
  {
    title: "Local Keyword Targeting",
    desc: "Align website pages with searches for nearby restaurants, cuisines, and dining occasions.",
  },
  {
    title: "Restaurant Website SEO",
    desc: "Use clean page structure, headings, and fast mobile loading across dining and menu pages.",
  },
  {
    title: "Location-Based Search Visibility",
    desc: "Help diners exploring specific neighbourhoods or local dining districts find clear details.",
  },
  {
    title: "Menu & Service-Related Search Content",
    desc: "Make dishes, family dining, private celebrations, and seasonal specials easier to index.",
  },
  {
    title: "Business Information Consistency",
    desc: "Keep your restaurant address, timings, and phone numbers aligned across website and Google.",
  },
];

export const restaurantPaidCampaignUses = [
  "Local restaurant awareness",
  "New menu launches",
  "Special offers and seasonal promotions",
  "Events and celebrations",
  "Specific dishes or dining experiences",
];

export const restaurantProcessSteps: RestaurantProcessStep[] = [
  {
    num: "01",
    title: "Understand Your Restaurant",
    desc: "Learn about your restaurant, audience, location, menu, and business goals.",
  },
  {
    num: "02",
    title: "Plan the Right Approach",
    desc: "Identify the digital solutions that match your requirements.",
  },
  {
    num: "03",
    title: "Create & Implement",
    desc: "Develop the website, content, SEO strategy, or advertising campaigns.",
  },
  {
    num: "04",
    title: "Review & Improve",
    desc: "Monitor the work and identify areas for improvement.",
  },
];

export const restaurantFaqs: RestaurantFaq[] = [
  {
    q: "Can you create a website for my restaurant?",
    a: "Yes. We can create a restaurant website that showcases your menu, food, dining experience, location, and contact details.",
  },
  {
    q: "Can customers view our menu online?",
    a: "Yes. A digital menu can be included so visitors can explore food categories, dishes, descriptions, and prices.",
  },
  {
    q: "Can you help improve our restaurant's visibility on Google?",
    a: "We provide SEO and local SEO services to help restaurants improve their online search presence.",
  },
  {
    q: "Do you create social media posts and reels for restaurants?",
    a: "Yes. We can help with social media content, graphic design, promotional creatives, and content planning.",
  },
  {
    q: "Can you promote our restaurant's offers and special events?",
    a: "Yes. Paid advertising and social media campaigns can be planned around your offers, events, and promotional requirements.",
  },
  {
    q: "Do we need all your services?",
    a: "No. We first understand your requirements and recommend relevant services based on your restaurant's needs.",
  },
];
