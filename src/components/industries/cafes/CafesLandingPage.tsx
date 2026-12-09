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
import SearchOffOutlinedIcon from "@mui/icons-material/SearchOffOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import ChatBubbleOutlineOutlinedIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import TravelExploreOutlinedIcon from "@mui/icons-material/TravelExploreOutlined";
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";
import AdsClickOutlinedIcon from "@mui/icons-material/AdsClickOutlined";
import BrushOutlinedIcon from "@mui/icons-material/BrushOutlined";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import {
  cafeChallenges,
  cafeFaqs,
  cafeLocalSearchFocusAreas,
  cafeProcessSteps,
  cafeSolutions,
  cafeTypesServed,
  type CafeChallenge,
  type CafeSolution,
} from "./cafesData";
import {
  CafeHeroDeviceVisual,
  CafeWebsiteFeatureShowcase,
} from "./CafeDeviceMockupVisuals";
import {
  CafeGoogleProfileConcept,
  CafePaidAdvertisingShowcase,
  CafeSocialMediaMockupGrid,
} from "./CafeMarketingVisuals";
import {
  IndustryHoverCard,
  IndustryLoadEntrance,
  IndustryScrollProgress,
  IndustryScrollReveal,
} from "../IndustryMotion";

const challengeIcons: Record<CafeChallenge["iconKey"], React.ReactNode> = {
  search: <SearchOffOutlinedIcon sx={{ fontSize: 20 }} />,
  menu: <MenuBookOutlinedIcon sx={{ fontSize: 20 }} />,
  social: <ShareOutlinedIcon sx={{ fontSize: 20 }} />,
  interior: <StorefrontOutlinedIcon sx={{ fontSize: 20 }} />,
  engagement: <ChatBubbleOutlineOutlinedIcon sx={{ fontSize: 20 }} />,
};

const solutionIcons: Record<CafeSolution["iconKey"], React.ReactNode> = {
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
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <IndustryScrollReveal>
      <Box sx={{ maxWidth: 740, mb: { xs: 4.5, md: 6 } }}>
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

export default function CafesLandingPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | false>(0);

  const mailtoEnquiryHref = `mailto:hello.aetibar@gmail.com?subject=${encodeURIComponent(
    "Cafe Website & Digital Marketing Enquiry | Aetibar"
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
                  label="DIGITAL SOLUTIONS FOR CAFES"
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
                  Help More People Discover Your Cafe.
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
                  From showcasing your menu and creating an engaging online
                  presence to helping nearby customers find your cafe, Aetibar
                  provides digital solutions designed around your business needs.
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
                      Discuss Your Cafe&apos;s Needs
                    </Button>
                  </Link>

                  <Link href="#cafe-solutions" style={{ textDecoration: "none" }}>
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

                {/* Built for Independent & Growing Cafes */}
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
                    Built for Cafes, Coffee Houses &amp; Bakeries
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                    {cafeTypesServed.map((cafeType) => (
                      <Chip
                        key={cafeType}
                        label={cafeType}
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
              <CafeHeroDeviceVisual />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 02: CHALLENGES CAFES FACE ONLINE                              */}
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
            eyebrow="UNDERSTANDING YOUR BUSINESS"
            title="Common Online Challenges for Cafes"
            intro="Customers often explore cafes online before deciding where to visit. Your online presence should give them a clear idea of what you offer, where you're located, and what makes your cafe worth exploring."
          />

          <Grid container spacing={3}>
            {cafeChallenges.map((challenge, idx) => (
              <Grid
                size={{ xs: 12, sm: 6, md: idx >= 3 ? 6 : 4 }}
                key={challenge.num}
              >
                <IndustryHoverCard delay={(idx % 3) * 0.08}>
                  <Box
                    sx={{
                      p: 3.2,
                      borderRadius: "16px",
                      bgcolor: "#F7F7F2",
                      height: "100%",
                      border: "1px solid rgba(24, 61, 53, 0.1)",
                      transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                      "&:hover": {
                        borderColor: "rgba(61, 118, 93, 0.45)",
                        boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.15)",
                        "& .cafe-challenge-icon": {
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
                        mb: 2,
                      }}
                    >
                      <Box
                        className="cafe-challenge-icon"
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
                        fontSize: "1.28rem",
                        fontWeight: 400,
                        color: "#183D35",
                        mb: 1,
                      }}
                    >
                      {challenge.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.94rem",
                        color: "#52525B",
                        lineHeight: 1.68,
                      }}
                    >
                      {challenge.desc}
                    </Typography>
                  </Box>
                </IndustryHoverCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 03: DIGITAL SOLUTIONS FOR CAFES                               */}
      {/* ===================================================================== */}
      <Box
        component="section"
        id="cafe-solutions"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeader
            eyebrow="WHAT WE CAN HELP WITH"
            title="Digital Solutions That Bring Your Cafe Online"
            intro="Your cafe's digital presence should reflect its identity and make important information easy for customers to discover. We bring together the services that can help you build and manage that presence."
          />

          <Grid container spacing={3}>
            {cafeSolutions.map((solution, idx) => (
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
                        "& .cafe-solution-icon": {
                          bgcolor: "#183D35",
                          color: "#FFFFFF",
                          borderColor: "#183D35",
                          transform: "scale(1.06)",
                        },
                        "& .cafe-solution-arrow": {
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
                          className="cafe-solution-icon"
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
                          fontSize: "1.32rem",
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
                          className="cafe-solution-arrow"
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
      {/* SECTION 04: WHAT YOUR CAFE WEBSITE CAN INCLUDE                        */}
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
            eyebrow="YOUR CAFE WEBSITE"
            title="Give Customers a Better Look at Your Cafe"
            intro="A cafe website should make it easy for visitors to explore your menu, understand your brand, and find the information they need before visiting."
          />

          <CafeWebsiteFeatureShowcase />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 05: HELP NEARBY CUSTOMERS FIND YOUR CAFE                      */}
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
                eyebrow="LOCAL SEARCH VISIBILITY"
                title="Make Your Cafe Easier to Find on Google"
                intro="When people search for cafes, coffee shops, or places to eat nearby, your business information should be accurate, complete, and easy to discover."
              />

              <Stack spacing={2}>
                {cafeLocalSearchFocusAreas.map((focus, idx) => (
                  <IndustryHoverCard key={focus.num} delay={idx * 0.08} lift={-3}>
                    <Box
                      sx={{
                        p: 2.5,
                        borderRadius: "14px",
                        bgcolor: "#FFFFFF",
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
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          color: "#3D765D",
                          mb: 0.4,
                        }}
                      >
                        FOCUS {focus.num}
                      </Typography>
                      <Typography
                        variant="h3"
                        sx={{
                          fontFamily: '"DM Serif Display", serif',
                          fontSize: "1.2rem",
                          fontWeight: 400,
                          color: "#183D35",
                          mb: 0.6,
                        }}
                      >
                        {focus.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.92rem",
                          color: "#52525B",
                          lineHeight: 1.62,
                        }}
                      >
                        {focus.desc}
                      </Typography>
                    </Box>
                  </IndustryHoverCard>
                ))}
              </Stack>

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
                    Learn About Local SEO Services
                  </Button>
                </Link>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, lg: 6.5 }}>
              <CafeGoogleProfileConcept />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 06: SOCIAL MEDIA FOR CAFES                                    */}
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
                mb: { xs: 4, md: 5 },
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
                  MAKE YOUR CAFE STAND OUT ONLINE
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
                  Turn Your Cafe&apos;s Food &amp; Atmosphere Into Engaging Content
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "0.98rem", md: "1.05rem" },
                    color: "#52525B",
                    lineHeight: 1.7,
                  }}
                >
                  Food, coffee, interiors, and customer experiences offer plenty
                  of visual content for social media. We help cafes present
                  these elements through consistent and engaging creative work.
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

          <CafeSocialMediaMockupGrid />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 07: PROMOTE YOUR CAFE WITH PAID ADVERTISING                   */}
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
                mb: { xs: 4, md: 5 },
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
                  REACH RELEVANT LOCAL AUDIENCES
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
                  Put Your Cafe in Front of More Local Customers
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "0.98rem", md: "1.05rem" },
                    color: "#52525B",
                    lineHeight: 1.7,
                  }}
                >
                  Paid advertising can help cafes promote new menu items, special
                  offers, seasonal campaigns, and other updates to relevant local
                  audiences.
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

          <CafePaidAdvertisingShowcase />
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
            eyebrow="OUR APPROACH"
            title="A Clear Process From Planning to Implementation"
          />

          <Grid container spacing={3}>
            {cafeProcessSteps.map((step, idx) => (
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
                        "& .cafe-step-badge": {
                          bgcolor: "#183D35",
                          color: "#FFFFFF",
                        },
                      },
                    }}
                  >
                    <Box
                      className="cafe-step-badge"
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
        id="cafe-faqs"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeader
            eyebrow="COMMON QUESTIONS"
            title="Questions Cafe Owners Often Ask"
          />

          <IndustryScrollReveal>
            <Box sx={{ maxWidth: 880 }}>
              <Stack spacing={1.5}>
                {cafeFaqs.map((faq, idx) => {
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
                        aria-controls={`cafe-faq-${idx}-content`}
                        id={`cafe-faq-${idx}-header`}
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
            </Box>
          </IndustryScrollReveal>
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
                    label="LET'S DISCUSS YOUR CAFE"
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
                    Ready to Build a Stronger Online Presence for Your Cafe?
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "1rem",
                      color: "#52525B",
                      lineHeight: 1.7,
                      maxWidth: 640,
                    }}
                  >
                    Tell us about your cafe, its menu, location, and what you
                    want to improve. We&apos;ll discuss the digital solutions
                    that make sense for your business.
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
                        Discuss Your Cafe&apos;s Needs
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
