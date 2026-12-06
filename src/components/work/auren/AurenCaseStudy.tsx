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
import OpenInNewOutlinedIcon from "@mui/icons-material/OpenInNewOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import { motion } from "framer-motion";
import { WorkProject } from "../../../data/workData";

interface Props {
  project: WorkProject;
}

const LIVE_DEMO_URL = "https://dwell-luxe-foundry.vercel.app/";

const previewTabs = [
  {
    id: "homepage",
    label: "Homepage",
    caption:
      "Full-bleed architectural hero with Location, Property Type, and Price Range search bar alongside the featured private selection grid.",
    images: [
      {
        src: "/images/portfolio/auren/desktop-home.png",
        alt: "Auren Private Residences desktop homepage hero and search bar",
      },
      {
        src: "/images/portfolio/auren/desktop-featured.png",
        alt: "Auren Private Residences featured property grid on desktop",
      },
    ],
  },
  {
    id: "listings",
    label: "Property Listings",
    caption:
      "Filterable catalog displaying 30 sample residences with search input, property type pills, price range slider, and bedroom filters.",
    images: [
      {
        src: "/images/portfolio/auren/desktop-listings.png",
        alt: "Auren property listings catalog with Refine sidebar filters",
      },
    ],
  },
  {
    id: "detail",
    label: "Property Detail Page",
    caption:
      "Individual residence view showing a multi-image gallery, specifications, overview, amenities checklist, and enquiry actions.",
    images: [
      {
        src: "/images/portfolio/auren/desktop-property-detail.png",
        alt: "Auren property detail page multi-photo gallery and guide price",
      },
      {
        src: "/images/portfolio/auren/desktop-property-specs.png",
        alt: "Auren property detail specifications, amenities, and enquiry card",
      },
    ],
  },
  {
    id: "mobile",
    label: "Mobile Layouts",
    caption:
      "Responsive mobile layouts (390×844) featuring slide-over navigation, stacked search inputs, filter drawer toggle, and mobile property cards.",
    images: [
      {
        src: "/images/portfolio/auren/mobile-home.png",
        alt: "Auren mobile homepage screenshot",
      },
      {
        src: "/images/portfolio/auren/mobile-listings.png",
        alt: "Auren mobile listings page screenshot",
      },
      {
        src: "/images/portfolio/auren/mobile-property-detail.png",
        alt: "Auren mobile property detail page screenshot",
      },
    ],
  },
] as const;

const verifiedFeatures = [
  {
    num: "01",
    name: "Property Discovery",
    whyUseful:
      "Luxury property buyers typically start by narrowing down destination or architectural style before inspecting technical specs.",
    whatImplemented:
      "A hero search bar (Location, Property Type, Price Range) paired with a curated featured selection grid displaying guide price, city, beds, baths, and area.",
    howItImproves:
      "Allows visitors to jump straight into relevant residences from the first screen without digging through nested menus.",
    image: "/images/portfolio/auren/desktop-featured.png",
    imageAlt: "Auren featured properties grid showing The Meridian Residence, Bellagio Terrace Estate, and Villa Vento",
  },
  {
    num: "02",
    name: "Listing Filters",
    whyUseful:
      "Browsing dozens of properties without structured criteria creates friction when comparing locations, budgets, and home sizes.",
    whatImplemented:
      "A dedicated /listings view across 30 sample properties with keyword search, location filter, property type toggles (Villa, Penthouse, Estate, Apartment, Townhouse, Chalet), a $500K–$50M price slider, bedroom filters, and sorting.",
    howItImproves:
      "Updates the visible property set interactively in the browser so visitors can narrow options quickly.",
    image: "/images/portfolio/auren/desktop-listings.png",
    imageAlt: "Auren listings page with sidebar filters and search bar",
  },
  {
    num: "03",
    name: "Property Detail Pages",
    whyUseful:
      "High-value real estate decisions require visual context alongside clear architectural specs and lifestyle amenities before reaching out.",
    whatImplemented:
      "Dedicated /properties/:id routes featuring a 5-photo gallery grid, guide price and per-sqft rate, Bedrooms/Bathrooms/Sqft/Garage cards, Overview, Amenities checklist, Nearby highlights, and an indicative mortgage estimator.",
    howItImproves:
      "Presents essential residence details in a scannable layout with sticky enquiry actions right beside the overview.",
    image: "/images/portfolio/auren/desktop-property-specs.png",
    imageAlt: "Auren property detail specifications, amenities list, and enquiry sidebar",
  },
  {
    num: "04",
    name: "Property Selection",
    whyUseful:
      "Buyers comparing multiple residences often want to keep a shortlist rather than opening separate tabs or submitting separate enquiries for each home.",
    whatImplemented:
      "Working 'Add to selection' controls on listing cards and detail pages linked to a /cart shortlist view ('Reserved residences.') with item counter badge, quantity adjustment, and remove controls.",
    howItImproves:
      "Lets visitors assemble and review a multi-property shortlist cleanly before moving to the enquiry step.",
    image: "/images/portfolio/auren/desktop-selection.png",
    imageAlt: "Auren reserved residences shortlist page showing selected property and summary",
  },
  {
    num: "05",
    name: "Enquiry Workflow",
    whyUseful:
      "Submitting a single enquiry for shortlisted properties reduces repetitive form filling for prospective clients.",
    whatImplemented:
      "A frontend /checkout enquiry form ('Complete your request.') capturing full name, email, phone number, and preferred contact time alongside the shortlisted properties summary. Built as a client-side demo using sessionStorage (no backend submission or payment collection).",
    howItImproves:
      "Demonstrates a complete end-to-end shortlist-to-enquiry user flow from property browsing to confirmation.",
    image: "/images/portfolio/auren/desktop-enquiry.png",
    imageAlt: "Auren private enquiry form displaying contact inputs and selection summary",
  },
  {
    num: "06",
    name: "Responsive Experience",
    whyUseful:
      "Real estate browsing frequently shifts between desktop research and quick mobile checks.",
    whatImplemented:
      "Verified responsive layouts across desktop (1440×900) and mobile (390×844), adapting the navigation into a mobile drawer, stacking hero search fields vertically, and collapsing listing filters behind a mobile 'Filters' trigger.",
    howItImproves:
      "Keeps typography legible, search accessible, and property cards cleanly framed on any screen size.",
    mobilePair: [
      {
        src: "/images/portfolio/auren/mobile-home.png",
        alt: "Auren mobile homepage layout",
      },
      {
        src: "/images/portfolio/auren/mobile-listings.png",
        alt: "Auren mobile listings and filter button layout",
      },
      {
        src: "/images/portfolio/auren/mobile-property-detail.png",
        alt: "Auren mobile property detail page layout",
      },
    ],
  },
];

export default function AurenCaseStudy({ project }: Props) {
  const [activeTab, setActiveTab] =
    useState<(typeof previewTabs)[number]["id"]>("homepage");

  const currentTab =
    previewTabs.find((tab) => tab.id === activeTab) || previewTabs[0];

  const relatedServiceHref =
    project.relatedService?.href || "/services/web-development-company-in-udaipur";

  return (
    <main style={{ backgroundColor: "#FFFFFF", color: "#183D35" }}>
      {/* ===================================================================== */}
      {/* 1. PROJECT OVERVIEW                                                   */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          pt: { xs: 14, sm: 16, md: 18 },
          pb: { xs: 8, md: 12 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          {/* Breadcrumb */}
          <Box
            sx={{
              mb: 3.5,
              display: "flex",
              alignItems: "center",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            <Link href="/work" style={{ textDecoration: "none" }}>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.6,
                  color: "#52525B",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  "&:hover": { color: "#3D765D" },
                }}
              >
                <ArrowBackIcon sx={{ fontSize: 15 }} />
                Back to All Work
              </Box>
            </Link>
            <Typography sx={{ color: "#A1A1AA", fontSize: "0.85rem" }}>/</Typography>
            <Typography sx={{ color: "#52525B", fontSize: "0.85rem", fontWeight: 500 }}>
              Web Development
            </Typography>
          </Box>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Box sx={{ maxWidth: 960, mb: { xs: 5, md: 6 } }}>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.2, mb: 2.5 }}>
                <Chip
                  label="Self-Initiated Concept Project"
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
                  label="Web Development"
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
              </Box>

              <Typography
                variant="h1"
                sx={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: { xs: "2rem", sm: "2.65rem", md: "3.2rem", lg: "3.5rem" },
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
                  fontSize: { xs: "1rem", sm: "1.125rem" },
                  lineHeight: 1.7,
                  color: "#52525B",
                  maxWidth: 780,
                  mb: 3.5,
                }}
              >
                {project.summary}
              </Typography>

              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.8 }}>
                <a
                  href={LIVE_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    variant="contained"
                    endIcon={<OpenInNewOutlinedIcon sx={{ fontSize: 17 }} />}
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
                    View Live Demo
                  </Button>
                </a>

                <Link href="#website-preview" style={{ textDecoration: "none" }}>
                  <Button
                    variant="outlined"
                    endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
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
                    Website Preview
                  </Button>
                </Link>
              </Box>
            </Box>
          </motion.div>

          {/* Large Hero Screenshot */}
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
                bgcolor: "#F4F4F5",
              }}
            >
              <Image
                src="/images/portfolio/auren/desktop-home.png"
                alt="Auren Private Residences homepage desktop screenshot"
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1400px"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 2. PROJECT OBJECTIVE                                                  */}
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
          <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: "flex-start" }}>
            <Grid size={{ xs: 12, md: 5 }}>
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
                Self-Initiated Concept Objective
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
                }}
              >
                Concept Purpose &amp; Direction
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 7 }}>
              <Box
                sx={{
                  p: { xs: 3, sm: 4 },
                  borderRadius: "20px",
                  bgcolor: "#F7F7F2",
                  border: "1px solid rgba(24, 61, 53, 0.08)",
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: "1.02rem", sm: "1.1rem" },
                    color: "#183D35",
                    lineHeight: 1.75,
                    fontWeight: 500,
                    mb: 2.5,
                  }}
                >
                  The objective of this self-initiated concept project is to create a premium property discovery experience where visitors can explore luxury residences, browse by location and property type, review property details, and submit enquiries.
                </Typography>
                <Typography sx={{ fontSize: "0.92rem", color: "#52525B", lineHeight: 1.7 }}>
                  Note: Auren – Private Residences is an illustrative demo prototype created to showcase frontend architecture and UI craft—not a real estate brokerage engagement or verified client deployment.
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 3. WEBSITE PREVIEW (DESKTOP & MOBILE SCREENSHOTS)                     */}
      {/* ===================================================================== */}
      <Box
        component="section"
        id="website-preview"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#F7F7F2",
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
            <Box sx={{ maxWidth: 680 }}>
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
                Website Preview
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
                }}
              >
                Actual Screens — Desktop &amp; Mobile
              </Typography>
            </Box>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {previewTabs.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <Button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    variant={active ? "contained" : "outlined"}
                    size="small"
                    sx={{
                      borderRadius: "9999px",
                      px: 2.2,
                      py: 0.8,
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      bgcolor: active ? "#183D35" : "#FFFFFF",
                      color: active ? "#FFFFFF" : "#183D35",
                      borderColor: active ? "#183D35" : "rgba(24, 61, 53, 0.16)",
                      "&:hover": {
                        bgcolor: active ? "#183D35" : "#FFFFFF",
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

          {/* Screenshots Grid for Active Preview Tab */}
          {activeTab === "mobile" ? (
            <Grid container spacing={3} sx={{ justifyContent: "center" }}>
              {currentTab.images.map((img) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={img.src}>
                  <Box
                    sx={{
                      maxWidth: 340,
                      mx: "auto",
                      p: 1.2,
                      borderRadius: "24px",
                      bgcolor: "#FFFFFF",
                      border: "1px solid rgba(24, 61, 53, 0.12)",
                      boxShadow: "0 16px 36px -14px rgba(24, 61, 53, 0.12)",
                    }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        width: "100%",
                        aspectRatio: "390 / 844",
                        borderRadius: "18px",
                        overflow: "hidden",
                        bgcolor: "#F4F4F5",
                      }}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 600px) 90vw, 340px"
                        style={{ objectFit: "cover", objectPosition: "top center" }}
                      />
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Grid container spacing={3}>
              {currentTab.images.map((img) => (
                <Grid
                  size={{ xs: 12, lg: currentTab.images.length > 1 ? 6 : 12 }}
                  key={img.src}
                >
                  <Box
                    sx={{
                      p: { xs: 1, sm: 1.4 },
                      borderRadius: { xs: "16px", md: "22px" },
                      bgcolor: "#FFFFFF",
                      border: "1px solid rgba(24, 61, 53, 0.1)",
                      boxShadow: "0 16px 40px -14px rgba(24, 61, 53, 0.08)",
                    }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        width: "100%",
                        aspectRatio: "16 / 10",
                        borderRadius: { xs: "12px", md: "16px" },
                        overflow: "hidden",
                        bgcolor: "#F4F4F5",
                      }}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes={
                          currentTab.images.length > 1
                            ? "(max-width: 1200px) 100vw, 50vw"
                            : "(max-width: 1200px) 100vw, 1400px"
                        }
                        style={{ objectFit: "cover", objectPosition: "top center" }}
                      />
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          )}

          <Typography
            sx={{
              mt: 2.5,
              fontSize: "0.92rem",
              color: "#52525B",
              textAlign: "center",
            }}
          >
            {currentTab.caption}
          </Typography>

          {activeTab !== "mobile" && (
            <Box sx={{ mt: 6, pt: 5, borderTop: "1px solid rgba(24, 61, 53, 0.08)" }}>
              <Box sx={{ mb: 3, textAlign: "center" }}>
                <Typography
                  sx={{
                    fontSize: "0.74rem",
                    fontWeight: 700,
                    color: "#3D765D",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    mb: 0.6,
                  }}
                >
                  Mobile Responsive Views (390×844)
                </Typography>
                <Typography sx={{ fontSize: "0.92rem", color: "#52525B" }}>
                  Homepage, listings catalog, and property detail layouts adapted for mobile viewports.
                </Typography>
              </Box>
              <Grid container spacing={3} sx={{ justifyContent: "center" }}>
                {previewTabs[3].images.map((img) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={img.src}>
                    <Box
                      sx={{
                        maxWidth: 300,
                        mx: "auto",
                        p: 1.1,
                        borderRadius: "24px",
                        bgcolor: "#FFFFFF",
                        border: "1px solid rgba(24, 61, 53, 0.12)",
                        boxShadow: "0 14px 32px -14px rgba(24, 61, 53, 0.1)",
                      }}
                    >
                      <Box
                        sx={{
                          position: "relative",
                          width: "100%",
                          aspectRatio: "390 / 844",
                          borderRadius: "18px",
                          overflow: "hidden",
                          bgcolor: "#F4F4F5",
                        }}
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="(max-width: 600px) 85vw, 300px"
                          style={{ objectFit: "cover", objectPosition: "top center" }}
                        />
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 4. KEY FEATURES & IMPLEMENTATION                                      */}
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
          <Box sx={{ maxWidth: 760, mb: { xs: 6, md: 8 } }}>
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
              Key Features &amp; Implementation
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
              Verified Functionality Across the Prototype
            </Typography>
            <Typography sx={{ fontSize: "1rem", color: "#52525B", lineHeight: 1.7 }}>
              Each implemented module is documented below alongside its actual interface capture from the live prototype.
            </Typography>
          </Box>

          <Stack spacing={{ xs: 7, md: 10 }}>
            {verifiedFeatures.map((feat, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <Grid
                  container
                  key={feat.num}
                  spacing={{ xs: 4, md: 6 }}
                  sx={{
                    alignItems: "center",
                    flexDirection: { xs: "column", md: reverse ? "row-reverse" : "row" },
                  }}
                >
                  {/* Visual Screenshot Column */}
                  <Grid size={{ xs: 12, md: 7 }}>
                    {"mobilePair" in feat && feat.mobilePair ? (
                      <Grid container spacing={2} sx={{ justifyContent: "center" }}>
                        {feat.mobilePair.map((m) => (
                          <Grid size={{ xs: 12, sm: 4 }} key={m.src}>
                            <Box
                              sx={{
                                maxWidth: 240,
                                mx: "auto",
                                p: 0.9,
                                borderRadius: "20px",
                                bgcolor: "#F7F7F2",
                                border: "1px solid rgba(24, 61, 53, 0.12)",
                                boxShadow: "0 12px 28px -12px rgba(24, 61, 53, 0.1)",
                              }}
                            >
                              <Box
                                sx={{
                                  position: "relative",
                                  width: "100%",
                                  aspectRatio: "390 / 844",
                                  borderRadius: "14px",
                                  overflow: "hidden",
                                }}
                              >
                                <Image
                                  src={m.src}
                                  alt={m.alt}
                                  fill
                                  sizes="(max-width: 900px) 60vw, 240px"
                                  style={{ objectFit: "cover", objectPosition: "top center" }}
                                />
                              </Box>
                            </Box>
                          </Grid>
                        ))}
                      </Grid>
                    ) : (
                      <Box
                        sx={{
                          p: { xs: 1, sm: 1.2 },
                          borderRadius: { xs: "16px", md: "20px" },
                          bgcolor: "#F7F7F2",
                          border: "1px solid rgba(24, 61, 53, 0.1)",
                          boxShadow: "0 14px 36px -14px rgba(24, 61, 53, 0.08)",
                        }}
                      >
                        <Box
                          sx={{
                            position: "relative",
                            width: "100%",
                            aspectRatio: "16 / 10",
                            borderRadius: { xs: "12px", md: "14px" },
                            overflow: "hidden",
                            bgcolor: "#FFFFFF",
                          }}
                        >
                          <Image
                            src={feat.image!}
                            alt={feat.imageAlt!}
                            fill
                            sizes="(max-width: 900px) 100vw, 58vw"
                            style={{ objectFit: "cover", objectPosition: "top center" }}
                          />
                        </Box>
                      </Box>
                    )}
                  </Grid>

                  {/* Explanation Column */}
                  <Grid size={{ xs: 12, md: 5 }}>
                    <Typography
                      sx={{
                        fontFamily: "monospace",
                        fontSize: "0.82rem",
                        fontWeight: 700,
                        color: "#3D765D",
                        mb: 1,
                      }}
                    >
                      FEATURE {feat.num}
                    </Typography>
                    <Typography
                      variant="h3"
                      sx={{
                        fontFamily: '"DM Serif Display", serif',
                        fontSize: { xs: "1.45rem", sm: "1.75rem" },
                        fontWeight: 400,
                        color: "#183D35",
                        lineHeight: 1.25,
                        mb: 2.5,
                      }}
                    >
                      {feat.name}
                    </Typography>

                    <Stack spacing={1.8}>
                      {[
                        { label: "Why it is useful", text: feat.whyUseful },
                        { label: "What was implemented", text: feat.whatImplemented },
                        { label: "How it improves experience", text: feat.howItImproves },
                      ].map((row) => (
                        <Box
                          key={row.label}
                          sx={{
                            pl: 2,
                            borderLeft: "2px solid rgba(61, 118, 93, 0.3)",
                          }}
                        >
                          <Typography
                            sx={{
                              fontSize: "0.74rem",
                              fontWeight: 700,
                              color: "#3D765D",
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                              mb: 0.3,
                            }}
                          >
                            {row.label}
                          </Typography>
                          <Typography sx={{ fontSize: "0.92rem", color: "#52525B", lineHeight: 1.6 }}>
                            {row.text}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </Grid>
                </Grid>
              );
            })}
          </Stack>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 5. PROJECT DETAILS (COMPACT VERIFIED INFO)                            */}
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
          <Box sx={{ maxWidth: 760, mb: 4 }}>
            <Typography
              sx={{
                fontSize: "0.78rem",
                fontWeight: 700,
                color: "#3D765D",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                mb: 1,
              }}
            >
              Project Details
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: { xs: "1.75rem", sm: "2.2rem" },
                fontWeight: 400,
                color: "#183D35",
              }}
            >
              Verified Prototype Specifications
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Box sx={{ p: 3, borderRadius: "16px", bgcolor: "#FFFFFF", height: "100%", border: "1px solid rgba(24, 61, 53, 0.08)" }}>
                <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", letterSpacing: "0.05em", mb: 1 }}>
                  Category &amp; Type
                </Typography>
                <Typography sx={{ fontSize: "0.96rem", fontWeight: 700, color: "#183D35", mb: 0.5 }}>
                  Web Development
                </Typography>
                <Typography sx={{ fontSize: "0.88rem", color: "#52525B" }}>
                  Self-Initiated Concept Project
                </Typography>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Box sx={{ p: 3, borderRadius: "16px", bgcolor: "#FFFFFF", height: "100%", border: "1px solid rgba(24, 61, 53, 0.08)" }}>
                <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", letterSpacing: "0.05em", mb: 1.2 }}>
                  Verified Tech Stack
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                  {project.technology.map((tech) => (
                    <Chip
                      key={tech}
                      label={tech}
                      size="small"
                      sx={{
                        bgcolor: "#F7F7F2",
                        color: "#183D35",
                        fontWeight: 600,
                        fontSize: "0.75rem",
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Box sx={{ p: 3, borderRadius: "16px", bgcolor: "#FFFFFF", height: "100%", border: "1px solid rgba(24, 61, 53, 0.08)" }}>
                <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", letterSpacing: "0.05em", mb: 1 }}>
                  Scope of Implementation
                </Typography>
                <Stack spacing={0.7}>
                  {[
                    "Homepage & curated residence grid",
                    "30-listing filterable catalog (/listings)",
                    "Property detail, selection (/cart) & demo enquiry (/checkout)",
                  ].map((item) => (
                    <Box key={item} sx={{ display: "flex", alignItems: "flex-start", gap: 0.8 }}>
                      <CheckCircleOutlineRoundedIcon sx={{ fontSize: 15, color: "#3D765D", mt: 0.3, flexShrink: 0 }} />
                      <Typography sx={{ fontSize: "0.84rem", color: "#52525B" }}>{item}</Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Box sx={{ p: 3, borderRadius: "16px", bgcolor: "#FFFFFF", height: "100%", border: "1px solid rgba(24, 61, 53, 0.08)", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <Box>
                  <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", letterSpacing: "0.05em", mb: 1 }}>
                    Live Demo URL
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.84rem",
                      color: "#52525B",
                      wordBreak: "break-all",
                      mb: 2,
                    }}
                  >
                    {LIVE_DEMO_URL}
                  </Typography>
                </Box>
                <a
                  href={LIVE_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none" }}
                >
                  <Button
                    variant="outlined"
                    size="small"
                    endIcon={<OpenInNewOutlinedIcon sx={{ fontSize: 15 }} />}
                    sx={{
                      borderColor: "rgba(24, 61, 53, 0.22)",
                      color: "#183D35",
                      borderRadius: "9999px",
                      fontWeight: 600,
                      "&:hover": { borderColor: "#3D765D", bgcolor: "#F7F7F2" },
                    }}
                  >
                    Open Live Prototype
                  </Button>
                </a>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 6. RELATED SERVICE & CTA                                              */}
      {/* ===================================================================== */}
      <Box component="section" sx={{ py: { xs: 10, md: 13 }, bgcolor: "#FFFFFF" }}>
        <Container maxWidth="xl">
          <Box
            sx={{
              maxWidth: 920,
              mx: "auto",
              p: { xs: 4, sm: 6, md: 7 },
              borderRadius: { xs: "20px", md: "26px" },
              bgcolor: "#F7F7F2",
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
              Web Development Service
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
              Need a Custom Website Like This?
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1rem", sm: "1.08rem" },
                color: "#52525B",
                maxWidth: 620,
                mx: "auto",
                lineHeight: 1.7,
                mb: 4,
              }}
            >
              We design and develop custom business websites and interactive web platforms tailored to your services, customers, and business requirements.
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
                  Discuss Your Project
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
                  Explore Web Development
                </Button>
              </Link>
            </Box>
          </Box>
        </Container>
      </Box>
    </main>
  );
}
