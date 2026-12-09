import React from "react";
import { Metadata } from "next";
import ClinicsLandingPage from "../../../components/industries/clinics/ClinicsLandingPage";
import { clinicFaqs } from "../../../components/industries/clinics/clinicsData";

const canonicalUrl = "https://www.aetibar.in/industries/clinics";

export const metadata: Metadata = {
  title: {
    absolute: "Clinics & Healthcare Digital Solutions | Aetibar",
  },
  description:
    "Explore website development, local SEO, social media marketing, paid advertising, and AI automation solutions for clinics and healthcare businesses by Aetibar.",
  keywords: [
    "Digital marketing for clinics",
    "Clinic website development",
    "SEO for clinics",
    "Local SEO for doctors",
    "Social media marketing for clinics",
    "Healthcare website design",
    "Dental clinic website design",
    "Clinic appointment enquiry website",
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
    title: "Clinics & Healthcare Digital Solutions | Aetibar",
    description:
      "Explore website development, local SEO, social media marketing, paid advertising, and AI automation solutions for clinics and healthcare businesses by Aetibar.",
    url: canonicalUrl,
    siteName: "Aetibar",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://www.aetibar.in/images/industries/clinics/clinic-reception.jpg",
        width: 1200,
        height: 675,
        alt: "Clinics & Healthcare Digital Solutions by Aetibar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clinics & Healthcare Digital Solutions | Aetibar",
    description:
      "Website development, local SEO, social media marketing, paid advertising, and AI automation solutions for clinics.",
    creator: "@Aetibar_",
    images: [
      "https://www.aetibar.in/images/industries/clinics/clinic-reception.jpg",
    ],
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Clinics & Healthcare Digital Solutions",
  serviceType: "Website Development, Local SEO, Social Media Marketing, Paid Advertising & AI Automation for Clinics",
  url: canonicalUrl,
  description:
    "Digital services for dental, skin, gynaecology, eye, physiotherapy, general, and multispeciality clinics—helping healthcare businesses improve online visibility and simplify patient enquiries.",
  provider: {
    "@type": "Organization",
    name: "Aetibar",
    url: "https://www.aetibar.in",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: clinicFaqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function ClinicsIndustryPage() {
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
      <ClinicsLandingPage />
    </>
  );
}
