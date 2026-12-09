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
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import EventBusyOutlinedIcon from "@mui/icons-material/EventBusyOutlined";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import TravelExploreOutlinedIcon from "@mui/icons-material/TravelExploreOutlined";
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";
import AdsClickOutlinedIcon from "@mui/icons-material/AdsClickOutlined";
import PhoneIphoneOutlinedIcon from "@mui/icons-material/PhoneIphoneOutlined";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import {
  clinicChallenges,
  clinicFaqs,
  clinicProcessSteps,
  clinicSolutions,
  clinicSpecialitiesServed,
  localSearchFocusAreas,
  type ClinicChallenge,
  type ClinicSolution,
} from "./clinicsData";
import {
  ClinicHeroDeviceVisual,
  ClinicWebsiteFeatureShowcase,
} from "./ClinicDeviceMockupVisuals";
import {
  ClinicGoogleProfileConcept,
  ClinicSocialMediaMockupGrid,
} from "./ClinicSearchAndSocialVisuals";
import {
  ClinicScrollProgress,
  ClinicLoadEntrance,
  ClinicScrollReveal,
  ClinicHoverCard,
} from "./ClinicMotion";

const challengeIcons: Record<ClinicChallenge["iconKey"], React.ReactNode> = {
  search: <SearchOffOutlinedIcon sx={{ fontSize: 20 }} />,
  question: <HelpOutlineOutlinedIcon sx={{ fontSize: 20 }} />,
  social: <ShareOutlinedIcon sx={{ fontSize: 20 }} />,
  calendar: <EventBusyOutlinedIcon sx={{ fontSize: 20 }} />,
  medical: <MedicalServicesOutlinedIcon sx={{ fontSize: 20 }} />,
};

const solutionIcons: Record<ClinicSolution["iconKey"], React.ReactNode> = {
  web: <LanguageOutlinedIcon sx={{ fontSize: 20 }} />,
  seo: <TravelExploreOutlinedIcon sx={{ fontSize: 20 }} />,
  social: <CampaignOutlinedIcon sx={{ fontSize: 20 }} />,
  ads: <AdsClickOutlinedIcon sx={{ fontSize: 20 }} />,
  mobile: <PhoneIphoneOutlinedIcon sx={{ fontSize: 20 }} />,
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
    <ClinicScrollReveal>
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
    </ClinicScrollReveal>
  );
}

export default function ClinicsLandingPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | false>(0);

  const mailtoEnquiryHref = `mailto:hello.aetibar@gmail.com?subject=${encodeURIComponent(
    "Clinic Website & Digital Solutions Enquiry | Aetibar"
  )}`;

  return (
    <main style={{ backgroundColor: "#FFFFFF", color: "#183D35" }}>
      <ClinicScrollProgress />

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
              <ClinicLoadEntrance>
                <Chip
                  label="DIGITAL SOLUTIONS FOR CLINICS"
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
                  Help More People Discover Your Clinic Online.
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
                  Your clinic needs more than just a website. From being found on
                  Google to presenting your treatments and making appointment
                  enquiries easier, Aetibar helps healthcare businesses build a
                  stronger online presence.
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
                      Discuss Your Clinic&apos;s Needs
                    </Button>
                  </Link>

                  <Link href="#clinic-solutions" style={{ textDecoration: "none" }}>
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

                {/* Built for Specialty & General Clinics */}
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
                    Built for Independent &amp; Multispeciality Clinics
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                    {clinicSpecialitiesServed.map((clinicType) => (
                      <Chip
                        key={clinicType}
                        label={clinicType}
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
              </ClinicLoadEntrance>
            </Grid>

            <Grid size={{ xs: 12, lg: 6.5 }}>
              <ClinicHeroDeviceVisual />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 02: CHALLENGES CLINICS FACE ONLINE                            */}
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
            title="Common Online Challenges for Clinics"
            intro="People often search online before deciding which clinic to contact. Your online presence should make it easy for them to find the right information and take the next step."
          />

          <Grid container spacing={3}>
            {clinicChallenges.map((challenge, idx) => (
              <Grid
                size={{ xs: 12, sm: 6, md: idx >= 3 ? 6 : 4 }}
                key={challenge.num}
              >
                <ClinicHoverCard delay={(idx % 3) * 0.08}>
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
                        "& .clinic-challenge-icon": {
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
                        className="clinic-challenge-icon"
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
                </ClinicHoverCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 03: DIGITAL SOLUTIONS FOR CLINICS                             */}
      {/* ===================================================================== */}
      <Box
        component="section"
        id="clinic-solutions"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeader
            eyebrow="WHAT WE CAN HELP WITH"
            title="Digital Solutions That Support Your Clinic's Growth"
            intro="We bring together the digital services your clinic may need to build its online presence and make it easier for potential patients to find and contact you."
          />

          <Grid container spacing={3}>
            {clinicSolutions.map((solution, idx) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={solution.num}>
                <ClinicHoverCard delay={(idx % 3) * 0.08}>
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
                        "& .clinic-solution-icon": {
                          bgcolor: "#183D35",
                          color: "#FFFFFF",
                          borderColor: "#183D35",
                          transform: "scale(1.06)",
                        },
                        "& .clinic-solution-arrow": {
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
                          className="clinic-solution-icon"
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
                          className="clinic-solution-arrow"
                          sx={{
                            fontSize: 15,
                            color: "#3D765D",
                            transition: "transform 0.25s ease",
                          }}
                        />
                      </Link>
                    </Box>
                  </Box>
                </ClinicHoverCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 04: WHAT YOUR CLINIC WEBSITE CAN INCLUDE                      */}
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
            eyebrow="YOUR CLINIC WEBSITE"
            title="Everything Visitors Need to Know About Your Clinic"
            intro="A clinic website should make important information easy to find and help visitors understand the services available before contacting you."
          />

          <ClinicWebsiteFeatureShowcase />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 05: HELP PEOPLE FIND YOUR CLINIC ON GOOGLE                    */}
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
                title="Make It Easier for People to Find Your Clinic Locally"
                intro="When people search for nearby clinics, doctors, or specific treatments, your clinic's online information should be clear, accurate, and easy to discover."
              />

              <Stack spacing={2}>
                {localSearchFocusAreas.map((focus, idx) => (
                  <ClinicHoverCard key={focus.num} delay={idx * 0.08} lift={-3}>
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
                  </ClinicHoverCard>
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
              <ClinicGoogleProfileConcept />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 06: SOCIAL MEDIA FOR CLINICS                                  */}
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
          <ClinicScrollReveal>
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
                  BUILD AN INFORMATIVE ONLINE PRESENCE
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
                  Keep Your Clinic&apos;s Social Media Active and Informative
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "0.98rem", md: "1.05rem" },
                    color: "#52525B",
                    lineHeight: 1.7,
                  }}
                >
                  Social media gives clinics a way to share useful information,
                  introduce their doctors, explain available services, and keep
                  their audience informed.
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
          </ClinicScrollReveal>

          <ClinicSocialMediaMockupGrid />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 07: HOW WE WORK                                               */}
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
            eyebrow="OUR APPROACH"
            title="A Clear Process From Planning to Implementation"
          />

          <Grid container spacing={3}>
            {clinicProcessSteps.map((step, idx) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={step.num}>
                <ClinicHoverCard delay={idx * 0.08}>
                  <Box
                    sx={{
                      p: 3,
                      borderRadius: "16px",
                      bgcolor: "#FFFFFF",
                      height: "100%",
                      border: "1px solid rgba(24, 61, 53, 0.1)",
                      transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                      "&:hover": {
                        borderColor: "rgba(61, 118, 93, 0.45)",
                        boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.15)",
                        "& .clinic-step-badge": {
                          bgcolor: "#183D35",
                          color: "#FFFFFF",
                        },
                      },
                    }}
                  >
                    <Box
                      className="clinic-step-badge"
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
                </ClinicHoverCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 08: FREQUENTLY ASKED QUESTIONS                                */}
      {/* ===================================================================== */}
      <Box
        component="section"
        id="clinic-faqs"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeader
            eyebrow="COMMON QUESTIONS"
            title="Questions Clinic Owners Often Ask"
          />

          <ClinicScrollReveal>
            <Box sx={{ maxWidth: 880 }}>
              <Stack spacing={1.5}>
                {clinicFaqs.map((faq, idx) => {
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
                        bgcolor: isExpanded ? "#F7F7F2" : "#FFFFFF",
                        border: "1px solid",
                        borderColor: isExpanded
                          ? "#3D765D"
                          : "rgba(24, 61, 53, 0.12)",
                        borderRadius: "14px !important",
                        transition: "transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease",
                        "&:hover": {
                          borderColor: "#3D765D",
                          transform: "translateY(-2px)",
                        },
                        "&::before": { display: "none" },
                      }}
                    >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon sx={{ color: "#183D35" }} />}
                      aria-controls={`clinic-faq-${idx}-content`}
                      id={`clinic-faq-${idx}-header`}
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
          </ClinicScrollReveal>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 09: FINAL CTA                                                 */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 9, md: 12 },
          bgcolor: "#F7F7F2",
        }}
      >
        <Container maxWidth="xl">
          <ClinicScrollReveal>
            <Box
              sx={{
                p: { xs: 3.5, sm: 5, md: 7 },
                borderRadius: "20px",
                bgcolor: "#FFFFFF",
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
                  label="LET'S DISCUSS YOUR CLINIC"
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
                  Looking to Improve Your Clinic&apos;s Online Presence?
                </Typography>
                <Typography
                  sx={{
                    fontSize: "1rem",
                    color: "#52525B",
                    lineHeight: 1.7,
                    maxWidth: 640,
                  }}
                >
                  Tell us about your clinic, its specialities, and what you want
                  to improve. We&apos;ll discuss the digital solutions that make
                  sense for your requirements.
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
                      Discuss Your Requirements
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
                      bgcolor: "#F7F7F2",
                      borderRadius: "9999px",
                      px: 3.2,
                      py: 1.15,
                      fontSize: "0.92rem",
                      fontWeight: 600,
                      transition: "transform 0.25s ease, border-color 0.25s ease",
                      "&:hover": { borderColor: "#3D765D", bgcolor: "#F7F7F2", transform: "translateY(-2px)" },
                    }}
                  >
                    Contact Aetibar
                  </Button>
                </Box>
              </Grid>
            </Grid>
            </Box>
          </ClinicScrollReveal>
        </Container>
      </Box>
    </main>
  );
}
