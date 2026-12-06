"use client";
import React from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import PrecisionManufacturingOutlinedIcon from "@mui/icons-material/PrecisionManufacturingOutlined";
import { motion } from "framer-motion";

// Placeholder industry items — to be expanded with full industry case studies & flows later
const dummyIndustries = [
  {
    title: "Healthcare & Clinics",
    desc: "Placeholder copy for patient booking systems, local visibility, and automated appointment reminders.",
    icon: <LocalHospitalOutlinedIcon sx={{ fontSize: 24, color: "#3D765D" }} />,
  },
  {
    title: "Real Estate & Hospitality",
    desc: "Placeholder copy for property showcases, enquiry capture, and targeted regional ad campaigns.",
    icon: <ApartmentOutlinedIcon sx={{ fontSize: 24, color: "#3D765D" }} />,
  },
  {
    title: "Retail & E-Commerce",
    desc: "Placeholder copy for online storefronts, product discovery, and repeat customer retention.",
    icon: <StorefrontOutlinedIcon sx={{ fontSize: 24, color: "#3D765D" }} />,
  },
  {
    title: "Professional Services",
    desc: "Placeholder copy for high-trust service websites, SEO authority, and streamlined client onboarding.",
    icon: <WorkOutlineOutlinedIcon sx={{ fontSize: 24, color: "#3D765D" }} />,
  },
  {
    title: "Education & Coaching",
    desc: "Placeholder copy for course portals, student lead generation, and automated enquiry follow-ups.",
    icon: <SchoolOutlinedIcon sx={{ fontSize: 24, color: "#3D765D" }} />,
  },
  {
    title: "Manufacturing & B2B",
    desc: "Placeholder copy for B2B product catalogs, distributor portals, and operational workflow automation.",
    icon: <PrecisionManufacturingOutlinedIcon sx={{ fontSize: 24, color: "#3D765D" }} />,
  },
];

export default function HomeIndustrySolutions() {
  return (
    <Box
      component="section"
      id="industry-solutions"
      sx={{
        py: { xs: 10, md: 14 },
        bgcolor: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid rgba(24, 61, 53, 0.06)",
      }}
    >
      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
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
              mb: { xs: 5, md: 7 },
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
                SOLUTIONS FOR INDUSTRIES &bull; DRAFT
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
              Solutions for{" "}
              <Box
                component="span"
                sx={{
                  fontStyle: "italic",
                  color: "#3D765D",
                }}
              >
                Industries
              </Box>
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1rem", sm: "1.05rem", md: "1.125rem" },
                lineHeight: 1.7,
                color: "#52525B",
                fontWeight: 400,
                maxWidth: { xs: "100%", md: 720 },
              }}
            >
              Placeholder section showcasing industry-specific digital, marketing, and automation solutions. Detailed sector workflows and examples will be added here.
            </Typography>
          </Box>
        </motion.div>

        <Grid container spacing={{ xs: 2.5, md: 3.5 }}>
          {dummyIndustries.map((item, idx) => (
            <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={item.title}>
              <motion.div
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: (idx % 3) * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                style={{ height: "100%" }}
              >
                <Box
                  sx={{
                    bgcolor: "#F7F7F2",
                    p: { xs: 3, sm: 3.5 },
                    borderRadius: { xs: "18px", md: "22px" },
                    border: "1px dashed rgba(24, 61, 53, 0.16)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    transition: "box-shadow 0.3s ease, border-color 0.3s ease",
                    "&:hover": {
                      borderColor: "rgba(61, 118, 93, 0.45)",
                      boxShadow: "0 16px 34px -12px rgba(61, 118, 93, 0.12)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: "12px",
                      bgcolor: "rgba(61, 118, 93, 0.1)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 2.2,
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Typography
                    variant="h3"
                    sx={{
                      fontFamily: '"DM Serif Display", serif',
                      fontSize: { xs: "1.25rem", sm: "1.35rem" },
                      fontWeight: 400,
                      color: "#183D35",
                      mb: 1,
                      lineHeight: 1.3,
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "0.95rem",
                      lineHeight: 1.65,
                      color: "#52525B",
                      fontWeight: 400,
                    }}
                  >
                    {item.desc}
                  </Typography>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
