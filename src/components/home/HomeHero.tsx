"use client";
import React, { useEffect, useRef, useState } from "react";
import { Box, Container, Typography, Button, Grid } from "@mui/material";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Image from "next/image";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
const ThreeHeroCanvas = dynamic(() => import("./ThreeHeroCanvas"), {
  ssr: false,
  loading: () => null,
});


const heroMetrics = [
  {
    value: "Clear",
    title: "Clear Project Scope",
    desc: "We agree on the work, deliverables, timeline, and pricing before the project begins, so you know what to expect.",
    icon: <VerifiedOutlinedIcon sx={{ fontSize: { xs: 16, md: 20 }, color: "#3D765D" }} />,
  },

  {
    value: "6",
    title: "Services Under One Roof",
    desc: "From websites and mobile apps to SEO, social media, advertising, and AI automation, you can get the right digital support in one place.",
    icon: <CampaignOutlinedIcon sx={{ fontSize: { xs: 16, md: 20 }, color: "#3D765D" }} />,
  },

  {
    value: "Direct",
    title: "Direct Communication",
    desc: "Discuss your requirements, feedback, and progress directly with the people working on your project.",
    icon: <LockOutlinedIcon sx={{ fontSize: { xs: 16, md: 20 }, color: "#3D765D" }} />,
  },

  {
    value: "Practical",
    title: "Built Around Your Business",
    desc: "We recommend the tools and approach based on what your business actually needs, rather than adding technology for the sake of it.",
    icon: <SpeedOutlinedIcon sx={{ fontSize: { xs: 16, md: 20 }, color: "#3D765D" }} />,
  },
];



export default function HomeHero() {
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const [mountCanvas, setMountCanvas] = useState(false);

  useEffect(() => {
    // Skip heavy 528KB WebGL chunk on narrow mobile devices and defer until browser idle on desktop
    if (typeof window === "undefined" || window.innerWidth < 768) return;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (win.requestIdleCallback) {
      const id = win.requestIdleCallback(() => setMountCanvas(true), { timeout: 600 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setMountCanvas(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroSectionRef,
    offset: ["start start", "end start"],
  });
  const showcaseParallaxY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const showcaseScale = useTransform(scrollYProgress, [0, 1], [1, 0.975]);

  return (
    <Box
      ref={heroSectionRef}
      component="section"
      sx={{
        position: "relative",
        minHeight: { xs: "auto", md: "105vh" },
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        pt: { xs: 14, sm: 19, md: 22 },
        pb: { xs: 8, md: 16 },
        background:
          "radial-gradient(120% 75% at 50% 0%, rgba(61, 118, 93, 0.08) 0%, rgba(216, 229, 213, 0.03) 45%, #FFFFFF 85%)",
        overflow: "hidden",
        borderBottom: "1px solid rgba(24, 61, 53, 0.06)",
      }}
    >
      {/* Ambient subtle warm lighting */}
      <Box
        component={motion.div}
        animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        sx={{
          position: "absolute",
          top: "-10%",
          right: "-5%",
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(61, 118, 93, 0.14) 0%, transparent 70%)",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />
      <Box
        component={motion.div}
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.35, 0.2] }}
        transition={{ repeat: Infinity, duration: 9, ease: "easeInOut", delay: 1 }}
        sx={{
          position: "absolute",
          top: "15%",
          left: "-10%",
          width: "460px",
          height: "460px",
          background: "radial-gradient(circle, rgba(216, 229, 213, 0.12) 0%, transparent 70%)",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />

      {/* Three.js Flowing 3D Silk Wave Background (idle-deferred, desktop/tablet) */}
      {mountCanvas && <ThreeHeroCanvas />}

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
        <Grid container spacing={{ xs: 5, md: 5, lg: 7 }} sx={{ alignItems: "center" }}>
          {/* Left Column: Left-Aligned Hero Typographic Core with Smooth Stagger */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                maxWidth: { xs: "100%", md: 640 },
                textAlign: "left",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              {/* Status Pill */}
              <motion.div
                initial={{ opacity: 0, y: -24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              >
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1.5,
                    px: { xs: 1.8, sm: 2.2 },
                    py: { xs: 0.6, sm: 0.8 },
                    borderRadius: { xs: "16px", sm: "9999px" },
                    bgcolor: "rgba(61, 118, 93, 0.08)",
                    border: "1px solid rgba(61, 118, 93, 0.25)",
                    boxShadow: "0 2px 10px rgba(61, 118, 93, 0.08)",
                    backdropFilter: "blur(12px)",
                    maxWidth: "100%",
                    mb: { xs: 3, md: 3.5 },
                  }}
                >
                  <Box
                    component={motion.div}
                    animate={{ scale: [1, 1.35, 1] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: "#4D8F72",
                      boxShadow: "0 0 10px #4D8F72",
                      flexShrink: 0,
                      display: { xs: "none", sm: "block" },
                    }}
                  />
                  <Typography
                    sx={{
                      fontSize: { xs: "0.72rem", sm: "0.825rem" },
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      color: "#3D765D",
                      textTransform: "uppercase",
                      lineHeight: 1.35,
                      textAlign: "left",
                    }}
                  >
                    FULL-SERVICE DIGITAL AGENCY &bull; BRANDING &bull; MARKETING &bull; WEBSITES &bull; AI
                  </Typography>
                </Box>
              </motion.div>

              {/* Main Headline — Editorial Masked Reveal */}
              <Box sx={{ overflow: "hidden", mb: { xs: 2.5, md: 3 } }}>
                <motion.div
                  initial={{ opacity: 0, y: 42 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Typography
                    variant="h1"
                    sx={{
                      fontFamily: '"DM Serif Display", serif',
                      fontSize: { xs: "1.9rem", sm: "2.5rem", md: "2.75rem", lg: "3.25rem", xl: "4rem" },
                      fontWeight: 400,
                      color: "#183D35",
                      lineHeight: { xs: 1.2, sm: 1.15, md: 1.12 },
                      letterSpacing: "-0.025em",
                      textWrap: "balance",
                    }}
                  >
                    Websites, Marketing, Branding &amp; AI —{" "}
                    <Box
                      component="span"
                      sx={{
                        display: "inline",
                        fontStyle: "italic",
                        background: "linear-gradient(135deg, #3D765D 0%, #4D8F72 55%, #62A486 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      Built to Grow Your Business.
                    </Box>
                  </Typography>
                </motion.div>
              </Box>

              {/* Subtitle */}
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: "1.025rem", sm: "1.1rem", md: "1.125rem", lg: "1.175rem" },
                    lineHeight: 1.75,
                    color: "#52525B",
                    maxWidth: { xs: "100%", md: 580 },
                    mb: { xs: 4, md: 4.5 },
                    fontWeight: 400,
                  }}
                >
                  We help businesses grow through website and mobile app development, SEO, social media marketing, paid advertising, and AI automation to strengthen online visibility and generate more enquiries.
                </Typography>
              </motion.div>

              {/* High-Impact CTA Button Group */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "flex-start",
                    gap: 2,
                    alignItems: "center",
                    mb: 3.5,
                  }}
                >
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link href="/contact" style={{ textDecoration: "none" }}>
                      <Button
                        variant="contained"
                        endIcon={<ArrowForwardIcon sx={{ fontSize: 18 }} />}
                        sx={{
                          background: "linear-gradient(135deg, #3D765D 0%, #4D8F72 100%)",
                          color: "#FFFFFF",
                          px: { xs: 3.5, sm: 4.5 },
                          py: { xs: 1.4, sm: 1.6 },
                          fontSize: { xs: "0.95rem", sm: "1rem" },
                          fontWeight: 700,
                          borderRadius: "9999px",
                          boxShadow: "0 10px 25px -5px rgba(61, 118, 93, 0.38)",
                          transition: "all 0.25s ease",
                          "&:hover": {
                            background: "linear-gradient(135deg, #183D35 0%, #3D765D 100%)",
                            boxShadow: "0 15px 30px -5px rgba(61, 118, 93, 0.5)",
                          },
                        }}
                      >
                        Get a Free Consultation
                      </Button>
                    </Link>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link href="#services" style={{ textDecoration: "none" }}>
                      <Button
                        variant="outlined"
                        sx={{
                          color: "#183D35",
                          borderColor: "rgba(24, 61, 53, 0.2)",
                          bgcolor: "rgba(255, 255, 255, 0.8)",
                          backdropFilter: "blur(10px)",
                          px: { xs: 3.5, sm: 4 },
                          py: { xs: 1.4, sm: 1.55 },
                          fontSize: { xs: "0.95rem", sm: "1rem" },
                          fontWeight: 600,
                          borderRadius: "9999px",
                          boxShadow: "0 2px 8px rgba(24, 61, 53, 0.04)",
                          transition: "all 0.25s ease",
                          "&:hover": {
                            borderColor: "#3D765D",
                            bgcolor: "rgba(61, 118, 93, 0.04)",
                            color: "#3D765D",
                          },
                        }}
                      >
                        Explore Our Services
                      </Button>
                    </Link>
                  </motion.div>
                </Box>
              </motion.div>

              {/* Sub-CTA Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "flex-start",
                    alignItems: "center",
                    gap: { xs: 2, sm: 3 },
                  }}
                >
                  {[
                    "Comprehensive Digital Capabilities",
                    "Guaranteed Fixed Budgets",
                    "Complete Asset Sovereignty",
                  ].map((text, i) => (
                    <Box key={i} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <CheckCircleOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
                      <Typography sx={{ fontSize: "0.85rem", color: "#52525B", fontWeight: 500 }}>
                        {text}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </motion.div>
            </Box>
          </Grid>

          {/* Right Column: Showcase Image Frame with Subtle Scroll Parallax */}
          <Grid size={{ xs: 12, md: 6 }}>
            <motion.div
              style={{ y: showcaseParallaxY, scale: showcaseScale }}
            >
              <motion.div
                initial={{ opacity: 0, y: 45, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.05, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                }}
              >
                {/* Warm Ambient Glow behind frame */}
                <Box
                  sx={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "94%",
                    height: "85%",
                    background:
                      "radial-gradient(ellipse, rgba(61, 118, 93, 0.18) 0%, rgba(216, 229, 213, 0.08) 50%, transparent 75%)",
                    filter: "blur(60px)",
                    zIndex: 0,
                    pointerEvents: "none",
                  }}
                />

                {/* Stable Showcase Card with Smooth Hover Lift & Warm Glow */}
                <Box
                  sx={{
                    position: "relative",
                    zIndex: 1,
                    p: { xs: 1, sm: 1.5 },
                    bgcolor: "#FFFFFF",
                    borderRadius: { xs: "20px", sm: "26px", md: "32px" },
                    border: "1px solid rgba(216, 229, 213, 0.9)",
                    boxShadow: "0 25px 70px -15px rgba(24, 61, 53, 0.1), 0 0 0 1px rgba(24, 61, 53, 0.03)",
                    overflow: "hidden",
                    transition: "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 35px 85px -15px rgba(61, 118, 93, 0.22), 0 0 0 1px rgba(61, 118, 93, 0.25)",
                      borderColor: "rgba(61, 118, 93, 0.35)",
                    },
                  }}
                >
                  {/* Cinematic Image Viewport */}
                  <Box
                    sx={{
                      position: "relative",
                      width: "100%",
                      height: { xs: 300, sm: 410, md: 490, lg: 560 },
                      borderRadius: { xs: "16px", sm: "22px", md: "26px" },
                      overflow: "hidden",
                      bgcolor: "#D8E5D5",
                    }}
                  >
                    <Image
                      src="/images/home/aetibar-hero-showcase-branded.jpg"
                      alt="Aetibar Client Growth Dashboard showcasing Web & Apps, SEO & Ads, and AI Automation on a sunlit desk"
                      fill
                      priority
                      fetchPriority="high"
                      sizes="(max-width: 900px) 92vw, 46vw"
                      style={{
                        objectFit: "cover",
                        objectPosition: "center center",
                      }}
                    />

                    {/* Subtle Contrast Gradient */}
                    <Box
                      sx={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, rgba(24, 61, 53, 0.02) 0%, rgba(24, 61, 53, 0.16) 100%)",
                        pointerEvents: "none",
                      }}
                    />

                    {/* Floating Glassmorphic Pill 1 (Top Left) */}
                    <Box
                      component={motion.div}
                      animate={{ y: [0, -6, 0] }}
                      transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                      sx={{
                        position: "absolute",
                        top: { xs: 12, sm: 18, md: 20 },
                        left: { xs: 12, sm: 18, md: 20 },
                        right: { xs: 12, sm: "auto" },
                        maxWidth: { xs: "calc(100% - 24px)", sm: 360, md: 340, lg: 390 },
                        bgcolor: "rgba(255, 255, 255, 0.92)",
                        backdropFilter: "blur(14px)",
                        borderRadius: "16px",
                        px: { xs: 1.5, sm: 2.2 },
                        py: { xs: 1, sm: 1.3 },
                        border: "1px solid rgba(255, 255, 255, 0.8)",
                        boxShadow: "0 12px 30px rgba(0, 0, 0, 0.08)",
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                      }}
                    >
                      <Box
                        sx={{
                          width: 9,
                          height: 9,
                          borderRadius: "50%",
                          bgcolor: "#4D8F72",
                          boxShadow: "0 0 0 3px rgba(61, 118, 93, 0.25)",
                          flexShrink: 0,
                        }}
                      />
                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          sx={{
                            fontSize: { xs: "0.68rem", sm: "0.75rem" },
                            fontWeight: 700,
                            color: "#3D765D",
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                            lineHeight: 1.2,
                            fontFamily: "monospace",
                          }}
                        >
                          COMMERCIAL RESULTS
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: { xs: "0.78rem", sm: "0.85rem" },
                            fontWeight: 700,
                            color: "#183D35",
                            lineHeight: 1.3,
                          }}
                        >
                          Turning web visitors into verified customer inquiries
                        </Typography>
                      </Box>
                    </Box>

                    {/* Floating Glassmorphic Pill 2 (Bottom Right) */}
                    <Box
                      component={motion.div}
                      animate={{ y: [0, 6, 0] }}
                      transition={{ repeat: Infinity, duration: 5, delay: 0.6, ease: "easeInOut" }}
                      sx={{
                        position: "absolute",
                        bottom: { xs: 14, sm: 18, md: 20 },
                        right: { xs: 14, sm: 18, md: 20 },
                        maxWidth: { sm: 380, md: 360, lg: 420 },
                        bgcolor: "rgba(24, 61, 53, 0.88)",
                        backdropFilter: "blur(14px)",
                        borderRadius: "16px",
                        px: { xs: 1.8, sm: 2.2 },
                        py: { xs: 1.2, sm: 1.3 },
                        border: "1px solid rgba(255, 255, 255, 0.15)",
                        boxShadow: "0 12px 30px rgba(0, 0, 0, 0.25)",
                        display: { xs: "none", sm: "flex" },
                        alignItems: "center",
                        gap: 1.5,
                        color: "#FFFFFF",
                      }}
                    >
                      <AutoAwesomeOutlinedIcon sx={{ fontSize: 20, color: "#62A486", flexShrink: 0 }} />
                      <Box>
                        <Typography
                          sx={{
                            fontSize: "0.725rem",
                            fontWeight: 700,
                            color: "#62A486",
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                            fontFamily: "monospace",
                          }}
                        >
                          MULTI-DISCIPLINARY CRAFT
                        </Typography>
                        <Typography sx={{ fontSize: "0.825rem", fontWeight: 600 }}>
                          Design systems &bull; Web platforms &bull; Search media &bull; Automations
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Box>
              </motion.div>
            </motion.div>
          </Grid>
        </Grid>

        {/* 4-Item Executive Trust & Performance Strip with Staggered Cascading Reveal */}
        <Box sx={{ mt: { xs: 5, sm: 7, md: 11 } }}>
          <Grid container spacing={{ xs: 1.4, sm: 2, md: 2.5 }}>
            {heroMetrics.map((metric, idx) => (
              <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={idx}>
                <motion.div
                  initial={{ opacity: 0, y: 35 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.65 + idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  style={{ height: "100%" }}
                >
                  <Box
                    sx={{
                      p: { xs: 1.8, sm: 2.4, md: 2.8 },
                      borderRadius: { xs: "14px", md: "20px" },
                      bgcolor: "#FFFFFF",
                      border: "1px solid rgba(24, 61, 53, 0.08)",
                      boxShadow: "0 2px 8px rgba(24, 61, 53, 0.02)",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        borderColor: "rgba(61, 118, 93, 0.4)",
                        transform: "translateY(-3px)",
                        boxShadow: "0 18px 36px -12px rgba(61, 118, 93, 0.12)",
                      },
                    }}
                  >
                    <Box>
                      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: { xs: 0.9, md: 1.5 } }}>
                        <Typography
                          sx={{
                            fontSize: { xs: "1.25rem", sm: "1.5rem", md: "1.75rem" },
                            fontWeight: 800,
                            color: "#3D765D",
                            letterSpacing: "-0.03em",
                            fontFamily: "monospace",
                          }}
                        >
                          {metric.value}
                        </Typography>
                        <Box
                          sx={{
                            width: { xs: 28, md: 32 },
                            height: { xs: 28, md: 32 },
                            borderRadius: "8px",
                            bgcolor: "rgba(61, 118, 93, 0.08)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {metric.icon}
                        </Box>
                      </Box>
                      <Typography
                        sx={{
                          fontFamily: '"DM Serif Display", serif',
                          fontSize: { xs: "0.96rem", md: "1.05rem" },
                          fontWeight: 400,
                          color: "#183D35",
                          mb: { xs: 0.45, md: 0.8 },
                        }}
                      >
                        {metric.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: { xs: "0.78rem", md: "0.825rem" },
                          color: "#52525B",
                          lineHeight: { xs: 1.48, md: 1.6 },
                        }}
                      >
                        {metric.desc}
                      </Typography>
                    </Box>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
