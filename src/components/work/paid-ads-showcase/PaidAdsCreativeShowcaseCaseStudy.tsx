"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Chip,
  Stack,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import { WorkProject } from "../../../data/workData";
import {
  ProjectScrollProgress,
  ProjectHeroEntrance,
  ProjectScrollReveal,
  ProjectHoverCard,
} from "../ProjectMotion";

interface Props {
  project: WorkProject;
}

const platformFormats = [
  {
    num: "01",
    name: "Instagram & Facebook Feed",
    desc: "Clean 4:5 or 1:1 visual framing designed for everyday feed discovery with strong product photography and clear CTA buttons.",
  },
  {
    num: "02",
    name: "Instagram Stories & Reels",
    desc: "Full-screen vertical 9:16 layouts built around focal subject framing, concise top-bottom hierarchy, and single-tap actions.",
  },
  {
    num: "03",
    name: "Facebook Carousel",
    desc: "Swipeable multi-card format presenting multiple SKUs, room setups, or benefit steps with individual card links.",
  },
  {
    num: "04",
    name: "Google Search Ads",
    desc: "High-intent text copy matching search queries directly, supported by structured sitelink extensions (format preview only).",
  },
  {
    num: "05",
    name: "Google Display Ads",
    desc: "Lightweight responsive visual banners pairing brand headline, product image, and clear call-to-action across partner placements.",
  },
];

const serviceCapabilities = [
  {
    title: "Ad Creative Design",
    desc: "Clean product photography framing, layout hierarchy, and platform-native static and carousel assets tailored to your brand.",
  },
  {
    title: "Campaign Setup",
    desc: "Structured campaign and ad-set organization separated by awareness, product discovery, traffic, and lead goals.",
  },
  {
    title: "Audience Targeting",
    desc: "Thoughtful segmentation across location, buyer interests, intent signals, and search keyword themes.",
  },
  {
    title: "Meta Ads Management",
    desc: "Full execution across Instagram Feed, Stories, Reels, and Facebook placements with ongoing creative refreshes.",
  },
  {
    title: "Google Ads Management",
    desc: "Intent-led Search, Display, and Shopping-ready structures built around relevant buyer keywords.",
  },
  {
    title: "Retargeting Campaigns",
    desc: "Follow-up creative sequences designed for website visitors, product browsers, and past social engagers.",
  },
  {
    title: "Campaign Monitoring & Optimization",
    desc: "Regular pacing checks, creative testing reviews, and negative-keyword pruning to improve ad efficiency.",
  },
  {
    title: "Performance Reporting",
    desc: "Transparent summaries connecting clicks, landing-page engagement, enquiries, and cost metrics.",
  },
];

export default function PaidAdsCreativeShowcaseCaseStudy({ project }: Props) {
  const relatedServiceHref =
    project.relatedService?.href ||
    "/services/performance-marketing-company-in-udaipur";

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
      {/* SECTION 1: PROJECT OVERVIEW                                           */}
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
                Paid Advertising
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
                  label="Paid Advertising"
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
                  fontSize: { xs: "1.02rem", sm: "1.15rem" },
                  lineHeight: 1.7,
                  color: "#52525B",
                  maxWidth: 760,
                  mb: 3.5,
                }}
              >
                A look at the advertising creatives and campaign experiences
                Aetibar can create to help businesses reach the right audience. All
                sample brands, products, offers, and ad mockups below are
                illustrative concept demonstrations.
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1.8,
                }}
              >
                <Link href="#creative-showcase" style={{ textDecoration: "none" }}>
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
                    Browse Sample Ad Creatives
                  </Button>
                </Link>

                <Link href="#capabilities" style={{ textDecoration: "none" }}>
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
                    What Aetibar Can Handle
                  </Button>
                </Link>
              </Box>
            </Box>
          </ProjectHeroEntrance>

          {/* Visual 1: Main Campaign Creative Showcase */}
          <ProjectScrollReveal>
            <Box
              sx={{
                bgcolor: "#FFFFFF",
                p: { xs: 1, sm: 1.5 },
                borderRadius: { xs: "16px", md: "22px" },
                border: "1px solid rgba(24, 61, 53, 0.1)",
                boxShadow: "0 16px 40px -16px rgba(24, 61, 53, 0.1)",
                transition: "transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 24px 48px -16px rgba(24, 61, 53, 0.18)",
                  borderColor: "rgba(61, 118, 93, 0.35)",
                },
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16 / 10",
                  borderRadius: { xs: "12px", md: "16px" },
                  overflow: "hidden",
                  bgcolor: "#F7F7F2",
                }}
              >
                <Image
                  src="/images/portfolio/paid-ads-showcase/visual-1-main-showcase.png"
                  alt="Multi-industry concept advertising creatives across E-commerce, Real Estate, Education, and Hospitality"
                  fill
                  priority
                  sizes="(max-width: 1200px) 100vw, 1400px"
                  style={{ objectFit: "cover", objectPosition: "top center" }}
                />
              </Box>
            </Box>
          </ProjectScrollReveal>
          <Typography
            sx={{
              mt: 1.8,
              fontSize: "0.84rem",
              color: "#52525B",
              textAlign: "left",
            }}
          >
            Self-Initiated Concept Project—sample advertisements shown are
            concept design examples illustrating Aetibar&apos;s creative breadth, not
            published client campaigns.
          </Typography>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2: ADVERTISING CREATIVE SHOWCASE BY BUSINESS CATEGORY         */}
      {/* ===================================================================== */}
      <Box
        component="section"
        id="creative-showcase"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ maxWidth: 760, mb: { xs: 6, md: 8 } }}>
            <Typography
              sx={{
                fontSize: "0.78rem",
                fontWeight: 700,
                color: "#3D765D",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                mb: 1.2,
              }}
            >
              Industry Creative Showcase
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: { xs: "1.85rem", sm: "2.35rem", md: "2.65rem" },
                fontWeight: 400,
                color: "#183D35",
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
                mb: 1.5,
              }}
            >
              Sample Ad Creatives Across Four Sectors
            </Typography>
            <Typography sx={{ fontSize: "0.98rem", color: "#52525B", lineHeight: 1.7 }}>
              Different businesses need distinct visual tone, offer hierarchy,
              and CTA framing. Below are concept creative sets spanning
              e-commerce products, real estate launches, education admissions, and
              local consumer services.
            </Typography>
          </Box>

          <Stack spacing={{ xs: 8, md: 10 }}>
            {/* A. E-commerce Product Ads */}
            <Box>
              <Box sx={{ maxWidth: 720, mb: 3 }}>
                <Typography
                  sx={{
                    fontSize: "0.76rem",
                    fontWeight: 700,
                    color: "#3D765D",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    mb: 0.6,
                  }}
                >
                  A · E-Commerce Product Ads
                </Typography>
                <Typography
                  variant="h3"
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: { xs: "1.45rem", sm: "1.75rem" },
                    fontWeight: 400,
                    color: "#183D35",
                    mb: 0.8,
                  }}
                >
                  Feed, Story, Multi-Product Carousel &amp; Promotional Offer
                </Typography>
                <Typography sx={{ fontSize: "0.92rem", color: "#52525B", lineHeight: 1.65 }}>
                  Designed around clean studio product framing, clear sample
                  pricing, swipeable catalog cards, and bundle value callouts for
                  fictional brands (Verve Studio, Sōnō Audio, Botanica Studio).
                </Typography>
              </Box>
              <Box
                sx={{
                  p: { xs: 1, sm: 1.4 },
                  borderRadius: { xs: "16px", md: "22px" },
                  bgcolor: "#F7F7F2",
                  border: "1px solid rgba(24, 61, 53, 0.1)",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "1400 / 860",
                    borderRadius: { xs: "12px", md: "16px" },
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src="/images/portfolio/paid-ads-showcase/visual-2-ecommerce-ads.png"
                    alt="E-commerce sample ad creatives covering Meta Feed, Instagram Story, Product Carousel, and Promotional Offer"
                    fill
                    sizes="(max-width: 1200px) 100vw, 1400px"
                    style={{ objectFit: "cover", objectPosition: "top center" }}
                  />
                </Box>
              </Box>
            </Box>

            {/* B & C. Real Estate & Education Ads */}
            <Box>
              <Box sx={{ maxWidth: 740, mb: 3 }}>
                <Typography
                  sx={{
                    fontSize: "0.76rem",
                    fontWeight: 700,
                    color: "#3D765D",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    mb: 0.6,
                  }}
                >
                  B &amp; C · Real Estate &amp; Education Campaigns
                </Typography>
                <Typography
                  variant="h3"
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: { xs: "1.45rem", sm: "1.75rem" },
                    fontWeight: 400,
                    color: "#183D35",
                    mb: 0.8,
                  }}
                >
                  Project Launches, Syllabus Downloads &amp; Lead Forms
                </Typography>
                <Typography sx={{ fontSize: "0.92rem", color: "#52525B", lineHeight: 1.65 }}>
                  High-consideration sectors rely on trust and clear information
                  handoffs—such as property brochure downloads, floorplan views,
                  cohort admission announcements, and sample syllabus lead forms.
                </Typography>
              </Box>
              <Box
                sx={{
                  p: { xs: 1, sm: 1.4 },
                  borderRadius: { xs: "16px", md: "22px" },
                  bgcolor: "#F7F7F2",
                  border: "1px solid rgba(24, 61, 53, 0.1)",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "1400 / 860",
                    borderRadius: { xs: "12px", md: "16px" },
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src="/images/portfolio/paid-ads-showcase/visual-3-real-estate-education.png"
                    alt="Real Estate property promotion, launch story, and lead form ads alongside Education course and admission creatives"
                    fill
                    sizes="(max-width: 1200px) 100vw, 1400px"
                    style={{ objectFit: "cover", objectPosition: "top center" }}
                  />
                </Box>
              </Box>
            </Box>

            {/* D. Local Business Ads */}
            <Box>
              <Box sx={{ maxWidth: 740, mb: 3 }}>
                <Typography
                  sx={{
                    fontSize: "0.76rem",
                    fontWeight: 700,
                    color: "#3D765D",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    mb: 0.6,
                  }}
                >
                  D · Local Business &amp; Seasonal Creatives
                </Typography>
                <Typography
                  variant="h3"
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: { xs: "1.45rem", sm: "1.75rem" },
                    fontWeight: 400,
                    color: "#183D35",
                    mb: 0.8,
                  }}
                >
                  Hospitality, Boutique Fitness &amp; Festival Gifting Offers
                </Typography>
                <Typography sx={{ fontSize: "0.92rem", color: "#52525B", lineHeight: 1.65 }}>
                  Local-radius campaigns pairing appetizing plated photography,
                  welcoming Pilates studio trial passes, and warm seasonal
                  gifting edits with immediate local booking CTAs.
                </Typography>
              </Box>
              <Box
                sx={{
                  p: { xs: 1, sm: 1.4 },
                  borderRadius: { xs: "16px", md: "22px" },
                  bgcolor: "#F7F7F2",
                  border: "1px solid rgba(24, 61, 53, 0.1)",
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "1400 / 780",
                    borderRadius: { xs: "12px", md: "16px" },
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src="/images/portfolio/paid-ads-showcase/visual-4-local-business-ads.png"
                    alt="Local restaurant brunch promotion, Pilates trial pass offer, and seasonal festival gifting creatives"
                    fill
                    sizes="(max-width: 1200px) 100vw, 1400px"
                    style={{ objectFit: "cover", objectPosition: "top center" }}
                  />
                </Box>
              </Box>
            </Box>
          </Stack>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 3: PLATFORM FORMATS                                           */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ maxWidth: 760, mb: 5 }}>
            <Typography
              sx={{
                fontSize: "0.78rem",
                fontWeight: 700,
                color: "#3D765D",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                mb: 1.2,
              }}
            >
              Platform Adaptations
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: { xs: "1.85rem", sm: "2.35rem", md: "2.65rem" },
                fontWeight: 400,
                color: "#183D35",
                lineHeight: 1.2,
                mb: 1.5,
              }}
            >
              Adapting One Concept Across Every Placement
            </Typography>
            <Typography sx={{ fontSize: "0.96rem", color: "#52525B", lineHeight: 1.7 }}>
              Strong campaigns format the same offer naturally for how people
              browse each surface—illustrative format previews shown below, not
              published ad account screenshots.
            </Typography>
          </Box>

          <Box
            sx={{
              p: { xs: 1, sm: 1.4 },
              borderRadius: { xs: "16px", md: "22px" },
              bgcolor: "#FFFFFF",
              border: "1px solid rgba(24, 61, 53, 0.1)",
              mb: 4,
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                aspectRatio: "1400 / 820",
                borderRadius: { xs: "12px", md: "16px" },
                overflow: "hidden",
              }}
            >
              <Image
                src="/images/portfolio/paid-ads-showcase/visual-5-platform-formats.png"
                alt="Botanica Apothecary campaign adapted across Instagram Feed, Stories/Reels, Facebook Carousel, Google Search, and Google Display"
                fill
                sizes="(max-width: 1200px) 100vw, 1400px"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
            </Box>
          </Box>

          <Grid container spacing={2}>
            {platformFormats.map((fmt) => (
              <Grid size={{ xs: 12, sm: 6, lg: 2.4 }} key={fmt.num}>
                <Box
                  sx={{
                    p: 2.4,
                    borderRadius: "16px",
                    bgcolor: "#FFFFFF",
                    border: "1px solid rgba(24, 61, 53, 0.08)",
                    height: "100%",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "monospace",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      color: "#3D765D",
                      mb: 0.6,
                    }}
                  >
                    {fmt.num}
                  </Typography>
                  <Typography
                    sx={{ fontSize: "0.96rem", fontWeight: 700, color: "#183D35", mb: 0.6 }}
                  >
                    {fmt.name}
                  </Typography>
                  <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                    {fmt.desc}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 4: CAMPAIGN CREATIVE VARIATIONS                               */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ maxWidth: 760, mb: 4 }}>
            <Typography
              sx={{
                fontSize: "0.78rem",
                fontWeight: 700,
                color: "#3D765D",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                mb: 1.2,
              }}
            >
              Creative Testing Variations
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: { xs: "1.85rem", sm: "2.35rem", md: "2.65rem" },
                fontWeight: 400,
                color: "#183D35",
                lineHeight: 1.2,
                mb: 1.5,
              }}
            >
              Four Distinct Angles for a Single Product
            </Typography>
            <Typography sx={{ fontSize: "0.96rem", color: "#52525B", lineHeight: 1.7 }}>
              Rather than relying on a single static poster, Aetibar creates
              parallel creative variations—product detail, bundle offer,
              lifestyle context, and warm retargeting—so different buyer mindsets
              connect with the same offer.
            </Typography>
          </Box>

          <Box
            sx={{
              p: { xs: 1, sm: 1.4 },
              borderRadius: { xs: "16px", md: "22px" },
              bgcolor: "#F7F7F2",
              border: "1px solid rgba(24, 61, 53, 0.1)",
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                aspectRatio: "1400 / 620",
                borderRadius: { xs: "12px", md: "16px" },
                overflow: "hidden",
              }}
            >
              <Image
                src="/images/portfolio/paid-ads-showcase/visual-6-creative-variations.png"
                alt="Four creative variations for the same Verve Chronograph concept: Product-focused, Discount-focused, Lifestyle, and Retargeting"
                fill
                sizes="(max-width: 1200px) 100vw, 1400px"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 5: WORKFLOW & WHAT AETIBAR CAN HANDLE + CTA                   */}
      {/* ===================================================================== */}
      <Box
        component="section"
        id="capabilities"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#F7F7F2",
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ maxWidth: 740, mb: 4 }}>
            <Typography
              sx={{
                fontSize: "0.78rem",
                fontWeight: 700,
                color: "#3D765D",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                mb: 1.2,
              }}
            >
              Workflow &amp; Scope
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: { xs: "1.85rem", sm: "2.35rem", md: "2.65rem" },
                fontWeight: 400,
                color: "#183D35",
                lineHeight: 1.2,
                mb: 1.5,
              }}
            >
              What Aetibar Handles End-to-End
            </Typography>
            <Typography sx={{ fontSize: "0.96rem", color: "#52525B", lineHeight: 1.7 }}>
              From creative concepting and ad copywriting to Meta &amp; Google
              setup, retargeting sequences, and clear ongoing optimization.
            </Typography>
          </Box>

          {/* Visual 7: Compact Workflow Visual */}
          <Box
            sx={{
              p: { xs: 1, sm: 1.4 },
              borderRadius: { xs: "16px", md: "22px" },
              bgcolor: "#FFFFFF",
              border: "1px solid rgba(24, 61, 53, 0.1)",
              mb: 5,
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                aspectRatio: "1400 / 540",
                borderRadius: { xs: "12px", md: "16px" },
                overflow: "hidden",
              }}
            >
              <Image
                src="/images/portfolio/paid-ads-showcase/visual-7-workflow.png"
                alt="Aetibar five-stage advertising creative and campaign workflow"
                fill
                sizes="(max-width: 1200px) 100vw, 1400px"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
            </Box>
          </Box>

          {/* 8 Concise Capability Tiles */}
          <Grid container spacing={2} sx={{ mb: 8 }}>
            {serviceCapabilities.map((cap, idx) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={cap.title}>
                <ProjectHoverCard delay={(idx % 4) * 0.06}>
                  <Box
                    sx={{
                      p: 2.6,
                      borderRadius: "16px",
                      bgcolor: "#FFFFFF",
                      border: "1px solid rgba(24, 61, 53, 0.08)",
                      height: "100%",
                      transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                      "&:hover": {
                        borderColor: "rgba(61, 118, 93, 0.35)",
                        boxShadow: "0 14px 30px -14px rgba(24, 61, 53, 0.15)",
                      },
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.9, mb: 0.8 }}>
                      <CheckCircleOutlineRoundedIcon
                        sx={{ fontSize: 17, color: "#3D765D", flexShrink: 0 }}
                      />
                      <Typography sx={{ fontSize: "0.96rem", fontWeight: 700, color: "#183D35" }}>
                        {cap.title}
                      </Typography>
                    </Box>
                    <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                      {cap.desc}
                    </Typography>
                  </Box>
                </ProjectHoverCard>
              </Grid>
            ))}
          </Grid>

          {/* CTA Card */}
          <Box
            sx={{
              maxWidth: 920,
              mx: "auto",
              p: { xs: 4, sm: 6, md: 7 },
              borderRadius: { xs: "20px", md: "26px" },
              bgcolor: "#FFFFFF",
              border: "1px solid rgba(24, 61, 53, 0.1)",
              textAlign: "left",
            }}
          >
            <Typography
              sx={{
                fontSize: "0.78rem",
                fontWeight: 700,
                color: "#3D765D",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                mb: 1.5,
              }}
            >
              Paid Advertising Service
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: { xs: "1.9rem", sm: "2.4rem", md: "2.75rem" },
                fontWeight: 400,
                color: "#183D35",
                lineHeight: 1.2,
                mb: 2,
              }}
            >
              Ready to Build Custom Ad Creatives &amp; Campaigns for Your Business?
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1rem", sm: "1.06rem" },
                color: "#52525B",
                maxWidth: 660,
                lineHeight: 1.7,
                mb: 4,
              }}
            >
              Explore how Aetibar designs sector-specific creatives, platform
              formats, and targeted campaigns across Meta and Google Ads.
            </Typography>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
              <Link href="/contact" style={{ textDecoration: "none" }}>
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 17 }} />}
                  sx={{
                    bgcolor: "#183D35",
                    color: "#FFFFFF",
                    borderRadius: "9999px",
                    px: 4,
                    py: 1.4,
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    "&:hover": { bgcolor: "#3D765D" },
                  }}
                >
                  Discuss Your Campaign
                </Button>
              </Link>

              <Link href={relatedServiceHref} style={{ textDecoration: "none" }}>
                <Button
                  variant="outlined"
                  sx={{
                    color: "#183D35",
                    borderColor: "rgba(24, 61, 53, 0.24)",
                    bgcolor: "#FFFFFF",
                    borderRadius: "9999px",
                    px: 3.5,
                    py: 1.4,
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    "&:hover": { borderColor: "#3D765D", bgcolor: "#FFFFFF" },
                  }}
                >
                  Explore Paid Advertising Service
                </Button>
              </Link>
            </Box>
          </Box>
        </Container>
      </Box>
    </main>
  );
}
