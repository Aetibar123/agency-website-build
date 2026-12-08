"use client";
import React, { useState } from "react";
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
import { motion } from "framer-motion";
import { WorkProject } from "../../../data/workData";
import { ProjectScrollProgress } from "../ProjectMotion";

interface Props {
  project: WorkProject;
}

const metaCampaigns = [
  {
    name: "01 · Brand Awareness Campaign",
    objective: "Brand Recall & Visual Discovery",
    audience: "Urban homeowners & families furnishing new residences",
    signals: "Interior Design, Modern Architecture, Home Decor",
    format: "Instagram Feed & 9:16 Story",
    creative: "Sunlit living room film & Atelier Lounge Chair visual framing craftsmanship",
    destination: "/collections/living",
    action: "Explore the collection aesthetic & build a retargeting video viewer pool",
  },
  {
    name: "02 · Product Discovery Campaign",
    objective: "Multi-Piece Browsing",
    audience: "Interior design enthusiasts & 1–2% Lookalike concept pool",
    signals: "Handcrafted Solid Wood, Scandinavian Oak, Bouclé Sofas",
    format: "Multi-Product Carousel Ad",
    creative: "Swipeable cards comparing Oslo Oak Dining Table & Kyoto Walnut Credenza",
    destination: "/collections/dining & /collections/storage",
    action: "Compare silhouettes, wood finishes, and indicative pricing side by side",
  },
  {
    name: "03 · Website Traffic Campaign",
    objective: "Qualified Site Visits",
    audience: "Browsers actively engaging with architectural home content",
    signals: "Solid Oak Furniture, Living Room Inspiration, Timber Care",
    format: "Single-Image Feed + Story CTA",
    creative: "Close-up joinery & curved bouclé sofa introducing timber durability",
    destination: "/products/crafted-living-series",
    action: "Read exact wood dimensions, delivery lead times, and care notes",
  },
  {
    name: "04 · Retargeting Campaign",
    objective: "Studio & Quote Enquiries",
    audience: "30-day website product viewers & Instagram ad engagers",
    signals: "Custom audience — visited product pages without submitting an enquiry",
    format: "Retargeting Offer & Reminder Ad",
    creative: "\"Still Considering the Oslo Oak Table?\" offering complimentary swatches",
    destination: "/studio-consultation",
    action: "Book a private studio consult or request free oak & walnut sample swatches",
  },
];

const googleCampaigns = [
  {
    name: "01 · High-Intent Search Campaign",
    objective: "Capture Active Furniture Buyers",
    audience: "Shoppers actively searching purchase queries across metro cities",
    signals: "\"solid oak dining table online\", \"walnut wood credenza\", \"modern boucle sofa\"",
    format: "Responsive Search Ad + 4 Sitelink Extensions",
    creative: "Exact query-matched headline highlighting handcrafted oak & swatch kits",
    destination: "/collections/dining (message-matched)",
    action: "Enter directly into filtered dining tables to request a quote",
  },
  {
    name: "02 · Shopping Campaign Concept",
    objective: "Visual Price & Style Comparison",
    audience: "Comparison shoppers searching specific timber pieces (product feed assumed)",
    signals: "Structured Google Merchant product feed tagged by wood type, room & price",
    format: "Google Shopping Product Cards",
    creative: "Clean isolated photography showing Oslo Dining Table & Kyoto Credenza prices",
    destination: "/products/[item-slug]",
    action: "Open exact furniture product detail page from search results",
  },
  {
    name: "03 · Remarketing Strategy",
    objective: "Recover Undecided Visitors",
    audience: "Users who clicked Search or Shopping listings without enquiring",
    signals: "30-day website visitor list across Display & Discovery placements",
    format: "Responsive Display Reminder Banner",
    creative: "Timber swatch guarantee & one-on-one interior pairing invitation",
    destination: "/studio-consultation",
    action: "Return to shortlisted piece and book consultation",
  },
];

const metaCreativeDetails = [
  {
    num: "01",
    format: "Instagram & Facebook Feed Ad",
    headline: "Crafted Timber Living Series",
    copy: "Architectural silhouettes in solid European white oak and heavy bouclé—designed for homes built with intention.",
    cta: "Explore Living",
    why: "Stops scrolling with natural daylight living-room photography and positions the brand around calm architectural craft rather than discounting.",
  },
  {
    num: "02",
    format: "Instagram Story Ad (9:16)",
    headline: "Atelier Saddle & Oak Chair",
    copy: "Limited studio run — hand-rubbed oak joinery meets full-grain vegetable-tanned leather.",
    cta: "View Piece ↗",
    why: "Vertical full-screen framing showcases one hero silhouette clearly for thumb-scrolling Story viewers with a single direct tap link.",
  },
  {
    num: "03",
    format: "Multi-Product Carousel Ad",
    headline: "Oslo 6-Seater Oak Table & Kyoto Fluted Credenza",
    copy: "Compare dining tables, walnut storage, and signature lounge pieces before requesting your bespoke studio quote.",
    cta: "Shop Dining / Shop Storage",
    why: "Lets prospective buyers swipe through distinct furniture categories and indicative pricing in one impression before visiting the website.",
  },
];

const googleAndRetargetingDetails = [
  {
    num: "04",
    format: "Google Search Ad Preview",
    headline: "Oak & Haven® Solid Oak Dining | Handcrafted Architectural Furniture",
    copy: "Heirloom dining tables, walnut credenzas & upholstered bouclé seating made to order. Request timber swatches or book a private studio consultation.",
    cta: "4 Sitelinks (Dining Tables · Timber Swatch Kit · Living Sofas · Showroom Consult)",
    why: "Matches high-intent commercial searches immediately and gives four fast shortcuts based on whether the buyer wants products or swatches.",
  },
  {
    num: "05",
    format: "Warm Website Retargeting Ad",
    headline: "Still Considering the Oslo Oak Table?",
    copy: "Compare room dimensions, natural oil vs matte lacquer finishes, and request a complimentary timber swatch box or studio quote.",
    cta: "Request Quote",
    why: "Addresses the exact hesitation of high-ticket furniture buyers (touching real wood grain and checking sizing) instead of repeating a generic brand pitch.",
  },
];

const audienceReasons = [
  {
    title: "Homeowners & Renovation Planners",
    why: "People moving into new residences or renovating actively buy anchor pieces like sofas and dining tables—high visual recall on Meta keeps Oak & Haven top of mind.",
  },
  {
    title: "Interior Design Enthusiasts",
    why: "Readers following architectural aesthetics appreciate solid oak joinery and bouclé upholstery, driving higher ad engagement and qualified Carousel discovery.",
  },
  {
    title: "Active Furniture Searchers (Google)",
    why: "Users searching terms like 'solid oak dining table india' already have purchase intent—Search & Shopping ads intercept them at the decision stage.",
  },
  {
    title: "Warm 30-Day Website Visitors",
    why: "High-value furniture takes days to evaluate. Retargeting people who viewed product pages recovers intent using swatch offers and studio consultations.",
  },
];

const dashboardTabs = [
  {
    id: "meta",
    label: "Meta Ads Manager (Simulated)",
    src: "/images/portfolio/oak-haven/visual-1-meta-ads-dashboard.png",
    alt: "Simulated Meta Ads Manager campaign dashboard showing planned ₹32,000 budget across 4 campaigns",
    caption:
      "Proposed Meta Ads Manager structure (₹32,000/month planned budget across Awareness, Discovery, Traffic, and Retargeting). Metrics marked (*) are simulated planning benchmarks—not real campaign spend.",
  },
  {
    id: "google",
    label: "Google Ads Dashboard (Simulated)",
    src: "/images/portfolio/oak-haven/visual-2-google-ads-dashboard.png",
    alt: "Simulated Google Ads overview dashboard showing planned ₹18,000 budget across Search, Shopping concept, and Remarketing",
    caption:
      "Proposed Google Ads account view (₹18,000/month planned across Search, Shopping concept, and Display Remarketing) paired with commercial search keywords. All numbers are illustrative planning assumptions.",
  },
] as const;

export default function OakHavenCaseStudy({ project }: Props) {
  const [activeDash, setActiveDash] =
    useState<(typeof dashboardTabs)[number]["id"]>("meta");

  const currentDash =
    dashboardTabs.find((d) => d.id === activeDash) || dashboardTabs[0];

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
          <ProjectScrollProgress />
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

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Box
              sx={{
                maxWidth: 980,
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
                  label="Self-Initiated Campaign Concept"
                  size="small"
                  sx={{
                    bgcolor: "rgba(61, 118, 93, 0.1)",
                    color: "#3D765D",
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
                    border: "1px solid rgba(24, 61, 53, 0.12)",
                  }}
                />
                <Chip
                  label="Premium Furniture & Home Decor"
                  size="small"
                  sx={{
                    bgcolor: "#FFFFFF",
                    color: "#52525B",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                    borderRadius: "9999px",
                    border: "1px solid rgba(24, 61, 53, 0.12)",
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
                Oak &amp; Haven – Paid Advertising Campaign Strategy
              </Typography>

              <Typography
                sx={{
                  fontSize: { xs: "1rem", sm: "1.125rem" },
                  lineHeight: 1.7,
                  color: "#52525B",
                  maxWidth: 820,
                  mb: 3,
                }}
              >
                {project.summary} Rather than running isolated boost posts, this
                concept demonstrates how Aetibar connects visual discovery on
                Meta with high-intent search capture on Google, tailored ad
                creatives, message-matched landing pages, and clear KPI
                reporting.
              </Typography>

              {/* Clear 3-Column Overview Strip */}
              <Grid container spacing={2} sx={{ mb: 3.5 }}>
                {[
                  {
                    label: "What Problem It Solves",
                    text: "Luxury furniture buyers rarely convert on a single cold click—they need visual inspiration first, followed by search visibility and gentle retargeting.",
                  },
                  {
                    label: "How This Strategy Works",
                    text: "Meta Ads builds collection awareness and showcases furniture silhouettes, Google Ads captures active buyers searching timber keywords, and retargeting converts visitors via swatch/consult offers.",
                  },
                  {
                    label: "Concept Status (No Live Spend)",
                    text: "This is a hypothetical strategy portfolio demonstration—no real ad accounts were billed, and all metrics below are clearly labeled planning assumptions.",
                  },
                ].map((box) => (
                  <Grid size={{ xs: 12, md: 4 }} key={box.label}>
                    <Box
                      sx={{
                        p: 2.2,
                        borderRadius: "14px",
                        bgcolor: "#FFFFFF",
                        border: "1px solid rgba(24, 61, 53, 0.08)",
                        height: "100%",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          color: "#3D765D",
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          mb: 0.6,
                        }}
                      >
                        {box.label}
                      </Typography>
                      <Typography sx={{ fontSize: "0.86rem", color: "#52525B", lineHeight: 1.55 }}>
                        {box.text}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1.8,
                }}
              >
                <Link href="#campaign-dashboards" style={{ textDecoration: "none" }}>
                  <Button
                    variant="contained"
                    endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                    sx={{
                      bgcolor: "#3D765D",
                      color: "#FFFFFF",
                      borderRadius: "9999px",
                      px: 3.5,
                      py: 1.25,
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      "&:hover": { bgcolor: "#183D35" },
                    }}
                  >
                    Inspect Meta &amp; Google Dashboards
                  </Button>
                </Link>

                <Link href="#ad-creatives" style={{ textDecoration: "none" }}>
                  <Button
                    variant="outlined"
                    sx={{
                      color: "#183D35",
                      borderColor: "rgba(24, 61, 53, 0.22)",
                      bgcolor: "#FFFFFF",
                      borderRadius: "9999px",
                      px: 3,
                      py: 1.25,
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      "&:hover": { borderColor: "#3D765D", bgcolor: "#FFFFFF" },
                    }}
                  >
                    See All 5 Ad Creatives
                  </Button>
                </Link>
              </Box>
            </Box>
          </motion.div>

          {/* Hero Visual */}
          <Box
            sx={{
              bgcolor: "#FFFFFF",
              p: { xs: 1, sm: 1.5 },
              borderRadius: { xs: "16px", md: "24px" },
              border: "1px solid rgba(24, 61, 53, 0.1)",
              boxShadow: "0 18px 45px -15px rgba(24, 61, 53, 0.1)",
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                aspectRatio: "16 / 10",
                borderRadius: { xs: "12px", md: "18px" },
                overflow: "hidden",
                bgcolor: "#F3F1EA",
              }}
            >
              <Image
                src="/images/portfolio/oak-haven/oak-haven-cover.png"
                alt="Oak & Haven paid advertising creatives and sample Meta and Google Ads dashboards"
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1400px"
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2: CAMPAIGN STRATEGY + META & GOOGLE ADS DASHBOARDS           */}
      {/* ===================================================================== */}
      <Box
        component="section"
        id="campaign-dashboards"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 3,
              mb: 4,
            }}
          >
            <Box sx={{ maxWidth: 720 }}>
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
                01 · Proposed Campaign Structure &amp; Platform Views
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
                  mb: 1.2,
                }}
              >
                Why We Combine Meta Ads &amp; Google Ads
              </Typography>
              <Typography sx={{ fontSize: "0.96rem", color: "#52525B", lineHeight: 1.65 }}>
                <strong>Meta Ads creates demand</strong> by putting styled rooms
                in front of homeowners who are not searching yet, while{" "}
                <strong>Google Ads captures existing demand</strong> the exact
                moment someone types a furniture query. Note: both dashboards
                below show proposed structure and simulated sample figures—not
                live executed spend.
              </Typography>
            </Box>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {dashboardTabs.map((tab) => {
                const active = tab.id === activeDash;
                return (
                  <Button
                    key={tab.id}
                    onClick={() => setActiveDash(tab.id)}
                    variant={active ? "contained" : "outlined"}
                    size="small"
                    sx={{
                      borderRadius: "9999px",
                      px: 2.5,
                      py: 0.85,
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      bgcolor: active ? "#183D35" : "#FFFFFF",
                      color: active ? "#FFFFFF" : "#183D35",
                      borderColor: active
                        ? "#183D35"
                        : "rgba(24, 61, 53, 0.16)",
                      "&:hover": {
                        bgcolor: active ? "#183D35" : "#F7F7F2",
                        borderColor: "#3D765D",
                      },
                    }}
                  >
                    {tab.label}
                  </Button>
                );
              })}
            </Box>
          </Box>

          <Box
            sx={{
              p: { xs: 1, sm: 1.4 },
              borderRadius: { xs: "16px", md: "22px" },
              bgcolor: "#F7F7F2",
              border: "1px solid rgba(24, 61, 53, 0.1)",
              boxShadow: "0 16px 40px -14px rgba(24, 61, 53, 0.08)",
              mb: 2.5,
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                aspectRatio: "1400 / 820",
                borderRadius: { xs: "12px", md: "16px" },
                overflow: "hidden",
                bgcolor: "#FFFFFF",
              }}
            >
              <Image
                key={currentDash.src}
                src={currentDash.src}
                alt={currentDash.alt}
                fill
                priority
                loading="eager"
                sizes="(max-width: 1200px) 100vw, 1400px"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
            </Box>
          </Box>

          <Typography
            sx={{
              fontSize: "0.92rem",
              color: "#52525B",
              textAlign: "center",
              maxWidth: 840,
              mx: "auto",
              mb: 6,
            }}
          >
            {currentDash.caption}
          </Typography>

          {/* Clear Side-by-Side Meta & Google Breakdown */}
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, lg: 7 }}>
              <Typography
                sx={{
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  color: "#3D765D",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  mb: 2,
                }}
              >
                Meta Ads Proposed Campaigns (4 Funnel Stages)
              </Typography>
              <Grid container spacing={2}>
                {metaCampaigns.map((c) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={c.name}>
                    <Box
                      sx={{
                        p: 2.5,
                        borderRadius: "16px",
                        bgcolor: "#F7F7F2",
                        border: "1px solid rgba(24, 61, 53, 0.08)",
                        height: "100%",
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "0.95rem",
                          fontWeight: 700,
                          color: "#183D35",
                          mb: 1,
                        }}
                      >
                        {c.name}
                      </Typography>
                      <Stack spacing={0.6} sx={{ fontSize: "0.82rem", color: "#52525B" }}>
                        <Typography sx={{ fontSize: "0.82rem" }}>
                          <strong>Goal:</strong> {c.objective}
                        </Typography>
                        <Typography sx={{ fontSize: "0.82rem" }}>
                          <strong>Audience:</strong> {c.audience}
                        </Typography>
                        <Typography sx={{ fontSize: "0.82rem" }}>
                          <strong>Interests / Signals:</strong> {c.signals}
                        </Typography>
                        <Typography sx={{ fontSize: "0.82rem" }}>
                          <strong>Creative:</strong> {c.format} — {c.creative}
                        </Typography>
                        <Typography sx={{ fontSize: "0.82rem" }}>
                          <strong>Landing Page:</strong> {c.destination}
                        </Typography>
                        <Typography sx={{ fontSize: "0.82rem", color: "#3D765D", fontWeight: 600 }}>
                          Intended Outcome: {c.action}
                        </Typography>
                      </Stack>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>

            <Grid size={{ xs: 12, lg: 5 }}>
              <Typography
                sx={{
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  color: "#3D765D",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  mb: 2,
                }}
              >
                Google Ads Proposed Campaigns (Intent &amp; Recovery)
              </Typography>
              <Stack spacing={2}>
                {googleCampaigns.map((c) => (
                  <Box
                    key={c.name}
                    sx={{
                      p: 2.4,
                      borderRadius: "16px",
                      bgcolor: "#F7F7F2",
                      border: "1px solid rgba(24, 61, 53, 0.08)",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.95rem",
                        fontWeight: 700,
                        color: "#183D35",
                        mb: 0.8,
                      }}
                    >
                      {c.name}
                    </Typography>
                    <Typography sx={{ fontSize: "0.82rem", color: "#52525B", mb: 0.5 }}>
                      <strong>Target Intent:</strong> {c.signals}
                    </Typography>
                    <Typography sx={{ fontSize: "0.82rem", color: "#52525B", mb: 0.5 }}>
                      <strong>Ad Format &amp; Destination:</strong> {c.format} → {c.destination}
                    </Typography>
                    <Typography sx={{ fontSize: "0.82rem", color: "#3D765D", fontWeight: 600 }}>
                      Intended Action: {c.action}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 3: ADVERTISING CREATIVES + CLEAR RATIONALE                    */}
      {/* ===================================================================== */}
      <Box
        component="section"
        id="ad-creatives"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ maxWidth: 800, mb: { xs: 5, md: 6 } }}>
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
              02 · Custom Advertising Creatives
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
              5 Campaign Creatives &amp; Why Each Exists
            </Typography>
            <Typography sx={{ fontSize: "1rem", color: "#52525B", lineHeight: 1.7 }}>
              Each placement plays a specific role—Meta Feed &amp; Story inspire
              cold audiences, Carousel lets buyers compare timber pieces, Search
              answers active buyers, and Retargeting resolves finish hesitation.
            </Typography>
          </Box>

          {/* Part A: Meta Feed, Story & Carousel */}
          <Box
            sx={{
              p: { xs: 1, sm: 1.4 },
              borderRadius: { xs: "16px", md: "22px" },
              bgcolor: "#FFFFFF",
              border: "1px solid rgba(24, 61, 53, 0.1)",
              boxShadow: "0 16px 40px -14px rgba(24, 61, 53, 0.08)",
              mb: 3,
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
                src="/images/portfolio/oak-haven/visual-3-meta-creatives.png"
                alt="Oak & Haven Instagram Feed, Story, and Multi-Product Carousel ad creatives"
                fill
                sizes="(max-width: 1200px) 100vw, 1400px"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
            </Box>
          </Box>

          <Grid container spacing={2.5} sx={{ mb: 7 }}>
            {metaCreativeDetails.map((item) => (
              <Grid size={{ xs: 12, md: 4 }} key={item.num}>
                <Box
                  sx={{
                    p: 2.8,
                    borderRadius: "16px",
                    bgcolor: "#FFFFFF",
                    border: "1px solid rgba(24, 61, 53, 0.08)",
                    height: "100%",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "monospace",
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      color: "#3D765D",
                      mb: 0.5,
                    }}
                  >
                    CREATIVE {item.num} · {item.format.toUpperCase()}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "1.02rem",
                      fontWeight: 700,
                      color: "#183D35",
                      mb: 1,
                    }}
                  >
                    &ldquo;{item.headline}&rdquo;
                  </Typography>
                  <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55, mb: 1 }}>
                    <strong>Copy:</strong> {item.copy}
                  </Typography>
                  <Typography sx={{ fontSize: "0.82rem", color: "#183D35", mb: 1 }}>
                    <strong>CTA:</strong> {item.cta}
                  </Typography>
                  <Typography sx={{ fontSize: "0.84rem", color: "#3D765D", lineHeight: 1.55, fontWeight: 500 }}>
                    <strong>Why It Works:</strong> {item.why}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          {/* Part B: Google Search & Retargeting Creatives */}
          <Box
            sx={{
              p: { xs: 1, sm: 1.4 },
              borderRadius: { xs: "16px", md: "22px" },
              bgcolor: "#FFFFFF",
              border: "1px solid rgba(24, 61, 53, 0.1)",
              boxShadow: "0 16px 40px -14px rgba(24, 61, 53, 0.08)",
              mb: 3,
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
                src="/images/portfolio/oak-haven/visual-4-google-search-retargeting.png"
                alt="Google Search ad preview with sitelinks paired with Oslo Dining Table retargeting creative"
                fill
                sizes="(max-width: 1200px) 100vw, 1400px"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
            </Box>
          </Box>

          <Grid container spacing={2.5}>
            {googleAndRetargetingDetails.map((item) => (
              <Grid size={{ xs: 12, md: 6 }} key={item.num}>
                <Box
                  sx={{
                    p: 2.8,
                    borderRadius: "16px",
                    bgcolor: "#FFFFFF",
                    border: "1px solid rgba(24, 61, 53, 0.08)",
                    height: "100%",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "monospace",
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      color: "#3D765D",
                      mb: 0.5,
                    }}
                  >
                    CREATIVE {item.num} · {item.format.toUpperCase()}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "1.02rem",
                      fontWeight: 700,
                      color: "#183D35",
                      mb: 1,
                    }}
                  >
                    &ldquo;{item.headline}&rdquo;
                  </Typography>
                  <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55, mb: 1 }}>
                    <strong>Supporting Copy:</strong> {item.copy}
                  </Typography>
                  <Typography sx={{ fontSize: "0.82rem", color: "#183D35", mb: 1 }}>
                    <strong>CTA / Extensions:</strong> {item.cta}
                  </Typography>
                  <Typography sx={{ fontSize: "0.84rem", color: "#3D765D", lineHeight: 1.55, fontWeight: 500 }}>
                    <strong>Strategy Rationale:</strong> {item.why}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 4: CLEAR TARGETING, ₹50K BUDGET & LANDING FUNNEL BREAKDOWN     */}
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
          <Stack spacing={{ xs: 8, md: 11 }}>
            {/* 4A: Audience Strategy */}
            <Box>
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
                  03 · Audience &amp; Targeting Logic
                </Typography>
                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: { xs: "1.85rem", sm: "2.35rem", md: "2.6rem" },
                    fontWeight: 400,
                    color: "#183D35",
                    lineHeight: 1.2,
                    mb: 1.2,
                  }}
                >
                  Who Sees Each Advertisement &amp; Why
                </Typography>
                <Typography sx={{ fontSize: "0.96rem", color: "#52525B", lineHeight: 1.65 }}>
                  Audience targeting avoids broad spraying. Each segment receives
                  the ad format matching how close they are to buying (no
                  fabricated reach counts claimed).
                </Typography>
              </Box>

              <Box
                sx={{
                  p: { xs: 1, sm: 1.4 },
                  borderRadius: { xs: "16px", md: "22px" },
                  bgcolor: "#F7F7F2",
                  border: "1px solid rgba(24, 61, 53, 0.1)",
                  mb: 3,
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "1400 / 700",
                    borderRadius: { xs: "12px", md: "16px" },
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src="/images/portfolio/oak-haven/visual-5-audience-strategy.png"
                    alt="Oak & Haven audience segments across Homeowners, Interior Enthusiasts, Active Searchers, and Retargeting Pools"
                    fill
                    sizes="(max-width: 1200px) 100vw, 1400px"
                    style={{ objectFit: "cover", objectPosition: "top center" }}
                  />
                </Box>
              </Box>

              <Grid container spacing={2}>
                {audienceReasons.map((a) => (
                  <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={a.title}>
                    <Box
                      sx={{
                        p: 2.3,
                        borderRadius: "14px",
                        bgcolor: "#F7F7F2",
                        border: "1px solid rgba(24, 61, 53, 0.08)",
                        height: "100%",
                      }}
                    >
                      <Typography sx={{ fontSize: "0.94rem", fontWeight: 700, color: "#183D35", mb: 0.6 }}>
                        {a.title}
                      </Typography>
                      <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                        {a.why}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>

            {/* 4B: Proposed ₹50,000 Monthly Budget Allocation */}
            <Box>
              <Box sx={{ maxWidth: 780, mb: 4 }}>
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
                  04 · Budget Allocation (Planning Assumptions Only)
                </Typography>
                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: { xs: "1.85rem", sm: "2.35rem", md: "2.6rem" },
                    fontWeight: 400,
                    color: "#183D35",
                    lineHeight: 1.2,
                    mb: 1.2,
                  }}
                >
                  How ₹50,000 / Month Is Divided Between Channels
                </Typography>
                <Typography sx={{ fontSize: "0.96rem", color: "#52525B", lineHeight: 1.65 }}>
                  Instead of putting 100% into one channel,{" "}
                  <strong>₹32,000 (64%) goes to Meta Ads</strong> because room
                  photography triggers home-decor interest early, while{" "}
                  <strong>₹18,000 (36%) goes to Google Ads</strong> to harvest
                  active buyers already searching for oak dining tables and sofas.
                  All budget lines are proposed assumptions—not actual spend.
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
                    aspectRatio: "1400 / 720",
                    borderRadius: { xs: "12px", md: "16px" },
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src="/images/portfolio/oak-haven/visual-6-budget-allocation.png"
                    alt="Illustrative ₹50,000 per month budget split: ₹32,000 Meta Ads (64%) and ₹18,000 Google Ads (36%)"
                    fill
                    sizes="(max-width: 1200px) 100vw, 1400px"
                    style={{ objectFit: "cover", objectPosition: "top center" }}
                  />
                </Box>
              </Box>
            </Box>

            {/* 4C: Landing Page & Conversion Journey */}
            <Box>
              <Box sx={{ maxWidth: 800, mb: 4 }}>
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
                  05 · Landing Page &amp; Customer Journey
                </Typography>
                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: { xs: "1.85rem", sm: "2.35rem", md: "2.6rem" },
                    fontWeight: 400,
                    color: "#183D35",
                    lineHeight: 1.2,
                    mb: 1.2,
                  }}
                >
                  Why Ad Copy &amp; Landing Page Must Match
                </Typography>
                <Typography sx={{ fontSize: "0.96rem", color: "#52525B", lineHeight: 1.65 }}>
                  Paid ads fail when an ad promotes a dining table and sends the
                  visitor to a generic homepage. Here, every creative links to
                  its exact collection page containing timber specifications,
                  room sizing, clear pricing, and dual conversion options
                  (Request Swatches or Book Consultation).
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
                    src="/images/portfolio/oak-haven/visual-7-customer-journey.png"
                    alt="5-step Paid Advertising funnel from Ad Impression and Click to Landing Page, Product Exploration, and Enquiry"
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
      {/* SECTION 5: MEASUREMENT DASHBOARD & PROJECT CONCLUSION                 */}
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
          <Box sx={{ maxWidth: 800, mb: 4 }}>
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
              06 · Measurement Dashboard &amp; Project Conclusion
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
              What Metrics We Track &amp; How They Guide Decisions
            </Typography>
            <Typography sx={{ fontSize: "0.98rem", color: "#52525B", lineHeight: 1.7 }}>
              Instead of guessing whether ads are working, reporting monitors
              three clear stages:{" "}
              <strong>Visibility</strong> (Impressions, Reach, CPM),{" "}
              <strong>Interest</strong> (Clicks, CTR, CPC), and{" "}
              <strong>Outcomes</strong> (Leads, Conversion Rate, Cost Per Lead).
              All numbers inside the preview below are illustrative planning
              benchmarks—no real client ROAS or conversions are claimed.
            </Typography>
          </Box>

          <Box
            sx={{
              p: { xs: 1, sm: 1.4 },
              borderRadius: { xs: "16px", md: "22px" },
              bgcolor: "#FFFFFF",
              border: "1px solid rgba(24, 61, 53, 0.1)",
              boxShadow: "0 16px 40px -14px rgba(24, 61, 53, 0.08)",
              mb: 5,
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                aspectRatio: "1400 / 640",
                borderRadius: { xs: "12px", md: "16px" },
                overflow: "hidden",
              }}
            >
              <Image
                src="/images/portfolio/oak-haven/visual-8-reporting-dashboard.png"
                alt="Sample campaign measurement dashboard displaying illustrative KPI metrics"
                fill
                sizes="(max-width: 1200px) 100vw, 1400px"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
            </Box>
          </Box>

          {/* Crisp Conclusion Summary Before CTA */}
          <Grid container spacing={2.5} sx={{ mb: 7 }}>
            {[
              {
                title: "1. Right Audience First",
                desc: "Homeowners and interior enthusiasts discover the brand visually, while Search captures people actively shopping right now.",
              },
              {
                title: "2. Product-Matched Creatives",
                desc: "Feed, Story, Carousel, Search, and Retargeting assets showcase real furniture finishes and lead directly to the matching product page.",
              },
              {
                title: "3. Continuous Measurement",
                desc: "Tracking CTR, CPC, and Cost Per Lead per ad set lets the team shift budget toward top-performing pieces instead of wasting spend.",
              },
            ].map((point) => (
              <Grid size={{ xs: 12, md: 4 }} key={point.title}>
                <Box
                  sx={{
                    p: 2.6,
                    borderRadius: "16px",
                    bgcolor: "#FFFFFF",
                    border: "1px solid rgba(24, 61, 53, 0.08)",
                    height: "100%",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1.2,
                  }}
                >
                  <CheckCircleOutlineRoundedIcon
                    sx={{ fontSize: 19, color: "#3D765D", mt: 0.3, flexShrink: 0 }}
                  />
                  <Box>
                    <Typography sx={{ fontSize: "0.96rem", fontWeight: 700, color: "#183D35", mb: 0.4 }}>
                      {point.title}
                    </Typography>
                    <Typography sx={{ fontSize: "0.86rem", color: "#52525B", lineHeight: 1.55 }}>
                      {point.desc}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>

          {/* Related Service CTA */}
          <Box
            sx={{
              maxWidth: 920,
              mx: "auto",
              p: { xs: 4, sm: 6, md: 7 },
              borderRadius: { xs: "20px", md: "26px" },
              bgcolor: "#FFFFFF",
              border: "1px solid rgba(24, 61, 53, 0.1)",
              textAlign: "center",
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
                fontSize: { xs: "1.9rem", sm: "2.4rem", md: "2.8rem" },
                fontWeight: 400,
                color: "#183D35",
                lineHeight: 1.2,
                mb: 2,
              }}
            >
              Want a Structured Paid Ads Strategy for Your Brand?
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1rem", sm: "1.08rem" },
                color: "#52525B",
                maxWidth: 640,
                mx: "auto",
                lineHeight: 1.7,
                mb: 4,
              }}
            >
              We connect audience research, custom Meta and Google ad creatives,
              message-matched landing pages, and clear KPI reporting around your
              sales and enquiry goals.
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 2,
              }}
            >
              <Link href="/contact" style={{ textDecoration: "none" }}>
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 17 }} />}
                  sx={{
                    bgcolor: "#3D765D",
                    color: "#FFFFFF",
                    borderRadius: "9999px",
                    px: 4,
                    py: 1.4,
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    "&:hover": { bgcolor: "#183D35" },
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
                    borderColor: "rgba(24, 61, 53, 0.22)",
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
