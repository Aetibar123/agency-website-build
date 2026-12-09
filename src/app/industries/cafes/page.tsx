import React from "react";
import { Metadata } from "next";
import CafesLandingPage from "../../../components/industries/cafes/CafesLandingPage";
import { cafeFaqs } from "../../../components/industries/cafes/cafesData";

const canonicalUrl = "https://www.aetibar.in/industries/cafes";

export const metadata: Metadata = {
  title: {
    absolute: "Cafe Website Development & Digital Marketing | Aetibar",
  },
  description:
    "Explore website development, local SEO, social media marketing, paid advertising, and AI automation solutions for cafes and coffee shops by Aetibar.",
  keywords: [
    "Digital marketing for cafes",
    "Cafe website development",
    "SEO for cafes",
    "Local SEO for coffee shops",
    "Social media marketing for cafes",
    "Cafe website design",
    "Digital marketing for coffee shops",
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
    title: "Cafe Website Development & Digital Marketing | Aetibar",
    description:
      "Explore website development, local SEO, social media marketing, paid advertising, and AI automation solutions for cafes and coffee shops by Aetibar.",
    url: canonicalUrl,
    siteName: "Aetibar",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://www.aetibar.in/images/industries/cafes/cafe-interior-bar.jpg",
        width: 1200,
        height: 675,
        alt: "Cafes & Coffee Shops Digital Solutions by Aetibar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cafe Website Development & Digital Marketing | Aetibar",
    description:
      "Website development, local SEO, social media marketing, paid advertising, and AI automation solutions for cafes and coffee shops.",
    creator: "@Aetibar_",
    images: [
      "https://www.aetibar.in/images/industries/cafes/cafe-interior-bar.jpg",
    ],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Cafes & Coffee Shops Digital Solutions",
  serviceType:
    "Website Development, Local SEO, Social Media Marketing, Paid Advertising & AI Automation for Cafes",
  url: canonicalUrl,
  description:
    "Digital solutions for independent cafes, specialty coffee shops, bakery cafes, dessert cafes, and restaurant-cafe businesses.",
  provider: {
    "@type": "Organization",
    name: "Aetibar",
    url: "https://www.aetibar.in",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: cafeFaqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function CafesIndustryPage() {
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
      <CafesLandingPage />
    </>
  );
}
