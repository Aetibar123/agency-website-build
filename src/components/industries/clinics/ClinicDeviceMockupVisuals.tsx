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
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import {
  clinicWebsiteHighlights,
  clinicWebsiteTabs,
} from "./clinicsData";
import {
  ClinicHoverCard,
  ClinicLoadEntrance,
  ClinicLoadingImage,
  ClinicScrollReveal,
  ClinicTabTransition,
} from "./ClinicMotion";

/**
 * Hero Composite Mockup: Desktop clinic website preview with synced mobile
 * screen alongside it, demonstrating digital presentation for clinics.
 */
export function ClinicHeroDeviceVisual() {
  return (
    <Box sx={{ position: "relative" }}>
      <ClinicLoadEntrance delay={0.14}>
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
              "& .clinic-hover-img": {
                transform: "scale(1.03)",
              },
            },
          }}
        >
        {/* Minimalist Browser Bar */}
        <Box
          sx={{
            px: 2.2,
            py: 1.2,
            bgcolor: "#F7F7F2",
            borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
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
            cedarbrookclinic.example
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

        {/* Concept Clinic Site Header */}
        <Box
          sx={{
            px: { xs: 2, sm: 3 },
            py: 1.6,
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
                width: 24,
                height: 24,
                borderRadius: "6px",
                bgcolor: "#D8E5D5",
                color: "#183D35",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <MedicalServicesOutlinedIcon sx={{ fontSize: 15 }} />
            </Box>
            <Typography sx={{ fontWeight: 700, fontSize: "0.9rem", color: "#183D35" }}>
              Cedarbrook Care Clinic
            </Typography>
          </Box>
          <Box
            sx={{
              display: { xs: "none", sm: "flex" },
              alignItems: "center",
              gap: 2.2,
            }}
          >
            {["Doctors", "Treatments", "Clinic Info", "FAQs"].map((nav) => (
              <Typography
                key={nav}
                sx={{ fontSize: "0.78rem", color: "#52525B", fontWeight: 500 }}
              >
                {nav}
              </Typography>
            ))}
            <Box
              sx={{
                px: 1.6,
                py: 0.5,
                borderRadius: "9999px",
                bgcolor: "#183D35",
                color: "#FFFFFF",
                fontSize: "0.74rem",
                fontWeight: 600,
              }}
            >
              Book Enquiry
            </Box>
          </Box>
        </Box>

        {/* Concept Clinic Desktop Body */}
        <Box sx={{ p: { xs: 2, sm: 3 } }}>
          <Grid container spacing={2.5} sx={{ alignItems: "center" }}>
            <Grid size={{ xs: 12, sm: 6.5 }}>
              <Chip
                label="Multispeciality Dental & Skin Care"
                size="small"
                sx={{
                  bgcolor: "#D8E5D5",
                  color: "#183D35",
                  fontWeight: 600,
                  fontSize: "0.7rem",
                  borderRadius: "9999px",
                  mb: 1.4,
                }}
              />
              <Typography
                sx={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: { xs: "1.25rem", sm: "1.45rem" },
                  color: "#183D35",
                  lineHeight: 1.2,
                  mb: 1,
                }}
              >
                Thoughtful Care, Clear Guidance &amp; Easy Appointment Enquiries
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.8rem",
                  color: "#52525B",
                  lineHeight: 1.6,
                  mb: 2,
                }}
              >
                Explore specialist doctor profiles, treatment details, clinic timings,
                and direct enquiry options in one place.
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                <Box
                  sx={{
                    px: 1.8,
                    py: 0.8,
                    borderRadius: "9999px",
                    bgcolor: "#3D765D",
                    color: "#FFFFFF",
                    fontSize: "0.76rem",
                    fontWeight: 600,
                  }}
                >
                  Request Appointment
                </Box>
                <Box
                  sx={{
                    px: 1.8,
                    py: 0.8,
                    borderRadius: "9999px",
                    bgcolor: "#F7F7F2",
                    color: "#183D35",
                    border: "1px solid rgba(24, 61, 53, 0.16)",
                    fontSize: "0.76rem",
                    fontWeight: 600,
                  }}
                >
                  Meet Specialists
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
                <ClinicLoadingImage
                  src="/images/industries/clinics/clinic-reception.jpg"
                  alt="Clean daylight clinic reception area inside desktop website concept"
                  priority
                  sizes="(max-width: 900px) 100vw, 340px"
                />
              </Box>
            </Grid>
          </Grid>

          {/* Bottom Key Info Strip inside Desktop Mockup */}
          <Box
            sx={{
              mt: 2.5,
              pt: 2,
              borderTop: "1px solid rgba(24, 61, 53, 0.08)",
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
              gap: 1.5,
            }}
          >
            {[
              { icon: <AccessTimeOutlinedIcon sx={{ fontSize: 15 }} />, label: "Mon–Sat · 9:30 AM – 7:30 PM" },
              { icon: <LocationOnOutlinedIcon sx={{ fontSize: 15 }} />, label: "Sector 4 · Ground Floor Access" },
              { icon: <PhoneOutlinedIcon sx={{ fontSize: 15 }} />, label: "Call & WhatsApp Enquiry Desk" },
            ].map((meta) => (
              <Box
                key={meta.label}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.8,
                  px: 1.2,
                  py: 0.8,
                  borderRadius: "8px",
                  bgcolor: "#F7F7F2",
                }}
              >
                <Box sx={{ color: "#3D765D", display: "flex" }}>{meta.icon}</Box>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 600, color: "#183D35" }}>
                  {meta.label}
                </Typography>
              </Box>
            ))}
          </Box>
          </Box>
        </Box>
      </ClinicLoadEntrance>

      {/* Bottom Row: Concept Caption + Mobile Preview Side-by-Side (No Overlap) */}
      <ClinicLoadEntrance delay={0.24}>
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
              Synced Desktop &amp; Mobile Experience
            </Typography>
            <Typography sx={{ fontSize: "0.82rem", color: "#52525B", lineHeight: 1.6 }}>
              Patients browsing on phones or desktops see clear doctor credentials,
              treatments, hours, and direct enquiry options without hunting through menus.
            </Typography>
          </Box>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Box
            sx={{
              maxWidth: { xs: "100%", sm: 290 },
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
                p: 1.6,
                border: "1px solid rgba(24, 61, 53, 0.08)",
              }}
            >
              <Typography
                sx={{
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  color: "#3D765D",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  mb: 0.6,
                }}
              >
                Mobile Screen Preview
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1.4 }}>
                <Box
                  sx={{
                    position: "relative",
                    width: 44,
                    height: 44,
                    borderRadius: "10px",
                    overflow: "hidden",
                    flexShrink: 0,
                    border: "1px solid rgba(24, 61, 53, 0.12)",
                  }}
                >
                  <ClinicLoadingImage
                    src="/images/industries/clinics/clinic-doctor-portrait.jpg"
                    alt="Doctor portrait inside mobile clinic website mockup"
                    sizes="44px"
                    objectPosition="top"
                  />
                </Box>
                <Box>
                  <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, color: "#183D35", lineHeight: 1.2 }}>
                    Dr. Ananya Mehta
                  </Typography>
                  <Typography sx={{ fontSize: "0.7rem", color: "#52525B" }}>
                    MDS · Cosmetic &amp; Restorative Dentistry
                  </Typography>
                </Box>
              </Box>
              <Stack spacing={0.8}>
                <Box
                  sx={{
                    py: 0.85,
                    px: 1.2,
                    borderRadius: "9999px",
                    bgcolor: "#183D35",
                    color: "#FFFFFF",
                    fontSize: "0.74rem",
                    fontWeight: 600,
                    textAlign: "center",
                  }}
                >
                  Book Consultation Enquiry
                </Box>
                <Box
                  sx={{
                    py: 0.75,
                    px: 1.2,
                    borderRadius: "9999px",
                    bgcolor: "#FFFFFF",
                    color: "#183D35",
                    border: "1px solid rgba(24, 61, 53, 0.16)",
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    textAlign: "center",
                  }}
                >
                  Call or WhatsApp Reception
                </Box>
              </Stack>
            </Box>
          </Box>
        </Grid>
        </Grid>
      </ClinicLoadEntrance>
    </Box>
  );
}

/**
 * Interactive Feature Showcase for Section 04 ("What Your Clinic Website Can Include")
 * pairing plain-English clinic website feature cards with live desktop & mobile UI concepts.
 */
export function ClinicWebsiteFeatureShowcase() {
  const [activeTabId, setActiveTabId] =
    useState<(typeof clinicWebsiteTabs)[number]["id"]>("doctors");

  const activeTab =
    clinicWebsiteTabs.find((t) => t.id === activeTabId) || clinicWebsiteTabs[0];

  return (
    <Box>
      {/* Feature Highlights Grid */}
      <Grid container spacing={2.5} sx={{ mb: { xs: 5, md: 6 } }}>
        {clinicWebsiteHighlights.map((item, idx) => {
          const isLinkedActive = item.tabId === activeTabId;
          return (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.title}>
              <ClinicHoverCard delay={(idx % 3) * 0.06} lift={-4}>
                <Box
                  component="button"
                  type="button"
                  onClick={() => setActiveTabId(item.tabId)}
                  sx={{
                    width: "100%",
                    height: "100%",
                    textAlign: "left",
                    p: 3,
                    borderRadius: "14px",
                    bgcolor: isLinkedActive ? "#F7F7F2" : "#FFFFFF",
                    border: "1px solid",
                    borderColor: isLinkedActive
                      ? "#3D765D"
                      : "rgba(24, 61, 53, 0.12)",
                    cursor: "pointer",
                    transition:
                      "border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease",
                    "&:hover": {
                      borderColor: "#3D765D",
                      bgcolor: "#F7F7F2",
                      boxShadow: "0 14px 30px -16px rgba(24, 61, 53, 0.16)",
                    },
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      fontFamily: '"DM Serif Display", serif',
                      fontSize: "1.22rem",
                      fontWeight: 400,
                      color: "#183D35",
                      mb: 0.8,
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.92rem",
                      color: "#52525B",
                      lineHeight: 1.65,
                    }}
                  >
                    {item.desc}
                  </Typography>
                </Box>
              </ClinicHoverCard>
            </Grid>
          );
        })}
      </Grid>

      {/* Interactive Website Preview Frame */}
      <ClinicScrollReveal>
        <Box
          sx={{
            p: { xs: 2.5, sm: 3.5, md: 4 },
            borderRadius: "18px",
            bgcolor: "#F7F7F2",
            border: "1px solid rgba(24, 61, 53, 0.12)",
          }}
        >
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            mb: 3,
          }}
        >
          <Box>
            <Chip
              label="Illustrative Clinic Website Concept"
              size="small"
              sx={{
                bgcolor: "#D8E5D5",
                color: "#183D35",
                fontWeight: 700,
                fontSize: "0.72rem",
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
                fontSize: { xs: "1.35rem", md: "1.65rem" },
                fontWeight: 400,
                color: "#183D35",
              }}
            >
              {activeTab.title}
            </Typography>
            <Typography sx={{ fontSize: "0.92rem", color: "#52525B", mt: 0.4, maxWidth: 640 }}>
              {activeTab.desc}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {clinicWebsiteTabs.map((tab) => {
              const selected = tab.id === activeTabId;
              return (
                <Button
                  key={tab.id}
                  onClick={() => setActiveTabId(tab.id)}
                  variant={selected ? "contained" : "outlined"}
                  size="small"
                  sx={{
                    borderRadius: "9999px",
                    px: 2,
                    py: 0.75,
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    bgcolor: selected ? "#183D35" : "#FFFFFF",
                    color: selected ? "#FFFFFF" : "#183D35",
                    borderColor: selected ? "#183D35" : "rgba(24, 61, 53, 0.18)",
                    "&:hover": {
                      bgcolor: selected ? "#183D35" : "#FFFFFF",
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

        {/* Desktop + Mobile Synchronized Screen Preview */}
        <ClinicTabTransition activeKey={activeTabId}>
        <Grid container spacing={3} sx={{ alignItems: "stretch" }}>
          {/* Desktop Mockup Panel */}
          <Grid size={{ xs: 12, lg: 8 }}>
            <Box
              sx={{
                height: "100%",
                bgcolor: "#FFFFFF",
                borderRadius: "14px",
                border: "1px solid rgba(24, 61, 53, 0.12)",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  px: 2.5,
                  py: 1.2,
                  bgcolor: "#FFFFFF",
                  borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#183D35" }}>
                  Desktop View · Cedarbrook Care Clinic (Sample)
                </Typography>
                <Typography sx={{ fontSize: "0.72rem", fontFamily: "monospace", color: "#52525B" }}>
                  /clinic/{activeTab.id}
                </Typography>
              </Box>

              <Box sx={{ p: { xs: 2.5, sm: 3.5 } }}>
                {activeTabId === "doctors" && (
                  <Grid container spacing={2.5} sx={{ alignItems: "center" }}>
                    <Grid size={{ xs: 12, sm: 4.5 }}>
                      <Box
                        sx={{
                          position: "relative",
                          width: "100%",
                          aspectRatio: "4 / 4.4",
                          borderRadius: "12px",
                          overflow: "hidden",
                          bgcolor: "#F7F7F2",
                          border: "1px solid rgba(24, 61, 53, 0.1)",
                        }}
                      >
                        <ClinicLoadingImage
                          src="/images/industries/clinics/clinic-doctor-portrait.jpg"
                          alt="Sample specialist doctor portrait in clinic profile layout"
                          sizes="(max-width: 900px) 100vw, 280px"
                          objectPosition="top"
                        />
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 7.5 }}>
                      <Chip
                        label="Lead Specialist Profile (Sample)"
                        size="small"
                        sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 600, fontSize: "0.72rem", mb: 1.2 }}
                      />
                      <Typography
                        sx={{
                          fontFamily: '"DM Serif Display", serif',
                          fontSize: "1.45rem",
                          color: "#183D35",
                          mb: 0.4,
                        }}
                      >
                        Dr. Ananya Mehta, MDS
                      </Typography>
                      <Typography sx={{ fontSize: "0.86rem", fontWeight: 600, color: "#3D765D", mb: 1.5 }}>
                        Restorative &amp; Preventive Dental Care · 11 Years Clinical Practice
                      </Typography>
                      <Typography sx={{ fontSize: "0.88rem", color: "#52525B", lineHeight: 1.65, mb: 2 }}>
                        Focuses on clear treatment explanations, preventive checkups, and
                        step-by-step restorative dental care plans for families.
                      </Typography>
                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                          gap: 1.2,
                        }}
                      >
                        <Box sx={{ p: 1.4, borderRadius: "10px", bgcolor: "#F7F7F2" }}>
                          <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                            Consultation Hours
                          </Typography>
                          <Typography sx={{ fontSize: "0.82rem", color: "#183D35", fontWeight: 600 }}>
                            Mon – Sat · 10:00 AM – 6:30 PM
                          </Typography>
                        </Box>
                        <Box sx={{ p: 1.4, borderRadius: "10px", bgcolor: "#F7F7F2" }}>
                          <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                            Languages Spoken
                          </Typography>
                          <Typography sx={{ fontSize: "0.82rem", color: "#183D35", fontWeight: 600 }}>
                            English, Hindi
                          </Typography>
                        </Box>
                      </Box>
                    </Grid>
                  </Grid>
                )}

                {activeTabId === "treatments" && (
                  <Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: 1.5,
                        mb: 2.5,
                      }}
                    >
                      <Box>
                        <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.35rem", color: "#183D35" }}>
                          Clinic Departments &amp; Treatment Guides
                        </Typography>
                        <Typography sx={{ fontSize: "0.84rem", color: "#52525B" }}>
                          Organized treatment pages written clearly for patients exploring options.
                        </Typography>
                      </Box>
                    </Box>
                    <Grid container spacing={2}>
                      {[
                        {
                          title: "Routine Checkups & Hygiene",
                          detail: "Overview of consultation duration, diagnostic screening, and preventive guidance.",
                        },
                        {
                          title: "Root Canal & Restorative Care",
                          detail: "Plain-language explanation of evaluation steps, comfort care, and visit planning.",
                        },
                        {
                          title: "Skin & Scalp Consultations",
                          detail: "Dedicated speciality overview detailing consultation format and follow-up visits.",
                        },
                        {
                          title: "Physiotherapy & Mobility",
                          detail: "Session structure, assessment notes, and clinic equipment overview.",
                        },
                      ].map((t) => (
                        <Grid size={{ xs: 12, sm: 6 }} key={t.title}>
                          <Box
                            sx={{
                              p: 2,
                              borderRadius: "12px",
                              bgcolor: "#F7F7F2",
                              border: "1px solid rgba(24, 61, 53, 0.08)",
                              height: "100%",
                            }}
                          >
                            <Typography sx={{ fontSize: "0.94rem", fontWeight: 700, color: "#183D35", mb: 0.6 }}>
                              {t.title}
                            </Typography>
                            <Typography sx={{ fontSize: "0.82rem", color: "#52525B", lineHeight: 1.55 }}>
                              {t.detail}
                            </Typography>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                )}

                {activeTabId === "enquiries" && (
                  <Grid container spacing={2.5} sx={{ alignItems: "center" }}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.35rem", color: "#183D35", mb: 1 }}>
                        Request an Appointment Callback
                      </Typography>
                      <Typography sx={{ fontSize: "0.85rem", color: "#52525B", lineHeight: 1.6, mb: 2 }}>
                        Visitors can submit a brief appointment enquiry without downloading an app or creating a portal login.
                      </Typography>
                      <Stack spacing={1.2}>
                        {[
                          "Department / Treatment selector",
                          "Preferred morning or evening slot",
                          "Direct phone & WhatsApp contact buttons",
                        ].map((point) => (
                          <Box key={point} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <CheckCircleOutlineRoundedIcon sx={{ fontSize: 17, color: "#3D765D" }} />
                            <Typography sx={{ fontSize: "0.84rem", color: "#183D35", fontWeight: 500 }}>
                              {point}
                            </Typography>
                          </Box>
                        ))}
                      </Stack>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box
                        sx={{
                          p: 2.2,
                          borderRadius: "12px",
                          bgcolor: "#F7F7F2",
                          border: "1px solid rgba(24, 61, 53, 0.12)",
                        }}
                      >
                        <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 1.4 }}>
                          Illustrative Enquiry Form
                        </Typography>
                        <Stack spacing={1.1}>
                          {[
                            { label: "Full Name", value: "Rohan Sharma (Sample)" },
                            { label: "Phone / WhatsApp", value: "+91 98XXX XXXXX" },
                            { label: "Department", value: "Dental Consultation" },
                            { label: "Preferred Time", value: "Weekday Afternoon" },
                          ].map((field) => (
                            <Box
                              key={field.label}
                              sx={{
                                px: 1.4,
                                py: 0.9,
                                borderRadius: "8px",
                                bgcolor: "#FFFFFF",
                                border: "1px solid rgba(24, 61, 53, 0.1)",
                              }}
                            >
                              <Typography sx={{ fontSize: "0.66rem", color: "#52525B" }}>
                                {field.label}
                              </Typography>
                              <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: "#183D35" }}>
                                {field.value}
                              </Typography>
                            </Box>
                          ))}
                          <Box
                            sx={{
                              py: 1,
                              borderRadius: "9999px",
                              bgcolor: "#183D35",
                              color: "#FFFFFF",
                              fontSize: "0.8rem",
                              fontWeight: 600,
                              textAlign: "center",
                            }}
                          >
                            Send Enquiry Request
                          </Box>
                        </Stack>
                      </Box>
                    </Grid>
                  </Grid>
                )}

                {activeTabId === "info-faq" && (
                  <Grid container spacing={2.5} sx={{ alignItems: "center" }}>
                    <Grid size={{ xs: 12, sm: 5 }}>
                      <Box
                        sx={{
                          position: "relative",
                          width: "100%",
                          aspectRatio: "16 / 11",
                          borderRadius: "12px",
                          overflow: "hidden",
                          bgcolor: "#F7F7F2",
                          border: "1px solid rgba(24, 61, 53, 0.1)",
                        }}
                      >
                        <ClinicLoadingImage
                          src="/images/industries/clinics/clinic-facilities.jpg"
                          alt="Clinic waiting lounge and corridor concept visual"
                          sizes="(max-width: 900px) 100vw, 300px"
                        />
                      </Box>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 7 }}>
                      <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.35rem", color: "#183D35", mb: 1.2 }}>
                        Visiting Information &amp; Common Answers
                      </Typography>
                      <Stack spacing={1.2}>
                        {[
                          {
                            q: "Opening Hours & Walk-In Policy",
                            a: "Monday to Saturday, 9:30 AM – 7:30 PM. Prior enquiry recommended for specialist consultations.",
                          },
                          {
                            q: "Parking & Wheelchair Access",
                            a: "Ground-floor reception entrance with dedicated parking outside Block C.",
                          },
                          {
                            q: "What Should I Bring for My First Visit?",
                            a: "Carry any recent prescriptions or diagnostic notes so the doctor can review your history clearly.",
                          },
                        ].map((row) => (
                          <Box
                            key={row.q}
                            sx={{
                              p: 1.5,
                              borderRadius: "10px",
                              bgcolor: "#F7F7F2",
                              border: "1px solid rgba(24, 61, 53, 0.08)",
                            }}
                          >
                            <Typography sx={{ fontSize: "0.84rem", fontWeight: 700, color: "#183D35", mb: 0.3 }}>
                              {row.q}
                            </Typography>
                            <Typography sx={{ fontSize: "0.8rem", color: "#52525B", lineHeight: 1.5 }}>
                              {row.a}
                            </Typography>
                          </Box>
                        ))}
                      </Stack>
                    </Grid>
                  </Grid>
                )}
              </Box>
            </Box>
          </Grid>

          {/* Mobile Frame Synced Beside Desktop */}
          <Grid size={{ xs: 12, lg: 4 }}>
            <Box
              sx={{
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  maxWidth: 320,
                  bgcolor: "#FFFFFF",
                  borderRadius: "24px",
                  border: "2px solid #183D35",
                  p: 1.8,
                }}
              >
                <Box
                  sx={{
                    width: 44,
                    height: 5,
                    borderRadius: "9999px",
                    bgcolor: "#D8E5D5",
                    mx: "auto",
                    mb: 1.5,
                  }}
                />
                <Box
                  sx={{
                    bgcolor: "#F7F7F2",
                    borderRadius: "16px",
                    p: 2,
                    border: "1px solid rgba(24, 61, 53, 0.08)",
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
                    <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#183D35" }}>
                      Cedarbrook Clinic
                    </Typography>
                    <Chip
                      label="Mobile UI"
                      size="small"
                      sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontSize: "0.66rem", fontWeight: 700, height: 22 }}
                    />
                  </Box>

                  <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.6 }}>
                    {activeTab.tabLabel}
                  </Typography>
                  <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.1rem", color: "#183D35", mb: 1 }}>
                    {activeTab.title}
                  </Typography>
                  <Typography sx={{ fontSize: "0.78rem", color: "#52525B", lineHeight: 1.55, mb: 2 }}>
                    Thumb-friendly layout with direct consultation call, location map, and enquiry actions on smartphones.
                  </Typography>

                  <Stack spacing={1}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        p: 1.2,
                        borderRadius: "10px",
                        bgcolor: "#FFFFFF",
                        border: "1px solid rgba(24, 61, 53, 0.08)",
                      }}
                    >
                      <CalendarTodayOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
                      <Typography sx={{ fontSize: "0.76rem", fontWeight: 600, color: "#183D35" }}>
                        Quick Appointment Enquiry
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        p: 1.2,
                        borderRadius: "10px",
                        bgcolor: "#FFFFFF",
                        border: "1px solid rgba(24, 61, 53, 0.08)",
                      }}
                    >
                      <PhoneOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
                      <Typography sx={{ fontSize: "0.76rem", fontWeight: 600, color: "#183D35" }}>
                        Tap to Call Reception Desk
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        p: 1.2,
                        borderRadius: "10px",
                        bgcolor: "#FFFFFF",
                        border: "1px solid rgba(24, 61, 53, 0.08)",
                      }}
                    >
                      <LocationOnOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
                      <Typography sx={{ fontSize: "0.76rem", fontWeight: 600, color: "#183D35" }}>
                        Directions &amp; Clinic Hours
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
        </ClinicTabTransition>
        </Box>
      </ClinicScrollReveal>
    </Box>
  );
}
