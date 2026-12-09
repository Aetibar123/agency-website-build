export interface ClinicChallenge {
  num: string;
  title: string;
  desc: string;
  iconKey: "search" | "question" | "social" | "calendar" | "medical";
}

export interface ClinicSolution {
  num: string;
  title: string;
  desc: string;
  href: string;
  linkLabel: string;
  iconKey: "web" | "seo" | "social" | "ads" | "mobile" | "automation";
}

export interface ClinicWebsiteFeature {
  id: "doctors" | "treatments" | "enquiries" | "info-faq";
  tabLabel: string;
  title: string;
  desc: string;
}

export interface ClinicProcessStep {
  num: string;
  title: string;
  desc: string;
}

export interface ClinicFaq {
  q: string;
  a: string;
}

export const clinicSpecialitiesServed = [
  "Dental clinics",
  "Skin and hair clinics",
  "Gynaecology and fertility clinics",
  "Eye clinics",
  "Physiotherapy clinics",
  "General clinics",
  "Multispeciality clinics",
];

export const clinicChallenges: ClinicChallenge[] = [
  {
    num: "01",
    title: "Difficult to Get Found on Google",
    desc: "Your clinic may not appear prominently when people search for nearby clinics, doctors, or specific treatments.",
    iconKey: "search",
  },
  {
    num: "02",
    title: "Website Doesn't Answer Patient Questions",
    desc: "Visitors may struggle to find treatment information, doctor profiles, clinic timings, or contact details.",
    iconKey: "question",
  },
  {
    num: "03",
    title: "Inconsistent Social Media Presence",
    desc: "Irregular posts and limited educational content can make it difficult to maintain an informative and professional online presence.",
    iconKey: "social",
  },
  {
    num: "04",
    title: "Appointment Enquiries Are Not Convenient",
    desc: "If contact details and enquiry options are difficult to find, interested visitors may leave without contacting the clinic.",
    iconKey: "calendar",
  },
  {
    num: "05",
    title: "Limited Visibility for Specific Treatments",
    desc: "People searching for particular treatments or specialities may not easily discover the services your clinic offers.",
    iconKey: "medical",
  },
];

export const clinicSolutions: ClinicSolution[] = [
  {
    num: "01",
    title: "Clinic Website Development",
    desc: "Present your doctors, treatments, specialities, clinic information, and appointment enquiry options through a professional website.",
    href: "/services/web-development-company-in-udaipur",
    linkLabel: "Explore Web Development",
    iconKey: "web",
  },
  {
    num: "02",
    title: "Local SEO",
    desc: "Improve how your clinic appears in relevant local searches through website optimization, location-focused content, and Google Business Profile improvements.",
    href: "/services/seo-service-in-udaipur",
    linkLabel: "Explore SEO Services",
    iconKey: "seo",
  },
  {
    num: "03",
    title: "Social Media Marketing",
    desc: "Create informative posts, treatment awareness content, doctor introductions, reels, and regular updates for your clinic's social media profiles.",
    href: "/services/social-media-marketing-service-in-udaipur",
    linkLabel: "Explore Social Media Marketing",
    iconKey: "social",
  },
  {
    num: "04",
    title: "Paid Advertising",
    desc: "Plan and manage Google and Meta advertising campaigns to help your clinic reach relevant audiences and promote its services.",
    href: "/services/performance-marketing-company-in-udaipur",
    linkLabel: "Explore Paid Advertising",
    iconKey: "ads",
  },
  {
    num: "05",
    title: "Mobile-Friendly Experiences",
    desc: "Make clinic information, treatment pages, and contact options easy to access across smartphones and desktop devices.",
    href: "/services/mobile-app-development-company-in-udaipur",
    linkLabel: "Explore Mobile Solutions",
    iconKey: "mobile",
  },
  {
    num: "06",
    title: "AI Automation",
    desc: "Explore practical automation for handling website enquiries, organizing incoming leads, and supporting follow-up workflows.",
    href: "/services/ai-automation-company-in-udaipur",
    linkLabel: "Explore AI Automation",
    iconKey: "automation",
  },
];

export const clinicWebsiteHighlights = [
  {
    title: "Doctor Profiles",
    desc: "Introduce doctors with their qualifications, specialities, experience, and professional information.",
    tabId: "doctors" as const,
  },
  {
    title: "Treatments & Specialities",
    desc: "Organize treatments and medical services into clear pages with relevant information.",
    tabId: "treatments" as const,
  },
  {
    title: "Appointment Enquiries",
    desc: "Provide accessible appointment enquiry forms and WhatsApp or phone contact options.",
    tabId: "enquiries" as const,
  },
  {
    title: "Clinic Information",
    desc: "Display location, opening hours, contact details, and available facilities.",
    tabId: "info-faq" as const,
  },
  {
    title: "Frequently Asked Questions",
    desc: "Answer common questions about appointments, consultations, treatments, and clinic procedures.",
    tabId: "info-faq" as const,
  },
  {
    title: "Mobile-Friendly Layout",
    desc: "Make important information and contact options easy to access on smartphones.",
    tabId: "doctors" as const,
  },
];

export const clinicWebsiteTabs: ClinicWebsiteFeature[] = [
  {
    id: "doctors",
    tabLabel: "Doctor Profiles",
    title: "Clear Doctor Qualifications & Consultation Days",
    desc: "Introduce each specialist with credentials, focus areas, and visiting hours in a calm, trustworthy layout on both desktop and mobile.",
  },
  {
    id: "treatments",
    tabLabel: "Treatments & Specialities",
    title: "Organized Treatment & Speciality Pages",
    desc: "Help visitors find plain-language explanations of consultations, procedures, and what to expect before booking an enquiry.",
  },
  {
    id: "enquiries",
    tabLabel: "Appointment Enquiries",
    title: "Simple Appointment Enquiry & Contact Options",
    desc: "Keep enquiry forms, phone call triggers, and WhatsApp contact actions easy to reach without requiring patients to log into a separate portal.",
  },
  {
    id: "info-faq",
    tabLabel: "Clinic Info & FAQs",
    title: "Hours, Location Details & Patient FAQs",
    desc: "Display clear clinic timings, directions, facility highlights, and pre-visit answers so front-desk teams field fewer repetitive calls.",
  },
];

export const localSearchFocusAreas = [
  {
    num: "01",
    title: "Google Business Profile",
    desc: "Improve clinic information, categories, services, contact details, photos, and profile content.",
  },
  {
    num: "02",
    title: "Local SEO",
    desc: "Optimize relevant website pages around clinic specialities, treatments, and service locations.",
  },
  {
    num: "03",
    title: "Treatment-Based Search Visibility",
    desc: "Create useful pages that help people find information about the treatments and specialities your clinic offers.",
  },
];

export const clinicProcessSteps: ClinicProcessStep[] = [
  {
    num: "01",
    title: "Understand Your Clinic",
    desc: "We learn about your specialities, services, target locations, and current online presence.",
  },
  {
    num: "02",
    title: "Plan the Right Solutions",
    desc: "We identify which digital services and improvements are relevant to your clinic's needs.",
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

export const clinicFaqs: ClinicFaq[] = [
  {
    q: "Does Aetibar build websites specifically for clinics?",
    a: "Yes. We can create clinic websites that present doctors, specialities, treatments, clinic information, and appointment enquiry options.",
  },
  {
    q: "Can you help my clinic appear on Google?",
    a: "We provide local SEO and website optimization services to improve your clinic's visibility in relevant search results. Rankings are not guaranteed.",
  },
  {
    q: "Can you manage our clinic's social media accounts?",
    a: "We can help with content planning, graphic design, educational posts, reels, and social media management.",
  },
  {
    q: "Can you run Google and Instagram ads for our clinic?",
    a: "Yes. We can plan and manage relevant Google and Meta advertising campaigns based on your clinic's services and goals.",
  },
  {
    q: "Can you improve an existing clinic website?",
    a: "Yes. We can review an existing website and suggest improvements to its content, structure, design, mobile experience, and search visibility.",
  },
  {
    q: "Do you offer all services as a package?",
    a: "Services can be discussed individually or combined based on your clinic's requirements and priorities.",
  },
  {
    q: "How do we get started?",
    a: "Contact Aetibar and share some details about your clinic. We can discuss your current online presence and identify relevant improvements.",
  },
];
