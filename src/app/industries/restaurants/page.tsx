import React from "react";
import { Metadata } from "next";
import RestaurantsLandingPage from "../../../components/industries/restaurants/RestaurantsLandingPage";
import { restaurantFaqs } from "../../../components/industries/restaurants/restaurantsData";

const canonicalUrl = "https://www.aetibar.in/industries/restaurants";

export const metadata: Metadata = {
  title: {
    absolute: "Restaurant Website Development & Digital Marketing | Aetibar",
  },
  description:
    "Explore website development, local SEO, social media marketing, paid advertising, graphic design, and AI automation solutions for restaurants by Aetibar.",
  keywords: [
    "Restaurant website development",
    "Digital marketing for restaurants",
    "Local SEO for restaurants",
    "Social media marketing for restaurants",
    "Restaurant website design",
    "Restaurant menu website",
    "Digital solutions for restaurants",
  ],
  authors: [
    {
      name: "Aetibar",
      url: "https://www.aetibar.in",
    },
  ],
  creator: "Aetibar",
  publisher: "Aetibar",
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: "Restaurant Website Development & Digital Marketing | Aetibar",
    description:
      "Explore website development, local SEO, social media marketing, paid advertising, and AI automation solutions for restaurants by Aetibar.",
    url: canonicalUrl,
    siteName: "Aetibar",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://www.aetibar.in/images/industries/restaurants/restaurant-dining-room.jpg",
        width: 1200,
        height: 675,
        alt: "Restaurant Digital Solutions by Aetibar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Restaurant Website Development & Digital Marketing | Aetibar",
    description:
      "Websites, digital menus, local SEO, social media marketing, and paid advertising for restaurants by Aetibar.",
    creator: "@Aetibar_",
    images: [
      "https://www.aetibar.in/images/industries/restaurants/restaurant-dining-room.jpg",
    ],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Restaurant Digital Solutions",
  serviceType:
    "Restaurant Website Development, Local SEO, Social Media Marketing, Paid Advertising & AI Automation",
  url: canonicalUrl,
  description:
    "Digital solutions helping restaurants present their menu, food, dining experience, local search details, and promotional offers online.",
  provider: {
    "@type": "Organization",
    name: "Aetibar",
    url: "https://www.aetibar.in",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: restaurantFaqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function RestaurantsIndustryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <RestaurantsLandingPage />
    </>
  );
}
