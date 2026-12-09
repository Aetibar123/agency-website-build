"use client";
import React from "react";
import { Box, Chip, Grid, Stack, Typography } from "@mui/material";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import DirectionsOutlinedIcon from "@mui/icons-material/DirectionsOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import PlayCircleOutlineRoundedIcon from "@mui/icons-material/PlayCircleOutlineRounded";
import CollectionsOutlinedIcon from "@mui/icons-material/CollectionsOutlined";
import {
  ClinicHoverCard,
  ClinicLoadingImage,
  ClinicScrollReveal,
} from "./ClinicMotion";

/**
 * Section 05 Visual: Illustrative Google Business Profile & Local Search layout
 * showing structured clinic information without fabricated rankings or reviews.
 */
export function ClinicGoogleProfileConcept() {
  return (
    <ClinicScrollReveal delay={0.1}>
      <Box
        sx={{
          bgcolor: "#FFFFFF",
          borderRadius: "16px",
          border: "1px solid rgba(24, 61, 53, 0.14)",
          boxShadow: "0 10px 28px -14px rgba(24, 61, 53, 0.1)",
          overflow: "hidden",
          transition:
            "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease, border-color 0.35s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            borderColor: "rgba(61, 118, 93, 0.4)",
            boxShadow: "0 20px 42px -14px rgba(24, 61, 53, 0.16)",
            "& .clinic-hover-img": {
              transform: "scale(1.04)",
            },
          },
        }}
      >
      {/* Search Bar Illustrative Header */}
      <Box
        sx={{
          px: { xs: 2, sm: 3 },
          py: 1.6,
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
          flexWrap: "wrap",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            px: 1.8,
            py: 0.7,
            bgcolor: "#FFFFFF",
            borderRadius: "9999px",
            border: "1px solid rgba(24, 61, 53, 0.14)",
            flex: "1 1 220px",
          }}
        >
          <SearchOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
          <Typography sx={{ fontSize: "0.78rem", color: "#183D35", fontWeight: 500 }}>
            dental and skin clinic near me (illustrative search)
          </Typography>
        </Box>
        <Chip
          label="Illustrative Business Profile"
          size="small"
          sx={{
            bgcolor: "#D8E5D5",
            color: "#183D35",
            fontWeight: 700,
            fontSize: "0.7rem",
            borderRadius: "9999px",
          }}
        />
      </Box>

      {/* Profile Content */}
      <Box sx={{ p: { xs: 2.5, sm: 3 } }}>
        <Grid container spacing={2.5} sx={{ alignItems: "center", mb: 2.5 }}>
          <Grid size={{ xs: 12, sm: 7 }}>
            <Typography
              sx={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: "1.4rem",
                color: "#183D35",
                mb: 0.4,
              }}
            >
              Cedarbrook Dental &amp; Skin Clinic
            </Typography>
            <Typography sx={{ fontSize: "0.82rem", color: "#3D765D", fontWeight: 600, mb: 1.2 }}>
              Dental Clinic · Skin Care Specialists (Sample Category)
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {[
                { icon: <LanguageOutlinedIcon sx={{ fontSize: 15 }} />, label: "Website" },
                { icon: <DirectionsOutlinedIcon sx={{ fontSize: 15 }} />, label: "Directions" },
                { icon: <PhoneOutlinedIcon sx={{ fontSize: 15 }} />, label: "Call Clinic" },
              ].map((action) => (
                <Box
                  key={action.label}
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.6,
                    px: 1.5,
                    py: 0.65,
                    borderRadius: "9999px",
                    bgcolor: "#F7F7F2",
                    border: "1px solid rgba(24, 61, 53, 0.14)",
                    color: "#183D35",
                    fontSize: "0.76rem",
                    fontWeight: 600,
                  }}
                >
                  {action.icon}
                  {action.label}
                </Box>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 5 }}>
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
              <ClinicLoadingImage
                src="/images/industries/clinics/clinic-reception.jpg"
                alt="Illustrative Google Business Profile clinic reception photo"
                sizes="(max-width: 900px) 100vw, 240px"
              />
            </Box>
          </Grid>
        </Grid>

        <Stack spacing={1.2} sx={{ mb: 2.5 }}>
          <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
            <LocationOnOutlinedIcon sx={{ fontSize: 17, color: "#3D765D", mt: 0.2 }} />
            <Typography sx={{ fontSize: "0.84rem", color: "#52525B" }}>
              <strong style={{ color: "#183D35" }}>Address:</strong> Ground Floor, Sector 4 Civic Avenue (Illustrative Sample)
            </Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
            <AccessTimeOutlinedIcon sx={{ fontSize: 17, color: "#3D765D", mt: 0.2 }} />
            <Typography sx={{ fontSize: "0.84rem", color: "#52525B" }}>
              <strong style={{ color: "#183D35" }}>Hours:</strong> Mon – Sat, 9:30 AM – 7:30 PM · Consultation Enquiries Open
            </Typography>
          </Box>
        </Stack>

        <Box
          sx={{
            p: 2,
            borderRadius: "12px",
            bgcolor: "#F7F7F2",
            border: "1px solid rgba(24, 61, 53, 0.08)",
          }}
        >
          <Typography
            sx={{
              fontSize: "0.72rem",
              fontWeight: 700,
              color: "#3D765D",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              mb: 1,
            }}
          >
            Listed Clinic Services &amp; Categories
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
            {[
              "Dental Consultations",
              "Root Canal Care",
              "Preventive Checkups",
              "Skin Assessments",
              "Hair & Scalp Care",
            ].map((service) => (
              <Chip
                key={service}
                icon={<CheckCircleOutlineRoundedIcon sx={{ fontSize: 14, color: "#3D765D" }} />}
                label={service}
                size="small"
                sx={{
                  bgcolor: "#FFFFFF",
                  color: "#183D35",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  border: "1px solid rgba(24, 61, 53, 0.12)",
                }}
              />
            ))}
          </Box>
        </Box>
      </Box>
      </Box>
    </ClinicScrollReveal>
  );
}

/**
 * Section 06 Visual Grid: Cohesive healthcare social media creative mockups
 * for fictional brand Cedarbrook Care Clinic across 7 content formats.
 */
export function ClinicSocialMediaMockupGrid() {
  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1.5,
          mb: 3,
        }}
      >
        <Typography sx={{ fontSize: "0.84rem", color: "#52525B" }}>
          Coordinated healthcare social media concepts designed for fictional{" "}
          <strong style={{ color: "#183D35" }}>Cedarbrook Care Clinic</strong> — including custom graphic design and structured educational content.
        </Typography>
        <Chip
          label="Illustrative Portfolio Concepts"
          size="small"
          sx={{
            bgcolor: "#D8E5D5",
            color: "#183D35",
            fontWeight: 700,
            fontSize: "0.72rem",
            borderRadius: "9999px",
          }}
        />
      </Box>

      <Grid container spacing={2.5}>
        {/* 1. Doctor Introduction Post */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <ClinicHoverCard delay={0.04}>
            <Box
              sx={{
                height: "100%",
                bgcolor: "#FFFFFF",
                borderRadius: "14px",
                border: "1px solid rgba(24, 61, 53, 0.12)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                "&:hover": {
                  borderColor: "rgba(61, 118, 93, 0.4)",
                  boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.16)",
                  "& .clinic-hover-img": { transform: "scale(1.04)" },
                },
              }}
            >
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "1 / 1", bgcolor: "#F7F7F2", overflow: "hidden" }}>
                <ClinicLoadingImage
                  src="/images/industries/clinics/clinic-doctor-portrait.jpg"
                  alt="Doctor introduction Instagram post concept"
                  sizes="(max-width: 900px) 100vw, 280px"
                  objectPosition="top"
                />
              <Box
                sx={{
                  position: "absolute",
                  bottom: 10,
                  left: 10,
                  right: 10,
                  bgcolor: "rgba(255, 255, 255, 0.94)",
                  borderRadius: "10px",
                  p: 1.2,
                  border: "1px solid rgba(24, 61, 53, 0.12)",
                }}
              >
                <Typography sx={{ fontSize: "0.66rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                  Meet Our Specialist
                </Typography>
                <Typography sx={{ fontSize: "0.84rem", fontWeight: 700, color: "#183D35" }}>
                  Dr. Ananya Mehta, MDS
                </Typography>
              </Box>
            </Box>
            <Box sx={{ p: 2 }}>
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                01 · Doctor Introduction Post
              </Typography>
              <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                Introduces doctor qualifications, speciality focus, and consultation hours warmly.
              </Typography>
            </Box>
            </Box>
          </ClinicHoverCard>
        </Grid>

        {/* 2. Treatment Awareness Post */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <ClinicHoverCard delay={0.1}>
            <Box
              sx={{
                height: "100%",
                bgcolor: "#FFFFFF",
                borderRadius: "14px",
                border: "1px solid rgba(24, 61, 53, 0.12)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                "&:hover": {
                  borderColor: "rgba(61, 118, 93, 0.4)",
                  boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.16)",
                },
              }}
            >
            <Box
              sx={{
                aspectRatio: "1 / 1",
                bgcolor: "#F7F7F2",
                p: 2.5,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#3D765D", letterSpacing: "0.06em" }}>
                  CEDARBROOK CLINIC
                </Typography>
                <Box sx={{ px: 1, py: 0.3, borderRadius: "9999px", bgcolor: "#D8E5D5", fontSize: "0.65rem", fontWeight: 700, color: "#183D35" }}>
                  Treatment Guide
                </Box>
              </Box>
              <Box>
                <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.3rem", color: "#183D35", lineHeight: 1.2, mb: 1 }}>
                  Preventive Dental Checkups: What Happens During a Visit
                </Typography>
                <Typography sx={{ fontSize: "0.78rem", color: "#52525B", lineHeight: 1.5 }}>
                  Step-by-step overview of routine examination, cleaning, and hygiene advice.
                </Typography>
              </Box>
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 600, color: "#183D35" }}>
                Enquire at reception or via DM
              </Typography>
            </Box>
            <Box sx={{ p: 2 }}>
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                02 · Treatment Awareness Post
              </Typography>
              <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                Explains available treatments calmly so patients know what a consultation involves.
              </Typography>
            </Box>
            </Box>
          </ClinicHoverCard>
        </Grid>

        {/* 3. Frequently Asked Questions Post */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <ClinicHoverCard delay={0.16}>
            <Box
              sx={{
                height: "100%",
                bgcolor: "#FFFFFF",
                borderRadius: "14px",
                border: "1px solid rgba(24, 61, 53, 0.12)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                "&:hover": {
                  borderColor: "rgba(61, 118, 93, 0.4)",
                  boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.16)",
                },
              }}
            >
            <Box
              sx={{
                aspectRatio: "1 / 1",
                bgcolor: "#D8E5D5",
                p: 2.5,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
              }}
            >
              <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#183D35", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Patient FAQ Series
              </Typography>
              <Box sx={{ bgcolor: "#FFFFFF", p: 1.8, borderRadius: "12px", border: "1px solid rgba(24, 61, 53, 0.1)" }}>
                <Typography sx={{ fontSize: "0.84rem", fontWeight: 700, color: "#183D35", mb: 0.6 }}>
                  &ldquo;Do I need prior booking before visiting the skin clinic?&rdquo;
                </Typography>
                <Typography sx={{ fontSize: "0.76rem", color: "#52525B", lineHeight: 1.5 }}>
                  Scheduling an enquiry ahead helps confirm doctor availability and saves waiting time.
                </Typography>
              </Box>
              <Typography sx={{ fontSize: "0.7rem", fontWeight: 600, color: "#183D35" }}>
                Mon–Sat · 9:30 AM – 7:30 PM
              </Typography>
            </Box>
            <Box sx={{ p: 2 }}>
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                03 · Frequently Asked Questions
              </Typography>
              <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                Turns common desk questions into clear, scannable graphic posts.
              </Typography>
            </Box>
            </Box>
          </ClinicHoverCard>
        </Grid>

        {/* 4. Clinic Facilities & Updates */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <ClinicHoverCard delay={0.22}>
            <Box
              sx={{
                height: "100%",
                bgcolor: "#FFFFFF",
                borderRadius: "14px",
                border: "1px solid rgba(24, 61, 53, 0.12)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                "&:hover": {
                  borderColor: "rgba(61, 118, 93, 0.4)",
                  boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.16)",
                  "& .clinic-hover-img": { transform: "scale(1.04)" },
                },
              }}
            >
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "1 / 1", bgcolor: "#F7F7F2", overflow: "hidden" }}>
                <ClinicLoadingImage
                  src="/images/industries/clinics/clinic-facilities.jpg"
                  alt="Clinic waiting lounge and hygiene facilities post concept"
                  sizes="(max-width: 900px) 100vw, 280px"
                />
              <Box
                sx={{
                  position: "absolute",
                  top: 10,
                  left: 10,
                  bgcolor: "#FFFFFF",
                  px: 1.2,
                  py: 0.4,
                  borderRadius: "9999px",
                  border: "1px solid rgba(24, 61, 53, 0.12)",
                }}
              >
                <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#183D35" }}>
                  Clinic Spaces &amp; Timings
                </Typography>
              </Box>
            </Box>
            <Box sx={{ p: 2 }}>
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                04 · Clinic Facilities &amp; Updates
              </Typography>
              <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                Shares clinic ambience, consultation rooms, timings, and holiday schedules.
              </Typography>
            </Box>
            </Box>
          </ClinicHoverCard>
        </Grid>

        {/* 5. Educational Carousel Posts (Multi-Slide Preview) */}
        <Grid size={{ xs: 12, md: 6, lg: 5 }}>
          <ClinicHoverCard delay={0.08}>
            <Box
              sx={{
                height: "100%",
                bgcolor: "#FFFFFF",
                borderRadius: "14px",
                border: "1px solid rgba(24, 61, 53, 0.12)",
                p: 2.5,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                "&:hover": {
                  borderColor: "rgba(61, 118, 93, 0.4)",
                  boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.16)",
                },
              }}
            >
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                <CollectionsOutlinedIcon sx={{ fontSize: 17, color: "#3D765D" }} />
                <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                  05 · Educational Carousel Post
                </Typography>
              </Box>
              <Typography sx={{ fontSize: "0.72rem", fontFamily: "monospace", color: "#52525B" }}>
                Slides 01–03
              </Typography>
            </Box>

            <Grid container spacing={1.5} sx={{ mb: 2 }}>
              {[
                { slide: "01 / 04", title: "How to Prepare for Your Physiotherapy Assessment", bg: "#F7F7F2" },
                { slide: "02 / 04", title: "Carry Previous Imaging or Notes", bg: "#D8E5D5" },
                { slide: "03 / 04", title: "Wear Comfortable Clothing for Mobility Checks", bg: "#F7F7F2" },
              ].map((card) => (
                <Grid size={{ xs: 4 }} key={card.slide}>
                  <Box
                    sx={{
                      aspectRatio: "4 / 5",
                      bgcolor: card.bg,
                      borderRadius: "10px",
                      p: 1.4,
                      border: "1px solid rgba(24, 61, 53, 0.1)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography sx={{ fontSize: "0.64rem", fontWeight: 700, fontFamily: "monospace", color: "#3D765D" }}>
                      {card.slide}
                    </Typography>
                    <Typography sx={{ fontSize: "0.74rem", fontWeight: 600, color: "#183D35", lineHeight: 1.35 }}>
                      {card.title}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
              Multi-slide educational carousels breaking down preparation tips and consultation expectations clearly.
            </Typography>
            </Box>
          </ClinicHoverCard>
        </Grid>

        {/* 6. Short-Form Reel Cover */}
        <Grid size={{ xs: 12, sm: 6, md: 3, lg: 3.5 }}>
          <ClinicHoverCard delay={0.14}>
            <Box
              sx={{
                height: "100%",
                bgcolor: "#FFFFFF",
                borderRadius: "14px",
                border: "1px solid rgba(24, 61, 53, 0.12)",
                p: 2.5,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                "&:hover": {
                  borderColor: "rgba(61, 118, 93, 0.4)",
                  boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.16)",
                  "& .clinic-hover-img": { transform: "scale(1.04)" },
                },
              }}
            >
              <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 1.5 }}>
                06 · Short-Form Reel Cover
              </Typography>
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16 / 10",
                  borderRadius: "12px",
                  overflow: "hidden",
                  mb: 1.6,
                  border: "1px solid rgba(24, 61, 53, 0.1)",
                }}
              >
                <ClinicLoadingImage
                  src="/images/industries/clinics/clinic-reception.jpg"
                  alt="Short-form clinic walkthrough reel cover concept"
                  sizes="(max-width: 900px) 100vw, 280px"
                />
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  p: 1.4,
                  bgcolor: "rgba(255, 255, 255, 0.25)",
                }}
              >
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Box sx={{ px: 1, py: 0.3, borderRadius: "9999px", bgcolor: "#FFFFFF", fontSize: "0.65rem", fontWeight: 700, color: "#183D35" }}>
                    Reel Concept (9:16 Cover)
                  </Box>
                  <PlayCircleOutlineRoundedIcon sx={{ fontSize: 22, color: "#183D35", bgcolor: "#FFFFFF", borderRadius: "50%" }} />
                </Box>
                <Box sx={{ bgcolor: "#FFFFFF", p: 1.1, borderRadius: "8px", border: "1px solid rgba(24, 61, 53, 0.12)" }}>
                  <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#183D35" }}>
                    A Quick Tour of Cedarbrook Clinic &amp; Reception
                  </Typography>
                </Box>
              </Box>
            </Box>
            <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
              Consistent reel cover layouts for doctor Q&amp;As and clinic walkthroughs.
            </Typography>
            </Box>
          </ClinicHoverCard>
        </Grid>

        {/* 7. Important Health Awareness Content */}
        <Grid size={{ xs: 12, sm: 6, md: 3, lg: 3.5 }}>
          <ClinicHoverCard delay={0.2}>
            <Box
              sx={{
                height: "100%",
                bgcolor: "#FFFFFF",
                borderRadius: "14px",
                border: "1px solid rgba(24, 61, 53, 0.12)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                "&:hover": {
                  borderColor: "rgba(61, 118, 93, 0.4)",
                  boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.16)",
                  "& .clinic-hover-img": { transform: "scale(1.04)" },
                },
              }}
            >
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "16 / 10", bgcolor: "#F7F7F2", overflow: "hidden" }}>
                <ClinicLoadingImage
                  src="/images/industries/clinics/clinic-consultation-desk.jpg"
                  alt="Health awareness checklist social media post concept"
                  sizes="(max-width: 900px) 100vw, 280px"
                />
              <Box
                sx={{
                  position: "absolute",
                  bottom: 10,
                  left: 10,
                  right: 10,
                  bgcolor: "#FFFFFF",
                  borderRadius: "8px",
                  p: 1.1,
                  border: "1px solid rgba(24, 61, 53, 0.12)",
                }}
              >
                <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#183D35" }}>
                  Seasonal Eye &amp; Screen-Care Habits
                </Typography>
              </Box>
            </Box>
            <Box sx={{ p: 2.2 }}>
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.5 }}>
                07 · Health Awareness Content
              </Typography>
              <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                Balanced educational reminders and seasonal checkup awareness without exaggerated claims.
              </Typography>
              </Box>
            </Box>
          </ClinicHoverCard>
        </Grid>
      </Grid>
    </Box>
  );
}
