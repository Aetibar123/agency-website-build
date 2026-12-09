"use client";
import React, { useState } from "react";
import { Box, Container, Grid, Typography, Button } from "@mui/material";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";
import LanguageIcon from "@mui/icons-material/Language";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import SearchIcon from "@mui/icons-material/Search";
import AdsClickOutlinedIcon from "@mui/icons-material/AdsClickOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";
import { motion } from "framer-motion";

const coreServices = [
  {
    badge: "Web Development",
    title: "Websites Built Around Your Business",
    desc: "Business websites, online stores, and custom portals designed for clear navigation and enquiries.",
    bullets: [
      "Business websites & online stores",
      "Custom portals & booking systems",
      "SEO-ready site structure",
    ],
    href: "/services/web-development-company-in-udaipur",
    icon: <LanguageIcon sx={{ fontSize: { xs: 20, md: 22 }, color: "#D8E5D5" }} />,
  },
  {
    badge: "Mobile Apps",
    title: "Mobile Apps for Customers & Teams",
    desc: "Custom iOS and Android apps for customer services, bookings, and field operations.",
    bullets: [
      "iOS & Android applications",
      "Customer booking & service apps",
      "Field team workflow tools",
    ],
    href: "/services/mobile-app-development-company-in-udaipur",
    icon: <PhoneIphoneIcon sx={{ fontSize: { xs: 20, md: 22 }, color: "#D8E5D5" }} />,
  },
  {
    badge: "Search Engine Optimization",
    title: "SEO That Helps Customers Find You",
    desc: "Improve visibility on Google so buyers searching for your offerings can discover you.",
    bullets: [
      "Technical & on-page SEO",
      "Local SEO & Google Business Profile",
      "Keyword & content optimisation",
    ],
    href: "/services/seo-service-in-udaipur",
    icon: <SearchIcon sx={{ fontSize: { xs: 20, md: 22 }, color: "#D8E5D5" }} />,
  },
  {
    badge: "Paid Advertising",
    title: "Google & Meta Ads for Your Business",
    desc: "Targeted campaigns on Google, Instagram, and Facebook planned around your audience and budget.",
    bullets: [
      "Google Search & Call campaigns",
      "Instagram & Facebook ads",
      "Conversion tracking & reporting",
    ],
    href: "/services/performance-marketing-company-in-udaipur",
    icon: <AdsClickOutlinedIcon sx={{ fontSize: { xs: 20, md: 22 }, color: "#D8E5D5" }} />,
  },
  {
    badge: "Social Media Marketing",
    title: "A Consistent Social Media Presence",
    desc: "Keep your brand active online with planned content, visuals, and clear messaging.",
    bullets: [
      "Monthly content planning",
      "Branded posts, carousels & reels",
      "Instagram, Facebook & LinkedIn",
    ],
    href: "/services/social-media-marketing-service-in-udaipur",
    icon: <ShareOutlinedIcon sx={{ fontSize: { xs: 20, md: 22 }, color: "#D8E5D5" }} />,
  },
  {
    badge: "Digital Marketing",
    title: "Complete Digital Growth & Marketing",
    desc: "Integrated SEO, social media, and paid campaigns aligned to strengthen online enquiries.",
    bullets: [
      "Unified SEO, SMM & PPC strategy",
      "Targeted enquiry campaigns",
      "Transparent monthly reporting",
    ],
    href: "/services/digital-marketing-company-in-udaipur",
    icon: <CampaignOutlinedIcon sx={{ fontSize: { xs: 20, md: 22 }, color: "#D8E5D5" }} />,
  },
];

const automationService = {
  badge: "Efficiency & Automation",
  title: "AI & Business Workflow Automation",
  desc: "Connect tools like WhatsApp, Gmail, Google Sheets, and CRMs to reduce repetitive data entry and speed up routine follow-ups.",
  bullets: [
    "Enquiries routed automatically to the right person",
    "Customer details synced across forms, sheets & CRMs",
    "Automated follow-ups & AI-assisted workflows",
  ],
  href: "/services/ai-automation-company-in-udaipur",
  icon: <SmartToyOutlinedIcon sx={{ fontSize: { xs: 22, md: 26 }, color: "#D8E5D5" }} />,
};

interface SpotlightCardProps {
  children: React.ReactNode;
  sx?: Record<string, unknown>;
}

function ServiceSpotlightCard({ children, sx }: SpotlightCardProps) {
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  return (
    <Box
      onMouseMove={(e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPointer({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onMouseLeave={() => setPointer((prev) => ({ ...prev, active: false }))}
      sx={{
        position: "relative",
        overflow: "hidden",
        ...sx,
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: pointer.active ? 1 : 0,
          transition: "opacity 0.3s ease",
          background: `radial-gradient(340px circle at ${pointer.x}px ${pointer.y}px, rgba(216, 229, 213, 0.14), transparent 70%)`,
          zIndex: 0,
        }}
      />
      <Box sx={{ position: "relative", zIndex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        {children}
      </Box>
    </Box>
  );
}

export default function HomeServices() {
  return (
    <Box
      component="section"
      id="services"
      sx={{
        py: { xs: 7, md: 10 },
        bgcolor: "#183D35",
        color: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(216, 229, 213, 0.12)",
        borderBottom: "1px solid rgba(216, 229, 213, 0.12)",
      }}
    >
      {/* Background Decorative Ambient Glows matching Web Dev Hero */}
      <Box
        sx={{
          position: "absolute",
          top: "5%",
          right: "5%",
          width: 650,
          height: 650,
          background: "radial-gradient(circle, rgba(61, 118, 93, 0.3) 0%, rgba(24, 61, 53, 0) 70%)",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "10%",
          left: "5%",
          width: 550,
          height: 550,
          background: "radial-gradient(circle, rgba(216, 229, 213, 0.1) 0%, rgba(24, 61, 53, 0) 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <Box sx={{ maxWidth: { xs: "100%", sm: 800, md: 880 }, mx: "auto", textAlign: "center", mb: { xs: 4, md: 5.5 } }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1.2,
                px: 2.2,
                py: 0.6,
                borderRadius: "9999px",
                bgcolor: "rgba(61, 118, 93, 0.28)",
                border: "1px solid rgba(216, 229, 213, 0.25)",
                boxShadow: "0 2px 12px rgba(0, 0, 0, 0.2)",
                backdropFilter: "blur(12px)",
                mb: 2.5,
              }}
            >
              <Box
                component={motion.div}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: "#D8E5D5", boxShadow: "0 0 10px #D8E5D5" }}
              />
              <Typography
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  color: "#D8E5D5",
                  textTransform: "uppercase",
                }}
              >
                OUR FULL-SERVICE DIGITAL CAPABILITIES
              </Typography>
            </Box>

            <Typography
              variant="h2"
              sx={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: { xs: "1.9rem", sm: "2.35rem", md: "2.8rem", lg: "3.2rem" },
                fontWeight: 400,
                color: "#FFFFFF",
                lineHeight: { xs: 1.2, md: 1.15 },
                letterSpacing: "-0.025em",
                textWrap: "balance",
                mb: 2.2,
              }}
            >
              Complete Digital Services to Build,{" "}
              <Box
                component="span"
                sx={{
                  display: "inline",
                  fontStyle: "italic",
                  color: "#D8E5D5",
                }}
              >
                Market &amp; Automate Your Business.
              </Box>
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1rem", sm: "1.05rem", md: "1.125rem" },
                lineHeight: 1.7,
                color: "rgba(216, 229, 213, 0.85)",
                fontWeight: 400,
                maxWidth: { xs: "100%", md: 740, lg: 780 },
                mx: "auto",
              }}
            >
              From website development and branding to SEO, paid advertising, and AI automation, Aetibar brings essential digital services together under one roof.
            </Typography>
          </Box>
        </motion.div>

        <Grid container spacing={{ xs: 2, md: 2.5 }}>
          {coreServices.map((service, idx) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={idx}>
              <motion.div
                initial={{ opacity: 0, y: 55 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, delay: (idx % 3) * 0.16 + Math.floor(idx / 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
                style={{ height: "100%" }}
              >
                <ServiceSpotlightCard
                  sx={{
                    bgcolor: "rgba(255, 255, 255, 0.04)",
                    p: { xs: 2.2, sm: 2.6, md: 2.8 },
                    borderRadius: { xs: "16px", md: "20px" },
                    border: "1px solid rgba(216, 229, 213, 0.14)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
                    backdropFilter: "blur(10px)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 20px 40px -12px rgba(0, 0, 0, 0.5)",
                      borderColor: "rgba(216, 229, 213, 0.38)",
                      bgcolor: "rgba(255, 255, 255, 0.07)",
                    },
                  }}
                >
                  <Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: { xs: 1.5, md: 1.8 },
                      }}
                    >
                      <Box
                        sx={{
                          width: { xs: 38, md: 42 },
                          height: { xs: 38, md: 42 },
                          borderRadius: "11px",
                          bgcolor: "rgba(216, 229, 213, 0.1)",
                          border: "1px solid rgba(216, 229, 213, 0.2)",
                          boxShadow: "0 2px 6px rgba(0, 0, 0, 0.2)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {service.icon}
                      </Box>
                      <Typography
                        sx={{
                          fontSize: { xs: "0.66rem", md: "0.7rem" },
                          fontWeight: 700,
                          fontFamily: "monospace",
                          letterSpacing: "0.05em",
                          textTransform: "uppercase",
                          color: "#D8E5D5",
                          bgcolor: "rgba(216, 229, 213, 0.12)",
                          border: "1px solid rgba(216, 229, 213, 0.25)",
                          px: 1.3,
                          py: 0.35,
                          borderRadius: "9999px",
                        }}
                      >
                        {service.badge}
                      </Typography>
                    </Box>

                    <Typography
                      variant="h3"
                      sx={{
                        fontFamily: '"DM Serif Display", serif',
                        fontSize: { xs: "1.14rem", sm: "1.22rem", md: "1.26rem" },
                        fontWeight: 400,
                        letterSpacing: "-0.015em",
                        color: "#FFFFFF",
                        mb: 0.75,
                        lineHeight: 1.28,
                        textWrap: "balance",
                      }}
                    >
                      {service.title}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: { xs: "0.84rem", md: "0.88rem" },
                        fontWeight: 400,
                        color: "rgba(216, 229, 213, 0.85)",
                        mb: { xs: 1.4, md: 1.6 },
                        lineHeight: 1.55,
                      }}
                    >
                      {service.desc}
                    </Typography>

                    <Box sx={{ mb: { xs: 1.6, md: 2 }, display: "flex", flexDirection: "column", gap: 0.7 }}>
                      {service.bullets.map((b, bIdx) => (
                        <Box key={bIdx} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          <Box
                            sx={{
                              width: 15,
                              height: 15,
                              borderRadius: "50%",
                              bgcolor: "rgba(216, 229, 213, 0.15)",
                              color: "#D8E5D5",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "0.65rem",
                              fontWeight: 800,
                              flexShrink: 0,
                            }}
                          >
                            ✓
                          </Box>
                          <Typography
                            sx={{
                              fontSize: { xs: "0.78rem", md: "0.81rem" },
                              color: "rgba(255, 255, 255, 0.88)",
                              fontWeight: 500,
                              lineHeight: 1.4,
                            }}
                          >
                            {b}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Box>

                  <Box sx={{ pt: 1.4, borderTop: "1px solid rgba(216, 229, 213, 0.12)" }}>
                    <Link href={service.href} style={{ textDecoration: "none" }}>
                      <Button
                        variant="text"
                        endIcon={<ArrowForwardIcon sx={{ fontSize: 15 }} />}
                        sx={{
                          p: 0,
                          color: "#D8E5D5",
                          fontWeight: 700,
                          fontSize: "0.85rem",
                          textTransform: "none",
                          "&:hover": {
                            color: "#FFFFFF",
                            bgcolor: "transparent",
                            "& .MuiButton-endIcon": {
                              transform: "translateX(4px)",
                            },
                          },
                          "& .MuiButton-endIcon": {
                            transition: "transform 0.2s ease",
                          },
                        }}
                      >
                        Learn More
                      </Button>
                    </Link>
                  </Box>
                </ServiceSpotlightCard>
              </motion.div>
            </Grid>
          ))}

          {/* Featured Automation Powerhouse Card */}
          <Grid size={{ xs: 12 }}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <ServiceSpotlightCard
                sx={{
                  bgcolor: "rgba(255, 255, 255, 0.05)",
                  p: { xs: 2.2, sm: 3, md: 3.5 },
                  borderRadius: { xs: "16px", md: "22px" },
                  border: "1.5px solid rgba(216, 229, 213, 0.25)",
                  boxShadow: "0 8px 30px rgba(0, 0, 0, 0.3)",
                  backdropFilter: "blur(12px)",
                  position: "relative",
                  overflow: "hidden",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    borderColor: "rgba(216, 229, 213, 0.45)",
                    boxShadow: "0 20px 45px -10px rgba(0, 0, 0, 0.5)",
                    transform: "translateY(-3px)",
                    bgcolor: "rgba(255, 255, 255, 0.08)",
                  },
                }}
              >
                <Grid container spacing={{ xs: 2, md: 3 }} sx={{ alignItems: "center" }}>
                  <Grid size={{ xs: 12, md: 7 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.3, mb: 1.5 }}>
                      <Box
                        sx={{
                          width: { xs: 38, md: 42 },
                          height: { xs: 38, md: 42 },
                          borderRadius: "11px",
                          bgcolor: "rgba(216, 229, 213, 0.1)",
                          border: "1px solid rgba(216, 229, 213, 0.2)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxShadow: "0 2px 6px rgba(0, 0, 0, 0.2)",
                        }}
                      >
                        {automationService.icon}
                      </Box>
                      <Typography
                        sx={{
                          fontSize: { xs: "0.68rem", md: "0.72rem" },
                          fontWeight: 700,
                          fontFamily: "monospace",
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          color: "#D8E5D5",
                          bgcolor: "rgba(216, 229, 213, 0.12)",
                          border: "1px solid rgba(216, 229, 213, 0.25)",
                          px: 1.5,
                          py: 0.4,
                          borderRadius: "9999px",
                        }}
                      >
                        {automationService.badge}
                      </Typography>
                    </Box>

                    <Typography
                      variant="h3"
                      sx={{
                        fontFamily: '"DM Serif Display", serif',
                        fontSize: { xs: "1.25rem", sm: "1.45rem", md: "1.6rem" },
                        fontWeight: 400,
                        letterSpacing: "-0.02em",
                        color: "#FFFFFF",
                        mb: 0.9,
                        lineHeight: 1.25,
                      }}
                    >
                      {automationService.title}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: { xs: "0.86rem", md: "0.92rem" },
                        fontWeight: 400,
                        color: "rgba(216, 229, 213, 0.85)",
                        mb: 2,
                        lineHeight: 1.58,
                      }}
                    >
                      {automationService.desc}
                    </Typography>

                    <Link href={automationService.href} style={{ textDecoration: "none" }}>
                      <Button
                        variant="contained"
                        endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                        sx={{
                          bgcolor: "#D8E5D5",
                          color: "#183D35",
                          px: { xs: 2.6, md: 3 },
                          py: { xs: 0.95, md: 1.05 },
                          fontSize: { xs: "0.82rem", md: "0.86rem" },
                          fontWeight: 700,
                          borderRadius: "9999px",
                          boxShadow: "0 6px 20px rgba(0, 0, 0, 0.3)",
                          textTransform: "none",
                          "&:hover": {
                            bgcolor: "#FFFFFF",
                            color: "#183D35",
                            boxShadow: "0 8px 25px rgba(216, 229, 213, 0.4)",
                          },
                        }}
                      >
                        Explore AI Automation Services
                      </Button>
                    </Link>
                  </Grid>

                  <Grid size={{ xs: 12, md: 5 }}>
                    <Box
                      sx={{
                        bgcolor: "rgba(0, 0, 0, 0.2)",
                        p: { xs: 2, sm: 2.4, md: 2.6 },
                        borderRadius: "16px",
                        border: "1px solid rgba(216, 229, 213, 0.15)",
                        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
                        display: "flex",
                        flexDirection: "column",
                        gap: 1.1,
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: { xs: "0.74rem", md: "0.78rem" },
                          fontWeight: 700,
                          color: "#D8E5D5",
                          letterSpacing: "0.02em",
                          textTransform: "uppercase",
                          fontFamily: "monospace",
                        }}
                      >
                        How Automation Helps:
                      </Typography>
                      {automationService.bullets.map((b, bIdx) => (
                        <Box key={bIdx} sx={{ display: "flex", alignItems: "center", gap: 1.1 }}>
                          <Box
                            sx={{
                              width: 17,
                              height: 17,
                              borderRadius: "50%",
                              bgcolor: "rgba(216, 229, 213, 0.15)",
                              color: "#D8E5D5",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "0.68rem",
                              fontWeight: 800,
                              flexShrink: 0,
                            }}
                          >
                            ✓
                          </Box>
                          <Typography
                            sx={{
                              fontSize: { xs: "0.79rem", md: "0.82rem" },
                              color: "rgba(255, 255, 255, 0.9)",
                              fontWeight: 500,
                              lineHeight: 1.45,
                            }}
                          >
                            {b}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Grid>
                </Grid>
              </ServiceSpotlightCard>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
