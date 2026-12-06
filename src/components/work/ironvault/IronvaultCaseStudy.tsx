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

const LIVE_DEMO_URL = "https://lift-and-leaf-market.lovable.app/";

interface SmartphoneMockupProps {
  src: string;
  alt: string;
  label?: string;
  maxWidth?: number;
  priority?: boolean;
}

function SmartphoneMockup({
  src,
  alt,
  label,
  maxWidth = 310,
  priority = false,
}: SmartphoneMockupProps) {
  return (
    <Box sx={{ maxWidth, mx: "auto", width: "100%" }}>
      <Box
        sx={{
          p: { xs: 1, sm: 1.25 },
          borderRadius: { xs: "26px", sm: "32px" },
          bgcolor: "#183D35",
          border: "1px solid rgba(24, 61, 53, 0.28)",
          boxShadow: "0 22px 48px -16px rgba(24, 61, 53, 0.24)",
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "100%",
            aspectRatio: "390 / 844",
            borderRadius: { xs: "19px", sm: "23px" },
            overflow: "hidden",
            bgcolor: "#0D0E0D",
          }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={`(max-width: 600px) 85vw, ${maxWidth}px`}
            style={{ objectFit: "cover", objectPosition: "top center" }}
          />
        </Box>
      </Box>
      {label ? (
        <Typography
          sx={{
            mt: 1.5,
            fontSize: "0.8rem",
            fontWeight: 700,
            color: "#3D765D",
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            textAlign: "center",
          }}
        >
          {label}
        </Typography>
      ) : null}
    </Box>
  );
}

const mobilePreviewGroups = [
  {
    id: "home-nav",
    label: "Home & Navigation",
    caption:
      "Actual 390×844 captures of the mobile hero, slide-down navigation drawer, and brand philosophy section.",
    screens: [
      {
        src: "/images/portfolio/ironvault/mobile-hero.png",
        alt: "IRONVAULT mobile homepage hero featuring BUILT DIFFERENT. TRAIN LIKE IT.",
        label: "Mobile Homepage Hero",
      },
      {
        src: "/images/portfolio/ironvault/mobile-menu.png",
        alt: "IRONVAULT open mobile navigation menu linking Home, The Gym, Supplements, and Our Story",
        label: "Mobile Navigation Menu",
      },
      {
        src: "/images/portfolio/ironvault/mobile-story-section.png",
        alt: "IRONVAULT brand statement section PROGRESS ISN'T GIVEN. IT'S BUILT.",
        label: "Brand Philosophy",
      },
    ],
  },
  {
    id: "supplements",
    label: "Supplement Store",
    caption:
      "Actual mobile supplement catalogue Views on / and /supplements with goal filters, search bar, and sample demonstration products.",
    screens: [
      {
        src: "/images/portfolio/ironvault/mobile-supplements-section.png",
        alt: "IRONVAULT FUEL YOUR NEXT LEVEL supplement showcase section on mobile",
        label: "Featured Collection",
      },
      {
        src: "/images/portfolio/ironvault/mobile-supplements-page.png",
        alt: "IRONVAULT /supplements mobile page with All, Protein, Creatine, Pre-Workout, and Hydration filters",
        label: "Filter & Search Catalogue",
      },
      {
        src: "/images/portfolio/ironvault/mobile-product-cards.png",
        alt: "Mobile supplement cards for IRONVAULT Whey Protein ₹2,499 and Creatine Monohydrate ₹899",
        label: "Product Cards",
      },
    ],
  },
  {
    id: "product-bag",
    label: "Product & Bag",
    caption:
      "Individual supplement detail view (/supplements/whey-protein) alongside the demo shopping bag view (/cart) with item quantity and order summary.",
    screens: [
      {
        src: "/images/portfolio/ironvault/mobile-product-detail.png",
        alt: "IRONVAULT Whey Protein mobile product detail page showing sample demo pricing",
        label: "Product Details",
      },
      {
        src: "/images/portfolio/ironvault/mobile-cart.png",
        alt: "IRONVAULT mobile shopping bag page showing added Whey Protein and demo order summary",
        label: "Shopping Bag / Cart",
      },
    ],
  },
  {
    id: "gym-story",
    label: "Gym & Story",
    caption:
      "Training floor showcase on the homepage paired with the dedicated /gym and /story mobile pages.",
    screens: [
      {
        src: "/images/portfolio/ironvault/mobile-gym-section.png",
        alt: "IRONVAULT MORE THAN A PLACE TO LIFT gym showcase section on mobile",
        label: "Gym Overview",
      },
      {
        src: "/images/portfolio/ironvault/mobile-gym-page.png",
        alt: "IRONVAULT dedicated /gym mobile page detailing training focus",
        label: "Gym & Training Page",
      },
      {
        src: "/images/portfolio/ironvault/mobile-story-page.png",
        alt: "IRONVAULT /story mobile page explaining brand standards",
        label: "Our Story Page",
      },
    ],
  },
] as const;

const designHighlights = [
  {
    num: "01",
    title: "Fitness-Focused Homepage",
    desc: "Opens with full-screen strength photography, stark condensed display headlines (BUILT DIFFERENT. TRAIN LIKE IT.), and direct dual calls-to-action leading visitors immediately to either gym exploration or performance nutrition.",
    screens: [
      {
        src: "/images/portfolio/ironvault/mobile-hero.png",
        alt: "IRONVAULT mobile homepage hero",
      },
    ],
  },
  {
    num: "02",
    title: "Supplement Discovery",
    desc: "Structures the nutrition store with clear goal-based category pills (All, Protein, Creatine, Pre-Workout, Hydration), keyword search input, and sort controls inside a compact mobile layout on /supplements.",
    screens: [
      {
        src: "/images/portfolio/ironvault/mobile-supplements-page.png",
        alt: "IRONVAULT supplement catalogue with category filters and search on mobile",
      },
    ],
  },
  {
    num: "03",
    title: "Product Presentation",
    desc: "Presents sample supplements (Whey Protein, Creatine Monohydrate, Pre-Workout Formula, Daily Hydration) inside clean two-column mobile cards and dedicated detail pages displaying packaging graphics, weight/blend notes, sample ₹ pricing, and ADD TO BAG controls.",
    screens: [
      {
        src: "/images/portfolio/ironvault/mobile-product-cards.png",
        alt: "Two-column mobile supplement cards",
      },
      {
        src: "/images/portfolio/ironvault/mobile-product-detail.png",
        alt: "Whey Protein mobile product detail screen",
      },
    ],
  },
  {
    num: "04",
    title: "Gym Information",
    desc: "Introduces the training environment visually through gym floor photography, numbered discipline pillars (Strength & Conditioning, Personal Training, Performance-Focused Training), and the dedicated /gym route—clearly noting placeholder membership/location copy.",
    screens: [
      {
        src: "/images/portfolio/ironvault/mobile-gym-section.png",
        alt: "Mobile gym floor section with numbered training focus areas",
      },
      {
        src: "/images/portfolio/ironvault/mobile-gym-page.png",
        alt: "Mobile /gym page header and training statement",
      },
    ],
  },
  {
    num: "05",
    title: "Shopping Navigation",
    desc: "Combines a top-bar shopping bag counter, clean slide-out menu drawer (Home, The Gym, Supplements, Our Story), and an interactive /cart bag view with quantity steppers and an explicit demo-only order summary.",
    screens: [
      {
        src: "/images/portfolio/ironvault/mobile-menu.png",
        alt: "Open mobile navigation drawer",
      },
      {
        src: "/images/portfolio/ironvault/mobile-cart.png",
        alt: "Mobile shopping bag / cart screen with demo order summary",
      },
    ],
  },
];

export default function IronvaultCaseStudy({ project }: Props) {
  const [activeTab, setActiveTab] =
    useState<(typeof mobilePreviewGroups)[number]["id"]>("home-nav");

  const currentGroup =
    mobilePreviewGroups.find((g) => g.id === activeTab) ||
    mobilePreviewGroups[0];

  const relatedServiceHref =
    project.relatedService?.href ||
    "/services/mobile-app-development-company-in-udaipur";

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
              Mobile App Development
            </Typography>
          </Box>

          <Grid
            container
            spacing={{ xs: 5, lg: 6 }}
            sx={{ alignItems: "center" }}
          >
            <Grid size={{ xs: 12, lg: 6 }}>
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <Box
                  sx={{ display: "flex", flexWrap: "wrap", gap: 1.2, mb: 2.5 }}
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
                    label="Mobile App Development"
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
                    fontSize: {
                      xs: "2rem",
                      sm: "2.65rem",
                      md: "3.1rem",
                      lg: "3.35rem",
                    },
                    fontWeight: 400,
                    color: "#183D35",
                    lineHeight: { xs: 1.16, md: 1.12 },
                    letterSpacing: "-0.025em",
                    textWrap: "balance",
                    mb: 2,
                  }}
                >
                  {project.title}
                </Typography>

                <Typography
                  sx={{
                    fontSize: { xs: "1rem", sm: "1.1rem" },
                    lineHeight: 1.7,
                    color: "#52525B",
                    mb: 2,
                  }}
                >
                  {project.summary}
                </Typography>

                <Typography
                  sx={{
                    fontSize: "0.95rem",
                    lineHeight: 1.65,
                    color: "#52525B",
                    mb: 2,
                  }}
                >
                  <strong>Concept Overview:</strong> This showcase presents
                  genuine mobile-responsive screens captured from the
                  IRONVAULT web prototype inside smartphone device frames as a
                  mobile experience concept—no separate native mobile app was
                  built.
                </Typography>

                <Typography
                  sx={{
                    fontSize: "0.95rem",
                    lineHeight: 1.65,
                    color: "#52525B",
                    mb: 3.5,
                  }}
                >
                  <strong>Project Objective:</strong> Illustrate how a fitness
                  and sports nutrition brand can unify training facilities,
                  sample supplement browsing, product detail views, and a mobile
                  shopping bag inside one focused smartphone journey.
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

                  <Link href="#mobile-preview" style={{ textDecoration: "none" }}>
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
                        "&:hover": {
                          borderColor: "#3D765D",
                          bgcolor: "#FFFFFF",
                        },
                      }}
                    >
                      Inspect Mobile Screens
                    </Button>
                  </Link>
                </Box>
              </motion.div>
            </Grid>

            <Grid size={{ xs: 12, lg: 6 }}>
              <Grid
                container
                spacing={2.5}
                sx={{ justifyContent: "center", alignItems: "center" }}
              >
                <Grid size={{ xs: 12, sm: 6 }}>
                  <SmartphoneMockup
                    src="/images/portfolio/ironvault/mobile-hero.png"
                    alt="IRONVAULT mobile homepage hero mockup"
                    label="Homepage Hero"
                    maxWidth={270}
                    priority
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <SmartphoneMockup
                    src="/images/portfolio/ironvault/mobile-product-cards.png"
                    alt="IRONVAULT mobile supplement cards mockup"
                    label="Supplements Catalogue"
                    maxWidth={270}
                    priority
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2: MOBILE EXPERIENCE PREVIEW                                  */}
      {/* ===================================================================== */}
      <Box
        component="section"
        id="mobile-preview"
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
              mb: 5,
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
                Genuine Mobile Captures (390×844)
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
                Mobile Experience Preview
              </Typography>
            </Box>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {mobilePreviewGroups.map((group) => {
                const active = group.id === activeTab;
                return (
                  <Button
                    key={group.id}
                    onClick={() => setActiveTab(group.id)}
                    variant={active ? "contained" : "outlined"}
                    size="small"
                    sx={{
                      borderRadius: "9999px",
                      px: 2.2,
                      py: 0.75,
                      fontSize: "0.82rem",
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
                    {group.label}
                  </Button>
                );
              })}
            </Box>
          </Box>

          <Box
            sx={{
              p: { xs: 3, sm: 4, md: 5 },
              borderRadius: { xs: "20px", md: "26px" },
              bgcolor: "#F7F7F2",
              border: "1px solid rgba(24, 61, 53, 0.08)",
            }}
          >
            <Grid
              container
              spacing={3.5}
              sx={{ justifyContent: "center", alignItems: "flex-start" }}
            >
              {currentGroup.screens.map((screen) => (
                <Grid
                  size={{
                    xs: 12,
                    sm: 6,
                    md: currentGroup.screens.length === 2 ? 5 : 4,
                  }}
                  key={screen.src}
                >
                  <SmartphoneMockup
                    src={screen.src}
                    alt={screen.alt}
                    label={screen.label}
                    maxWidth={320}
                    priority
                  />
                </Grid>
              ))}
            </Grid>

            <Typography
              sx={{
                mt: 3.5,
                fontSize: "0.94rem",
                color: "#52525B",
                textAlign: "center",
                maxWidth: 740,
                mx: "auto",
              }}
            >
              {currentGroup.caption}
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 3: EXPERIENCE & DESIGN HIGHLIGHTS                             */}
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
              Experience &amp; Design Highlights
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
              Existing Mobile Prototype Breakdown
            </Typography>
            <Typography sx={{ fontSize: "1rem", color: "#52525B", lineHeight: 1.7 }}>
              Each highlight below documents what actually exists in the
              responsive IRONVAULT website at mobile dimensions.
            </Typography>
          </Box>

          <Stack spacing={{ xs: 7, md: 9 }}>
            {designHighlights.map((item, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <Grid
                  container
                  key={item.num}
                  spacing={{ xs: 4, md: 6 }}
                  sx={{
                    alignItems: "center",
                    flexDirection: {
                      xs: "column",
                      md: reverse ? "row-reverse" : "row",
                    },
                  }}
                >
                  <Grid size={{ xs: 12, md: 7 }}>
                    <Grid
                      container
                      spacing={2.5}
                      sx={{ justifyContent: "center" }}
                    >
                      {item.screens.map((sc) => (
                        <Grid
                          size={{
                            xs: 12,
                            sm: item.screens.length === 1 ? 8 : 6,
                          }}
                          key={sc.src}
                        >
                          <SmartphoneMockup
                            src={sc.src}
                            alt={sc.alt}
                            maxWidth={270}
                          />
                        </Grid>
                      ))}
                    </Grid>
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
                      HIGHLIGHT {item.num}
                    </Typography>
                    <Typography
                      variant="h3"
                      sx={{
                        fontFamily: '"DM Serif Display", serif',
                        fontSize: { xs: "1.45rem", sm: "1.75rem" },
                        fontWeight: 400,
                        color: "#183D35",
                        lineHeight: 1.25,
                        mb: 2,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.96rem",
                        color: "#52525B",
                        lineHeight: 1.7,
                      }}
                    >
                      {item.desc}
                    </Typography>
                  </Grid>
                </Grid>
              );
            })}
          </Stack>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 4: PROJECT DETAILS & TRANSPARENCY                             */}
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
          <Box sx={{ maxWidth: 740, mb: 5 }}>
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
              Project Details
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
              Concept Format &amp; Verified Details
            </Typography>
            <Typography sx={{ fontSize: "0.96rem", color: "#52525B", lineHeight: 1.7 }}>
              Showcased screens are mobile-responsive website views captured at
              390×844 and presented as a mobile experience concept—no native
              mobile app was developed. Products, prices, testimonials, and store
              checkout are demonstration samples only.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Box
                sx={{
                  p: 3,
                  borderRadius: "16px",
                  bgcolor: "#F7F7F2",
                  height: "100%",
                  border: "1px solid rgba(24, 61, 53, 0.08)",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.74rem",
                    fontWeight: 700,
                    color: "#3D765D",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    mb: 1,
                  }}
                >
                  Category &amp; Type
                </Typography>
                <Typography
                  sx={{
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "#183D35",
                    mb: 0.6,
                  }}
                >
                  Mobile App Development Concept
                </Typography>
                <Typography
                  sx={{ fontSize: "0.86rem", color: "#52525B", lineHeight: 1.55 }}
                >
                  Self-Initiated Concept Project presenting responsive mobile
                  website screens inside device mockups.
                </Typography>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Box
                sx={{
                  p: 3,
                  borderRadius: "16px",
                  bgcolor: "#F7F7F2",
                  height: "100%",
                  border: "1px solid rgba(24, 61, 53, 0.08)",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.74rem",
                    fontWeight: 700,
                    color: "#3D765D",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    mb: 1.2,
                  }}
                >
                  Verified Technologies
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                  {project.technology.map((tech) => (
                    <Chip
                      key={tech}
                      label={tech}
                      size="small"
                      sx={{
                        bgcolor: "#FFFFFF",
                        color: "#183D35",
                        fontWeight: 600,
                        fontSize: "0.74rem",
                        fontFamily: "monospace",
                        border: "1px solid rgba(24, 61, 53, 0.08)",
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Box
                sx={{
                  p: 3,
                  borderRadius: "16px",
                  bgcolor: "#F7F7F2",
                  height: "100%",
                  border: "1px solid rgba(24, 61, 53, 0.08)",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.74rem",
                    fontWeight: 700,
                    color: "#3D765D",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    mb: 1,
                  }}
                >
                  Verified Prototype Scope
                </Typography>
                <Stack spacing={0.7}>
                  {[
                    "Mobile hero, menu drawer & brand story (/story)",
                    "Filterable supplement catalogue (/supplements)",
                    "Gym overview (/gym) & demo bag (/cart)",
                  ].map((line) => (
                    <Box
                      key={line}
                      sx={{ display: "flex", alignItems: "flex-start", gap: 0.8 }}
                    >
                      <CheckCircleOutlineRoundedIcon
                        sx={{
                          fontSize: 15,
                          color: "#3D765D",
                          mt: 0.3,
                          flexShrink: 0,
                        }}
                      />
                      <Typography sx={{ fontSize: "0.84rem", color: "#52525B" }}>
                        {line}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Box
                sx={{
                  p: 3,
                  borderRadius: "16px",
                  bgcolor: "#F7F7F2",
                  height: "100%",
                  border: "1px solid rgba(24, 61, 53, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontSize: "0.74rem",
                      fontWeight: 700,
                      color: "#3D765D",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      mb: 1,
                    }}
                  >
                    Original Prototype URL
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
                      bgcolor: "#FFFFFF",
                      borderRadius: "9999px",
                      fontWeight: 600,
                      "&:hover": { borderColor: "#3D765D", bgcolor: "#FFFFFF" },
                    }}
                  >
                    Open Live Demo
                  </Button>
                </a>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 5: RELATED SERVICE & CTA                                      */}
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
              Mobile App Development Service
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
              Planning a Mobile Experience for Your Fitness or Retail Brand?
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
              We design and build mobile applications and mobile-first commerce
              experiences tailored to your members, products, and business goals.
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
                  Explore Mobile App Development
                </Button>
              </Link>
            </Box>
          </Box>
        </Container>
      </Box>
    </main>
  );
}
