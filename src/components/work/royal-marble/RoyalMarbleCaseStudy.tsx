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
import OpenInNewOutlinedIcon from "@mui/icons-material/OpenInNewOutlined";
import { motion } from "framer-motion";
import { WorkProject } from "../../../data/workData";
import { ProjectDetailsSection } from "../ProjectDetailsSection";
import {
  ProjectScrollProgress,
  ProjectHoverCard,
  useAutoPreviewTabs,
  PreviewAutoSwitchBadge,
  ProjectTabTransition,
} from "../ProjectMotion";

interface Props {
  project: WorkProject;
}

const LIVE_DEMO_URL = "https://royal-stone-atelier.lovable.app/";

const conceptualRequirements = [
  {
    num: "01",
    title: "Present Stone Collections Professionally",
    desc: "Organize marble, granite, onyx, quartz, travertine, and sandstone into clear material categories instead of a single undifferentiated gallery.",
  },
  {
    num: "02",
    title: "Surface Product Specifications & Applications",
    desc: "Show origin notes, available surface finishes, and recommended applications directly on each material card for trade evaluation.",
  },
  {
    num: "03",
    title: "Communicate Manufacturing & Quality Processes",
    desc: "Illustrate block selection, cutting, resin treatment, and polishing stages so B2B buyers understand process structure.",
  },
  {
    num: "04",
    title: "Help Trade Buyers Evaluate the Supplier",
    desc: "Present company information, manufacturing capabilities, available materials, and business details in a structured way so architects, designers, and distributors can evaluate the supplier.",
  },
  {
    num: "05",
    title: "Simplify Quotation Enquiries",
    desc: "Connect product discovery directly to a structured enquiry form that carries over the buyer's selected stone material.",
  },
];

const previewTabs = [
  {
    id: "homepage",
    label: "Homepage",
    caption:
      "Homepage hero and introductory company sections using illustrative brand copy for this B2B concept prototype.",
    images: [
      {
        src: "/images/portfolio/royal-marble/desktop-home.png",
        alt: "Royal Marble Industries concept homepage hero",
      },
      {
        src: "/images/portfolio/royal-marble/desktop-home-collections.png",
        alt: "Royal Marble Industries concept homepage overview section",
      },
    ],
  },
  {
    id: "collections",
    label: "Stone Collections & Products",
    caption:
      "Filterable /collections catalogue showcasing eight material families and stone cards with finishes and uses.",
    images: [
      {
        src: "/images/portfolio/royal-marble/desktop-collections.png",
        alt: "Royal Marble stone collections category filter bar",
      },
      {
        src: "/images/portfolio/royal-marble/desktop-products.png",
        alt: "Royal Marble product cards showing finishes, applications, and Request Quote links",
      },
    ],
  },
  {
    id: "manufacturing",
    label: "Manufacturing Process",
    caption:
      "Dedicated /manufacturing route presenting an eight-stage conceptual stone processing timeline.",
    images: [
      {
        src: "/images/portfolio/royal-marble/desktop-manufacturing.png",
        alt: "Royal Marble manufacturing page header",
      },
      {
        src: "/images/portfolio/royal-marble/desktop-manufacturing-process.png",
        alt: "Royal Marble stage-by-stage manufacturing process timeline",
      },
    ],
  },
  {
    id: "contact",
    label: "Applications & Enquiry",
    caption:
      "Industry applications showcase alongside the /contact quotation enquiry layout with pre-selected stone material.",
    images: [
      {
        src: "/images/portfolio/royal-marble/desktop-applications.png",
        alt: "Royal Marble industry applications grid for villas, hotels, resorts, and offices",
      },
      {
        src: "/images/portfolio/royal-marble/desktop-contact.png",
        alt: "Royal Marble Request a quotation form with Material Interest pre-selected",
      },
    ],
  },
  {
    id: "mobile",
    label: "Mobile Layouts",
    caption:
      "Responsive mobile views (390×844) across Homepage, Collections filters, and the Quotation Enquiry form.",
    images: [
      {
        src: "/images/portfolio/royal-marble/mobile-home.png",
        alt: "Royal Marble mobile homepage layout",
      },
      {
        src: "/images/portfolio/royal-marble/mobile-collections.png",
        alt: "Royal Marble mobile collections page layout",
      },
      {
        src: "/images/portfolio/royal-marble/mobile-contact.png",
        alt: "Royal Marble mobile quotation enquiry form",
      },
    ],
  },
] as const;

const previewTabIds = previewTabs.map((t) => t.id);

const implementedFeatures = [
  {
    num: "01",
    name: "Product Catalogue",
    whyIncluded:
      "Architects and stone distributors often search for specific types of stone rather than browsing through one mixed collection.",
    whatImplemented:
      "A filterable product catalogue organizing eight stone categories: Italian Marble, Indian Marble, Imported Marble, Granite, Onyx, Quartz, Travertine, and Sandstone. Buyers can filter materials by category.",
    howItHelps:
      "Helps buyers find relevant stone collections quickly without browsing through unrelated materials.",
    image: "/images/portfolio/royal-marble/desktop-collections.png",
    imageAlt: "Royal Marble Industries stone collections page with eight material filter pills",
  },
  {
    num: "02",
    name: "Product Presentation",
    whyIncluded:
      "B2B buyers need to understand a stone's appearance, finish, and possible uses before requesting pricing or samples.",
    whatImplemented:
      "Stone cards featuring product images, category labels, origin information, descriptions, available finishes such as Mirror Polished, Honed, and Leather, recommended uses, and direct quotation links.",
    howItHelps:
      "Helps buyers understand different materials and move directly from product browsing to a quotation enquiry.",
    image: "/images/portfolio/royal-marble/desktop-products.png",
    imageAlt: "Royal Marble stone cards displaying Statuario Bianco, Makrana Royal White, and Imperial Gold Onyx",
  },
  {
    num: "03",
    name: "Manufacturing & Quality Sections",
    whyIncluded:
      "Bulk and export buyers may want to understand how stone materials are processed and finished before considering a supplier.",
    whatImplemented:
      "A dedicated manufacturing page presenting an illustrative eight-stage process, from raw block selection and cutting to resin treatment and polishing, along with quality checkpoints.",
    howItHelps:
      "Gives visitors a clear overview of the manufacturing process. The process and quality information are illustrative concept content, not verified factory practices.",
    image: "/images/portfolio/royal-marble/desktop-manufacturing-process.png",
    imageAlt: "Royal Marble manufacturing process timeline stages",
  },
  {
    num: "04",
    name: "Industry Applications",
    whyIncluded:
      "Architects, designers, and developers often explore materials based on where they plan to use them.",
    whatImplemented:
      "A homepage Applications section and a dedicated projects page showcasing stone applications across luxury villas, hotels, resorts, corporate offices, shopping malls, and temples.",
    howItHelps:
      "Helps buyers understand how different stone materials can be used across residential, commercial, and architectural spaces.",
    image: "/images/portfolio/royal-marble/desktop-applications.png",
    imageAlt: "Royal Marble applications grid covering Luxury Villas, Hotels, Resorts, and Corporate Offices",
  },
  {
    num: "05",
    name: "Quotation Enquiry",
    whyIncluded:
      "Stone quotation requests often require details such as material selection, quantity, and project requirements.",
    whatImplemented:
      "A quotation enquiry form collecting name, company, email, phone or WhatsApp, material interest, and project details. The selected material is pre-filled when buyers arrive through a product enquiry link.",
    howItHelps:
      "Makes it easier for buyers to enquire about a specific material without entering their selection again. The form is a frontend demonstration and displays a local confirmation without backend storage.",
    image: "/images/portfolio/royal-marble/desktop-contact.png",
    imageAlt: "Royal Marble quotation enquiry form with Statuario Venato pre-selected",
  },
  {
    num: "06",
    name: "Responsive Mobile & Desktop Experience",
    whyIncluded:
      "Architects, site supervisors, and procurement teams may browse stone collections and enquiry details from both desktop and mobile devices.",
    whatImplemented:
      "Responsive layouts for different screen sizes, including a mobile navigation drawer, stacked homepage buttons, touch-friendly collection filters, and a single-column quotation form.",
    howItHelps:
      "Keeps product browsing and enquiry forms easy to view and navigate across smartphones and desktop screens.",
    mobilePair: [
      {
        src: "/images/portfolio/royal-marble/mobile-home.png",
        alt: "Royal Marble mobile homepage layout",
      },
      {
        src: "/images/portfolio/royal-marble/mobile-collections.png",
        alt: "Royal Marble mobile stone collections layout",
      },
      {
        src: "/images/portfolio/royal-marble/mobile-contact.png",
        alt: "Royal Marble mobile quotation enquiry form",
      },
    ],
  },
];

export default function RoyalMarbleCaseStudy({ project }: Props) {
  const { activeTab, isPinned, isHovered, selectTab, resumeAuto, hoverProps } =
    useAutoPreviewTabs(previewTabIds, 3500);

  const currentTab =
    previewTabs.find((t) => t.id === activeTab) || previewTabs[0];

  const relatedServiceHref =
    project.relatedService?.href || "/services/web-development-company-in-udaipur";

  return (
    <main style={{ backgroundColor: "#FFFFFF", color: "#183D35" }}>
      {/* ===================================================================== */}
      {/* SECTION 1: PROJECT OVERVIEW                                           */}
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
          <ProjectScrollProgress />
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
            <Box
              sx={{
                maxWidth: 960,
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

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1.8,
                }}
              >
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

          {/* Overview Metadata Strip */}
          <Grid container spacing={2} sx={{ mb: { xs: 5, md: 6 } }}>
            {[
              {
                label: "Business Type",
                value: "Marble and Stone Manufacturing / B2B Export",
              },
              {
                label: "Project Objective",
                value: "Showcase stone collections & streamline B2B quotation enquiries",
              },
              {
                label: "Category",
                value: "Web Development",
              },
              {
                label: "Project Type",
                value: "Self-Initiated Concept Project",
              },
            ].map((meta, idx) => (
              <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={meta.label}>
                <ProjectHoverCard delay={idx * 0.06}>
                  <Box
                    sx={{
                      p: 2.4,
                      borderRadius: "14px",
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
                    <Typography
                      sx={{
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        color: "#3D765D",
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        mb: 0.6,
                      }}
                    >
                      {meta.label}
                    </Typography>
                    <Typography sx={{ fontSize: "0.95rem", fontWeight: 600, color: "#183D35" }}>
                      {meta.value}
                    </Typography>
                  </Box>
                </ProjectHoverCard>
              </Grid>
            ))}
          </Grid>

          {/* Prominent Prototype Screenshot */}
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
                src="/images/portfolio/royal-marble/desktop-home.png"
                alt="Royal Marble Industries concept website homepage screenshot"
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1400px"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
            </Box>
          </Box>
          <Typography sx={{ mt: 1.8, fontSize: "0.84rem", color: "#52525B", textAlign: "center" }}>
            Concept prototype screenshot—copy shown inside the UI (dates, export counts, and company figures) is illustrative placeholder data, not verified business history.
          </Typography>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2: BUSINESS REQUIREMENTS                                      */}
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
          <Box sx={{ maxWidth: 820, mb: { xs: 4, md: 5 } }}>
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
              Conceptual Requirements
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
              Intended B2B Requirements
            </Typography>
            <Typography sx={{ fontSize: "1rem", color: "#52525B", lineHeight: 1.7 }}>
              These five goals represent conceptual requirements for a B2B marble and stone manufacturer—not a verified client brief or real company engagement.
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            {conceptualRequirements.map((req, idx) => (
              <Grid
                size={{
                  xs: 12,
                  sm: 6,
                  md: idx >= 3 ? 6 : 4,
                }}
                key={req.num}
              >
                <ProjectHoverCard delay={(idx % 3) * 0.06}>
                  <Box
                    sx={{
                      p: { xs: 2.5, sm: 3 },
                      borderRadius: "16px",
                      bgcolor: "#F7F7F2",
                      border: "1px solid rgba(24, 61, 53, 0.08)",
                      height: "100%",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 2,
                      transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                      "&:hover": {
                        borderColor: "rgba(61, 118, 93, 0.35)",
                        boxShadow: "0 14px 30px -14px rgba(24, 61, 53, 0.14)",
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "monospace",
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        color: "#3D765D",
                        bgcolor: "#FFFFFF",
                        px: 1.2,
                        py: 0.4,
                        borderRadius: "8px",
                        border: "1px solid rgba(61, 118, 93, 0.18)",
                        flexShrink: 0,
                      }}
                    >
                      {req.num}
                    </Typography>
                    <Box>
                      <Typography sx={{ fontSize: "1.02rem", fontWeight: 700, color: "#183D35", mb: 0.5 }}>
                        {req.title}
                      </Typography>
                      <Typography sx={{ fontSize: "0.92rem", color: "#52525B", lineHeight: 1.6 }}>
                        {req.desc}
                      </Typography>
                    </Box>
                  </Box>
                </ProjectHoverCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 3: WEBSITE PREVIEW                                            */}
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
                Prototype Screens — Desktop &amp; Mobile
              </Typography>
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", alignItems: { xs: "flex-start", md: "flex-end" }, gap: 1.2 }}>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {previewTabs.map((tab) => {
                  const active = tab.id === activeTab;
                  return (
                    <Button
                      key={tab.id}
                      onClick={() => selectTab(tab.id)}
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
              <PreviewAutoSwitchBadge
                isPinned={isPinned}
                isHovered={isHovered}
                onResume={resumeAuto}
              />
            </Box>
          </Box>

          <ProjectTabTransition activeKey={activeTab} hoverProps={hoverProps}>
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
                        sizes="(max-width: 1200px) 100vw, 50vw"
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
          </ProjectTabTransition>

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
                  Homepage, stone collections filter, and quotation enquiry form adapted for mobile screens.
                </Typography>
              </Box>
              <Grid container spacing={3} sx={{ justifyContent: "center" }}>
                {previewTabs[4].images.map((img) => (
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
      {/* SECTION 4: FEATURES & DESIGN DECISIONS                                */}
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
              Features &amp; Design Decisions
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
              Implemented B2B Features
            </Typography>
            <Typography sx={{ fontSize: "1rem", color: "#52525B", lineHeight: 1.7 }}>
              Each feature implemented in the prototype is paired below with its actual screen capture and intended buyer utility.
            </Typography>
          </Box>

          <Stack spacing={{ xs: 7, md: 10 }}>
            {implementedFeatures.map((feat, idx) => {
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
                        { label: "Why it was included", text: feat.whyIncluded },
                        { label: "What was implemented", text: feat.whatImplemented },
                        { label: "How it helps buyers", text: feat.howItHelps },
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
                              fontSize: "0.84rem",
                              fontWeight: 700,
                              color: "#3D765D",
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                              mb: 0.3,
                            }}
                          >
                            {row.label}
                          </Typography>
                          <Typography sx={{ fontSize: "1.07rem", color: "#52525B", lineHeight: 1.6 }}>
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
      {/* SECTION 5: PROJECT DETAILS                                            */}
      {/* ===================================================================== */}
      <ProjectDetailsSection
        categoryTitle="Web Development"
        categorySubtitle="Self-Initiated Concept Project"
        categoryMeta="B2B Marble & Stone Catalogue"
        technologies={project.technology}
        scopeItems={[
          "Homepage & 8-family stone catalogue (/collections)",
          "Process timeline (/manufacturing) & applications (/projects)",
          "Frontend quotation form (/contact) with ?product prefill",
        ]}
        demoUrl={LIVE_DEMO_URL}
      />

      {/* ===================================================================== */}
      {/* SECTION 6: RELATED SERVICE & CTA                                      */}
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
              Need a B2B Website for Your Business?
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
              We design and develop structured product catalogues and B2B websites tailored to your materials, buyers, and quotation workflows.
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
