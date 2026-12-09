import React from "react";
import { Metadata } from "next";
import ManufacturingLandingPage from "../../../components/industries/manufacturing/ManufacturingLandingPage";
import { manufacturingFaqs } from "../../../components/industries/manufacturing/manufacturingData";

const canonicalUrl = "https://www.aetibar.in/industries/manufacturing";

export const metadata: Metadata = {
  title: {
    absolute:
      "Digital Solutions & Website Development for Manufacturing Businesses | Aetibar",
  },
  description:
    "Explore website development, SEO, social media marketing, paid advertising, graphic design, and AI automation solutions for manufacturing and industrial businesses by Aetibar.",
  keywords: [
    "Manufacturing website development",
    "Digital marketing for manufacturing companies",
    "B2B manufacturing SEO",
    "Industrial website design",
    "Product catalogue website for manufacturers",
    "Social media marketing for industrial businesses",
    "Paid advertising for manufacturers",
    "Digital solutions for manufacturing businesses",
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
    title:
      "Digital Solutions & Website Development for Manufacturing Businesses | Aetibar",
    description:
      "Websites, product catalogues, SEO, social media marketing, paid advertising, and AI automation for manufacturing and industrial businesses by Aetibar.",
    url: canonicalUrl,
    siteName: "Aetibar",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://www.aetibar.in/images/industries/manufacturing/mfg-hero-showcase.jpg",
        width: 1376,
        height: 768,
        alt: "Manufacturing & Industrial Digital Solutions by Aetibar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Digital Solutions for Manufacturing Businesses | Aetibar",
    description:
      "Websites, product catalogues, SEO, social media, and digital advertising for manufacturing and industrial businesses.",
    creator: "@Aetibar_",
    images: [
      "https://www.aetibar.in/images/industries/manufacturing/mfg-hero-showcase.jpg",
    ],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Solutions for Manufacturing Businesses",
  serviceType:
    "Website Development, SEO, Social Media Marketing, Paid Advertising, Graphic Design & AI Automation for Manufacturing Businesses",
  url: canonicalUrl,
  description:
    "Digital solutions helping manufacturing and industrial businesses showcase products, facilities, and capabilities and simplify B2B buyer enquiries.",
  provider: {
    "@type": "Organization",
    name: "Aetibar",
    url: "https://www.aetibar.in",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: manufacturingFaqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function ManufacturingIndustryPage() {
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
      <ManufacturingLandingPage />
    </>
  );
}
