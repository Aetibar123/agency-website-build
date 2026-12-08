"use client";
import React from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import OpenInNewOutlinedIcon from "@mui/icons-material/OpenInNewOutlined";
import { ProjectHoverCard } from "./ProjectMotion";

export interface ProjectDetailsSectionProps {
  title?: string;
  subtitle?: string;
  bgColor?: string;
  cardBgColor?: string;
  categoryTitle: string;
  categorySubtitle: string;
  categoryMeta?: string;
  techHeading?: string;
  technologies: string[];
  scopeHeading?: string;
  scopeItems: string[];
  demoHeading?: string;
  demoUrl: string;
  demoCtaLabel?: string;
}

/**
 * Elevated Bento-style specification grid for project case studies,
 * featuring icon badges, monospace indices, dark forest prototype CTA card,
 * and smooth hover animations across all cards and pills.
 */
export function ProjectDetailsSection({
  title = "Verified Prototype Specifications",
  subtitle,
  bgColor = "#F7F7F2",
  cardBgColor = "#FFFFFF",
  categoryTitle,
  categorySubtitle,
  categoryMeta,
  techHeading = "Verified Technology Stack",
  technologies,
  scopeHeading = "Implementation Scope",
  scopeItems,
  demoHeading = "Live Demo URL",
  demoUrl,
  demoCtaLabel = "Open Live Prototype",
}: ProjectDetailsSectionProps) {
  const cardSurfaceSx = {
    position: "relative",
    overflow: "hidden",
    p: { xs: 3, md: 3.5 },
    borderRadius: "22px",
    bgcolor: cardBgColor,
    height: "100%",
    border: "1px solid rgba(24, 61, 53, 0.1)",
    boxShadow: "0 12px 30px -18px rgba(24, 61, 53, 0.14)",
    transition:
      "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease, border-color 0.35s ease",
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "3px",
      background: "linear-gradient(90deg, #3D765D 0%, #62A486 100%)",
      transform: "scaleX(0)",
      transformOrigin: "left center",
      transition: "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)",
    },
    "&:hover": {
      borderColor: "rgba(61, 118, 93, 0.38)",
      boxShadow: "0 24px 48px -18px rgba(24, 61, 53, 0.22)",
      "&::before": {
        transform: "scaleX(1)",
      },
      "& .detail-card-icon": {
        bgcolor: "#183D35",
        color: "#FFFFFF",
        transform: "scale(1.08) rotate(-4deg)",
      },
      "& .detail-card-index": {
        color: "#183D35",
        bgcolor: "#D8E5D5",
      },
    },
  };

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 11 },
        bgcolor: bgColor,
        borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 2.5,
            mb: { xs: 4, md: 5 },
          }}
        >
          <Box sx={{ maxWidth: 740 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.2 }}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: "#3D765D",
                }}
              />
              <Typography
                sx={{
                  fontSize: "0.78rem",
                  fontWeight: 700,
                  color: "#3D765D",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Project Details
              </Typography>
            </Box>
            <Typography
              variant="h2"
              sx={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: { xs: "1.85rem", sm: "2.3rem", md: "2.55rem" },
                fontWeight: 400,
                color: "#183D35",
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
              }}
            >
              {title}
            </Typography>
            {subtitle && (
              <Typography
                sx={{
                  mt: 1.5,
                  fontSize: "0.96rem",
                  color: "#52525B",
                  lineHeight: 1.7,
                }}
              >
                {subtitle}
              </Typography>
            )}
          </Box>

          <Chip
            label="Architecture & Concept Specs"
            size="small"
            sx={{
              bgcolor: cardBgColor === "#FFFFFF" ? "#FFFFFF" : "#F7F7F2",
              color: "#183D35",
              fontWeight: 600,
              fontSize: "0.76rem",
              borderRadius: "9999px",
              px: 0.8,
              border: "1px solid rgba(24, 61, 53, 0.14)",
            }}
          />
        </Box>

        <Grid container spacing={3}>
          {/* 01: Category & Type */}
          <Grid size={{ xs: 12, md: 5 }}>
            <ProjectHoverCard delay={0.04}>
              <Box
                sx={{
                  ...cardSurfaceSx,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Box>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 2.5,
                    }}
                  >
                    <Box
                      className="detail-card-icon"
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: "12px",
                        bgcolor: "#EDF4EE",
                        color: "#183D35",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    >
                      <LayersOutlinedIcon sx={{ fontSize: 21 }} />
                    </Box>
                    <Typography
                      className="detail-card-index"
                      sx={{
                        fontFamily: "monospace",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: "#3D765D",
                        bgcolor: "#F4F7F4",
                        px: 1.2,
                        py: 0.4,
                        borderRadius: "9999px",
                        transition: "all 0.25s ease",
                      }}
                    >
                      01
                    </Typography>
                  </Box>

                  <Typography
                    sx={{
                      fontSize: "0.74rem",
                      fontWeight: 700,
                      color: "#3D765D",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      mb: 0.8,
                    }}
                  >
                    Category &amp; Type
                  </Typography>
                  <Typography
                    variant="h3"
                    sx={{
                      fontFamily: '"DM Serif Display", serif',
                      fontSize: { xs: "1.35rem", md: "1.5rem" },
                      fontWeight: 400,
                      color: "#183D35",
                      lineHeight: 1.25,
                      mb: 1,
                    }}
                  >
                    {categoryTitle}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.92rem",
                      color: "#52525B",
                      lineHeight: 1.65,
                    }}
                  >
                    {categorySubtitle}
                  </Typography>
                </Box>

                {categoryMeta && (
                  <Box
                    sx={{
                      mt: 2.5,
                      pt: 2,
                      borderTop: "1px dashed rgba(24, 61, 53, 0.14)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.76rem",
                        fontWeight: 600,
                        color: "#3D765D",
                      }}
                    >
                      {categoryMeta}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        color: "#71717A",
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                      }}
                    >
                      Showcase
                    </Typography>
                  </Box>
                )}
              </Box>
            </ProjectHoverCard>
          </Grid>

          {/* 02: Tech Stack */}
          <Grid size={{ xs: 12, md: 7 }}>
            <ProjectHoverCard delay={0.1}>
              <Box sx={cardSurfaceSx}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 2.5,
                  }}
                >
                  <Box
                    className="detail-card-icon"
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: "12px",
                      bgcolor: "#EDF4EE",
                      color: "#183D35",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <CodeOutlinedIcon sx={{ fontSize: 21 }} />
                  </Box>
                  <Typography
                    className="detail-card-index"
                    sx={{
                      fontFamily: "monospace",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      color: "#3D765D",
                      bgcolor: "#F4F7F4",
                      px: 1.2,
                      py: 0.4,
                      borderRadius: "9999px",
                      transition: "all 0.25s ease",
                    }}
                  >
                    02
                  </Typography>
                </Box>

                <Typography
                  sx={{
                    fontSize: "0.74rem",
                    fontWeight: 700,
                    color: "#3D765D",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    mb: 0.8,
                  }}
                >
                  {techHeading}
                </Typography>
                <Typography
                  variant="h3"
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: { xs: "1.35rem", md: "1.5rem" },
                    fontWeight: 400,
                    color: "#183D35",
                    lineHeight: 1.25,
                    mb: 2.2,
                  }}
                >
                  Core Tools &amp; Architecture
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {technologies.map((tech) => (
                    <Chip
                      key={tech}
                      label={tech}
                      sx={{
                        bgcolor: cardBgColor === "#FFFFFF" ? "#F7F7F2" : "#FFFFFF",
                        color: "#183D35",
                        fontWeight: 600,
                        fontSize: "0.8rem",
                        px: 0.6,
                        py: 0.4,
                        height: "auto",
                        borderRadius: "9999px",
                        border: "1px solid rgba(24, 61, 53, 0.12)",
                        transition:
                          "transform 0.22s ease, background-color 0.22s ease, border-color 0.22s ease",
                        "&:hover": {
                          bgcolor: "#D8E5D5",
                          borderColor: "#3D765D",
                          transform: "translateY(-2px)",
                        },
                      }}
                    />
                  ))}
                </Box>
              </Box>
            </ProjectHoverCard>
          </Grid>

          {/* 03: Implementation Scope */}
          <Grid size={{ xs: 12, md: 7 }}>
            <ProjectHoverCard delay={0.14}>
              <Box sx={cardSurfaceSx}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 2.5,
                  }}
                >
                  <Box
                    className="detail-card-icon"
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: "12px",
                      bgcolor: "#EDF4EE",
                      color: "#183D35",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <CheckCircleOutlineRoundedIcon sx={{ fontSize: 21 }} />
                  </Box>
                  <Typography
                    className="detail-card-index"
                    sx={{
                      fontFamily: "monospace",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      color: "#3D765D",
                      bgcolor: "#F4F7F4",
                      px: 1.2,
                      py: 0.4,
                      borderRadius: "9999px",
                      transition: "all 0.25s ease",
                    }}
                  >
                    03
                  </Typography>
                </Box>

                <Typography
                  sx={{
                    fontSize: "0.74rem",
                    fontWeight: 700,
                    color: "#3D765D",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    mb: 0.8,
                  }}
                >
                  {scopeHeading}
                </Typography>
                <Typography
                  variant="h3"
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: { xs: "1.35rem", md: "1.5rem" },
                    fontWeight: 400,
                    color: "#183D35",
                    lineHeight: 1.25,
                    mb: 2.2,
                  }}
                >
                  Verified Pages &amp; Functional Deliverables
                </Typography>

                <Stack spacing={1.2}>
                  {scopeItems.map((item) => (
                    <Box
                      key={item}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.3,
                        p: 1.4,
                        borderRadius: "14px",
                        bgcolor: cardBgColor === "#FFFFFF" ? "#F7F7F2" : "#FFFFFF",
                        border: "1px solid rgba(24, 61, 53, 0.08)",
                        transition:
                          "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, background-color 0.25s ease",
                        "&:hover": {
                          transform: "translateX(5px)",
                          borderColor: "rgba(61, 118, 93, 0.35)",
                          bgcolor: "#EDF4EE",
                        },
                      }}
                    >
                      <CheckCircleOutlineRoundedIcon
                        sx={{
                          fontSize: 18,
                          color: "#3D765D",
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        sx={{
                          fontSize: "0.9rem",
                          fontWeight: 500,
                          color: "#183D35",
                          lineHeight: 1.5,
                        }}
                      >
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </ProjectHoverCard>
          </Grid>

          {/* 04: Interactive Prototype Card */}
          <Grid size={{ xs: 12, md: 5 }}>
            <ProjectHoverCard delay={0.18}>
              <Box
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  p: { xs: 3, md: 3.5 },
                  borderRadius: "22px",
                  bgcolor: "#183D35",
                  color: "#FFFFFF",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  border: "1px solid rgba(216, 229, 213, 0.16)",
                  boxShadow: "0 18px 40px -18px rgba(24, 61, 53, 0.45)",
                  backgroundImage:
                    "radial-gradient(circle at top right, rgba(98, 164, 134, 0.24) 0%, rgba(24, 61, 53, 0) 60%)",
                  transition:
                    "box-shadow 0.35s ease, border-color 0.35s ease",
                  "&:hover": {
                    borderColor: "rgba(216, 229, 213, 0.45)",
                    boxShadow: "0 26px 54px -18px rgba(24, 61, 53, 0.58)",
                    "& .demo-card-icon": {
                      bgcolor: "#D8E5D5",
                      color: "#183D35",
                      transform: "scale(1.08) rotate(6deg)",
                    },
                    "& .demo-launch-icon": {
                      transform: "translate(2px, -2px)",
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
                      mb: 2.5,
                    }}
                  >
                    <Box
                      className="demo-card-icon"
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: "12px",
                        bgcolor: "rgba(255, 255, 255, 0.12)",
                        color: "#D8E5D5",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    >
                      <PublicOutlinedIcon sx={{ fontSize: 21 }} />
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: "monospace",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: "#D8E5D5",
                        bgcolor: "rgba(255, 255, 255, 0.1)",
                        px: 1.2,
                        py: 0.4,
                        borderRadius: "9999px",
                      }}
                    >
                      04
                    </Typography>
                  </Box>

                  <Typography
                    sx={{
                      fontSize: "0.74rem",
                      fontWeight: 700,
                      color: "#A7C8B5",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      mb: 0.8,
                    }}
                  >
                    {demoHeading}
                  </Typography>
                  <Typography
                    variant="h3"
                    sx={{
                      fontFamily: '"DM Serif Display", serif',
                      fontSize: { xs: "1.35rem", md: "1.5rem" },
                      fontWeight: 400,
                      color: "#FFFFFF",
                      lineHeight: 1.25,
                      mb: 2,
                    }}
                  >
                    Interactive Concept Build
                  </Typography>

                  <Box
                    sx={{
                      px: 1.6,
                      py: 1.1,
                      borderRadius: "12px",
                      bgcolor: "rgba(255, 255, 255, 0.08)",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                      mb: 3,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "monospace",
                        fontSize: "0.8rem",
                        color: "#E4EFE7",
                        wordBreak: "break-all",
                      }}
                    >
                      {demoUrl}
                    </Typography>
                  </Box>
                </Box>

                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none", width: "100%" }}
                >
                  <Button
                    variant="contained"
                    fullWidth
                    endIcon={
                      <OpenInNewOutlinedIcon
                        className="demo-launch-icon"
                        sx={{
                          fontSize: 16,
                          transition: "transform 0.25s ease",
                        }}
                      />
                    }
                    sx={{
                      bgcolor: "#D8E5D5",
                      color: "#183D35",
                      borderRadius: "9999px",
                      py: 1.25,
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      boxShadow: "none",
                      transition: "all 0.25s ease",
                      "&:hover": {
                        bgcolor: "#FFFFFF",
                        transform: "translateY(-2px)",
                        boxShadow: "0 10px 24px rgba(0,0,0,0.2)",
                      },
                    }}
                  >
                    {demoCtaLabel}
                  </Button>
                </a>
              </Box>
            </ProjectHoverCard>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
