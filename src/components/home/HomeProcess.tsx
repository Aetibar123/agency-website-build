"use client";
import React, { useEffect, useState } from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import TravelExploreOutlinedIcon from "@mui/icons-material/TravelExploreOutlined";
import ArchitectureOutlinedIcon from "@mui/icons-material/ArchitectureOutlined";
import TerminalOutlinedIcon from "@mui/icons-material/TerminalOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    tag: "Discovery",
    title: "Understand Your Business",
    desc: "We learn about your goals, customers, current setup, and core problem before recommending anything.",
    outcome: "Clear requirement fit",
    icon: <TravelExploreOutlinedIcon sx={{ fontSize: { xs: 19, md: 21 } }} />,
  },
  {
    num: "02",
    tag: "Blueprint",
    title: "Plan the Right Approach",
    desc: "We lock in the scope, deliverables, timeline, and pricing along with the practical tools that fit best.",
    outcome: "Fixed scope & timeline",
    icon: <ArchitectureOutlinedIcon sx={{ fontSize: { xs: 19, md: 21 } }} />,
  },
  {
    num: "03",
    tag: "Execution",
    title: "Build & Implement",
    desc: "We build your website, app, marketing campaigns, or workflows with regular check-ins at each stage.",
    outcome: "Visible stage progress",
    icon: <TerminalOutlinedIcon sx={{ fontSize: { xs: 19, md: 21 } }} />,
  },
  {
    num: "04",
    tag: "Verification",
    title: "Review & Refine",
    desc: "We test key flows, review the work with you, and apply the agreed refinements before going live.",
    outcome: "Tested & approved",
    icon: <FactCheckOutlinedIcon sx={{ fontSize: { xs: 19, md: 21 } }} />,
  },
  {
    num: "05",
    tag: "Handover",
    title: "Launch & Ongoing Support",
    desc: "We launch smoothly, hand over full account and asset access, and support your growth whenever needed.",
    outcome: "100% asset ownership",
    icon: <RocketLaunchOutlinedIcon sx={{ fontSize: { xs: 19, md: 21 } }} />,
  },
];

export default function HomeProcess() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);

  useEffect(() => {
    if (hasInteracted) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [hasInteracted]);

  const progressPercentage = (activeStep / (steps.length - 1)) * 100;

  return (
    <Box
      component="section"
      id="process"
      sx={{
        py: { xs: 8, md: 13 },
        bgcolor: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Decorative Ambient Warm Glow */}
      <Box
        sx={{
          position: "absolute",
          top: "15%",
          left: "5%",
          width: 600,
          height: 600,
          background:
            "radial-gradient(circle, rgba(61, 118, 93, 0.04) 0%, rgba(255, 255, 255, 0) 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Box
            sx={{
              maxWidth: { xs: "100%", sm: 800, md: 880 },
              mx: "auto",
              textAlign: "center",
              mb: { xs: 4.5, md: 6.5 },
            }}
          >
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
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  bgcolor: "#4D8F72",
                  boxShadow: "0 0 10px #4D8F72",
                }}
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
                HOW WE WORK TOGETHER &bull; TRANSPARENT STAGES
              </Typography>
            </Box>

            <Typography
              variant="h2"
              sx={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: {
                  xs: "1.9rem",
                  sm: "2.35rem",
                  md: "2.8rem",
                  lg: "3.2rem",
                },
                fontWeight: 400,
                color: "#183D35",
                lineHeight: { xs: 1.2, md: 1.15 },
                letterSpacing: "-0.025em",
                textWrap: "balance",
                mb: 2,
              }}
            >
              A Straightforward Process With{" "}
              <Box
                component="span"
                sx={{
                  display: "inline",
                  fontStyle: "italic",
                  background:
                    "linear-gradient(135deg, #3D765D 0%, #4D8F72 55%, #62A486 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Zero Surprises.
              </Box>
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "0.98rem", sm: "1.05rem", md: "1.125rem" },
                lineHeight: 1.7,
                color: "#52525B",
                fontWeight: 400,
                maxWidth: { xs: "100%", md: 740, lg: 780 },
                mx: "auto",
              }}
            >
              We keep projects simple and transparent, from understanding your
              business and planning the right approach to development, review,
              and launch.
            </Typography>
          </Box>
        </motion.div>

        {/* Connected 5-Stage Cards */}
        <Box sx={{ position: "relative" }}>
          {/* Desktop Stage Flow Connector Track with Animated Fill */}
          <Box
            sx={{
              display: { xs: "none", lg: "block" },
              position: "absolute",
              top: 44,
              left: "8%",
              right: "8%",
              height: "2px",
              bgcolor: "rgba(61, 118, 93, 0.16)",
              zIndex: 0,
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                height: "100%",
                width: `${progressPercentage}%`,
                bgcolor: "#3D765D",
                transition: "width 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          </Box>

          <Grid container spacing={{ xs: 1.8, sm: 2.4, md: 2.6 }} sx={{ position: "relative", zIndex: 1 }}>
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;

              return (
                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }} key={step.num}>
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{ y: -6 }}
                    style={{ height: "100%" }}
                  >
                    <Box
                      onMouseEnter={() => {
                        setHasInteracted(true);
                        setActiveStep(idx);
                      }}
                      onClick={() => {
                        setHasInteracted(true);
                        setActiveStep(idx);
                      }}
                      sx={{
                        bgcolor: isActive ? "#FFFFFF" : "#F7F7F2",
                        p: { xs: 2.2, sm: 2.6, md: 2.8 },
                        borderRadius: { xs: "16px", md: "22px" },
                        border: "1px solid",
                        borderColor: isActive
                          ? "#3D765D"
                          : "rgba(24, 61, 53, 0.1)",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        position: "relative",
                        overflow: "hidden",
                        cursor: "pointer",
                        boxShadow: isActive
                          ? "0 20px 40px -16px rgba(24, 61, 53, 0.18)"
                          : "0 4px 14px rgba(24, 61, 53, 0.03)",
                        transition:
                          "background-color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
                        "&:hover": {
                          bgcolor: "#FFFFFF",
                          borderColor: "#3D765D",
                          boxShadow: "0 20px 40px -16px rgba(24, 61, 53, 0.18)",
                          "& .process-icon-box": {
                            bgcolor: "#183D35",
                            color: "#FFFFFF",
                            transform: "scale(1.06)",
                          },
                          "& .process-watermark": {
                            color: "rgba(61, 118, 93, 0.14)",
                          },
                          "& .process-arrow": {
                            opacity: 1,
                            transform: "translateX(2px)",
                          },
                        },
                      }}
                    >
                      {/* Subtle Top Highlight Bar */}
                      <Box
                        sx={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          height: 3,
                          bgcolor: isActive ? "#3D765D" : "transparent",
                          transition: "background-color 0.3s ease",
                        }}
                      />

                      {/* Subtle Large Editorial Watermark Number */}
                      <Typography
                        className="process-watermark"
                        aria-hidden="true"
                        sx={{
                          position: "absolute",
                          top: 8,
                          right: 14,
                          fontFamily: '"DM Serif Display", serif',
                          fontSize: { xs: "2.8rem", md: "3.4rem" },
                          lineHeight: 1,
                          color: isActive
                            ? "rgba(61, 118, 93, 0.14)"
                            : "rgba(24, 61, 53, 0.06)",
                          pointerEvents: "none",
                          userSelect: "none",
                          transition: "color 0.3s ease",
                        }}
                      >
                        {step.num}
                      </Typography>

                      <Box sx={{ position: "relative", zIndex: 1 }}>
                        {/* Top Icon + Stage Tag */}
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.2,
                            mb: { xs: 1.5, md: 2 },
                          }}
                        >
                          <Box
                            className="process-icon-box"
                            sx={{
                              width: { xs: 38, md: 42 },
                              height: { xs: 38, md: 42 },
                              borderRadius: "12px",
                              bgcolor: isActive ? "#183D35" : "#D8E5D5",
                              color: isActive ? "#FFFFFF" : "#183D35",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                              transition:
                                "background-color 0.28s ease, color 0.28s ease, transform 0.28s ease",
                            }}
                          >
                            {step.icon}
                          </Box>

                          <Box>
                            <Typography
                              sx={{
                                fontFamily: "monospace",
                                fontSize: "0.68rem",
                                fontWeight: 700,
                                color: "#3D765D",
                                letterSpacing: "0.06em",
                                textTransform: "uppercase",
                                lineHeight: 1.1,
                              }}
                            >
                              Stage {step.num}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "0.74rem",
                                fontWeight: 600,
                                color: "#52525B",
                                lineHeight: 1.2,
                              }}
                            >
                              {step.tag}
                            </Typography>
                          </Box>
                        </Box>

                        <Typography
                          variant="h3"
                          sx={{
                            fontFamily: '"DM Serif Display", serif',
                            fontSize: { xs: "1.12rem", sm: "1.18rem", md: "1.22rem" },
                            fontWeight: 400,
                            letterSpacing: "-0.015em",
                            color: "#183D35",
                            mb: 0.9,
                            lineHeight: 1.28,
                            textWrap: "balance",
                          }}
                        >
                          {step.title}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: { xs: "0.84rem", md: "0.875rem" },
                            lineHeight: 1.6,
                            color: "#52525B",
                            mb: 2,
                          }}
                        >
                          {step.desc}
                        </Typography>
                      </Box>

                      {/* Bottom Outcome Pill + Segmented 5-Step Progress Indicator */}
                      <Box
                        sx={{
                          position: "relative",
                          zIndex: 1,
                          pt: 1.4,
                          borderTop: "1px solid rgba(24, 61, 53, 0.08)",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 1,
                            mb: 1.2,
                          }}
                        >
                          <Typography
                            sx={{
                              fontSize: "0.74rem",
                              fontWeight: 700,
                              color: "#183D35",
                            }}
                          >
                            {step.outcome}
                          </Typography>
                          {idx < steps.length - 1 && (
                            <ArrowForwardRoundedIcon
                              className="process-arrow"
                              sx={{
                                fontSize: 15,
                                color: "#3D765D",
                                opacity: isActive ? 1 : 0.45,
                                transition: "opacity 0.25s ease, transform 0.25s ease",
                              }}
                            />
                          )}
                        </Box>

                        {/* 5-Segment Stage Progress Track */}
                        <Box sx={{ display: "flex", gap: 0.5 }}>
                          {steps.map((_, dotIdx) => (
                            <Box
                              key={dotIdx}
                              sx={{
                                flex: 1,
                                height: 3.5,
                                borderRadius: "9999px",
                                bgcolor:
                                  dotIdx <= idx
                                    ? isActive
                                      ? "#183D35"
                                      : "#3D765D"
                                    : "rgba(24, 61, 53, 0.12)",
                                transition: "background-color 0.25s ease",
                              }}
                            />
                          ))}
                        </Box>
                      </Box>
                    </Box>
                  </motion.div>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
