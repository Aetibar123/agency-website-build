"use client";
import React, { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import PrecisionManufacturingOutlinedIcon from "@mui/icons-material/PrecisionManufacturingOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import {
  manufacturingWebsiteFeatures,
  manufacturingWebsiteTabs,
  sampleManufacturingProducts,
  type SampleManufacturingProduct,
} from "./manufacturingData";
import {
  IndustryLoadEntrance,
  IndustryLoadingImage,
  IndustryScrollReveal,
  IndustryTabTransition,
} from "../IndustryMotion";

const sampleCategories: Array<"All" | SampleManufacturingProduct["category"]> = [
  "All",
  "Metal & Engineering",
  "Building Materials",
  "Furniture & Interiors",
  "Packaging & Containers",
  "Electrical Products",
];

/**
 * Hero Visual: Desktop & Mobile Manufacturing Website Interface Preview
 * displaying facility imagery, product categories, and B2B enquiry paths.
 */
export function ManufacturingHeroDeviceVisual() {
  return (
    <Box sx={{ position: "relative" }}>
      <IndustryLoadEntrance delay={0.14}>
        <Box
          sx={{
            bgcolor: "#FFFFFF",
            borderRadius: "16px",
            border: "1px solid rgba(24, 61, 53, 0.14)",
            boxShadow: "0 12px 32px -12px rgba(24, 61, 53, 0.1)",
            overflow: "hidden",
            transition:
              "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease, border-color 0.35s ease",
            "&:hover": {
              transform: "translateY(-4px)",
              borderColor: "rgba(61, 118, 93, 0.38)",
              boxShadow: "0 20px 42px -14px rgba(24, 61, 53, 0.16)",
              "& .industry-hover-img": {
                transform: "scale(1.03)",
              },
            },
          }}
        >
          {/* Browser Chrome */}
          <Box
            sx={{
              px: 2.2,
              py: 1.2,
              bgcolor: "#F7F7F2",
              borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
              <Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#D8E5D5" }} />
              <Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#D8E5D5" }} />
              <Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#D8E5D5" }} />
            </Box>
            <Typography
              sx={{
                fontSize: "0.72rem",
                fontFamily: "monospace",
                color: "#52525B",
                bgcolor: "#FFFFFF",
                px: 1.8,
                py: 0.35,
                borderRadius: "9999px",
                border: "1px solid rgba(24, 61, 53, 0.08)",
              }}
            >
              meridian-industrial.example
            </Typography>
            <Typography
              sx={{
                fontSize: "0.68rem",
                fontWeight: 600,
                color: "#3D765D",
                textTransform: "uppercase",
                letterSpacing: "0.04em",
              }}
            >
              Concept UI
            </Typography>
          </Box>

          {/* Concept Header Navigation */}
          <Box
            sx={{
              px: { xs: 2, sm: 3 },
              py: 1.4,
              borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 1.5,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  width: 26,
                  height: 26,
                  borderRadius: "6px",
                  bgcolor: "#D8E5D5",
                  color: "#183D35",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <PrecisionManufacturingOutlinedIcon sx={{ fontSize: 16 }} />
              </Box>
              <Typography sx={{ fontWeight: 700, fontSize: "0.86rem", color: "#183D35" }}>
                Meridian Manufacturing
              </Typography>
            </Box>
            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                alignItems: "center",
                gap: 1.8,
              }}
            >
              {["Products", "Capabilities", "Industries", "Catalogue"].map((nav) => (
                <Typography
                  key={nav}
                  sx={{ fontSize: "0.74rem", color: "#52525B", fontWeight: 500 }}
                >
                  {nav}
                </Typography>
              ))}
              <Box
                sx={{
                  px: 1.4,
                  py: 0.45,
                  borderRadius: "9999px",
                  bgcolor: "#183D35",
                  color: "#FFFFFF",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                }}
              >
                Request Quote
              </Box>
            </Box>
          </Box>

          {/* Desktop Hero Content */}
          <Box sx={{ p: { xs: 2, sm: 3 } }}>
            <Grid container spacing={2.5} sx={{ alignItems: "center" }}>
              <Grid size={{ xs: 12, sm: 6.5 }}>
                <Chip
                  label="Products · Facilities · B2B Supply"
                  size="small"
                  sx={{
                    bgcolor: "#D8E5D5",
                    color: "#183D35",
                    fontWeight: 600,
                    fontSize: "0.68rem",
                    borderRadius: "9999px",
                    mb: 1.2,
                  }}
                />
                <Typography
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: { xs: "1.22rem", sm: "1.42rem" },
                    color: "#183D35",
                    lineHeight: 1.2,
                    mb: 0.9,
                  }}
                >
                  Organised Product Range, Verified Facilities &amp; Direct RFQ
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.79rem",
                    color: "#52525B",
                    lineHeight: 1.6,
                    mb: 1.6,
                  }}
                >
                  Clear product specifications, material options, facility
                  capabilities, and structured quotation enquiries for B2B buyers.
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  <Box
                    sx={{
                      px: 1.7,
                      py: 0.7,
                      borderRadius: "9999px",
                      bgcolor: "#3D765D",
                      color: "#FFFFFF",
                      fontSize: "0.72rem",
                      fontWeight: 600,
                    }}
                  >
                    Browse Products
                  </Box>
                  <Box
                    sx={{
                      px: 1.7,
                      py: 0.7,
                      borderRadius: "9999px",
                      bgcolor: "#F7F7F2",
                      color: "#183D35",
                      border: "1px solid rgba(24, 61, 53, 0.16)",
                      fontSize: "0.72rem",
                      fontWeight: 600,
                    }}
                  >
                    Download Brochure
                  </Box>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, sm: 5.5 }}>
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "16 / 10",
                    borderRadius: "12px",
                    overflow: "hidden",
                    bgcolor: "#F7F7F2",
                    border: "1px solid rgba(24, 61, 53, 0.1)",
                  }}
                >
                  <IndustryLoadingImage
                    src="/images/industries/manufacturing/mfg-hero-showcase.jpg"
                    alt="Manufacturing facility floor and material inspection desk in desktop website preview"
                    priority
                    sizes="(max-width: 900px) 100vw, 340px"
                  />
                </Box>
              </Grid>
            </Grid>

            {/* Product & Capability Strip Inside Desktop Preview */}
            <Box
              sx={{
                mt: 2.3,
                pt: 2,
                borderTop: "1px solid rgba(24, 61, 53, 0.08)",
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
                gap: 1.4,
              }}
            >
              {[
                {
                  img: "/images/industries/manufacturing/mfg-metal-engineering.jpg",
                  title: "Industrial Components",
                  sub: "Specs · Tolerances · OEM",
                },
                {
                  img: "/images/industries/manufacturing/mfg-furniture-interior.jpg",
                  title: "Finished Products",
                  sub: "Variations & Finishes",
                },
                {
                  img: "/images/industries/manufacturing/mfg-plastic-packaging.jpg",
                  title: "Packaging & Supply",
                  sub: "Bulk & Custom Orders",
                },
              ].map((item) => (
                <Box
                  key={item.title}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.1,
                    p: 1,
                    borderRadius: "10px",
                    bgcolor: "#F7F7F2",
                    border: "1px solid rgba(24, 61, 53, 0.08)",
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      width: 40,
                      height: 40,
                      borderRadius: "8px",
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    <IndustryLoadingImage
                      src={item.img}
                      alt={item.title}
                      sizes="40px"
                    />
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        fontSize: "0.73rem",
                        fontWeight: 700,
                        color: "#183D35",
                        lineHeight: 1.2,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography sx={{ fontSize: "0.65rem", color: "#52525B" }}>
                      {item.sub}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </IndustryLoadEntrance>

      {/* Bottom Row: Multi-Device Description + Mobile Preview */}
      <IndustryLoadEntrance delay={0.24}>
        <Grid container spacing={2.5} sx={{ mt: 2.5, alignItems: "center" }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                p: 2.2,
                borderRadius: "14px",
                bgcolor: "#FFFFFF",
                border: "1px solid rgba(24, 61, 53, 0.12)",
                transition:
                  "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  borderColor: "rgba(61, 118, 93, 0.35)",
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: "#3D765D",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  mb: 0.6,
                }}
              >
                Desktop &amp; Mobile Website Preview
              </Typography>
              <Typography sx={{ fontSize: "0.82rem", color: "#52525B", lineHeight: 1.6 }}>
                Designed for procurement managers, distributors, architects, and
                business buyers evaluating your products and facilities from
                desktop or mobile.
              </Typography>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                maxWidth: { xs: "100%", sm: 300 },
                ml: { xs: 0, sm: "auto" },
                bgcolor: "#FFFFFF",
                borderRadius: "20px",
                border: "2px solid #183D35",
                boxShadow: "0 12px 24px -12px rgba(24, 61, 53, 0.14)",
                p: 1.6,
                transition:
                  "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 20px 36px -14px rgba(24, 61, 53, 0.2)",
                },
              }}
            >
              <Box
                sx={{
                  width: 36,
                  height: 4,
                  borderRadius: "9999px",
                  bgcolor: "#D8E5D5",
                  mx: "auto",
                  mb: 1.4,
                }}
              />
              <Box
                sx={{
                  bgcolor: "#F7F7F2",
                  borderRadius: "12px",
                  p: 1.5,
                  border: "1px solid rgba(24, 61, 53, 0.08)",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.64rem",
                    fontWeight: 700,
                    color: "#3D765D",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    mb: 0.8,
                  }}
                >
                  Mobile Product &amp; RFQ View
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1.3 }}>
                  <Box
                    sx={{
                      position: "relative",
                      width: 50,
                      height: 50,
                      borderRadius: "10px",
                      overflow: "hidden",
                      flexShrink: 0,
                      border: "1px solid rgba(24, 61, 53, 0.12)",
                    }}
                  >
                    <IndustryLoadingImage
                      src="/images/industries/manufacturing/mfg-facility-capability.jpg"
                      alt="Product inspection and workshop engineering inside mobile view"
                      sizes="50px"
                    />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        color: "#183D35",
                        lineHeight: 1.2,
                      }}
                    >
                      Product &amp; Spec Catalogue
                    </Typography>
                    <Typography sx={{ fontSize: "0.68rem", color: "#52525B" }}>
                      Categories · Specs · Brochure
                    </Typography>
                  </Box>
                </Box>
                <Stack spacing={0.75}>
                  <Box
                    sx={{
                      py: 0.75,
                      px: 1.2,
                      borderRadius: "9999px",
                      bgcolor: "#183D35",
                      color: "#FFFFFF",
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      textAlign: "center",
                    }}
                  >
                    Request Quotation (RFQ)
                  </Box>
                  <Box
                    sx={{
                      py: 0.7,
                      px: 1.2,
                      borderRadius: "9999px",
                      bgcolor: "#FFFFFF",
                      color: "#183D35",
                      border: "1px solid rgba(24, 61, 53, 0.16)",
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      textAlign: "center",
                    }}
                  >
                    View Facility Capabilities
                  </Box>
                </Stack>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </IndustryLoadEntrance>
    </Box>
  );
}

/**
 * Interactive Website Features Showcase (Section 06)
 * Shows the 10 key features in a sleek architectural index on the left
 * paired with a realistic multi-tab Desktop & Mobile manufacturing website preview.
 */
export function ManufacturingWebsiteFeatureShowcase() {
  const [activeTabId, setActiveTabId] =
    useState<(typeof manufacturingWebsiteTabs)[number]["id"]>("overview");
  const [selectedCategory, setSelectedCategory] =
    useState<"All" | SampleManufacturingProduct["category"]>("All");
  const [brochureRequested, setBrochureRequested] = useState(false);

  const activeTab =
    manufacturingWebsiteTabs.find((t) => t.id === activeTabId) ||
    manufacturingWebsiteTabs[0];

  const visibleProducts =
    selectedCategory === "All"
      ? sampleManufacturingProducts.slice(0, 4)
      : sampleManufacturingProducts.filter((p) => p.category === selectedCategory);

  return (
    <Box>
      <Grid container spacing={3.5} sx={{ alignItems: "flex-start" }}>
        {/* Left Column: Compact 10-Feature Interactive Index */}
        <Grid size={{ xs: 12, lg: 4.5 }}>
          <IndustryScrollReveal>
            <Box
              sx={{
                bgcolor: "#FFFFFF",
                borderRadius: "16px",
                border: "1px solid rgba(24, 61, 53, 0.12)",
                p: { xs: 2.2, sm: 2.8 },
              }}
            >
              <Typography
                sx={{
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: "#3D765D",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  mb: 1.5,
                }}
              >
                Click Any Feature to Preview in Website Mockup
              </Typography>

              <Stack spacing={1}>
                {manufacturingWebsiteFeatures.map((feat, idx) => {
                  const isLinked = feat.tabId === activeTabId;
                  return (
                    <Box
                      key={feat.title}
                      component="button"
                      type="button"
                      onClick={() => setActiveTabId(feat.tabId)}
                      sx={{
                        width: "100%",
                        textAlign: "left",
                        p: 1.5,
                        borderRadius: "10px",
                        bgcolor: isLinked ? "#F7F7F2" : "#FFFFFF",
                        border: "1px solid",
                        borderColor: isLinked
                          ? "#3D765D"
                          : "rgba(24, 61, 53, 0.08)",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        "&:hover": {
                          borderColor: "#3D765D",
                          bgcolor: "#F7F7F2",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 1,
                          mb: 0.35,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "0.88rem",
                            fontWeight: 700,
                            color: "#183D35",
                          }}
                        >
                          {feat.title}
                        </Typography>
                        <Typography
                          sx={{
                            fontFamily: "monospace",
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            color: isLinked ? "#3D765D" : "#71717A",
                          }}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </Typography>
                      </Box>
                      <Typography
                        sx={{
                          fontSize: "0.8rem",
                          color: "#52525B",
                          lineHeight: 1.5,
                        }}
                      >
                        {feat.desc}
                      </Typography>
                    </Box>
                  );
                })}
              </Stack>
            </Box>
          </IndustryScrollReveal>
        </Grid>

        {/* Right Column: Realistic Manufacturing Website Interactive Preview */}
        <Grid size={{ xs: 12, lg: 7.5 }}>
          <IndustryScrollReveal delay={0.08}>
            <Box
              sx={{
                p: { xs: 2.2, sm: 3 },
                borderRadius: "18px",
                bgcolor: "#FFFFFF",
                border: "1px solid rgba(24, 61, 53, 0.14)",
                boxShadow: "0 12px 30px -16px rgba(24, 61, 53, 0.1)",
              }}
            >
              {/* Preview Top Controls */}
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                  gap: 2,
                  pb: 2.2,
                  mb: 2.5,
                  borderBottom: "1px solid rgba(24, 61, 53, 0.1)",
                }}
              >
                <Box>
                  <Chip
                    label="Illustrative Manufacturing Website Preview"
                    size="small"
                    sx={{
                      bgcolor: "#D8E5D5",
                      color: "#183D35",
                      fontWeight: 700,
                      fontSize: "0.7rem",
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                      borderRadius: "9999px",
                      mb: 1,
                    }}
                  />
                  <Typography
                    variant="h3"
                    sx={{
                      fontFamily: '"DM Serif Display", serif',
                      fontSize: { xs: "1.3rem", md: "1.55rem" },
                      fontWeight: 400,
                      color: "#183D35",
                    }}
                  >
                    {activeTab.title}
                  </Typography>
                  <Typography sx={{ fontSize: "0.88rem", color: "#52525B", mt: 0.4 }}>
                    {activeTab.desc}
                  </Typography>
                </Box>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                  {manufacturingWebsiteTabs.map((tab) => {
                    const selected = tab.id === activeTabId;
                    return (
                      <Button
                        key={tab.id}
                        onClick={() => setActiveTabId(tab.id)}
                        variant={selected ? "contained" : "outlined"}
                        size="small"
                        sx={{
                          borderRadius: "9999px",
                          px: 1.8,
                          py: 0.6,
                          fontSize: "0.76rem",
                          fontWeight: 600,
                          bgcolor: selected ? "#183D35" : "#F7F7F2",
                          color: selected ? "#FFFFFF" : "#183D35",
                          borderColor: selected
                            ? "#183D35"
                            : "rgba(24, 61, 53, 0.15)",
                          "&:hover": {
                            bgcolor: selected ? "#183D35" : "#D8E5D5",
                            borderColor: "#3D765D",
                          },
                        }}
                      >
                        {tab.tabLabel}
                      </Button>
                    );
                  })}
                </Box>
              </Box>

              {/* Simulated Website Viewport */}
              <Box
                sx={{
                  bgcolor: "#F7F7F2",
                  borderRadius: "14px",
                  border: "1px solid rgba(24, 61, 53, 0.1)",
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    px: 2.2,
                    py: 1.1,
                    bgcolor: "#FFFFFF",
                    borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 1,
                  }}
                >
                  <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#183D35" }}>
                    Meridian Industrial &amp; Product Mfg. (Sample Site)
                  </Typography>
                  <Typography sx={{ fontSize: "0.7rem", fontFamily: "monospace", color: "#52525B" }}>
                    /{activeTab.id}
                  </Typography>
                </Box>

                <Box sx={{ p: { xs: 2, sm: 2.8 } }}>
                  <IndustryTabTransition activeKey={activeTabId}>
                    {activeTabId === "overview" && (
                      <Stack spacing={2.5}>
                        {/* 1. Company Introduction */}
                        <Grid container spacing={2.2} sx={{ alignItems: "center" }}>
                          <Grid size={{ xs: 12, sm: 7 }}>
                            <Typography
                              sx={{
                                fontSize: "0.68rem",
                                fontWeight: 700,
                                color: "#3D765D",
                                textTransform: "uppercase",
                                letterSpacing: "0.05em",
                                mb: 0.6,
                              }}
                            >
                              Company Introduction · Illustrative
                            </Typography>
                            <Typography
                              sx={{
                                fontFamily: '"DM Serif Display", serif',
                                fontSize: "1.35rem",
                                color: "#183D35",
                                lineHeight: 1.25,
                                mb: 1,
                              }}
                            >
                              Consistent Production &amp; Clear Technical Information for B2B Buyers
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "0.84rem",
                                color: "#52525B",
                                lineHeight: 1.62,
                                mb: 1.5,
                              }}
                            >
                              Introduce your company&apos;s background, primary
                              manufacturing divisions, product categories, and areas
                              of supply so procurement teams can evaluate fit quickly.
                            </Typography>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
                              <Chip
                                icon={<DevicesOutlinedIcon sx={{ fontSize: 14, color: "#183D35" }} />}
                                label="Responsive Desktop & Mobile Views"
                                size="small"
                                sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 600, fontSize: "0.72rem" }}
                              />
                            </Box>
                          </Grid>
                          <Grid size={{ xs: 12, sm: 5 }}>
                            <Box
                              sx={{
                                position: "relative",
                                aspectRatio: "16 / 11",
                                borderRadius: "12px",
                                overflow: "hidden",
                                border: "1px solid rgba(24, 61, 53, 0.12)",
                              }}
                            >
                              <IndustryLoadingImage
                                src="/images/industries/manufacturing/mfg-hero-showcase.jpg"
                                alt="Sample company overview manufacturing facility and sample bench"
                                sizes="320px"
                              />
                            </Box>
                          </Grid>
                        </Grid>

                        {/* 5. Industries Served */}
                        <Box
                          sx={{
                            p: 2,
                            borderRadius: "12px",
                            bgcolor: "#FFFFFF",
                            border: "1px solid rgba(24, 61, 53, 0.1)",
                          }}
                        >
                          <Typography
                            sx={{
                              fontSize: "0.7rem",
                              fontWeight: 700,
                              color: "#3D765D",
                              textTransform: "uppercase",
                              letterSpacing: "0.05em",
                              mb: 1,
                            }}
                          >
                            Industries Served (Illustrative Segments)
                          </Typography>
                          <Grid container spacing={1.2}>
                            {[
                              "Construction & Infrastructure",
                              "Industrial Machinery & OEMs",
                              "Commercial Interiors & Hospitality",
                              "Retail & Consumer Packaging",
                              "Electrical & Facility Contractors",
                              "Wholesale & Export Distributors",
                            ].map((segment) => (
                              <Grid size={{ xs: 12, sm: 6 }} key={segment}>
                                <Box sx={{ display: "flex", alignItems: "center", gap: 0.9 }}>
                                  <CheckCircleOutlineRoundedIcon
                                    sx={{ fontSize: 15, color: "#3D765D", flexShrink: 0 }}
                                  />
                                  <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: "#183D35" }}>
                                    {segment}
                                  </Typography>
                                </Box>
                              </Grid>
                            ))}
                          </Grid>
                        </Box>
                      </Stack>
                    )}

                    {activeTabId === "catalogue" && (
                      <Box>
                        {/* 2. Product Categories Filter + Downloadable Brochure Bar */}
                        <Box
                          sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 1.2,
                            mb: 2,
                          }}
                        >
                          <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, flexWrap: "wrap" }}>
                            <CategoryOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
                            {sampleCategories.map((cat) => {
                              const active = selectedCategory === cat;
                              return (
                                <Chip
                                  key={cat}
                                  label={cat}
                                  size="small"
                                  onClick={() => setSelectedCategory(cat)}
                                  sx={{
                                    cursor: "pointer",
                                    bgcolor: active ? "#183D35" : "#FFFFFF",
                                    color: active ? "#FFFFFF" : "#183D35",
                                    fontWeight: 600,
                                    fontSize: "0.7rem",
                                    border: "1px solid",
                                    borderColor: active
                                      ? "#183D35"
                                      : "rgba(24, 61, 53, 0.14)",
                                  }}
                                />
                              );
                            })}
                          </Box>
                        </Box>

                        {/* 3. Product Detail Cards */}
                        <Grid container spacing={1.8} sx={{ mb: 2 }}>
                          {visibleProducts.map((product) => (
                            <Grid size={{ xs: 12, sm: 6 }} key={product.sku}>
                              <Box
                                sx={{
                                  bgcolor: "#FFFFFF",
                                  borderRadius: "12px",
                                  border: "1px solid rgba(24, 61, 53, 0.1)",
                                  p: 1.5,
                                  height: "100%",
                                  display: "flex",
                                  flexDirection: "column",
                                  justifyContent: "space-between",
                                }}
                              >
                                <Box>
                                  <Box sx={{ display: "flex", gap: 1.4, mb: 1.1 }}>
                                    <Box
                                      sx={{
                                        position: "relative",
                                        width: 68,
                                        height: 68,
                                        borderRadius: "8px",
                                        overflow: "hidden",
                                        flexShrink: 0,
                                        border: "1px solid rgba(24, 61, 53, 0.1)",
                                      }}
                                    >
                                      <IndustryLoadingImage
                                        src={product.image}
                                        alt={product.name}
                                        sizes="68px"
                                      />
                                    </Box>
                                    <Box sx={{ minWidth: 0 }}>
                                      <Typography
                                        sx={{
                                          fontSize: "0.64rem",
                                          fontFamily: "monospace",
                                          fontWeight: 700,
                                          color: "#3D765D",
                                        }}
                                      >
                                        {product.sku} · {product.category}
                                      </Typography>
                                      <Typography
                                        sx={{
                                          fontSize: "0.86rem",
                                          fontWeight: 700,
                                          color: "#183D35",
                                          lineHeight: 1.25,
                                          mt: 0.2,
                                        }}
                                      >
                                        {product.name}
                                      </Typography>
                                    </Box>
                                  </Box>
                                  <Stack spacing={0.5} sx={{ mb: 1.2 }}>
                                    <Typography sx={{ fontSize: "0.74rem", color: "#52525B" }}>
                                      <strong style={{ color: "#183D35" }}>Variations:</strong> {product.variations}
                                    </Typography>
                                    <Typography sx={{ fontSize: "0.74rem", color: "#52525B" }}>
                                      <strong style={{ color: "#183D35" }}>Specs:</strong> {product.specs}
                                    </Typography>
                                    <Typography sx={{ fontSize: "0.74rem", color: "#52525B" }}>
                                      <strong style={{ color: "#183D35" }}>Applications:</strong> {product.applications}
                                    </Typography>
                                  </Stack>
                                </Box>

                                <Box
                                  sx={{
                                    pt: 1,
                                    borderTop: "1px solid rgba(24, 61, 53, 0.08)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                  }}
                                >
                                  <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D" }}>
                                    Product Spec Sheet
                                  </Typography>
                                  <Box
                                    component="button"
                                    type="button"
                                    onClick={() => setActiveTabId("enquiry")}
                                    sx={{
                                      border: "none",
                                      bgcolor: "#183D35",
                                      color: "#FFFFFF",
                                      px: 1.2,
                                      py: 0.45,
                                      borderRadius: "9999px",
                                      fontSize: "0.68rem",
                                      fontWeight: 600,
                                      cursor: "pointer",
                                    }}
                                  >
                                    Enquire
                                  </Box>
                                </Box>
                              </Box>
                            </Grid>
                          ))}
                        </Grid>

                        {/* Downloadable Brochure Preview Strip */}
                        <Box
                          sx={{
                            p: 1.6,
                            borderRadius: "12px",
                            bgcolor: "#D8E5D5",
                            border: "1px solid rgba(24, 61, 53, 0.14)",
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 1.5,
                          }}
                        >
                          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <DescriptionOutlinedIcon sx={{ fontSize: 20, color: "#183D35" }} />
                            <Box>
                              <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, color: "#183D35" }}>
                                Downloadable Product Catalogue &amp; Company Profile
                              </Typography>
                              <Typography sx={{ fontSize: "0.72rem", color: "#183D35" }}>
                                {brochureRequested
                                  ? "Illustrative PDF preview ready — buyers can download verified spec sheets."
                                  : "Let procurement teams download category brochures for offline review."}
                              </Typography>
                            </Box>
                          </Box>
                          <Button
                            size="small"
                            variant="contained"
                            onClick={() => setBrochureRequested((prev) => !prev)}
                            sx={{
                              bgcolor: "#183D35",
                              color: "#FFFFFF",
                              borderRadius: "9999px",
                              fontSize: "0.72rem",
                              px: 1.8,
                              py: 0.55,
                            }}
                          >
                            {brochureRequested ? "Sample Brochure Ready" : "Preview Brochure Action"}
                          </Button>
                        </Box>
                      </Box>
                    )}

                    {activeTabId === "capabilities" && (
                      <Stack spacing={2}>
                        <Grid container spacing={2.2} sx={{ alignItems: "center" }}>
                          <Grid size={{ xs: 12, sm: 5.5 }}>
                            <Box
                              sx={{
                                position: "relative",
                                aspectRatio: "16 / 11",
                                borderRadius: "12px",
                                overflow: "hidden",
                                border: "1px solid rgba(24, 61, 53, 0.12)",
                              }}
                            >
                              <IndustryLoadingImage
                                src="/images/industries/manufacturing/mfg-facility-capability.jpg"
                                alt="Clean manufacturing studio inspecting engineered components and blueprints"
                                sizes="340px"
                              />
                            </Box>
                          </Grid>
                          <Grid size={{ xs: 12, sm: 6.5 }}>
                            <Typography
                              sx={{
                                fontSize: "0.68rem",
                                fontWeight: 700,
                                color: "#3D765D",
                                textTransform: "uppercase",
                                letterSpacing: "0.05em",
                                mb: 0.5,
                              }}
                            >
                              Manufacturing Facility Showcase
                            </Typography>
                            <Typography
                              sx={{
                                fontFamily: '"DM Serif Display", serif',
                                fontSize: "1.28rem",
                                color: "#183D35",
                                mb: 0.8,
                              }}
                            >
                              Present Your Machinery, Processes &amp; Production Setup
                            </Typography>
                            <Typography sx={{ fontSize: "0.82rem", color: "#52525B", lineHeight: 1.6, mb: 1.3 }}>
                              Structured capability sections communicate your actual
                              machinery, tooling, workflow stages, and inspection
                              practices clearly using verified company details.
                            </Typography>
                            <Stack spacing={0.7}>
                              {[
                                "Machinery & production line overview (verified details)",
                                "Material handling, finishing & packaging processes",
                                "Quality checks & batch inspection documentation",
                              ].map((point) => (
                                <Box key={point} sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                                  <CheckCircleOutlineRoundedIcon sx={{ fontSize: 15, color: "#3D765D" }} />
                                  <Typography sx={{ fontSize: "0.78rem", color: "#183D35", fontWeight: 500 }}>
                                    {point}
                                  </Typography>
                                </Box>
                              ))}
                            </Stack>
                          </Grid>
                        </Grid>

                        <Box
                          sx={{
                            p: 1.8,
                            borderRadius: "12px",
                            bgcolor: "#FFFFFF",
                            border: "1px solid rgba(24, 61, 53, 0.12)",
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 1.2,
                          }}
                        >
                          <VerifiedOutlinedIcon sx={{ fontSize: 19, color: "#3D765D", mt: 0.15 }} />
                          <Box>
                            <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#183D35" }}>
                              Quality &amp; Certifications Policy
                            </Typography>
                            <Typography sx={{ fontSize: "0.78rem", color: "#52525B", lineHeight: 1.55 }}>
                              Any compliance badges, testing protocols, or industry
                              certifications are displayed strictly when provided and
                              verified by your manufacturing company.
                            </Typography>
                          </Box>
                        </Box>
                      </Stack>
                    )}

                    {activeTabId === "enquiry" && (
                      <Grid container spacing={2.2} sx={{ alignItems: "stretch" }}>
                        <Grid size={{ xs: 12, sm: 7 }}>
                          <Box
                            sx={{
                              p: 2,
                              borderRadius: "12px",
                              bgcolor: "#FFFFFF",
                              border: "1px solid rgba(24, 61, 53, 0.1)",
                              height: "100%",
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "0.7rem",
                                fontWeight: 700,
                                color: "#3D765D",
                                textTransform: "uppercase",
                                mb: 1.2,
                              }}
                            >
                              Sample B2B Product Enquiry Form
                            </Typography>
                            <Stack spacing={1}>
                              {[
                                { label: "Company / Buyer Name", val: "Apex Industrial Procurement (Sample)" },
                                { label: "Product Category / SKU", val: "CNC Machined Steel Flanges · IND-ME-204" },
                                { label: "Quantity & Specifications", val: "500 units · SS 316 · Drawing attached" },
                              ].map((f) => (
                                <Box
                                  key={f.label}
                                  sx={{
                                    px: 1.3,
                                    py: 0.8,
                                    borderRadius: "8px",
                                    bgcolor: "#F7F7F2",
                                    border: "1px solid rgba(24, 61, 53, 0.08)",
                                  }}
                                >
                                  <Typography sx={{ fontSize: "0.64rem", color: "#52525B" }}>
                                    {f.label}
                                  </Typography>
                                  <Typography sx={{ fontSize: "0.76rem", fontWeight: 600, color: "#183D35" }}>
                                    {f.val}
                                  </Typography>
                                </Box>
                              ))}
                              <Box
                                sx={{
                                  mt: 0.5,
                                  py: 0.9,
                                  borderRadius: "9999px",
                                  bgcolor: "#183D35",
                                  color: "#FFFFFF",
                                  fontSize: "0.76rem",
                                  fontWeight: 600,
                                  textAlign: "center",
                                }}
                              >
                                Submit Quotation Request
                              </Box>
                            </Stack>
                          </Box>
                        </Grid>

                        <Grid size={{ xs: 12, sm: 5 }}>
                          <Box
                            sx={{
                              p: 2,
                              borderRadius: "12px",
                              bgcolor: "#FFFFFF",
                              border: "1px solid rgba(24, 61, 53, 0.1)",
                              height: "100%",
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "space-between",
                            }}
                          >
                            <Box>
                              <Typography
                                sx={{
                                  fontSize: "0.7rem",
                                  fontWeight: 700,
                                  color: "#3D765D",
                                  textTransform: "uppercase",
                                  mb: 1.2,
                                }}
                              >
                                Direct Factory &amp; Office Contact
                              </Typography>
                              <Stack spacing={1.2}>
                                <Box sx={{ display: "flex", gap: 0.9, alignItems: "flex-start" }}>
                                  <LocationOnOutlinedIcon sx={{ fontSize: 16, color: "#3D765D", mt: 0.2 }} />
                                  <Typography sx={{ fontSize: "0.76rem", color: "#52525B" }}>
                                    Plot 18, Industrial Area Phase II (Illustrative Address)
                                  </Typography>
                                </Box>
                                <Box sx={{ display: "flex", gap: 0.9, alignItems: "center" }}>
                                  <PhoneOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
                                  <Typography sx={{ fontSize: "0.76rem", color: "#183D35", fontWeight: 600 }}>
                                    +91 00000 00000 (Sample)
                                  </Typography>
                                </Box>
                                <Box sx={{ display: "flex", gap: 0.9, alignItems: "center" }}>
                                  <MailOutlineOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
                                  <Typography sx={{ fontSize: "0.76rem", color: "#183D35", fontWeight: 600 }}>
                                    sales@meridian-mfg.example
                                  </Typography>
                                </Box>
                              </Stack>
                            </Box>
                            <Typography sx={{ fontSize: "0.72rem", color: "#52525B", pt: 1.5, borderTop: "1px solid rgba(24, 61, 53, 0.08)" }}>
                              Accessible across desktop, tablet, and smartphone screens.
                            </Typography>
                          </Box>
                        </Grid>
                      </Grid>
                    )}
                  </IndustryTabTransition>
                </Box>
              </Box>

              {/* Scope Clarity Note */}
              <Typography
                sx={{
                  mt: 2,
                  fontSize: "0.8rem",
                  color: "#52525B",
                  lineHeight: 1.55,
                }}
              >
                <strong style={{ color: "#183D35" }}>Focused Scope:</strong>{" "}
                Built for showcasing products, manufacturing capabilities, and B2B
                enquiry capture—without unnecessary ERP, inventory management,
                production management, dealer portal, or full ecommerce complexity.
              </Typography>
            </Box>
          </IndustryScrollReveal>
        </Grid>
      </Grid>
    </Box>
  );
}
