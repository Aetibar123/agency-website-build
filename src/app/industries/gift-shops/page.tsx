import React from "react";
import { Metadata } from "next";
import GiftShopsLandingPage from "../../../components/industries/gift-shops/GiftShopsLandingPage";
import { giftShopFaqs } from "../../../components/industries/gift-shops/giftShopsData";

const canonicalUrl = "https://www.aetibar.in/industries/gift-shops";

export const metadata: Metadata = {
  title: {
    absolute: "Gift Shop Website Development & Digital Marketing | Aetibar",
  },
  description:
    "Explore website development, local SEO, social media marketing, paid advertising, graphic design, and AI automation solutions for gift shops by Aetibar.",
  keywords: [
    "Gift shop website development",
    "Digital marketing for gift shops",
    "SEO for gift shops",
    "Local SEO for gift stores",
    "Social media marketing for gift shops",
    "Personalised gift shop website",
    "Seasonal gift campaign marketing",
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
    title: "Gift Shop Website Development & Digital Marketing | Aetibar",
    description:
      "Explore website development, local SEO, social media marketing, paid advertising, graphic design, and AI automation solutions for gift shops by Aetibar.",
    url: canonicalUrl,
    siteName: "Aetibar",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://www.aetibar.in/images/industries/gift-shops/gift-shop-hero-curated.jpg",
        width: 1200,
        height: 675,
        alt: "Gift Shops Digital Solutions by Aetibar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gift Shop Website Development & Digital Marketing | Aetibar",
    description:
      "Website development, local SEO, social media marketing, paid advertising, and AI automation solutions for gift shops.",
    creator: "@Aetibar_",
    images: [
      "https://www.aetibar.in/images/industries/gift-shops/gift-shop-hero-curated.jpg",
    ],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Gift Shops Digital Solutions",
  serviceType:
    "Website Development, Local SEO, Social Media Marketing, Paid Advertising, Graphic Design & AI Automation for Gift Shops",
  url: canonicalUrl,
  description:
    "Digital solutions for gift shops, hamper studios, personalised gift boutiques, and home decor gifting stores.",
  provider: {
    "@type": "Organization",
    name: "Aetibar",
    url: "https://www.aetibar.in",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: giftShopFaqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function GiftShopsIndustryPage() {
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
      <GiftShopsLandingPage />
    </>
  );
}
