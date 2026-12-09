"use client";
import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import { motion } from "framer-motion";

const valuePropositions = [
  {
    num: "01",
    title: "Business-First Approach",
    desc: "We understand your business goals and requirements before recommending solutions.",
    icon: (
      <BusinessCenterOutlinedIcon
        sx={{ fontSize: { xs: 19, md: 24 }, color: "#3D765D" }}
      />
    ),
  },
  {
    num: "02",
    title: "Clear Communication",
    desc: "Stay informed throughout the project with transparent discussions and regular updates.",
    icon: (
      <ForumOutlinedIcon
        sx={{ fontSize: { xs: 19, md: 24 }, color: "#3D765D" }}
      />
    ),
  },
  {
    num: "03",
    title: "Practical Solutions",
    desc: "We focus on solutions that address real business needs rather than unnecessary complexity.",
    icon: (
      <TuneOutlinedIcon
        sx={{ fontSize: { xs: 19, md: 24 }, color: "#3D765D" }}
      />
    ),
  },
  {
    num: "04",
    title: "Ownership & Transparency",
    desc: "You maintain control over your project, assets, and essential account access.",
    icon: (
      <VerifiedUserOutlinedIcon
        sx={{ fontSize: { xs: 19, md: 24 }, color: "#3D765D" }}
      />
    ),
  },
];

export default function HomeWhyWorkWithUs() {
  return (
    <Box
      component="section"
      id="why-work-with-us"
      sx={{
        py: { xs: 7, md: 14 },
        bgcolor: "#F7F7F2",
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid rgba(24, 61, 53, 0.06)",
      }}
    >
      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <Box
            sx={{
              maxWidth: { xs: "100%", sm: 760, md: 820 },
              textAlign: "left",
              mb: { xs: 3.5, md: 7 },
            }}
          >
            {/* Small Label Pill */}
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1.2,
                px: 2.2,
                py: 0.6,
                borderRadius: "9999px",
                bgcolor: "rgba(61, 118, 93, 0.08)",
                border: "1px solid rgba(61, 118, 93, 0.22)",
                mb: 2.5,
              }}
            >
              <Box
                component={motion.div}
                animate={{ scale: [1, 1.35, 1] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  bgcolor: "#4D8F72",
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
                WHY AETIBAR
              </Typography>
            </Box>

            {/* Main Heading */}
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
              Why Work{" "}
              <Box
                component="span"
                sx={{
                  fontStyle: "italic",
                  color: "#3D765D",
                }}
              >
                With Us?
              </Box>
            </Typography>

            {/* Supporting Description */}
            <Typography
              sx={{
                fontSize: { xs: "1rem", sm: "1.05rem", md: "1.125rem" },
                lineHeight: 1.7,
                color: "#52525B",
                fontWeight: 400,
                maxWidth: { xs: "100%", md: 720 },
              }}
            >
              We believe good digital solutions start with understanding your business. Our focus is on practical execution, clear communication, and solutions built around your actual requirements.
            </Typography>
          </Box>
        </motion.div>

        {/* 2x2 Value Propositions Grid */}
        <Grid container spacing={{ xs: 1.6, sm: 2.5, md: 3.5 }}>
          {valuePropositions.map((item, idx) => (
            <Grid size={{ xs: 12, md: 6 }} key={item.num}>
              <motion.div
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -5 }}
                style={{ height: "100%" }}
              >
                <Box
                  sx={{
                    bgcolor: "#FFFFFF",
                    p: { xs: 2, sm: 3, md: 4 },
                    borderRadius: { xs: "14px", md: "22px" },
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 2px 12px rgba(24, 61, 53, 0.04)",
                    transition: "box-shadow 0.3s ease, background-color 0.3s ease",
                    "&:hover": {
                      boxShadow: "0 18px 38px -12px rgba(61, 118, 93, 0.14)",
                    },
                    "&:hover .why-icon-box": {
                      transform: "scale(1.06)",
                      bgcolor: "rgba(61, 118, 93, 0.14)",
                    },
                    "&:hover .why-accent-bar": {
                      width: "52px",
                      bgcolor: "#3D765D",
                    },
                  }}
                >
                  <Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: { xs: 1.4, md: 2.5 },
                      }}
                    >
                      <Box
                        className="why-icon-box"
                        sx={{
                          width: { xs: 36, md: 46 },
                          height: { xs: 36, md: 46 },
                          borderRadius: { xs: "10px", md: "12px" },
                          bgcolor: "rgba(61, 118, 93, 0.09)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "transform 0.28s ease, background-color 0.28s ease",
                        }}
                      >
                        {item.icon}
                      </Box>

                      <Typography
                        sx={{
                          fontFamily: "monospace",
                          fontSize: { xs: "0.78rem", md: "0.95rem" },
                          fontWeight: 700,
                          color: "#3D765D",
                          letterSpacing: "0.04em",
                          bgcolor: "rgba(216, 229, 213, 0.45)",
                          px: { xs: 1, md: 1.4 },
                          py: { xs: 0.3, md: 0.45 },
                          borderRadius: "8px",
                        }}
                      >
                        {item.num}
                      </Typography>
                    </Box>

                    <Typography
                      variant="h3"
                      sx={{
                        fontFamily: '"DM Serif Display", serif',
                        fontSize: { xs: "1.1rem", sm: "1.3rem", md: "1.45rem" },
                        fontWeight: 400,
                        color: "#183D35",
                        mb: { xs: 0.65, md: 1.2 },
                        lineHeight: 1.3,
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: { xs: "0.86rem", sm: "0.95rem", md: "1rem" },
                        lineHeight: { xs: 1.52, md: 1.65 },
                        color: "#52525B",
                        fontWeight: 400,
                      }}
                    >
                      {item.desc}
                    </Typography>
                  </Box>

                  <Box
                    className="why-accent-bar"
                    sx={{
                      width: "28px",
                      height: "3px",
                      borderRadius: "9999px",
                      bgcolor: "#D8E5D5",
                      mt: { xs: 1.8, md: 3 },
                      transition: "width 0.32s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.32s ease",
                    }}
                  />
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
