"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import PrecisionManufacturingOutlinedIcon from "@mui/icons-material/PrecisionManufacturingOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import WebAssetOffOutlinedIcon from "@mui/icons-material/WebAssetOffOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import TravelExploreOutlinedIcon from "@mui/icons-material/TravelExploreOutlined";
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";
import AdsClickOutlinedIcon from "@mui/icons-material/AdsClickOutlined";
import BrushOutlinedIcon from "@mui/icons-material/BrushOutlined";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import {
  b2bEnquiryOptions,
  manufacturingBusinessTypes,
  manufacturingChallenges,
  manufacturingFaqs,
  manufacturingIndustryCategories,
  manufacturingProcessSteps,
  manufacturingSolutions,
  paidAdvertisingAreas,
  seoSupportItems,
  socialContentPillars,
  type ManufacturingChallenge,
  type ManufacturingSolution,
} from "./manufacturingData";
import {
  ManufacturingHeroDeviceVisual,
  ManufacturingWebsiteFeatureShowcase,
} from "./ManufacturingWebsiteShowcase";
import {
  ManufacturingEnquiryExperience,
  ManufacturingPaidAdsShowcase,
  ManufacturingSeoVisual,
  ManufacturingSocialMediaShowcase,
} from "./ManufacturingMarketingAndEnquiryVisuals";
import {
  IndustryHoverCard,
  IndustryLoadEntrance,
  IndustryLoadingImage,
  IndustryScrollProgress,
  IndustryScrollReveal,
} from "../IndustryMotion";

const challengeIcons: Record<ManufacturingChallenge["iconKey"], React.ReactNode> = {
  visibility: <VisibilityOffOutlinedIcon sx={{ fontSize: 19 }} />,
  catalogue: <Inventory2OutlinedIcon sx={{ fontSize: 19 }} />,
  capabilities: <PrecisionManufacturingOutlinedIcon sx={{ fontSize: 19 }} />,
  traditional: <HandshakeOutlinedIcon sx={{ fontSize: 19 }} />,
  brand: <WebAssetOffOutlinedIcon sx={{ fontSize: 19 }} />,
  markets: <PublicOutlinedIcon sx={{ fontSize: 19 }} />,
};

const solutionIcons: Record<ManufacturingSolution["iconKey"], React.ReactNode> = {
  web: <LanguageOutlinedIcon sx={{ fontSize: 20 }} />,
  seo: <TravelExploreOutlinedIcon sx={{ fontSize: 20 }} />,
  social: <CampaignOutlinedIcon sx={{ fontSize: 20 }} />,
  ads: <AdsClickOutlinedIcon sx={{ fontSize: 20 }} />,
  design: <BrushOutlinedIcon sx={{ fontSize: 20 }} />,
  automation: <SmartToyOutlinedIcon sx={{ fontSize: 20 }} />,
};

function SectionHeader({
  eyebrow,
  title,
  intro,
  mb = { xs: 4.5, md: 6 },
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  mb?: { xs: number; md: number } | number;
}) {
  return (
    <IndustryScrollReveal>
      <Box sx={{ maxWidth: 760, mb }}>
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
          {eyebrow}
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontFamily: '"DM Serif Display", serif',
            fontSize: { xs: "1.85rem", sm: "2.35rem", md: "2.65rem" },
            fontWeight: 400,
            color: "#183D35",
            lineHeight: 1.18,
            letterSpacing: "-0.02em",
            mb: intro ? 1.8 : 0,
          }}
        >
          {title}
        </Typography>
        {intro && (
          <Typography
            sx={{
              fontSize: { xs: "0.98rem", md: "1.05rem" },
              color: "#52525B",
              lineHeight: 1.7,
            }}
          >
            {intro}
          </Typography>
        )}
      </Box>
    </IndustryScrollReveal>
  );
}

export default function ManufacturingLandingPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | false>(0);

  const mailtoEnquiryHref = `mailto:hello.aetibar@gmail.com?subject=${encodeURIComponent(
    "Manufacturing Business Digital Solutions Enquiry | Aetibar"
  )}`;

  return (
    <main style={{ backgroundColor: "#FFFFFF", color: "#183D35" }}>
      <IndustryScrollProgress />

      {/* ===================================================================== */}
      {/* 1. HERO SECTION                                                       */}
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
          <Grid container spacing={{ xs: 5, lg: 6 }} sx={{ alignItems: "center" }}>
            <Grid size={{ xs: 12, lg: 5.5 }}>
              <IndustryLoadEntrance>
                <Chip
                  label="MANUFACTURING & INDUSTRIAL SOLUTIONS"
                  size="small"
                  sx={{
                    bgcolor: "#D8E5D5",
                    color: "#183D35",
                    fontWeight: 700,
                    fontSize: "0.74rem",
                    letterSpacing: "0.05em",
                    borderRadius: "9999px",
                    border: "1px solid rgba(61, 118, 93, 0.25)",
                    mb: 2.5,
                  }}
                />

                <Typography
                  variant="h1"
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: { xs: "2.1rem", sm: "2.75rem", md: "3.2rem" },
                    fontWeight: 400,
                    color: "#183D35",
                    lineHeight: { xs: 1.15, md: 1.12 },
                    letterSpacing: "-0.025em",
                    mb: 2.2,
                  }}
                >
                  Digital Solutions for Manufacturing Businesses
                </Typography>

                <Typography
                  sx={{
                    fontSize: { xs: "1rem", sm: "1.08rem" },
                    lineHeight: 1.72,
                    color: "#52525B",
                    maxWidth: 600,
                    mb: 3.2,
                  }}
                >
                  From showcasing your products and manufacturing capabilities to
                  reaching potential business buyers, your online presence plays an
                  important role in how customers discover and evaluate your
                  company. Aetibar helps manufacturing businesses build a
                  professional digital presence through websites, SEO, social
                  media, and digital advertising.
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.8, mb: 4 }}>
                  <Link href="/contact" style={{ textDecoration: "none" }}>
                    <Button
                      variant="contained"
                      endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                      sx={{
                        bgcolor: "#183D35",
                        color: "#FFFFFF",
                        borderRadius: "9999px",
                        px: 3.2,
                        py: 1.25,
                        fontSize: "0.94rem",
                        fontWeight: 600,
                        transition: "transform 0.25s ease, background-color 0.25s ease",
                        "&:hover": { bgcolor: "#3D765D", transform: "translateY(-2px)" },
                      }}
                    >
                      Discuss Your Requirements
                    </Button>
                  </Link>

                  <Link href="#manufacturing-solutions" style={{ textDecoration: "none" }}>
                    <Button
                      variant="outlined"
                      sx={{
                        color: "#183D35",
                        borderColor: "rgba(24, 61, 53, 0.25)",
                        bgcolor: "#FFFFFF",
                        borderRadius: "9999px",
                        px: 3,
                        py: 1.25,
                        fontSize: "0.94rem",
                        fontWeight: 600,
                        transition: "transform 0.25s ease, border-color 0.25s ease",
                        "&:hover": {
                          borderColor: "#3D765D",
                          bgcolor: "#FFFFFF",
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      Explore Our Services
                    </Button>
                  </Link>
                </Box>

                {/* Broad Relevance Strip */}
                <Box
                  sx={{
                    pt: 2.5,
                    borderTop: "1px solid rgba(24, 61, 53, 0.1)",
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
                    Built for Product Makers, Suppliers &amp; Industrial Enterprises
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                    {manufacturingBusinessTypes.map((typeLabel) => (
                      <Chip
                        key={typeLabel}
                        label={typeLabel}
                        size="small"
                        sx={{
                          bgcolor: "#FFFFFF",
                          color: "#183D35",
                          fontWeight: 500,
                          fontSize: "0.76rem",
                          borderRadius: "9999px",
                          border: "1px solid rgba(24, 61, 53, 0.12)",
                          transition:
                            "transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease",
                          "&:hover": {
                            transform: "translateY(-2px)",
                            borderColor: "#3D765D",
                            bgcolor: "#D8E5D5",
                          },
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              </IndustryLoadEntrance>
            </Grid>

            <Grid size={{ xs: 12, lg: 6.5 }}>
              <ManufacturingHeroDeviceVisual />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 2. MANUFACTURING BUSINESSES WE WORK WITH                              */}
      {/* ===================================================================== */}
      <Box
        component="section"
        id="manufacturing-industries"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeader
            eyebrow="MANUFACTURING SECTORS"
            title="Digital Solutions Across Different Manufacturing Industries"
            intro="Our digital services are structured to adapt across diverse manufacturing sectors—whether you operate a small specialised production workshop, a product brand, or a multi-unit industrial enterprise. The categories below illustrate the range of manufacturing businesses our solutions can support."
          />

          <Grid container spacing={2.8}>
            {manufacturingIndustryCategories.map((category, idx) => (
              <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={category.id}>
                <IndustryHoverCard delay={(idx % 3) * 0.06} lift={-4}>
                  <Box
                    sx={{
                      height: "100%",
                      borderRadius: "16px",
                      bgcolor: "#F7F7F2",
                      border: "1px solid rgba(24, 61, 53, 0.1)",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                      "&:hover": {
                        borderColor: "rgba(61, 118, 93, 0.45)",
                        boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.16)",
                        "& .industry-hover-img": {
                          transform: "scale(1.04)",
                        },
                      },
                    }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        width: "100%",
                        aspectRatio: "16 / 10",
                        bgcolor: "#D8E5D5",
                        overflow: "hidden",
                      }}
                    >
                      <IndustryLoadingImage
                        src={category.image}
                        alt={category.imageAlt}
                        sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 400px"
                      />
                    </Box>

                    <Box sx={{ p: 2.5, flex: 1 }}>
                      <Typography
                        variant="h3"
                        sx={{
                          fontFamily: '"DM Serif Display", serif',
                          fontSize: "1.24rem",
                          fontWeight: 400,
                          color: "#183D35",
                          lineHeight: 1.25,
                          mb: 1.4,
                        }}
                      >
                        {category.title}
                      </Typography>

                      <Box
                        component="ul"
                        sx={{
                          m: 0,
                          p: 0,
                          listStyle: "none",
                          display: "flex",
                          flexDirection: "column",
                          gap: 0.65,
                        }}
                      >
                        {category.items.map((item) => (
                          <Box
                            component="li"
                            key={item}
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1,
                              fontSize: "0.86rem",
                              color: "#52525B",
                              lineHeight: 1.45,
                            }}
                          >
                            <Box
                              sx={{
                                width: 5,
                                height: 5,
                                borderRadius: "50%",
                                bgcolor: "#3D765D",
                                flexShrink: 0,
                              }}
                            />
                            <span>{item}</span>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </Box>
                </IndustryHoverCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 3. CHALLENGES MANUFACTURING BUSINESSES FACE ONLINE                    */}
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
          <Grid container spacing={{ xs: 4, lg: 6 }} sx={{ alignItems: "flex-start" }}>
            <Grid size={{ xs: 12, lg: 4.5 }}>
              <SectionHeader
                eyebrow="CHALLENGES MANUFACTURERS FACE"
                title="Your Manufacturing Capabilities Should Be Easy to Discover"
                intro="Every manufacturing company has a different starting point. While not every business faces all of these challenges, addressing the relevant gaps makes it easier for prospective buyers to understand your products and reach out."
                mb={0}
              />
            </Grid>

            <Grid size={{ xs: 12, lg: 7.5 }}>
              <IndustryScrollReveal delay={0.06}>
                <Box
                  sx={{
                    bgcolor: "#FFFFFF",
                    borderRadius: "18px",
                    border: "1px solid rgba(24, 61, 53, 0.12)",
                    overflow: "hidden",
                  }}
                >
                  <Grid container>
                    {manufacturingChallenges.map((challenge, idx) => (
                      <Grid
                        size={{ xs: 12, sm: 6 }}
                        key={challenge.num}
                        sx={{
                          p: { xs: 2.5, sm: 3 },
                          borderBottom: {
                            xs: idx < manufacturingChallenges.length - 1 ? "1px solid rgba(24, 61, 53, 0.08)" : "none",
                            sm: idx < manufacturingChallenges.length - 2 ? "1px solid rgba(24, 61, 53, 0.08)" : "none",
                          },
                          borderRight: {
                            sm: idx % 2 === 0 ? "1px solid rgba(24, 61, 53, 0.08)" : "none",
                          },
                          transition: "background-color 0.25s ease",
                          "&:hover": {
                            bgcolor: "rgba(216, 229, 213, 0.22)",
                          },
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            mb: 1.5,
                          }}
                        >
                          <Box
                            sx={{
                              width: 38,
                              height: 38,
                              borderRadius: "10px",
                              bgcolor: "#D8E5D5",
                              color: "#183D35",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            {challengeIcons[challenge.iconKey]}
                          </Box>
                          <Typography
                            sx={{
                              fontFamily: "monospace",
                              fontSize: "0.78rem",
                              fontWeight: 700,
                              color: "#3D765D",
                            }}
                          >
                            {challenge.num}
                          </Typography>
                        </Box>

                        <Typography
                          variant="h3"
                          sx={{
                            fontFamily: '"DM Serif Display", serif',
                            fontSize: "1.2rem",
                            fontWeight: 400,
                            color: "#183D35",
                            mb: 0.75,
                            lineHeight: 1.28,
                          }}
                        >
                          {challenge.title}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "0.91rem",
                            color: "#52525B",
                            lineHeight: 1.62,
                          }}
                        >
                          {challenge.desc}
                        </Typography>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </IndustryScrollReveal>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 4. DIGITAL SOLUTIONS FOR MANUFACTURING BUSINESSES                     */}
      {/* ===================================================================== */}
      <Box
        component="section"
        id="manufacturing-solutions"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeader
            eyebrow="DIGITAL SOLUTIONS FOR MANUFACTURERS"
            title="Build a Stronger Digital Presence for Your Manufacturing Business"
            intro="Not every manufacturer needs every service. The right digital approach depends on your business model, product complexity, buyer audience, and growth objectives."
          />

          <Grid container spacing={3}>
            {manufacturingSolutions.map((solution, idx) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={solution.num}>
                <IndustryHoverCard delay={(idx % 3) * 0.08}>
                  <Box
                    sx={{
                      p: 3.2,
                      borderRadius: "16px",
                      bgcolor: "#F7F7F2",
                      height: "100%",
                      border: "1px solid rgba(24, 61, 53, 0.1)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                      "&:hover": {
                        borderColor: "#3D765D",
                        boxShadow: "0 18px 38px -16px rgba(24, 61, 53, 0.16)",
                        "& .mfg-solution-icon": {
                          bgcolor: "#183D35",
                          color: "#FFFFFF",
                          borderColor: "#183D35",
                          transform: "scale(1.06)",
                        },
                        "& .mfg-solution-arrow": {
                          transform: "translateX(5px)",
                        },
                      },
                    }}
                  >
                    <Box>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          mb: 2,
                        }}
                      >
                        <Box
                          className="mfg-solution-icon"
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: "10px",
                            bgcolor: "#FFFFFF",
                            border: "1px solid rgba(24, 61, 53, 0.12)",
                            color: "#183D35",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            transition: "all 0.28s cubic-bezier(0.22, 1, 0.36, 1)",
                          }}
                        >
                          {solutionIcons[solution.iconKey]}
                        </Box>
                        <Typography
                          sx={{
                            fontFamily: "monospace",
                            fontSize: "0.78rem",
                            fontWeight: 700,
                            color: "#3D765D",
                          }}
                        >
                          {solution.num}
                        </Typography>
                      </Box>

                      <Typography
                        variant="h3"
                        sx={{
                          fontFamily: '"DM Serif Display", serif',
                          fontSize: "1.3rem",
                          fontWeight: 400,
                          color: "#183D35",
                          mb: 1,
                        }}
                      >
                        {solution.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.94rem",
                          color: "#52525B",
                          lineHeight: 1.68,
                          mb: 2.5,
                        }}
                      >
                        {solution.desc}
                      </Typography>
                    </Box>

                    <Box sx={{ pt: 1.8, borderTop: "1px solid rgba(24, 61, 53, 0.08)" }}>
                      <Link
                        href={solution.href}
                        style={{
                          textDecoration: "none",
                          color: "#183D35",
                          fontWeight: 600,
                          fontSize: "0.86rem",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        {solution.linkLabel}
                        <ArrowForwardIcon
                          className="mfg-solution-arrow"
                          sx={{
                            fontSize: 15,
                            color: "#3D765D",
                            transition: "transform 0.25s ease",
                          }}
                        />
                      </Link>
                    </Box>
                  </Box>
                </IndustryHoverCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 5. MANUFACTURING WEBSITE FEATURES                                     */}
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
          <SectionHeader
            eyebrow="MANUFACTURING WEBSITE FEATURES"
            title="Present Your Products and Capabilities Professionally"
            intro="A focused manufacturing website organises your company profile, product categories, verified capabilities, downloadable brochures, and B2B enquiry forms clearly across desktop and mobile devices."
          />

          <ManufacturingWebsiteFeatureShowcase />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 6. B2B PRODUCT ENQUIRIES & LEAD GENERATION                            */}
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
          <Grid container spacing={{ xs: 4, lg: 6 }} sx={{ alignItems: "center" }}>
            <Grid size={{ xs: 12, lg: 5.5 }}>
              <SectionHeader
                eyebrow="B2B PRODUCT ENQUIRIES"
                title="Make It Easier for Potential Buyers to Contact Your Business"
                intro="The objective of a manufacturing enquiry flow is to help interested buyers understand your products and contact your team easily—with structured quotation and specification options suited to how B2B buyers evaluate suppliers."
                mb={{ xs: 3, md: 3.5 }}
              />

              <Stack spacing={1.3} sx={{ mb: 3 }}>
                {b2bEnquiryOptions.map((item) => (
                  <Box
                    key={item.title}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 1.3,
                      p: 1.5,
                      borderRadius: "12px",
                      bgcolor: "#F7F7F2",
                      border: "1px solid rgba(24, 61, 53, 0.08)",
                    }}
                  >
                    <CheckCircleOutlineRoundedIcon
                      sx={{ fontSize: 18, color: "#3D765D", mt: 0.25, flexShrink: 0 }}
                    />
                    <Box>
                      <Typography sx={{ fontSize: "0.9rem", fontWeight: 700, color: "#183D35" }}>
                        {item.title}
                      </Typography>
                      <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.5 }}>
                        {item.desc}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Stack>

              <Link href="/contact" style={{ textDecoration: "none" }}>
                <Button
                  variant="outlined"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 15 }} />}
                  sx={{
                    color: "#183D35",
                    borderColor: "rgba(24, 61, 53, 0.25)",
                    bgcolor: "#FFFFFF",
                    borderRadius: "9999px",
                    px: 2.8,
                    py: 1,
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    "&:hover": { borderColor: "#3D765D", bgcolor: "#F7F7F2" },
                  }}
                >
                  Discuss Enquiry &amp; RFQ Workflows
                </Button>
              </Link>
            </Grid>

            <Grid size={{ xs: 12, lg: 6.5 }}>
              <ManufacturingEnquiryExperience />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 7. SEO & SEARCH VISIBILITY                                            */}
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
          <Grid container spacing={{ xs: 4, lg: 6 }} sx={{ alignItems: "center" }}>
            <Grid size={{ xs: 12, lg: 5.5 }}>
              <SectionHeader
                eyebrow="SEO & SEARCH VISIBILITY"
                title="Help Buyers Find Your Products and Manufacturing Business"
                intro="Keyword strategy depends on your actual products, target market, and geographical reach. Rather than promising fixed rankings, we structure your website around clear product and supplier search intent."
                mb={{ xs: 3, md: 3.5 }}
              />

              <Grid container spacing={1.6} sx={{ mb: 3 }}>
                {seoSupportItems.map((item, idx) => (
                  <Grid
                    size={{ xs: 12, sm: idx === seoSupportItems.length - 1 ? 12 : 6 }}
                    key={item.num}
                  >
                    <IndustryHoverCard delay={(idx % 2) * 0.05} lift={-3}>
                      <Box
                        sx={{
                          p: 2,
                          borderRadius: "14px",
                          bgcolor: "#FFFFFF",
                          height: "100%",
                          border: "1px solid rgba(24, 61, 53, 0.1)",
                          transition: "border-color 0.25s ease",
                          "&:hover": { borderColor: "#3D765D" },
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: "monospace",
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            color: "#3D765D",
                            mb: 0.35,
                          }}
                        >
                          {item.num}
                        </Typography>
                        <Typography
                          variant="h3"
                          sx={{
                            fontFamily: '"DM Serif Display", serif',
                            fontSize: "1.1rem",
                            fontWeight: 400,
                            color: "#183D35",
                            mb: 0.45,
                          }}
                        >
                          {item.title}
                        </Typography>
                        <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                          {item.desc}
                        </Typography>
                      </Box>
                    </IndustryHoverCard>
                  </Grid>
                ))}
              </Grid>

              <Link href="/services/seo-service-in-udaipur" style={{ textDecoration: "none" }}>
                <Button
                  variant="outlined"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 15 }} />}
                  sx={{
                    color: "#183D35",
                    borderColor: "rgba(24, 61, 53, 0.24)",
                    bgcolor: "#FFFFFF",
                    borderRadius: "9999px",
                    px: 2.8,
                    py: 1,
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    "&:hover": { borderColor: "#3D765D", bgcolor: "#FFFFFF" },
                  }}
                >
                  Explore SEO Services
                </Button>
              </Link>
            </Grid>

            <Grid size={{ xs: 12, lg: 6.5 }}>
              <ManufacturingSeoVisual />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 8. SOCIAL MEDIA & CONTENT CREATION                                    */}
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
          <IndustryScrollReveal>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: 3,
                mb: 3.5,
              }}
            >
              <Box sx={{ maxWidth: 740 }}>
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
                  SOCIAL MEDIA &amp; CONTENT CREATION
                </Typography>
                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: { xs: "1.85rem", sm: "2.35rem", md: "2.65rem" },
                    fontWeight: 400,
                    color: "#183D35",
                    lineHeight: 1.18,
                    letterSpacing: "-0.02em",
                    mb: 1.6,
                  }}
                >
                  Show the Products, People and Work Behind Your Business
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "0.98rem", md: "1.05rem" },
                    color: "#52525B",
                    lineHeight: 1.7,
                  }}
                >
                  Buyers and partners appreciate seeing real products, production
                  processes, machinery, and the people behind the work. Combining
                  graphic design and structured content creation helps industrial
                  businesses maintain a credible, active presence.
                </Typography>
              </Box>

              <Link
                href="/services/social-media-marketing-service-in-udaipur"
                style={{ textDecoration: "none" }}
              >
                <Button
                  variant="outlined"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 15 }} />}
                  sx={{
                    color: "#183D35",
                    borderColor: "rgba(24, 61, 53, 0.24)",
                    bgcolor: "#F7F7F2",
                    borderRadius: "9999px",
                    px: 2.8,
                    py: 1,
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    "&:hover": { borderColor: "#3D765D", bgcolor: "#F7F7F2" },
                  }}
                >
                  Explore Social Media Marketing
                </Button>
              </Link>
            </Box>
          </IndustryScrollReveal>

          {/* 10 Content Format Pillars */}
          <IndustryScrollReveal delay={0.05}>
            <Box
              sx={{
                p: { xs: 2, sm: 2.5 },
                borderRadius: "14px",
                bgcolor: "#F7F7F2",
                border: "1px solid rgba(24, 61, 53, 0.1)",
                mb: 4,
              }}
            >
              <Typography
                sx={{
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  color: "#3D765D",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  mb: 1.2,
                }}
              >
                Content Formats &amp; Examples for Manufacturing Companies
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.9 }}>
                {socialContentPillars.map((pillar) => (
                  <Chip
                    key={pillar}
                    icon={<CheckCircleOutlineRoundedIcon sx={{ fontSize: 14, color: "#3D765D" }} />}
                    label={pillar}
                    size="small"
                    sx={{
                      bgcolor: "#FFFFFF",
                      color: "#183D35",
                      fontSize: "0.78rem",
                      fontWeight: 500,
                      borderRadius: "9999px",
                      border: "1px solid rgba(24, 61, 53, 0.12)",
                    }}
                  />
                ))}
              </Box>
            </Box>
          </IndustryScrollReveal>

          <ManufacturingSocialMediaShowcase />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 9. PAID ADVERTISING                                                   */}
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
          <IndustryScrollReveal>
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
              <Box sx={{ maxWidth: 760 }}>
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
                  PAID ADVERTISING
                </Typography>
                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: { xs: "1.85rem", sm: "2.35rem", md: "2.65rem" },
                    fontWeight: 400,
                    color: "#183D35",
                    lineHeight: 1.18,
                    letterSpacing: "-0.02em",
                    mb: 1.6,
                  }}
                >
                  Reach Relevant Audiences for Your Manufacturing Products
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "0.98rem", md: "1.05rem" },
                    color: "#52525B",
                    lineHeight: 1.7,
                  }}
                >
                  Campaign platforms, audience targeting, and objectives depend on
                  your manufacturing products, target market, and advertising
                  budget. Digital ads help spotlight priority categories and send
                  interested buyers to clear enquiry pages.
                </Typography>
              </Box>

              <Link
                href="/services/performance-marketing-company-in-udaipur"
                style={{ textDecoration: "none" }}
              >
                <Button
                  variant="outlined"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 15 }} />}
                  sx={{
                    color: "#183D35",
                    borderColor: "rgba(24, 61, 53, 0.24)",
                    bgcolor: "#FFFFFF",
                    borderRadius: "9999px",
                    px: 2.8,
                    py: 1,
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    "&:hover": { borderColor: "#3D765D", bgcolor: "#FFFFFF" },
                  }}
                >
                  Explore Paid Advertising
                </Button>
              </Link>
            </Box>
          </IndustryScrollReveal>

          {/* 6 Paid Advertising Use-Cases */}
          <Grid container spacing={2} sx={{ mb: 4.5 }}>
            {paidAdvertisingAreas.map((area, idx) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={area.num}>
                <IndustryHoverCard delay={(idx % 3) * 0.06} lift={-3}>
                  <Box
                    sx={{
                      p: 2.3,
                      borderRadius: "14px",
                      bgcolor: "#FFFFFF",
                      height: "100%",
                      border: "1px solid rgba(24, 61, 53, 0.1)",
                      transition: "border-color 0.25s ease",
                      "&:hover": { borderColor: "#3D765D" },
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "monospace",
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        color: "#3D765D",
                        mb: 0.4,
                      }}
                    >
                      {area.num}
                    </Typography>
                    <Typography
                      variant="h3"
                      sx={{
                        fontFamily: '"DM Serif Display", serif',
                        fontSize: "1.14rem",
                        fontWeight: 400,
                        color: "#183D35",
                        mb: 0.5,
                      }}
                    >
                      {area.title}
                    </Typography>
                    <Typography sx={{ fontSize: "0.85rem", color: "#52525B", lineHeight: 1.55 }}>
                      {area.desc}
                    </Typography>
                  </Box>
                </IndustryHoverCard>
              </Grid>
            ))}
          </Grid>

          <ManufacturingPaidAdsShowcase />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 10. HOW WE WORK                                                       */}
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
          <IndustryScrollReveal>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: 3,
                mb: { xs: 4.5, md: 6 },
              }}
            >
              <Box sx={{ maxWidth: 740 }}>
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
                  HOW WE WORK
                </Typography>
                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: { xs: "1.85rem", sm: "2.35rem", md: "2.65rem" },
                    fontWeight: 400,
                    color: "#183D35",
                    lineHeight: 1.18,
                    letterSpacing: "-0.02em",
                  }}
                >
                  A Practical Approach to Your Digital Growth
                </Typography>
              </Box>

              <Link href="/how-we-work" style={{ textDecoration: "none" }}>
                <Button
                  variant="outlined"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 15 }} />}
                  sx={{
                    color: "#183D35",
                    borderColor: "rgba(24, 61, 53, 0.24)",
                    bgcolor: "#F7F7F2",
                    borderRadius: "9999px",
                    px: 2.8,
                    py: 1,
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    "&:hover": { borderColor: "#3D765D", bgcolor: "#F7F7F2" },
                  }}
                >
                  Our Full Methodology
                </Button>
              </Link>
            </Box>
          </IndustryScrollReveal>

          <Grid container spacing={3}>
            {manufacturingProcessSteps.map((step, idx) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={step.num}>
                <IndustryHoverCard delay={idx * 0.08}>
                  <Box
                    sx={{
                      p: 3,
                      borderRadius: "16px",
                      bgcolor: "#F7F7F2",
                      height: "100%",
                      border: "1px solid rgba(24, 61, 53, 0.1)",
                      transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                      "&:hover": {
                        borderColor: "rgba(61, 118, 93, 0.45)",
                        boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.15)",
                        "& .mfg-step-badge": {
                          bgcolor: "#183D35",
                          color: "#FFFFFF",
                        },
                      },
                    }}
                  >
                    <Box
                      className="mfg-step-badge"
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        px: 1.4,
                        py: 0.45,
                        borderRadius: "9999px",
                        bgcolor: "#D8E5D5",
                        color: "#183D35",
                        fontFamily: "monospace",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        mb: 2,
                        transition: "background-color 0.25s ease, color 0.25s ease",
                      }}
                    >
                      {step.num}
                    </Box>
                    <Typography
                      variant="h3"
                      sx={{
                        fontFamily: '"DM Serif Display", serif',
                        fontSize: "1.28rem",
                        fontWeight: 400,
                        color: "#183D35",
                        mb: 1,
                      }}
                    >
                      {step.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.92rem",
                        color: "#52525B",
                        lineHeight: 1.65,
                      }}
                    >
                      {step.desc}
                    </Typography>
                  </Box>
                </IndustryHoverCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 11. FREQUENTLY ASKED QUESTIONS                                        */}
      {/* ===================================================================== */}
      <Box
        component="section"
        id="manufacturing-faqs"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <Grid container spacing={{ xs: 4, lg: 6 }} sx={{ alignItems: "flex-start" }}>
            <Grid size={{ xs: 12, lg: 4.5 }}>
              <SectionHeader
                eyebrow="FREQUENTLY ASKED QUESTIONS"
                title="Common Questions from Manufacturing Businesses"
                intro="Straightforward answers on product catalogues, B2B quotation enquiries, capability showcases, SEO, social media, and service selection."
                mb={0}
              />
            </Grid>

            <Grid size={{ xs: 12, lg: 7.5 }}>
              <IndustryScrollReveal>
                <Stack spacing={1.5}>
                  {manufacturingFaqs.map((faq, idx) => {
                    const isExpanded = expandedFaq === idx;
                    return (
                      <Accordion
                        key={faq.q}
                        expanded={isExpanded}
                        onChange={(_, expanded) =>
                          setExpandedFaq(expanded ? idx : false)
                        }
                        disableGutters
                        elevation={0}
                        sx={{
                          bgcolor: "#FFFFFF",
                          border: "1px solid",
                          borderColor: isExpanded
                            ? "#3D765D"
                            : "rgba(24, 61, 53, 0.12)",
                          borderRadius: "14px !important",
                          transition: "transform 0.2s ease, border-color 0.2s ease",
                          "&:hover": {
                            borderColor: "#3D765D",
                            transform: "translateY(-2px)",
                          },
                          "&::before": { display: "none" },
                        }}
                      >
                        <AccordionSummary
                          expandIcon={<ExpandMoreIcon sx={{ color: "#183D35" }} />}
                          aria-controls={`manufacturing-faq-${idx}-content`}
                          id={`manufacturing-faq-${idx}-header`}
                          sx={{ px: { xs: 2.5, sm: 3 }, py: 1.2 }}
                        >
                          <Typography
                            variant="h3"
                            sx={{
                              fontSize: { xs: "1rem", sm: "1.08rem" },
                              fontWeight: 600,
                              color: "#183D35",
                            }}
                          >
                            {faq.q}
                          </Typography>
                        </AccordionSummary>
                        <AccordionDetails sx={{ px: { xs: 2.5, sm: 3 }, pb: 2.8, pt: 0 }}>
                          <Typography
                            sx={{
                              fontSize: "0.95rem",
                              color: "#52525B",
                              lineHeight: 1.7,
                            }}
                          >
                            {faq.a}
                          </Typography>
                        </AccordionDetails>
                      </Accordion>
                    );
                  })}
                </Stack>
              </IndustryScrollReveal>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* 12. FINAL CTA                                                         */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#FFFFFF",
        }}
      >
        <Container maxWidth="xl">
          <IndustryScrollReveal>
            <Box
              sx={{
                p: { xs: 3.5, sm: 5, md: 7 },
                borderRadius: "20px",
                bgcolor: "#F7F7F2",
                border: "1px solid rgba(24, 61, 53, 0.14)",
                boxShadow: "0 10px 28px -16px rgba(24, 61, 53, 0.1)",
                transition: "box-shadow 0.35s ease, border-color 0.35s ease",
                "&:hover": {
                  borderColor: "rgba(61, 118, 93, 0.38)",
                  boxShadow: "0 18px 40px -16px rgba(24, 61, 53, 0.16)",
                },
              }}
            >
              <Grid container spacing={4} sx={{ alignItems: "center" }}>
                <Grid size={{ xs: 12, lg: 7.5 }}>
                  <Chip
                    label="START THE CONVERSATION"
                    size="small"
                    sx={{
                      bgcolor: "#D8E5D5",
                      color: "#183D35",
                      fontWeight: 700,
                      fontSize: "0.74rem",
                      letterSpacing: "0.05em",
                      borderRadius: "9999px",
                      mb: 2,
                    }}
                  />
                  <Typography
                    variant="h2"
                    sx={{
                      fontFamily: '"DM Serif Display", serif',
                      fontSize: { xs: "1.85rem", sm: "2.35rem", md: "2.7rem" },
                      fontWeight: 400,
                      color: "#183D35",
                      lineHeight: 1.18,
                      mb: 1.6,
                    }}
                  >
                    Let&apos;s Build a Stronger Digital Presence for Your
                    Manufacturing Business
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "1rem",
                      color: "#52525B",
                      lineHeight: 1.7,
                      maxWidth: 660,
                    }}
                  >
                    Whether you manufacture industrial products, building
                    materials, furniture, textiles, machinery, packaging, or
                    consumer goods, Aetibar can help you showcase your business
                    and connect with potential buyers through the right digital
                    solutions.
                  </Typography>
                </Grid>

                <Grid size={{ xs: 12, lg: 4.5 }}>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: { xs: "stretch", sm: "flex-start", lg: "flex-end" },
                      gap: 1.5,
                    }}
                  >
                    <Link href="/contact" style={{ textDecoration: "none" }}>
                      <Button
                        variant="contained"
                        endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                        sx={{
                          bgcolor: "#183D35",
                          color: "#FFFFFF",
                          borderRadius: "9999px",
                          px: 3.5,
                          py: 1.3,
                          fontSize: "0.95rem",
                          fontWeight: 600,
                          transition: "transform 0.25s ease, background-color 0.25s ease",
                          "&:hover": { bgcolor: "#3D765D", transform: "translateY(-2px)" },
                        }}
                      >
                        Discuss Your Manufacturing Business
                      </Button>
                    </Link>

                    <Button
                      component="a"
                      href={mailtoEnquiryHref}
                      variant="outlined"
                      startIcon={<EmailOutlinedIcon sx={{ fontSize: 16 }} />}
                      sx={{
                        color: "#183D35",
                        borderColor: "rgba(24, 61, 53, 0.24)",
                        bgcolor: "#FFFFFF",
                        borderRadius: "9999px",
                        px: 3.2,
                        py: 1.15,
                        fontSize: "0.92rem",
                        fontWeight: 600,
                        transition: "transform 0.25s ease, border-color 0.25s ease",
                        "&:hover": {
                          borderColor: "#3D765D",
                          bgcolor: "#FFFFFF",
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      Email Aetibar Directly
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </IndustryScrollReveal>
        </Container>
      </Box>
    </main>
  );
}
