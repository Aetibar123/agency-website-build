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

const LIVE_DEMO_URL = "https://ecommerce-prototype-six.vercel.app/";

const conceptualRequirements = [
  {
    num: "01",
    title: "Present Products With a Refined Identity",
    desc: "Lead with spacious editorial imagery and clean typography rather than crowded marketplace banners.",
  },
  {
    num: "02",
    title: "Organise Into Clear Categories",
    desc: "Group curated goods into intuitive collections—Watches, Jewelry, Accessories, Home & Lifestyle, and Collectibles.",
  },
  {
    num: "03",
    title: "Highlight Featured Picks & Best Sellers",
    desc: "Give first-time visitors quick merchandising paths to curated featured items and popular products.",
  },
  {
    num: "04",
    title: "Display Clear Pricing & Product Info",
    desc: "Show product images, pricing, discount percentages, short descriptions, and variant options cleanly on cards and detail views.",
  },
  {
    num: "05",
    title: "Keep Discovery & Cart Actions Direct",
    desc: "Support category/price/rating filters alongside immediate Add to Cart controls and a clear cart summary.",
  },
  {
    num: "06",
    title: "Provide Communication & Newsletter Touchpoints",
    desc: "Include customer support links, contact details, and newsletter signup sections for product updates.",
  },
];

const previewTabs = [
  {
    id: "hero-categories",
    label: "Hero & Categories",
    caption:
      "Homepage hero banner paired with curated category blocks linking directly to filtered collection views.",
    images: [
      {
        src: "/images/portfolio/premium-collections/desktop-home.png",
        alt: "Premium Collections desktop homepage hero",
      },
      {
        src: "/images/portfolio/premium-collections/desktop-categories.png",
        alt: "Premium Collections Jewelry and Accessories category cards",
      },
    ],
  },
  {
    id: "merchandising",
    label: "Featured & Best Sellers",
    caption:
      "Merchandising sections highlighting Featured Products and Best Sellers with badges, prices, and Add to Cart actions.",
    images: [
      {
        src: "/images/portfolio/premium-collections/desktop-featured.png",
        alt: "Premium Collections Featured Products row",
      },
      {
        src: "/images/portfolio/premium-collections/desktop-bestsellers.png",
        alt: "Premium Collections Best Sellers product grid",
      },
    ],
  },
  {
    id: "catalogue-detail",
    label: "Catalogue & Product Detail",
    caption:
      "Filterable /products catalog (Category, Price, Rating, Sort) and individual /products/[slug] detail page.",
    images: [
      {
        src: "/images/portfolio/premium-collections/desktop-products.png",
        alt: "Premium Collections Our Products page with sidebar filters",
      },
      {
        src: "/images/portfolio/premium-collections/desktop-product-detail.png",
        alt: "Minimalist Titanium Watch product detail page",
      },
    ],
  },
  {
    id: "cart-checkout",
    label: "Cart & Checkout UI",
    caption:
      "Client-side Shopping Cart (/cart) and frontend Checkout (/checkout) UI layouts (demo UI without live payment processing).",
    images: [
      {
        src: "/images/portfolio/premium-collections/desktop-cart.png",
        alt: "Premium Collections Shopping Cart page with Order Summary",
      },
      {
        src: "/images/portfolio/premium-collections/desktop-checkout.png",
        alt: "Premium Collections frontend Checkout form UI",
      },
    ],
  },
  {
    id: "newsletter-footer",
    label: "Newsletter & Footer",
    caption:
      "Newsletter subscription banner alongside the structured footer with Shop, Customer Service, and Contact links.",
    images: [
      {
        src: "/images/portfolio/premium-collections/desktop-newsletter.png",
        alt: "Premium Collections Subscribe to Our Newsletter banner",
      },
      {
        src: "/images/portfolio/premium-collections/desktop-footer.png",
        alt: "Premium Collections footer links and customer information",
      },
    ],
  },
  {
    id: "mobile",
    label: "Mobile Layouts",
    caption:
      "Responsive mobile views (390×844) across Homepage, Products catalog, and Shopping Cart.",
    images: [
      {
        src: "/images/portfolio/premium-collections/mobile-home.png",
        alt: "Premium Collections mobile homepage",
      },
      {
        src: "/images/portfolio/premium-collections/mobile-products.png",
        alt: "Premium Collections mobile products catalog",
      },
      {
        src: "/images/portfolio/premium-collections/mobile-cart.png",
        alt: "Premium Collections mobile shopping cart",
      },
    ],
  },
] as const;

const implementedFeatures = [
  {
    num: "01",
    name: "Product Categories",
    whyIncluded:
      "Multi-category retail stores need clear entry points so shoppers can jump straight to the product types they care about.",
    whatImplemented:
      "Visual collection blocks for Watches, Jewelry, Accessories, Home & Lifestyle, and Collectibles linking directly to /products?category= routes.",
    howItHelps:
      "Shortens product discovery by letting visitors enter a pre-filtered category view in one click.",
    image: "/images/portfolio/premium-collections/desktop-categories.png",
    imageAlt: "Premium Collections Jewelry and Accessories category cards",
  },
  {
    num: "02",
    name: "Featured Products",
    whyIncluded:
      "Shoppers landing on a homepage benefit from an immediate curated selection before browsing the full catalogue.",
    whatImplemented:
      "A 'Featured Products' showcase displaying selected items with badges, category tags, concise descriptions, illustrative ratings, and pricing.",
    howItHelps:
      "Highlights representative items right on the homepage and routes directly to individual product detail views.",
    image: "/images/portfolio/premium-collections/desktop-featured.png",
    imageAlt: "Featured Products grid showing Minimalist Titanium Watch, Sapphire Pendant Necklace, and Vintage Rolex Submariner",
  },
  {
    num: "03",
    name: "Best Sellers",
    whyIncluded:
      "A separate popular-items strip helps browsers compare top-level products across different categories at a glance.",
    whatImplemented:
      "A 4-column 'Best Sellers' grid combining items from Watches, Jewelry, Accessories, and Home & Lifestyle with direct Add to Cart buttons.",
    howItHelps:
      "Gives visitors a scannable overview of highlighted products with instant cart access.",
    image: "/images/portfolio/premium-collections/desktop-bestsellers.png",
    imageAlt: "Best Sellers 4-column product grid with prices and Add buttons",
  },
  {
    num: "04",
    name: "Product Cards & Detail Pages",
    whyIncluded:
      "Evaluating luxury or lifestyle goods requires clear imagery, variant selection, and pricing details before adding an item to the cart.",
    whatImplemented:
      "Consistent cards with wishlist toggles, discount tags, and illustrative ratings, paired with /products/[slug] detail pages featuring an image switcher, color swatches, quantity selector, and illustrative review layout.",
    howItHelps:
      "Helps prospective buyers compare options on /products and inspect specifications on dedicated product pages.",
    image: "/images/portfolio/premium-collections/desktop-product-detail.png",
    imageAlt: "Minimalist Titanium Watch product detail page with gallery, color swatches, and Add to Cart",
  },
  {
    num: "05",
    name: "Newsletter Subscription",
    whyIncluded:
      "E-commerce storefronts commonly offer a subscription touchpoint for product launches and updates.",
    whatImplemented:
      "An email subscription section ('Subscribe to Our Newsletter') on the homepage and in the footer. Verified in browser testing as a frontend UI form without connected email-list backend processing.",
    howItHelps:
      "Demonstrates where promotional and product-update capture integrates cleanly into the storefront layout.",
    image: "/images/portfolio/premium-collections/desktop-newsletter.png",
    imageAlt: "Newsletter subscription banner and footer form UI",
  },
  {
    num: "06",
    name: "Shopping Experience (Frontend Cart & Checkout UI)",
    whyIncluded:
      "Demonstrating the end-to-end storefront journey helps evaluate how browsing connects to cart management and checkout layout.",
    whatImplemented:
      "Working client-side 'Add to Cart' state updating the header badge counter and /cart ('Shopping Cart' with quantity adjustment, Remove, Clear Cart, and Order Summary), plus a frontend /checkout form UI. No live payment gateway, order processing, or inventory backend is connected.",
    howItHelps:
      "Lets reviewers walk through product filtering, cart updates, and checkout UI flow inside the prototype.",
    image: "/images/portfolio/premium-collections/desktop-cart.png",
    imageAlt: "Premium Collections Shopping Cart page with item controls and Order Summary",
  },
  {
    num: "07",
    name: "Responsive Mobile Experience",
    whyIncluded:
      "Retail shoppers frequently browse collections and review carts from smartphones.",
    whatImplemented:
      "Responsive mobile layouts (390×844) featuring compact header icons with live cart badge, stacked hero actions, collapsible product filters, and single-column cart summaries.",
    howItHelps:
      "Keeps category browsing, product cards, and cart controls accessible across mobile and desktop viewports.",
    mobilePair: [
      {
        src: "/images/portfolio/premium-collections/mobile-home.png",
        alt: "Premium Collections mobile homepage",
      },
      {
        src: "/images/portfolio/premium-collections/mobile-products.png",
        alt: "Premium Collections mobile products page",
      },
      {
        src: "/images/portfolio/premium-collections/mobile-cart.png",
        alt: "Premium Collections mobile cart page",
      },
    ],
  },
];

export default function PremiumCollectionsCaseStudy({ project }: Props) {
  const [activeTab, setActiveTab] =
    useState<(typeof previewTabs)[number]["id"]>("hero-categories");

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
            <Box sx={{ maxWidth: 960, mb: { xs: 4, md: 5 } }}>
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
                  maxWidth: 760,
                  mb: 3.5,
                }}
              >
                <strong>Concept Objective:</strong> Explore how a premium retail brand can organize multi-category products, highlight curated selections, and provide a clean online browsing and shopping interface.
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
                src="/images/portfolio/premium-collections/desktop-home.png"
                alt="Premium Collections luxury e-commerce storefront desktop homepage screenshot"
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1400px"
                style={{ objectFit: "cover", objectPosition: "top center" }}
              />
            </Box>
          </Box>
          <Typography sx={{ mt: 1.8, fontSize: "0.84rem", color: "#52525B", textAlign: "center" }}>
            Self-initiated concept prototype—product prices, ratings, customer reviews, and promotional labels inside the demo are illustrative sample content.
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
                  mb: 2,
                }}
              >
                Intended Storefront Requirements
              </Typography>
              <Typography sx={{ fontSize: "1rem", color: "#52525B", lineHeight: 1.7 }}>
                These goals outline the conceptual requirements of a luxury e-commerce storefront—not an actual client brief or live commercial deployment.
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 7 }}>
              <Grid container spacing={2}>
                {conceptualRequirements.map((req) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={req.num}>
                    <Box
                      sx={{
                        p: 2.6,
                        borderRadius: "16px",
                        bgcolor: "#F7F7F2",
                        border: "1px solid rgba(24, 61, 53, 0.08)",
                        height: "100%",
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: "monospace",
                          fontSize: "0.8rem",
                          fontWeight: 700,
                          color: "#3D765D",
                          mb: 0.8,
                        }}
                      >
                        {req.num}
                      </Typography>
                      <Typography sx={{ fontSize: "1rem", fontWeight: 700, color: "#183D35", mb: 0.5 }}>
                        {req.title}
                      </Typography>
                      <Typography sx={{ fontSize: "0.9rem", color: "#52525B", lineHeight: 1.6 }}>
                        {req.desc}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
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
                      px: 2,
                      py: 0.75,
                      fontSize: "0.82rem",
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
                  Homepage hero, product catalogue filters, and shopping cart adapted for mobile viewports.
                </Typography>
              </Box>
              <Grid container spacing={3} sx={{ justifyContent: "center" }}>
                {previewTabs[5].images.map((img) => (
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
              Implemented Storefront Features
            </Typography>
            <Typography sx={{ fontSize: "1rem", color: "#52525B", lineHeight: 1.7 }}>
              Each verified UI feature is shown alongside an explanation of why it was included and how it supports the intended shopping journey.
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
                        { label: "How it helps shoppers", text: feat.howItHelps },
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
      {/* SECTION 5: PROJECT DETAILS                                            */}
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
                  Verified Technology Stack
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
                  Implementation Scope
                </Typography>
                <Stack spacing={0.7}>
                  {[
                    "Storefront hero, categories, featured & best sellers",
                    "12-item /products catalogue & detail pages",
                    "Frontend /cart, /checkout UI & newsletter form",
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
              Need an E-commerce Website for Your Brand?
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
              We design and develop custom e-commerce storefronts and web platforms tailored to your product catalogue, shoppers, and business requirements.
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
