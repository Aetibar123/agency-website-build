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
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import CelebrationOutlinedIcon from "@mui/icons-material/CelebrationOutlined";
import LocationSearchingOutlinedIcon from "@mui/icons-material/LocationSearchingOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import TravelExploreOutlinedIcon from "@mui/icons-material/TravelExploreOutlined";
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";
import AdsClickOutlinedIcon from "@mui/icons-material/AdsClickOutlined";
import BrushOutlinedIcon from "@mui/icons-material/BrushOutlined";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import {
  giftShopChallenges,
  giftShopFaqs,
  giftShopLocalSeoItems,
  giftShopProcessSteps,
  giftShopSolutions,
  giftShopTypesServed,
  seasonalCampaignFocuses,
  socialContentExamples,
  type GiftShopChallenge,
  type GiftShopSolution,
} from "./giftShopsData";
import {
  GiftShopHeroDeviceVisual,
  GiftShopWebsiteFeatureShowcase,
} from "./GiftShopDeviceMockupVisuals";
import {
  GiftShopGoogleProfileConcept,
  GiftShopPaidAdvertisingShowcase,
  GiftShopSocialMediaMockupGrid,
} from "./GiftShopMarketingVisuals";
import {
  IndustryHoverCard,
  IndustryLoadEntrance,
  IndustryScrollProgress,
  IndustryScrollReveal,
} from "../IndustryMotion";

const challengeIcons: Record<GiftShopChallenge["iconKey"], React.ReactNode> = {
  visibility: <VisibilityOffOutlinedIcon sx={{ fontSize: 20 }} />,
  explore: <CategoryOutlinedIcon sx={{ fontSize: 20 }} />,
  seasonal: <CelebrationOutlinedIcon sx={{ fontSize: 20 }} />,
  local: <LocationSearchingOutlinedIcon sx={{ fontSize: 20 }} />,
  social: <ShareOutlinedIcon sx={{ fontSize: 20 }} />,
};

const solutionIcons: Record<GiftShopSolution["iconKey"], React.ReactNode> = {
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
      <Box sx={{ maxWidth: 740, mb }}>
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

export default function GiftShopsLandingPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | false>(0);

  const mailtoEnquiryHref = `mailto:hello.aetibar@gmail.com?subject=${encodeURIComponent(
    "Gift Shop Website & Digital Marketing Enquiry | Aetibar"
  )}`;

  return (
    <main style={{ backgroundColor: "#FFFFFF", color: "#183D35" }}>
      <IndustryScrollProgress />

      {/* ===================================================================== */}
      {/* SECTION 01: HERO SECTION                                              */}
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
                  label="DIGITAL SOLUTIONS FOR GIFT SHOPS"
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
                  Help More People Discover Your Gift Shop Online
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
                  From thoughtful gifts to personalised collections, make it
                  easier for customers to explore what your shop offers.
                  Aetibar helps gift shops build their online presence through
                  websites, SEO, social media, and digital advertising.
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

                  <Link href="#gift-shop-solutions" style={{ textDecoration: "none" }}>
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
                        "&:hover": { borderColor: "#3D765D", bgcolor: "#FFFFFF", transform: "translateY(-2px)" },
                      }}
                    >
                      Explore Our Services
                    </Button>
                  </Link>
                </Box>

                {/* Built for Independent & Boutique Gift Shops */}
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
                    Built for Gift Shops, Hamper Studios &amp; Boutiques
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                    {giftShopTypesServed.map((shopType) => (
                      <Chip
                        key={shopType}
                        label={shopType}
                        size="small"
                        sx={{
                          bgcolor: "#FFFFFF",
                          color: "#183D35",
                          fontWeight: 500,
                          fontSize: "0.76rem",
                          borderRadius: "9999px",
                          border: "1px solid rgba(24, 61, 53, 0.12)",
                          transition: "transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease",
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
              <GiftShopHeroDeviceVisual />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 02: CHALLENGES GIFT SHOPS FACE ONLINE (ASYMMETRIC SPLIT)      */}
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
          <Grid container spacing={{ xs: 4, lg: 6 }} sx={{ alignItems: "flex-start" }}>
            <Grid size={{ xs: 12, lg: 4.5 }}>
              <SectionHeader
                eyebrow="CHALLENGES GIFT SHOPS FACE ONLINE"
                title="Make Your Products Easier to Discover and Explore"
                intro="Every gift shop has its own mix of products, local footfall, and customer habits. While not every shop faces all of these hurdles, addressing the right gaps makes it much easier for buyers to browse your collections and reach out."
                mb={0}
              />
            </Grid>

            <Grid size={{ xs: 12, lg: 7.5 }}>
              <Grid container spacing={2.5}>
                {giftShopChallenges.map((challenge, idx) => (
                  <Grid
                    size={{ xs: 12, sm: idx === giftShopChallenges.length - 1 ? 12 : 6 }}
                    key={challenge.num}
                  >
                    <IndustryHoverCard delay={(idx % 3) * 0.08}>
                      <Box
                        sx={{
                          p: 3,
                          borderRadius: "16px",
                          bgcolor: "#F7F7F2",
                          height: "100%",
                          border: "1px solid rgba(24, 61, 53, 0.1)",
                          transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                          "&:hover": {
                            borderColor: "rgba(61, 118, 93, 0.45)",
                            boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.15)",
                            "& .gift-challenge-icon": {
                              bgcolor: "#183D35",
                              color: "#FFFFFF",
                              transform: "scale(1.06)",
                            },
                          },
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            mb: 1.8,
                          }}
                        >
                          <Box
                            className="gift-challenge-icon"
                            sx={{
                              width: 40,
                              height: 40,
                              borderRadius: "10px",
                              bgcolor: "#D8E5D5",
                              color: "#183D35",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              transition: "all 0.28s cubic-bezier(0.22, 1, 0.36, 1)",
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
                            fontSize: "1.24rem",
                            fontWeight: 400,
                            color: "#183D35",
                            mb: 0.9,
                          }}
                        >
                          {challenge.title}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "0.93rem",
                            color: "#52525B",
                            lineHeight: 1.65,
                          }}
                        >
                          {challenge.desc}
                        </Typography>
                      </Box>
                    </IndustryHoverCard>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 03: DIGITAL SOLUTIONS FOR GIFT SHOPS                          */}
      {/* ===================================================================== */}
      <Box
        component="section"
        id="gift-shop-solutions"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeader
            eyebrow="WHAT WE CAN HELP WITH"
            title="Digital Solutions to Help Your Gift Shop Grow Online"
            intro="The right combination of services depends on your shop's products, audience, and business requirements. We focus on the practical digital channels that help customers explore your collection and enquire with confidence."
          />

          <Grid container spacing={3}>
            {giftShopSolutions.map((solution, idx) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={solution.num}>
                <IndustryHoverCard delay={(idx % 3) * 0.08}>
                  <Box
                    sx={{
                      p: 3.2,
                      borderRadius: "16px",
                      bgcolor: "#FFFFFF",
                      height: "100%",
                      border: "1px solid rgba(24, 61, 53, 0.1)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                      "&:hover": {
                        borderColor: "#3D765D",
                        boxShadow: "0 18px 38px -16px rgba(24, 61, 53, 0.16)",
                        "& .gift-solution-icon": {
                          bgcolor: "#183D35",
                          color: "#FFFFFF",
                          borderColor: "#183D35",
                          transform: "scale(1.06)",
                        },
                        "& .gift-solution-arrow": {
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
                          className="gift-solution-icon"
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: "10px",
                            bgcolor: "#F7F7F2",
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
                          className="gift-solution-arrow"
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
      {/* SECTION 04: GIFT SHOP WEBSITE FEATURES                                */}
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
          <SectionHeader
            eyebrow="GIFT SHOP WEBSITE FEATURES"
            title="Give Customers a Better Way to Explore Your Gift Collections"
            intro="A focused gift shop website highlights your products, categories, occasion ideas, and customisation enquiry options without unnecessary complexity. If full online ordering, inventory, or payment features are ever needed, those can be discussed separately."
          />

          <GiftShopWebsiteFeatureShowcase />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 05: LOCAL SEO & GOOGLE VISIBILITY                             */}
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
                eyebrow="LOCAL SEO & GOOGLE VISIBILITY"
                title="Help Nearby Customers Find Your Gift Shop"
                intro="When someone looks up gift shops, personalised gifts, birthday gifts, or gift hampers in their locality, complete and consistent information helps your business show up accurately across Google Search and Maps."
                mb={{ xs: 3.5, md: 4 }}
              />

              <Grid container spacing={1.8}>
                {giftShopLocalSeoItems.map((item, idx) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={item.num}>
                    <IndustryHoverCard delay={(idx % 2) * 0.06} lift={-3}>
                      <Box
                        sx={{
                          p: 2.2,
                          borderRadius: "14px",
                          bgcolor: "#FFFFFF",
                          height: "100%",
                          border: "1px solid rgba(24, 61, 53, 0.1)",
                          transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                          "&:hover": {
                            borderColor: "rgba(61, 118, 93, 0.45)",
                            boxShadow: "0 12px 26px -14px rgba(24, 61, 53, 0.14)",
                          },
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
                          {item.num}
                        </Typography>
                        <Typography
                          variant="h3"
                          sx={{
                            fontFamily: '"DM Serif Display", serif',
                            fontSize: "1.12rem",
                            fontWeight: 400,
                            color: "#183D35",
                            mb: 0.5,
                          }}
                        >
                          {item.title}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "0.86rem",
                            color: "#52525B",
                            lineHeight: 1.58,
                          }}
                        >
                          {item.desc}
                        </Typography>
                      </Box>
                    </IndustryHoverCard>
                  </Grid>
                ))}
              </Grid>

              <Box sx={{ mt: 3 }}>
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
                      transition: "transform 0.25s ease, border-color 0.25s ease",
                      "&:hover": { borderColor: "#3D765D", bgcolor: "#FFFFFF", transform: "translateY(-2px)" },
                    }}
                  >
                    Explore SEO &amp; Local SEO Services
                  </Button>
                </Link>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, lg: 6.5 }}>
              <GiftShopGoogleProfileConcept />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 06: SOCIAL MEDIA & CONTENT CREATION                           */}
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
                  Turn Your Gift Collections into Engaging Content
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "0.98rem", md: "1.05rem" },
                    color: "#52525B",
                    lineHeight: 1.7,
                  }}
                >
                  Thoughtful packaging, personalised details, and curated hampers
                  naturally inspire people when presented consistently. We combine
                  visual branding, photography showcases, and graphic design to keep
                  your gift shop memorable on social media.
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
                    transition: "transform 0.25s ease, border-color 0.25s ease",
                    "&:hover": { borderColor: "#3D765D", bgcolor: "#F7F7F2", transform: "translateY(-2px)" },
                  }}
                >
                  Explore Social Media Marketing
                </Button>
              </Link>
            </Box>
          </IndustryScrollReveal>

          {/* Content Format Pillars Strip */}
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
                Content Formats &amp; Ideas We Plan for Gift Shops
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {socialContentExamples.map((example) => (
                  <Chip
                    key={example}
                    icon={<CheckCircleOutlineRoundedIcon sx={{ fontSize: 14, color: "#3D765D" }} />}
                    label={example}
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

          <GiftShopSocialMediaMockupGrid />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 07: SEASONAL CAMPAIGNS & PAID ADVERTISING                     */}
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
                  SEASONAL CAMPAIGNS &amp; PAID ADVERTISING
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
                  Promote the Right Gifts at the Right Time
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "0.98rem", md: "1.05rem" },
                    color: "#52525B",
                    lineHeight: 1.7,
                  }}
                >
                  Gifting demand peaks around festivals, celebrations, and
                  milestones. Campaign planning depends on your shop&apos;s
                  audience, products, location, and budget—helping you spotlight
                  relevant collections when shoppers are actively looking.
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
                    transition: "transform 0.25s ease, border-color 0.25s ease",
                    "&:hover": { borderColor: "#3D765D", bgcolor: "#FFFFFF", transform: "translateY(-2px)" },
                  }}
                >
                  Explore Paid Advertising
                </Button>
              </Link>
            </Box>
          </IndustryScrollReveal>

          {/* 7 Seasonal & Occasion Focus Cards */}
          <Grid container spacing={2} sx={{ mb: 4.5 }}>
            {seasonalCampaignFocuses.map((item, idx) => (
              <Grid
                size={{
                  xs: 12,
                  sm: 6,
                  md: idx >= 4 ? 4 : 3,
                }}
                key={item.title}
              >
                <IndustryHoverCard delay={(idx % 4) * 0.06} lift={-3}>
                  <Box
                    sx={{
                      p: 2.2,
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
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        color: "#3D765D",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        mb: 0.4,
                      }}
                    >
                      {item.timing}
                    </Typography>
                    <Typography
                      variant="h3"
                      sx={{
                        fontFamily: '"DM Serif Display", serif',
                        fontSize: "1.12rem",
                        fontWeight: 400,
                        color: "#183D35",
                        mb: 0.5,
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

          <GiftShopPaidAdvertisingShowcase />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 08: HOW WE WORK                                               */}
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
          <SectionHeader
            eyebrow="HOW WE WORK"
            title="A Simple Approach to Building Your Gift Shop's Online Presence"
          />

          <Grid container spacing={3}>
            {giftShopProcessSteps.map((step, idx) => (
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
                        "& .gift-step-badge": {
                          bgcolor: "#183D35",
                          color: "#FFFFFF",
                        },
                      },
                    }}
                  >
                    <Box
                      className="gift-step-badge"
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
                      Step {step.num}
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
      {/* SECTION 09: FREQUENTLY ASKED QUESTIONS                                */}
      {/* ===================================================================== */}
      <Box
        component="section"
        id="gift-shop-faqs"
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
                title="Common Questions Gift Shop Owners Ask"
                intro="Clear answers about building a product showcase website, promoting seasonal collections, and planning local visibility."
                mb={0}
              />
            </Grid>

            <Grid size={{ xs: 12, lg: 7.5 }}>
              <IndustryScrollReveal>
                <Stack spacing={1.5}>
                  {giftShopFaqs.map((faq, idx) => {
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
                          aria-controls={`gift-shop-faq-${idx}-content`}
                          id={`gift-shop-faq-${idx}-header`}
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
      {/* SECTION 10: FINAL CTA                                                 */}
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
                    label="LET'S DISCUSS YOUR GIFT SHOP"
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
                    Let&apos;s Help More Customers Discover Your Gift Shop
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "1rem",
                      color: "#52525B",
                      lineHeight: 1.7,
                      maxWidth: 640,
                    }}
                  >
                    Whether you want to showcase your products online, promote
                    seasonal collections, improve local visibility, or build a
                    stronger social media presence, Aetibar can help you plan
                    the right digital approach.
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
                        Let&apos;s Discuss Your Gift Shop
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
                        "&:hover": { borderColor: "#3D765D", bgcolor: "#FFFFFF", transform: "translateY(-2px)" },
                      }}
                    >
                      Contact Aetibar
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
