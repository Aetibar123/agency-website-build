"use client";
import React, { useState } from "react";
import { Box, Container, Typography, Button } from "@mui/material";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { motion } from "framer-motion";

export default function HomeCtaSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("hello.aetibar@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 10, md: 15 },
        bgcolor: "#F7F7F2",
        position: "relative",
      }}
    >
      <Container maxWidth="xl">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <Box
            sx={{
              maxWidth: 1040,
              mx: "auto",
              textAlign: "center",
              border: "1px solid rgba(216, 229, 213, 0.18)",
              p: { xs: 3, sm: 6, md: 8.5 },
              background:
                "linear-gradient(145deg, #183D35 0%, #112D27 55%, #0B1F1B 100%)",
              borderRadius: { xs: "22px", md: "34px" },
              boxShadow: "0 30px 80px -20px rgba(24, 61, 53, 0.45)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Cohesive Emerald & Soft-Sage Ambient Glows */}
            <Box
              component={motion.div}
              animate={{ scale: [1, 1.2, 1], opacity: [0.28, 0.45, 0.28] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              sx={{
                position: "absolute",
                top: "-22%",
                right: "-10%",
                width: "440px",
                height: "440px",
                background:
                  "radial-gradient(circle, rgba(61, 118, 93, 0.38) 0%, transparent 70%)",
                filter: "blur(60px)",
                pointerEvents: "none",
              }}
            />
            <Box
              component={motion.div}
              animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
              transition={{
                repeat: Infinity,
                duration: 7,
                ease: "easeInOut",
                delay: 1,
              }}
              sx={{
                position: "absolute",
                bottom: "-22%",
                left: "-10%",
                width: "440px",
                height: "440px",
                background:
                  "radial-gradient(circle, rgba(216, 229, 213, 0.22) 0%, transparent 70%)",
                filter: "blur(60px)",
                pointerEvents: "none",
              }}
            />

            <Box sx={{ position: "relative", zIndex: 1 }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.12 }}
              >
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1.2,
                    px: 2.2,
                    py: 0.6,
                    borderRadius: "9999px",
                    bgcolor: "rgba(61, 118, 93, 0.22)",
                    border: "1px solid rgba(216, 229, 213, 0.38)",
                    mb: 3,
                  }}
                >
                  <Box
                    component={motion.div}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2,
                      ease: "easeInOut",
                    }}
                    sx={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      bgcolor: "#D8E5D5",
                      boxShadow: "0 0 10px #D8E5D5",
                    }}
                  />
                  <Typography
                    sx={{
                      fontSize: "0.78rem",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "#D8E5D5",
                      fontWeight: 700,
                    }}
                  >
                    LET&apos;S GROW YOUR BUSINESS &bull; FREE CONSULTATION
                  </Typography>
                </Box>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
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
                    color: "#FFFFFF",
                    lineHeight: { xs: 1.2, md: 1.15 },
                    letterSpacing: "-0.025em",
                    maxWidth: { xs: "100%", sm: 800, md: 880 },
                    mx: "auto",
                    textWrap: "balance",
                    mb: 2.2,
                  }}
                >
                  Ready to Attract More Customers &amp;{" "}
                  <Box
                    component="span"
                    sx={{
                      display: "inline",
                      fontStyle: "italic",
                      color: "#D8E5D5",
                    }}
                  >
                    Grow Your Business?
                  </Box>
                </Typography>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 0.34,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: "0.98rem", sm: "1.05rem", md: "1.1rem" },
                    color: "rgba(255, 255, 255, 0.84)",
                    lineHeight: 1.7,
                    maxWidth: { xs: "100%", md: 740, lg: 760 },
                    mx: "auto",
                    mb: 4,
                    fontWeight: 400,
                  }}
                >
                  Whether you need a business website, mobile app, stronger
                  Google visibility, social media marketing, targeted
                  advertising, or AI automation, we start with honest guidance,
                  clear pricing, and a practical project roadmap.
                </Typography>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    flexWrap: "wrap",
                    gap: 1.8,
                    justifyContent: "center",
                    alignItems: "center",
                    mb: 3,
                    width: "100%",
                  }}
                >
                  <Box
                    component={motion.div}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    sx={{ width: { xs: "100%", sm: "auto" } }}
                  >
                    <Link
                      href="/contact"
                      style={{
                        textDecoration: "none",
                        width: "100%",
                        display: "block",
                      }}
                    >
                      <Button
                        variant="contained"
                        fullWidth
                        endIcon={<ArrowForwardIcon sx={{ fontSize: 18 }} />}
                        sx={{
                          bgcolor: "#D8E5D5",
                          color: "#183D35",
                          px: { xs: 3, sm: 4.2 },
                          py: 1.5,
                          fontSize: "0.95rem",
                          fontWeight: 700,
                          borderRadius: "9999px",
                          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.25)",
                          transition: "all 0.25s ease",
                          width: { xs: "100%", sm: "auto" },
                          "&:hover": {
                            bgcolor: "#FFFFFF",
                            color: "#183D35",
                            boxShadow: "0 15px 30px rgba(216, 229, 213, 0.35)",
                          },
                        }}
                      >
                        Book a Free Consultation
                      </Button>
                    </Link>
                  </Box>

                  <Box
                    component={motion.div}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    sx={{ width: { xs: "100%", sm: "auto" } }}
                  >
                    <Link
                      href="/services"
                      style={{
                        textDecoration: "none",
                        width: "100%",
                        display: "block",
                      }}
                    >
                      <Button
                        variant="outlined"
                        fullWidth
                        sx={{
                          color: "#FFFFFF",
                          borderColor: "rgba(216, 229, 213, 0.35)",
                          bgcolor: "rgba(255, 255, 255, 0.05)",
                          backdropFilter: "blur(10px)",
                          px: { xs: 3, sm: 3.8 },
                          py: 1.45,
                          fontSize: "0.95rem",
                          fontWeight: 600,
                          borderRadius: "9999px",
                          transition: "all 0.25s ease",
                          width: { xs: "100%", sm: "auto" },
                          "&:hover": {
                            borderColor: "#D8E5D5",
                            color: "#D8E5D5",
                            bgcolor: "rgba(61, 118, 93, 0.2)",
                          },
                        }}
                      >
                        Explore All Services
                      </Button>
                    </Link>
                  </Box>
                </Box>

                {/* One-Click Email Copy Pill */}
                <Box sx={{ mb: 4.2 }}>
                  <Button
                    type="button"
                    onClick={handleCopyEmail}
                    startIcon={
                      copied ? (
                        <CheckRoundedIcon sx={{ fontSize: 15, color: "#D8E5D5" }} />
                      ) : (
                        <ContentCopyRoundedIcon
                          sx={{ fontSize: 15, color: "#D8E5D5" }}
                        />
                      )
                    }
                    sx={{
                      color: "rgba(255, 255, 255, 0.85)",
                      bgcolor: "rgba(255, 255, 255, 0.06)",
                      border: "1px solid rgba(216, 229, 213, 0.2)",
                      borderRadius: "9999px",
                      px: 2.2,
                      py: 0.65,
                      fontSize: "0.8rem",
                      fontWeight: 500,
                      textTransform: "none",
                      "&:hover": {
                        bgcolor: "rgba(216, 229, 213, 0.14)",
                        borderColor: "rgba(216, 229, 213, 0.4)",
                      },
                    }}
                  >
                    {copied
                      ? "Copied hello.aetibar@gmail.com"
                      : "Copy email: hello.aetibar@gmail.com"}
                  </Button>
                </Box>
              </motion.div>

              {/* Bottom Trust Badges */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.75,
                  delay: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Box
                  sx={{
                    pt: 3.2,
                    borderTop: "1px solid rgba(216, 229, 213, 0.14)",
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: { xs: 1.8, sm: 4 },
                  }}
                >
                  {[
                    "Free 30-Minute Business Strategy",
                    "100% Asset & Code Ownership",
                    "Direct Reply Within 24h",
                  ].map((badge, idx) => (
                    <Box
                      key={idx}
                      sx={{ display: "flex", alignItems: "center", gap: 1 }}
                    >
                      <CheckCircleOutlinedIcon
                        sx={{ fontSize: 16, color: "#62A486" }}
                      />
                      <Typography
                        sx={{
                          fontSize: "0.825rem",
                          color: "rgba(255, 255, 255, 0.84)",
                          fontWeight: 500,
                        }}
                      >
                        {badge}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </motion.div>
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
}
