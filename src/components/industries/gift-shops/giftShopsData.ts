export interface GiftShopChallenge {
  num: string;
  title: string;
  desc: string;
  iconKey: "visibility" | "explore" | "seasonal" | "local" | "social";
}

export interface GiftShopSolution {
  num: string;
  title: string;
  desc: string;
  href: string;
  linkLabel: string;
  iconKey: "web" | "seo" | "social" | "ads" | "design" | "automation";
}

export interface GiftShopWebsiteFeature {
  title: string;
  desc: string;
  tabId: "collections" | "personalised" | "occasions" | "shop-info";
}

export interface GiftShopWebsiteTab {
  id: "collections" | "personalised" | "occasions" | "shop-info";
  tabLabel: string;
  title: string;
  desc: string;
}

export interface SampleGiftProduct {
  name: string;
  category: "Personalised Gifts" | "Gift Hampers" | "Home Decor" | "Greeting Cards";
  price: string;
  desc: string;
  img: string;
  tag?: string;
}

export interface GiftShopSeoItem {
  num: string;
  title: string;
  desc: string;
}

export interface SeasonalCampaignItem {
  title: string;
  timing: string;
  desc: string;
}

export interface GiftShopProcessStep {
  num: string;
  title: string;
  desc: string;
}

export interface GiftShopFaq {
  q: string;
  a: string;
}

export const giftShopTypesServed = [
  "Personalised gift shops",
  "Curated hamper studios",
  "Home decor & lifestyle stores",
  "Greeting card & stationery boutiques",
  "Festive & wedding gifting stores",
  "Corporate gifting businesses",
];

export const giftShopChallenges: GiftShopChallenge[] = [
  {
    num: "01",
    title: "Limited Online Product Visibility",
    desc: "Customers may not know what products, gift collections, or special items your shop offers.",
    iconKey: "visibility",
  },
  {
    num: "02",
    title: "Products Are Difficult to Explore Online",
    desc: "Without organised product categories and quality images, customers may struggle to find suitable gifts.",
    iconKey: "explore",
  },
  {
    num: "03",
    title: "Seasonal Promotions Need More Visibility",
    desc: "Festivals, birthdays, anniversaries, weddings, and special occasions create opportunities to promote relevant products.",
    iconKey: "seasonal",
  },
  {
    num: "04",
    title: "Limited Local Search Presence",
    desc: "People looking for gift shops or specific gift items nearby may not easily discover your business.",
    iconKey: "local",
  },
  {
    num: "05",
    title: "Inconsistent Social Media Content",
    desc: "Regular product updates and visually appealing posts can be difficult to maintain without a planned content approach.",
    iconKey: "social",
  },
];

export const giftShopSolutions: GiftShopSolution[] = [
  {
    num: "01",
    title: "Website Development",
    desc: "Create a professional website to showcase gift collections, product categories, personalised options, and shop information.",
    href: "/services/web-development-company-in-udaipur",
    linkLabel: "Explore Web Development",
    iconKey: "web",
  },
  {
    num: "02",
    title: "Search Engine Optimisation (SEO)",
    desc: "Improve your website's visibility for relevant gift-related searches and local gift shop searches.",
    href: "/services/seo-service-in-udaipur",
    linkLabel: "Explore SEO Services",
    iconKey: "seo",
  },
  {
    num: "03",
    title: "Social Media Marketing",
    desc: "Showcase products, gift ideas, new arrivals, seasonal collections, and promotional content through social media.",
    href: "/services/social-media-marketing-service-in-udaipur",
    linkLabel: "Explore Social Media Marketing",
    iconKey: "social",
  },
  {
    num: "04",
    title: "Paid Advertising",
    desc: "Promote selected products, festive collections, special offers, and personalised gifting services through targeted campaigns.",
    href: "/services/performance-marketing-company-in-udaipur",
    linkLabel: "Explore Paid Advertising",
    iconKey: "ads",
  },
  {
    num: "05",
    title: "Graphic Design & Brand Communication",
    desc: "Create attractive product creatives, promotional designs, festival posts, banners, and social media content.",
    href: "/services/social-media-marketing-service-in-udaipur",
    linkLabel: "Explore Creative Design",
    iconKey: "design",
  },
  {
    num: "06",
    title: "AI Automation",
    desc: "Explore practical automation for handling common product enquiries, custom gift questions, and repetitive customer communication.",
    href: "/services/ai-automation-company-in-udaipur",
    linkLabel: "Explore AI Automation",
    iconKey: "automation",
  },
];

export const giftShopWebsiteFeatures: GiftShopWebsiteFeature[] = [
  {
    title: "Product Categories",
    desc: "Organise products such as personalised gifts, home decor, accessories, greeting cards, gift hampers, and occasion-based collections.",
    tabId: "collections",
  },
  {
    title: "Product Showcase",
    desc: "Display clear product images, names, descriptions, and prices so shoppers can browse comfortably.",
    tabId: "collections",
  },
  {
    title: "Personalised Gift Enquiries",
    desc: "Let customers enquire about customisation, names, messages, and special requirements.",
    tabId: "personalised",
  },
  {
    title: "Occasion-Based Collections",
    desc: "Create dedicated sections for birthdays, anniversaries, weddings, festivals, and other occasions.",
    tabId: "occasions",
  },
  {
    title: "New Arrivals",
    desc: "Highlight recently added products and fresh seasonal collections right where visitors can spot them.",
    tabId: "occasions",
  },
  {
    title: "Promotional Sections",
    desc: "Showcase special collections, seasonal offers, and featured products clearly across the homepage.",
    tabId: "collections",
  },
  {
    title: "Shop Information",
    desc: "Display location, contact details, business hours, and other essential information for walk-in and local buyers.",
    tabId: "shop-info",
  },
  {
    title: "Mobile-Friendly Experience",
    desc: "Make browsing categories, photos, and enquiry options easy on smartphones.",
    tabId: "shop-info",
  },
];

export const giftShopWebsiteTabs: GiftShopWebsiteTab[] = [
  {
    id: "collections",
    tabLabel: "Categories & Products",
    title: "Category Navigation, Featured Collections & Product Cards",
    desc: "Help visitors browse gift hampers, personalised keepsakes, home decor, and greeting cards with clear photography and pricing.",
  },
  {
    id: "personalised",
    tabLabel: "Personalised Enquiries",
    title: "Custom Name, Message & Gift Box Enquiry Flow",
    desc: "Give customers a simple way to share custom engraving details, ribbon notes, occasion dates, and quantity requirements.",
  },
  {
    id: "occasions",
    tabLabel: "Occasions & New Arrivals",
    title: "Occasion-Based Collections & Newly Added Highlights",
    desc: "Group thoughtful gifts by birthdays, anniversaries, weddings, and festivals alongside recently added products.",
  },
  {
    id: "shop-info",
    tabLabel: "Shop Info & Mobile",
    title: "Store Location, Hours & Smartphone-Ready Browsing",
    desc: "Keep your address, opening hours, map directions, and direct call or WhatsApp links accessible on any screen.",
  },
];

export const sampleGiftProducts: SampleGiftProduct[] = [
  {
    name: "Botanical Calm Gift Hamper",
    category: "Gift Hampers",
    price: "₹1,650",
    desc: "Hand-poured soy candle, dried florals, ribbon-tied kraft box, and gift note.",
    img: "/images/industries/gift-shops/gift-box-hamper.jpg",
    tag: "Featured Hamper",
  },
  {
    name: "Custom Name Keepsake & Parcel",
    category: "Personalised Gifts",
    price: "₹1,290",
    desc: "Bespoke wrapped keepsake box with personalised ribbon tag and greeting message.",
    img: "/images/industries/gift-shops/gift-handcrafted-parcel.jpg",
    tag: "Custom Name Option",
  },
  {
    name: "Ceramic Vase & Warm Decor Set",
    category: "Home Decor",
    price: "₹1,850",
    desc: "Sculpted stoneware vessels and dried botanical arrangement for home gifting.",
    img: "/images/industries/gift-shops/gift-home-decor.jpg",
    tag: "New Arrival",
  },
  {
    name: "Apothecary Care & Ceramic Jar",
    category: "Personalised Gifts",
    price: "₹1,420",
    desc: "Botanical amber oil and matte ceramic jar packaged with a custom note card.",
    img: "/images/industries/gift-shops/gift-botanical-set.jpg",
    tag: "Thoughtful Set",
  },
  {
    name: "Celebration Ribbon Box & Card",
    category: "Greeting Cards",
    price: "₹850",
    desc: "Satin-ribbon gift box paired with a hand-lettered birthday or anniversary card.",
    img: "/images/industries/gift-shops/gift-celebration-box.jpg",
    tag: "Birthday & Anniversary",
  },
  {
    name: "Milestone Classic Timepiece",
    category: "Gift Hampers",
    price: "₹2,450",
    desc: "Minimalist brushed-steel watch presented in a keepsake box for milestone gifting.",
    img: "/images/industries/gift-shops/gift-accessories-watch.jpg",
    tag: "Anniversary Pick",
  },
];

export const giftShopLocalSeoItems: GiftShopSeoItem[] = [
  {
    num: "01",
    title: "Google Business Profile Optimisation",
    desc: "Keep shop categories, product highlights, photos, business hours, and contact links accurate and complete.",
  },
  {
    num: "02",
    title: "Local Keyword Targeting",
    desc: "Align website headings and service descriptions with local searches such as gift shops, personalised gifts, birthday gifts, or gift hampers in your locality.",
  },
  {
    num: "03",
    title: "Gift Shop Website SEO",
    desc: "Structure category pages, product showcases, and metadata clearly so search engines understand what your store offers.",
  },
  {
    num: "04",
    title: "Location-Based Search Visibility",
    desc: "Help nearby shoppers find your physical store address, directions, and enquiry options when browsing locally.",
  },
  {
    num: "05",
    title: "Product & Occasion-Based Content",
    desc: "Organise pages around relevant gifting occasions—such as anniversaries, festivals, and custom keepsakes—to match real search intent.",
  },
  {
    num: "06",
    title: "Consistent Business Information",
    desc: "Maintain uniform shop name, address, phone number, and hours across your website and connected online platforms.",
  },
];

export const socialContentExamples: string[] = [
  "Product photography and showcases",
  "Gift ideas for different occasions",
  "Personalised gift demonstrations",
  "Gift hamper and packaging showcases",
  "New arrivals and collection launches",
  "Festival and seasonal promotions",
  "Birthday, anniversary, and wedding gifting ideas",
  "Reels, stories, carousels, and promotional creatives",
];

export const seasonalCampaignFocuses: SeasonalCampaignItem[] = [
  {
    title: "Diwali & Festive Collections",
    timing: "Festive Season",
    desc: "Spotlight curated diya hampers, dry fruit boxes, and festive home accents ahead of peak celebration dates.",
  },
  {
    title: "Valentine's Day Gifting",
    timing: "February",
    desc: "Promote romantic keepsakes, custom message cards, and curated couples gift boxes.",
  },
  {
    title: "Raksha Bandhan Collections",
    timing: "Rakhi Season",
    desc: "Feature sibling gift hampers, personalised accessories, and thoughtfully packed gift sets.",
  },
  {
    title: "Birthday & Anniversary Gifts",
    timing: "Year-Round",
    desc: "Keep evergreen occasion gift ideas visible to local shoppers searching for timely presents.",
  },
  {
    title: "Wedding & Corporate Gifting",
    timing: "Custom & Bulk",
    desc: "Showcase return favours, trousseau boxes, and branded corporate hampers for bulk enquiries.",
  },
  {
    title: "Personalised Gift Promotions",
    timing: "Customisation",
    desc: "Highlight custom name engraving, monogramming, and tailored gift messages.",
  },
  {
    title: "Special Offers & New Launches",
    timing: "New Arrivals",
    desc: "Introduce newly stocked collections, limited-edition packaging, and seasonal promotions.",
  },
];

export const giftShopProcessSteps: GiftShopProcessStep[] = [
  {
    num: "01",
    title: "Understand Your Shop",
    desc: "Learn about your products, target customers, location, and business goals.",
  },
  {
    num: "02",
    title: "Plan the Right Approach",
    desc: "Identify suitable website, SEO, social media, and advertising solutions.",
  },
  {
    num: "03",
    title: "Create & Implement",
    desc: "Develop the website, content, SEO strategy, or advertising campaigns.",
  },
  {
    num: "04",
    title: "Review & Improve",
    desc: "Review the work and identify areas for improvement.",
  },
];

export const giftShopFaqs: GiftShopFaq[] = [
  {
    q: "Can you create a website for my gift shop?",
    a: "Yes. We can create a website that showcases your products, gift collections, shop information, and customer enquiry options.",
  },
  {
    q: "Can I display different gift categories on my website?",
    a: "Yes. Products can be organised into categories such as personalised gifts, gift hampers, home decor, accessories, and occasion-based collections.",
  },
  {
    q: "Can customers enquire about personalised gifts?",
    a: "Yes. We can include enquiry options for customers who want customised products or have specific gifting requirements.",
  },
  {
    q: "Can you help promote my gift shop on Instagram?",
    a: "Yes. We provide social media marketing, content creation, graphic design, and promotional creatives.",
  },
  {
    q: "Can you help promote seasonal gift collections?",
    a: "Yes. We can plan social media content and advertising campaigns around festivals, celebrations, new collections, and special occasions.",
  },
  {
    q: "Can you help my shop appear on Google?",
    a: "We provide SEO and local SEO services to help improve your online search visibility.",
  },
  {
    q: "Do I need all your services?",
    a: "No. We first understand your business requirements and suggest relevant solutions.",
  },
];
