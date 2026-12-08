import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { workProjects, getWorkProjectBySlug } from "../../../data/workData";
import AurenCaseStudy from "../../../components/work/auren/AurenCaseStudy";
import RoyalMarbleCaseStudy from "../../../components/work/royal-marble/RoyalMarbleCaseStudy";
import PremiumCollectionsCaseStudy from "../../../components/work/premium-collections/PremiumCollectionsCaseStudy";
import IronvaultCaseStudy from "../../../components/work/ironvault/IronvaultCaseStudy";
import OakHavenCaseStudy from "../../../components/work/oak-haven/OakHavenCaseStudy";
import PaidAdsCreativeShowcaseCaseStudy from "../../../components/work/paid-ads-showcase/PaidAdsCreativeShowcaseCaseStudy";
import SeoSearchVisibilityCaseStudy from "../../../components/work/seo-showcase/SeoSearchVisibilityCaseStudy";
import SmmContentPresenceCaseStudy from "../../../components/work/smm-showcase/SmmContentPresenceCaseStudy";
import SmmMonthlyCampaignCaseStudy from "../../../components/work/smm-monthly/SmmMonthlyCampaignCaseStudy";
import AiLeadAutomationCaseStudy from "../../../components/work/ai-lead-automation/AiLeadAutomationCaseStudy";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return workProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getWorkProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Aetibar",
    };
  }

  const title = `${project.title} | Case Study | Aetibar`;
  const description = project.summary;
  const canonicalUrl = `https://www.aetibar.in/work/${project.slug}`;

  return {
    title,
    description,
    keywords: [
      project.title,
      project.clientType,
      project.category || "Digital Solutions",
      "Aetibar Case Study",
      "Web Development",
      "Aetibar Portfolio",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Aetibar",
      type: "article",
      locale: "en_IN",
      images: [
        {
          url: `https://www.aetibar.in${project.image}`,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@Aetibar_",
      images: [`https://www.aetibar.in${project.image}`],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getWorkProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: project.title,
    description: project.summary,
    image: `https://www.aetibar.in${project.image}`,
    author: {
      "@type": "Organization",
      name: "Aetibar",
      url: "https://www.aetibar.in",
    },
    publisher: {
      "@type": "Organization",
      name: "Aetibar",
      url: "https://www.aetibar.in",
      logo: "https://www.aetibar.in/logo.jpeg",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.aetibar.in/work/${project.slug}`,
    },
  };

  if (project.slug === "auren-luxury-real-estate-website") {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema),
          }}
        />
        <AurenCaseStudy project={project} />
      </>
    );
  }

  if (project.slug === "royal-marble-industries-website") {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema),
          }}
        />
        <RoyalMarbleCaseStudy project={project} />
      </>
    );
  }

  if (project.slug === "premium-collections-ecommerce-website") {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema),
          }}
        />
        <PremiumCollectionsCaseStudy project={project} />
      </>
    );
  }

  if (project.slug === "ironvault-fitness-mobile-app-concept") {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema),
          }}
        />
        <IronvaultCaseStudy project={project} />
      </>
    );
  }

  if (project.slug === "oak-haven-paid-advertising-campaign") {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema),
          }}
        />
        <OakHavenCaseStudy project={project} />
      </>
    );
  }

  if (project.slug === "paid-advertising-creative-showcase") {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema),
          }}
        />
        <PaidAdsCreativeShowcaseCaseStudy project={project} />
      </>
    );
  }

  if (project.slug === "seo-search-visibility-showcase") {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema),
          }}
        />
        <SeoSearchVisibilityCaseStudy project={project} />
      </>
    );
  }

  if (project.slug === "social-media-marketing-showcase") {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema),
          }}
        />
        <SmmContentPresenceCaseStudy project={project} />
      </>
    );
  }

  if (project.slug === "social-media-management-monthly-campaign") {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema),
          }}
        />
        <SmmMonthlyCampaignCaseStudy project={project} />
      </>
    );
  }

  if (project.slug === "ai-lead-management-automation") {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleSchema),
          }}
        />
        <AiLeadAutomationCaseStudy project={project} />
      </>
    );
  }

  notFound();
}
