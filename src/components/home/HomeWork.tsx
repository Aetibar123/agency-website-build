"use client";
import React, { useMemo, useState } from "react";
import { Box, Container, Grid, Typography, Button } from "@mui/material";
import Link from "next/link";
import Image from "next/image";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import SmartphoneRoundedIcon from "@mui/icons-material/SmartphoneRounded";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AdsClickOutlinedIcon from "@mui/icons-material/AdsClickOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import { motion } from "framer-motion";
import {
  homeFeaturedWork,
  type HomeFeaturedWorkItem,
} from "../../data/homeWorkData";

const workFilterTabs = [
  { id: "all", label: "All Work" },
  { id: "websites", label: "Websites" },
  { id: "apps", label: "Mobile Apps" },
  { id: "growth", label: "SEO & Ads" },
  { id: "social-ai", label: "Social & AI" },
] as const;

type WorkFilterId = (typeof workFilterTabs)[number]["id"];

function matchesWorkFilter(
  project: HomeFeaturedWorkItem,
  filter: WorkFilterId
): boolean {
  if (filter === "all") return true;
  if (filter === "websites") return project.category === "Websites & E-commerce";
  if (filter === "apps") return project.category === "Mobile Apps";
  if (filter === "growth") return project.category === "SEO" || project.category === "Paid Advertising";
  if (filter === "social-ai") {
    return project.category === "Social Media Marketing" || project.category === "AI Automation";
  }
  return true;
}

function getCardServiceBadge(project: HomeFeaturedWorkItem) {
  if (project.slug === "premium-collections-ecommerce-website") {
    return {
      label: "E-Commerce",
      icon: <StorefrontOutlinedIcon sx={{ fontSize: 13, color: "#7DD3A8" }} />,
      highlight: false,
    };
  }
  switch (project.category) {
    case "Mobile Apps":
      return {
        label: "Mobile App",
        icon: <SmartphoneRoundedIcon sx={{ fontSize: 13, color: "#D8E5D5" }} />,
        highlight: true,
      };
    case "SEO":
      return {
        label: "SEO",
        icon: <SearchRoundedIcon sx={{ fontSize: 13, color: "#7DD3A8" }} />,
        highlight: false,
      };
    case "Paid Advertising":
      return {
        label: "Paid Ads",
        icon: <AdsClickOutlinedIcon sx={{ fontSize: 13, color: "#7DD3A8" }} />,
        highlight: false,
      };
    case "Social Media Marketing":
      return {
        label: "Social Media",
        icon: <ShareOutlinedIcon sx={{ fontSize: 13, color: "#7DD3A8" }} />,
        highlight: false,
      };
    case "AI Automation":
      return {
        label: "AI Automation",
        icon: <SmartToyOutlinedIcon sx={{ fontSize: 13, color: "#7DD3A8" }} />,
        highlight: false,
      };
    default:
      return {
        label: "Website",
        icon: <LanguageRoundedIcon sx={{ fontSize: 13, color: "#7DD3A8" }} />,
        highlight: false,
      };
  }
}

export default function HomeWork() {
  const [activeFilter, setActiveFilter] = useState<WorkFilterId>("all");

  const visibleProjects = useMemo(
    () =>
      homeFeaturedWork.filter((project) =>
        matchesWorkFilter(project, activeFilter)
      ),
    [activeFilter]
  );

  return (
    <Box
      component="section"
      id="work"
      sx={{
        py: { xs: 12, md: 16 },
        bgcolor: "#F7F7F2",
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid rgba(24, 61, 53, 0.06)",
      }}
    >
      {/* Background Decorative Ambient Warm Glow */}
      <Box
        sx={{
          position: "absolute",
          top: "10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 850,
          height: 480,
          background: "radial-gradient(circle, rgba(61, 118, 93, 0.05) 0%, rgba(250, 248, 245, 0) 70%)",
          filter: "blur(70px)",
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
          <Box sx={{ maxWidth: { xs: "100%", sm: 800, md: 880 }, mx: "auto", textAlign: "center", mb: { xs: 6, md: 7.5 } }}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1.2,
                px: 2.2,
                py: 0.6,
                borderRadius: "9999px",
                bgcolor: "rgba(61, 118, 93, 0.08)",
                border: "1px solid rgba(61, 118, 93, 0.25)",
                boxShadow: "0 2px 10px rgba(61, 118, 93, 0.08)",
                backdropFilter: "blur(12px)",
                mb: 2.5,
              }}
            >
              <Box
                component={motion.div}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: "#4D8F72", boxShadow: "0 0 10px #4D8F72" }}
              />
              <Typography
                sx={{
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  color: "#3D765D",
                  textTransform: "uppercase",
                }}
              >
                Our WORK &bull; DIGITAL SOLUTIONS
              </Typography>
            </Box>

            <Typography
              variant="h2"
              sx={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: { xs: "1.9rem", sm: "2.35rem", md: "2.8rem", lg: "3.2rem" },
                fontWeight: 400,
                color: "#183D35",
                lineHeight: { xs: 1.2, md: 1.15 },
                letterSpacing: "-0.025em",
                textWrap: "balance",
                mb: 2.2,
              }}
            >
              See How We Turn Business Needs {" "}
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
                Into Digital Solutions.
              </Box>
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1rem", sm: "1.05rem", md: "1.125rem" },
                lineHeight: 1.7,
                color: "#52525B",
                maxWidth: { xs: "100%", md: 740, lg: 780 },
                mx: "auto",
                fontWeight: 400,
              }}
            >
             Explore how we approach website development, improve search visibility, create engaging social media campaigns, run paid advertising, and build AI-powered automation for business needs.
            </Typography>

            {/* Interactive Discipline Filter Pills */}
            <Box
              sx={{
                display: "inline-flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 0.75,
                mt: 3.5,
                p: 0.75,
                borderRadius: "9999px",
                bgcolor: "#FFFFFF",
                border: "1px solid rgba(24, 61, 53, 0.1)",
                boxShadow: "0 4px 16px rgba(24, 61, 53, 0.04)",
              }}
            >
              {workFilterTabs.map((tab) => {
                const isSelected = activeFilter === tab.id;
                return (
                  <Box
                    key={tab.id}
                    component="button"
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    sx={{
                      position: "relative",
                      border: "none",
                      background: "transparent",
                      px: { xs: 1.5, sm: 2.1 },
                      py: 0.8,
                      borderRadius: "9999px",
                      cursor: "pointer",
                      fontSize: { xs: "0.75rem", sm: "0.82rem" },
                      fontWeight: 600,
                      color: isSelected ? "#FFFFFF" : "#52525B",
                      transition: "color 0.22s ease",
                      zIndex: 1,
                      "&:hover": {
                        color: isSelected ? "#FFFFFF" : "#183D35",
                      },
                    }}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="home-work-filter-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: "9999px",
                          backgroundColor: "#183D35",
                          zIndex: -1,
                        }}
                      />
                    )}
                    {tab.label}
                  </Box>
                );
              })}
            </Box>
          </Box>
        </motion.div>

        <Grid container spacing={2.5} sx={{ justifyContent: "center" }}>
          {visibleProjects.map((project, idx) => {
            const badgeMeta = getCardServiceBadge(project);

            return (
              <Grid
                size={{
                  xs: 12,
                  sm: 6,
                  lg:
                    visibleProjects.length <= 2
                      ? 6
                      : visibleProjects.length === 4 || visibleProjects.length === 8
                        ? 3
                        : 4,
                }}
                key={project.slug}
                sx={{
                  display: {
                    xs: activeFilter === "all" && idx >= 4 ? "none" : "block",
                    sm: "block",
                  },
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 45, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -7 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.65, delay: (idx % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  style={{ height: "100%" }}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    style={{ textDecoration: "none", display: "block", height: "100%" }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        bgcolor: "#183D35",
                        borderRadius: "20px",
                        border: "1px solid rgba(24, 61, 53, 0.14)",
                        overflow: "hidden",
                        width: "100%",
                        maxWidth: { xs: 310, sm: "100%" },
                        mx: "auto",
                        aspectRatio: "4 / 5",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        boxShadow: "0 8px 24px rgba(24, 61, 53, 0.08)",
                        transition: "box-shadow 0.35s ease, border-color 0.35s ease",
                        "@keyframes cardImgShimmer": {
                          "0%": { backgroundPosition: "-200% 0" },
                          "100%": { backgroundPosition: "200% 0" },
                        },
                        "&:hover": {
                          boxShadow: "0 24px 48px -12px rgba(24, 61, 53, 0.38)",
                          borderColor: "rgba(125, 211, 168, 0.55)",
                          "& .card-bg-image": {
                            transform: "scale(1.07)",
                          },
                          "& .card-arrow-btn": {
                            bgcolor: "#FFFFFF",
                            color: "#183D35",
                            transform: "translate(2px, -2px) scale(1.08)",
                          },
                        },
                      }}
                    >
                      {/* Full-Card Background Image with Loading Shimmer */}
                      <Box
                        className="card-bg-image"
                        sx={{
                          position: "absolute",
                          inset: 0,
                          transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                          backgroundImage:
                            "linear-gradient(90deg, #183D35 25%, #235449 50%, #183D35 75%)",
                          backgroundSize: "200% 100%",
                          animation: "cardImgShimmer 1.8s infinite linear",
                          zIndex: 0,
                        }}
                      >
                        <Image
                          src={project.homeImage || project.image}
                          alt={project.title}
                          fill
                          style={{ objectFit: "cover", objectPosition: "top center" }}
                          sizes="(max-width: 600px) 310px, (max-width: 1200px) 340px, 360px"
                        />
                      </Box>

                      {/* Smooth Feathered Blur + Dark Gradient Scrim at bottom */}
                      <Box
                        sx={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(180deg, rgba(14, 34, 29, 0.14) 0%, rgba(14, 34, 29, 0.0) 24%, rgba(14, 34, 29, 0.0) 40%, rgba(14, 34, 29, 0.74) 63%, rgba(14, 34, 29, 0.94) 100%)",
                          zIndex: 1,
                          pointerEvents: "none",
                        }}
                      />

                      {/* Subtle top-to-bottom soft backdrop blur band behind bottom copy only */}
                      <Box
                        sx={{
                          position: "absolute",
                          left: 0,
                          right: 0,
                          bottom: 0,
                          height: "48%",
                          backdropFilter: "blur(6px)",
                          WebkitBackdropFilter: "blur(6px)",
                          maskImage: "linear-gradient(180deg, transparent 0%, black 38%)",
                          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, black 38%)",
                          zIndex: 1,
                          pointerEvents: "none",
                        }}
                      />

                      {/* Top Row: Unified Premium Service Badge + Subtle Open Arrow */}
                      <Box
                        sx={{
                          position: "relative",
                          zIndex: 2,
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          p: 1.75,
                        }}
                      >
                        <Box
                          sx={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 0.75,
                            px: 1.3,
                            py: 0.55,
                            borderRadius: "9999px",
                            bgcolor: badgeMeta.highlight
                              ? "rgba(61, 118, 93, 0.92)"
                              : "rgba(15, 38, 33, 0.84)",
                            backdropFilter: "blur(12px)",
                            WebkitBackdropFilter: "blur(12px)",
                            border: badgeMeta.highlight
                              ? "1px solid rgba(216, 229, 213, 0.42)"
                              : "1px solid rgba(255, 255, 255, 0.2)",
                            boxShadow: "0 4px 14px rgba(0, 0, 0, 0.18)",
                          }}
                        >
                          {badgeMeta.icon}
                          <Typography
                            sx={{
                              color: "#FFFFFF",
                              fontSize: "0.66rem",
                              fontWeight: 700,
                              letterSpacing: "0.07em",
                              textTransform: "uppercase",
                              lineHeight: 1,
                            }}
                          >
                            {badgeMeta.label}
                          </Typography>
                          <Box
                            sx={{
                              width: 3,
                              height: 3,
                              borderRadius: "50%",
                              bgcolor: "rgba(255, 255, 255, 0.45)",
                            }}
                          />
                          <Typography
                            sx={{
                              color: "rgba(255, 255, 255, 0.78)",
                              fontSize: "0.62rem",
                              fontWeight: 600,
                              letterSpacing: "0.05em",
                              textTransform: "uppercase",
                              lineHeight: 1,
                            }}
                          >
                            Concept
                          </Typography>
                        </Box>

                        <Box
                          className="card-arrow-btn"
                          sx={{
                            width: 28,
                            height: 28,
                            borderRadius: "50%",
                            bgcolor: "rgba(15, 38, 33, 0.72)",
                            backdropFilter: "blur(10px)",
                            WebkitBackdropFilter: "blur(10px)",
                            border: "1px solid rgba(255, 255, 255, 0.22)",
                            color: "#FFFFFF",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            transition: "all 0.25s ease",
                          }}
                        >
                          <ArrowOutwardRoundedIcon sx={{ fontSize: 14 }} />
                        </Box>
                      </Box>

                      {/* Structured Bottom Content: Larger Title Above Hairline + 2-Line Description Below */}
                      <Box
                        sx={{
                          position: "relative",
                          zIndex: 2,
                          px: 2.25,
                          pb: 2.25,
                          pt: 1.5,
                        }}
                      >
                        <Typography
                          variant="h3"
                          sx={{
                            fontFamily: '"DM Serif Display", serif',
                            fontSize: { xs: "1.22rem", sm: "1.24rem", md: "1.58rem" },
                            fontWeight: 400,
                            letterSpacing: "-0.015em",
                            color: "#FFFFFF",
                            lineHeight: 1.2,
                            minHeight: "2.4em",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            mb: 1,
                            textShadow: "0 2px 12px rgba(0, 0, 0, 0.45)",
                            textWrap: "balance",
                          }}
                        >
                          {project.title}
                        </Typography>

                        <Box
                          sx={{
                            borderTop: "1px solid rgba(255, 255, 255, 0.22)",
                            pt: 1,
                          }}
                        >
                          <Typography
                            sx={{
                              fontSize: "0.82rem",
                              lineHeight: 1.48,
                              color: "rgba(255, 255, 255, 0.88)",
                              textShadow: "0 1px 8px rgba(0, 0, 0, 0.38)",
                              display: "-webkit-box",
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: "vertical",
                              overflow: "hidden",
                            }}
                          >
                            {project.summary}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Link>
                </motion.div>
              </Grid>
            );
          })}
      </Grid>

      {/* Centered Action Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Box sx={{ mt: { xs: 6, md: 8 }, textAlign: "center" }}>
          <Link href="/work" style={{ textDecoration: "none" }}>
            <Button
              variant="outlined"
              endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
              sx={{
                color: "#183D35",
                borderColor: "rgba(24, 61, 53, 0.2)",
                bgcolor: "#FFFFFF",
                px: 3.5,
                py: 1.3,
                fontWeight: 600,
                borderRadius: "9999px",
                textTransform: "none",
                fontSize: "0.95rem",
                "&:hover": {
                  borderColor: "#3D765D",
                  color: "#3D765D",
                  bgcolor: "rgba(61, 118, 93, 0.04)",
                },
              }}
            >
              View All Work &amp; Case Studies
            </Button>
          </Link>
        </Box>
      </motion.div>
      </Container>
    </Box>
  );
}
