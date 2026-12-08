"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Box, Container, Typography, Grid, Button, Chip } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import { WorkProject } from "../../../data/workData";
import {
  ProjectScrollProgress,
  ProjectHeroEntrance,
  ProjectScrollReveal,
  ProjectAnimatedFrame,
  ProjectHoverCard,
} from "../ProjectMotion";

interface Props {
  project: WorkProject;
}

const seoDeliverablesScope = [
  {
    title: "Complete Website SEO Audit",
    desc: "Full inspection of page titles, meta descriptions, headings, broken links, indexing gaps, and site structure.",
  },
  {
    title: "Keyword Research",
    desc: "Mapping buyer-intent commercial terms and informational topics to the right service and resource pages.",
  },
  {
    title: "On-Page SEO",
    desc: "Improving titles, descriptions, H1–H3 structure, keyword placement, image alt text, and internal links.",
  },
  {
    title: "Technical SEO",
    desc: "Checking XML sitemaps, robots rules, canonical tags, mobile layout, Core Web Vitals, and schema markup.",
  },
  {
    title: "Local SEO",
    desc: "Optimizing Google Business Profiles, business categories, local citations, review replies, and city landing pages.",
  },
  {
    title: "Content Optimization",
    desc: "Structuring service copy and educational articles so visitors get clear answers aligned with search intent.",
  },
  {
    title: "SEO Strategy",
    desc: "Prioritizing page updates, content gaps, and internal linking roadmaps around real business goals.",
  },
  {
    title: "Monthly SEO Monitoring & Reporting",
    desc: "Clear monthly visibility updates tracking organic clicks, impressions, indexed pages, and priority URLs.",
  },
];

const auditHighlights = [
  "Page titles and meta descriptions reviewed per URL",
  "Missing or duplicate H1/H2/H3 headings flagged cleanly",
  "Image alt attributes and file hygiene audited",
  "404 broken internal links and redirect chains resolved",
  "Indexing parameters and canonical tags inspected",
  "Internal linking paths and page readability mapped",
];

function FramedVisual({
  src,
  alt,
  width,
  height,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
}) {
  return (
    <ProjectAnimatedFrame
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
    />
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <ProjectScrollReveal>
      <Box sx={{ maxWidth: 820, mb: { xs: 3.5, md: 4.5 } }}>
        <Typography
          sx={{
            fontSize: "0.78rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#3D765D",
            mb: 1,
          }}
        >
          {eyebrow}
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontFamily: '"DM Serif Display", serif',
            fontSize: { xs: "1.75rem", sm: "2.2rem", md: "2.55rem" },
            fontWeight: 400,
            color: "#183D35",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            mb: 1.5,
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            fontSize: { xs: "0.98rem", md: "1.06rem" },
            lineHeight: 1.68,
            color: "#52525B",
          }}
        >
          {description}
        </Typography>
      </Box>
    </ProjectScrollReveal>
  );
}

export default function SeoSearchVisibilityCaseStudy({ project }: Props) {
  const relatedServiceHref =
    project.relatedService?.href || "/services/seo-service-in-udaipur";

  return (
    <main
      style={{
        backgroundColor: "#FFFFFF",
        color: "#183D35",
        overflowX: "hidden",
      }}
    >
      <ProjectScrollProgress />
      {/* ===================================================================== */}
      {/* SECTION 1: PROJECT OVERVIEW + FEATURED WEBSITE SEO AUDIT (A)          */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          pt: { xs: 14, sm: 16, md: 18 },
          pb: { xs: 8, md: 11 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <ProjectHeroEntrance>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                mb: 3,
                flexWrap: "wrap",
              }}
            >
              <Link href="/work" style={{ textDecoration: "none" }}>
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.8,
                    color: "#3D765D",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    "&:hover": { color: "#183D35" },
                  }}
                >
                  <ArrowBackIcon sx={{ fontSize: 16 }} />
                  Back to All Work
                </Box>
              </Link>
              <Typography sx={{ color: "#A1A1AA", fontSize: "0.85rem" }}>
                /
              </Typography>
              <Typography
                sx={{ color: "#52525B", fontSize: "0.85rem", fontWeight: 500 }}
              >
                SEO
              </Typography>
            </Box>

            <Box
              sx={{
                maxWidth: 940,
                textAlign: "left",
                mb: { xs: 4, md: 5 },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1.2,
                  mb: 2.5,
                }}
              >
                <Chip
                  label="Self-Initiated Concept Project"
                  size="small"
                  sx={{
                    bgcolor: "#D8E5D5",
                    color: "#183D35",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    borderRadius: "9999px",
                    border: "1px solid rgba(61, 118, 93, 0.25)",
                  }}
                />
                <Chip
                  label="SEO"
                  size="small"
                  sx={{
                    bgcolor: "#FFFFFF",
                    color: "#183D35",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                    borderRadius: "9999px",
                    border: "1px solid rgba(24, 61, 53, 0.14)",
                  }}
                />
              </Box>

              <Typography
                variant="h1"
                sx={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: {
                    xs: "2rem",
                    sm: "2.65rem",
                    md: "3.2rem",
                    lg: "3.45rem",
                  },
                  fontWeight: 400,
                  color: "#183D35",
                  lineHeight: { xs: 1.18, md: 1.12 },
                  letterSpacing: "-0.025em",
                  textWrap: "balance",
                  mb: 2,
                }}
              >
                {project.title}
              </Typography>

              <Typography
                sx={{
                  fontSize: { xs: "1.02rem", sm: "1.14rem" },
                  lineHeight: 1.7,
                  color: "#52525B",
                  maxWidth: 780,
                  mb: 3.5,
                }}
              >
                Aetibar works on improving website structure, search visibility,
                content relevance, and technical SEO so businesses become easier
                to discover through search engines. Every report, comparison, and
                dashboard below is an illustrative concept deliverable—not a real
                client account or live search export.
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1.8,
                }}
              >
                <Link href="#seo-deliverables" style={{ textDecoration: "none" }}>
                  <Button
                    variant="contained"
                    endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                    sx={{
                      bgcolor: "#183D35",
                      color: "#FFFFFF",
                      borderRadius: "9999px",
                      px: 3.5,
                      py: 1.25,
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      transition: "all 0.25s ease",
                      "&:hover": { bgcolor: "#3D765D", transform: "translateY(-2px)" },
                    }}
                  >
                    Browse SEO Deliverables
                  </Button>
                </Link>

                <Link href="#deliverables-scope" style={{ textDecoration: "none" }}>
                  <Button
                    variant="outlined"
                    sx={{
                      color: "#183D35",
                      borderColor: "rgba(24, 61, 53, 0.24)",
                      bgcolor: "#FFFFFF",
                      borderRadius: "9999px",
                      px: 3,
                      py: 1.25,
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      transition: "all 0.25s ease",
                      "&:hover": { borderColor: "#3D765D", bgcolor: "#FFFFFF", transform: "translateY(-2px)" },
                    }}
                  >
                    What Aetibar Can Deliver
                  </Button>
                </Link>
              </Box>
            </Box>
          </ProjectHeroEntrance>

          {/* Deliverable A Preview right under Overview */}
          <FramedVisual
            src="/images/portfolio/seo-showcase/visual-1-seo-audit-report.png"
            alt="Sample Website SEO Audit Report Preview showing title tags, headings, image alt tags, broken links, and indexing observations"
            width={1400}
            height={812}
            priority
          />

          <Grid container spacing={2} sx={{ mt: 2.5 }}>
            {auditHighlights.map((item) => (
              <Grid key={item} size={{ xs: 12, sm: 6, md: 4 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.2,
                    px: 2,
                    py: 1.25,
                    bgcolor: "#FFFFFF",
                    borderRadius: "12px",
                    border: "1px solid rgba(24, 61, 53, 0.08)",
                  }}
                >
                  <CheckCircleOutlineRoundedIcon
                    sx={{ fontSize: 18, color: "#3D765D", flexShrink: 0 }}
                  />
                  <Typography
                    sx={{ fontSize: "0.86rem", color: "#183D35", fontWeight: 500 }}
                  >
                    {item}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2B: ON-PAGE SEO BEFORE & AFTER                                */}
      {/* ===================================================================== */}
      <Box
        id="seo-deliverables"
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="B · On-Page SEO"
            title="Before & After: Metadata, Headings & Internal Links"
            description="Practical side-by-side comparison showing how Aetibar upgrades generic page titles, unstructured H1/H2 hierarchy, image alt tags, and internal links on a sample furniture page."
          />

          <FramedVisual
            src="/images/portfolio/seo-showcase/visual-2-onpage-seo-comparison.png"
            alt="Before and after on-page SEO comparison showing SERP title snippet, H1-H3 headings, keyword placement, image alt text, and internal links"
            width={1400}
            height={729}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2C: TECHNICAL SEO PREVIEW                                     */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="C · Technical SEO"
            title="Crawlability, Canonicals, Core Web Vitals & Schema"
            description="Simplified technical inspection covering XML sitemaps, robots rules, duplicate parameter handling, responsive viewport checks, performance metrics, and JSON-LD structured data."
          />

          <FramedVisual
            src="/images/portfolio/seo-showcase/visual-3-technical-seo-audit.png"
            alt="Technical SEO audit preview displaying XML sitemap, robots.txt, canonical URL tags, mobile layout checks, Core Web Vitals targets, and JSON-LD schema"
            width={1400}
            height={739}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2D: LOCAL SEO & GOOGLE BUSINESS PROFILE PREVIEW               */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="D · Local SEO"
            title="Google Business Profile & Location Landing Page Concept"
            description="Sample optimization mockup for a fictional Udaipur cafe illustrating primary category alignment, keyword-aware descriptions, review response phrasing, NAP citations, and local page structure."
          />

          <FramedVisual
            src="/images/portfolio/seo-showcase/visual-4-local-seo-gbp.png"
            alt="Sample Local SEO and Google Business Profile concept optimization preview for a fictional local cafe"
            width={1400}
            height={609}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2E: KEYWORD RESEARCH & CONTENT STRATEGY                       */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="E · Keyword Research & Content Strategy"
            title="Intent Mapping, Content Gaps & Page Roadmap"
            description="Sample keyword matrix demonstrating how Aetibar separates commercial service keywords from educational blog topics using illustrative search volume and difficulty figures."
          />

          <FramedVisual
            src="/images/portfolio/seo-showcase/visual-5-keyword-research-matrix.png"
            alt="Sample keyword research spreadsheet mapping commercial, comparison, and informational search intent with illustrative keyword metrics"
            width={1400}
            height={651}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2F: SEO CONTENT OPTIMIZATION COMPARISON                       */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="F · SEO Content Optimization"
            title="Structuring Service & Guide Copy Around Real Questions"
            description="Visual comparison turning an unfocused draft into an intent-matched guide with a concise meta snippet, logical headings, specification clarity, and relevant internal links."
          />

          <FramedVisual
            src="/images/portfolio/seo-showcase/visual-6-content-optimization.png"
            alt="Content optimization before and after comparison highlighting search intent alignment, suggested title, meta description, H1/H2 structure, and internal links"
            width={1400}
            height={557}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2G: SAMPLE SEO & ANALYTICS REPORTING DASHBOARD                */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="G · SEO Reporting & Analytics View"
            title="Illustrative Monthly Search Visibility & Analytics Dashboard"
            description="Custom-designed sample reporting dashboard layout tracking organic clicks, search impressions, average position, indexed pages, keyword tiers, and landing-page engagement using illustrative mockup data."
          />

          <FramedVisual
            src="/images/portfolio/seo-showcase/visual-7-seo-reporting-dashboard.png"
            alt="Sample SEO and search analytics reporting dashboard mockup displaying illustrative organic clicks, impressions, average position, indexed pages, and landing page rows"
            width={1400}
            height={814}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 3: 7-STEP SEO WORKFLOW                                        */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="Execution Process"
            title="How Aetibar Approaches Every SEO Engagement"
            description="A transparent seven-stage sequence moving systematically from audit diagnostics and keyword mapping to ongoing technical fixes and reporting."
          />

          <FramedVisual
            src="/images/portfolio/seo-showcase/visual-8-seo-workflow.png"
            alt="7-step SEO workflow diagram: Website Audit, Keyword Research, SEO Strategy, On-Page SEO, Technical SEO, Content Optimization, Monitoring and Reporting"
            width={1400}
            height={314}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 4: WHAT AETIBAR CAN DELIVER + FINAL CTA                       */}
      {/* ===================================================================== */}
      <Box
        id="deliverables-scope"
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#F7F7F2",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="Deliverables Overview"
            title="What Aetibar Can Deliver for Your Website"
            description="Clear, practical search foundations built around clean site architecture, honest expectations, and measurable organic discovery."
          />

          <Grid container spacing={2.5} sx={{ mb: { xs: 6, md: 8 } }}>
            {seoDeliverablesScope.map((item, idx) => (
              <Grid key={item.title} size={{ xs: 12, sm: 6, md: 3 }}>
                <ProjectHoverCard delay={(idx % 4) * 0.06}>
                  <Box
                    sx={{
                      height: "100%",
                      p: 3,
                      bgcolor: "#FFFFFF",
                      borderRadius: "16px",
                      border: "1px solid rgba(24, 61, 53, 0.1)",
                      transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                      "&:hover": {
                        borderColor: "rgba(61, 118, 93, 0.35)",
                        boxShadow: "0 14px 30px -14px rgba(24, 61, 53, 0.15)",
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "1.02rem",
                        fontWeight: 700,
                        color: "#183D35",
                        mb: 1,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.88rem",
                        lineHeight: 1.6,
                        color: "#52525B",
                      }}
                    >
                      {item.desc}
                    </Typography>
                  </Box>
                </ProjectHoverCard>
              </Grid>
            ))}
          </Grid>

          <Box
            sx={{
              p: { xs: 3.5, sm: 5 },
              bgcolor: "#FFFFFF",
              borderRadius: "20px",
              border: "1px solid rgba(24, 61, 53, 0.12)",
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { xs: "flex-start", md: "center" },
              justifyContent: "space-between",
              gap: 3,
            }}
          >
            <Box sx={{ maxWidth: 680 }}>
              <Typography
                variant="h3"
                sx={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: { xs: "1.55rem", md: "2rem" },
                  fontWeight: 400,
                  color: "#183D35",
                  mb: 1,
                }}
              >
                Want an SEO Audit &amp; Visibility Plan for Your Site?
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.96rem",
                  lineHeight: 1.65,
                  color: "#52525B",
                }}
              >
                Explore Aetibar&apos;s SEO service scope or share your website URL
                for a structured initial walkthrough.
              </Typography>
            </Box>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
              <Link href={relatedServiceHref} style={{ textDecoration: "none" }}>
                <Button
                  variant="outlined"
                  sx={{
                    color: "#183D35",
                    borderColor: "rgba(24, 61, 53, 0.25)",
                    borderRadius: "9999px",
                    px: 3,
                    py: 1.15,
                    fontSize: "0.92rem",
                    fontWeight: 600,
                    "&:hover": { borderColor: "#183D35", bgcolor: "#F7F7F2" },
                  }}
                >
                  View SEO Services
                </Button>
              </Link>
              <Link href="/contact" style={{ textDecoration: "none" }}>
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                  sx={{
                    bgcolor: "#183D35",
                    color: "#FFFFFF",
                    borderRadius: "9999px",
                    px: 3.2,
                    py: 1.15,
                    fontSize: "0.92rem",
                    fontWeight: 700,
                    "&:hover": { bgcolor: "#3D765D" },
                  }}
                >
                  Request SEO Review
                </Button>
              </Link>
            </Box>
          </Box>
        </Container>
      </Box>
    </main>
  );
}
