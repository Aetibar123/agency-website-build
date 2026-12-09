"use client";
import React, { useState } from "react";
import Link from "next/link";
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "What services does Aetibar provide under one roof?",
    a: "We build business websites, e-commerce stores, and iOS/Android mobile apps, and manage SEO, social media marketing, Google & Meta paid ads, and practical AI workflow automation—all aligned around your business goals.",
  },
  {
    q: "How do you determine pricing and project scope?",
    a: "Before work begins, we understand your requirements and agree on a clear scope, deliverables, timeline, and fixed pricing. There are no surprise add-ons, and any scope changes are discussed openly before proceeding.",
  },
  {
    q: "Do we keep full ownership of our website, accounts, and assets?",
    a: "Yes. Your business retains complete ownership and access to your domain, website codebase, ad accounts, analytics, social profiles, and project deliverables as part of our standard handover.",
  },
  {
    q: "How long does a typical website or automation project take?",
    a: "Most business websites and workflow automations are completed within 2 to 5 weeks depending on complexity and feedback speed, while larger custom web platforms or mobile apps follow milestone-based timelines agreed upfront.",
  },
  {
    q: "Can we start with one service and add others later?",
    a: "Yes. Many clients begin with a website rebuild, SEO setup, or a single workflow automation and expand into paid ads, social media management, or custom software as their needs grow.",
  },
  {
    q: "Do you provide ongoing support after launch?",
    a: "Yes. We offer ongoing maintenance, content and SEO updates, campaign optimization, and automation improvements whenever your business needs continued support.",
  },
];

export default function HomeFaqSection() {
  const [expandedFaq, setExpandedFaq] = useState<number | false>(0);

  return (
    <Box
      component="section"
      id="faq"
      sx={{
        py: { xs: 9, md: 13 },
        bgcolor: "#F7F7F2",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(24, 61, 53, 0.06)",
        borderBottom: "1px solid rgba(24, 61, 53, 0.06)",
      }}
    >
      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        <Grid container spacing={{ xs: 4, lg: 7 }} sx={{ alignItems: "flex-start" }}>
          {/* Left Sticky Editorial Intro & Quick Contact Card */}
          <Grid size={{ xs: 12, lg: 4.5 }}>
            <Box sx={{ position: { lg: "sticky" }, top: { lg: 108 } }}>
              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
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
                    mb: 2.2,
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
                    FREQUENTLY ASKED QUESTIONS
                  </Typography>
                </Box>

                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: { xs: "1.9rem", sm: "2.35rem", md: "2.7rem", lg: "3rem" },
                    fontWeight: 400,
                    color: "#183D35",
                    lineHeight: { xs: 1.2, md: 1.15 },
                    letterSpacing: "-0.025em",
                    textWrap: "balance",
                    mb: 2,
                  }}
                >
                  Frequently Asked{" "}
                  <Box
                    component="span"
                    sx={{
                      fontStyle: "italic",
                      color: "#3D765D",
                    }}
                  >
                    Questions
                  </Box>
                </Typography>

                <Typography
                  sx={{
                    fontSize: { xs: "0.98rem", md: "1.05rem" },
                    lineHeight: 1.7,
                    color: "#52525B",
                    fontWeight: 400,
                    mb: 3.5,
                  }}
                >
                  Clear answers about our services, pricing, timelines, ownership,
                  and how we work together.
                </Typography>

                {/* Quick Direct Question Card */}
                <Box
                  sx={{
                    p: 2.5,
                    borderRadius: "18px",
                    bgcolor: "#FFFFFF",
                    border: "1px solid rgba(24, 61, 53, 0.1)",
                    boxShadow: "0 8px 24px -14px rgba(24, 61, 53, 0.1)",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: '"DM Serif Display", serif',
                      fontSize: "1.15rem",
                      color: "#183D35",
                      mb: 0.6,
                    }}
                  >
                    Still have a specific question?
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.85rem",
                      color: "#52525B",
                      lineHeight: 1.6,
                      mb: 2,
                    }}
                  >
                    Share what you are planning and we will give you a straightforward answer.
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.2 }}>
                    <Link href="/contact" style={{ textDecoration: "none" }}>
                      <Button
                        variant="contained"
                        size="small"
                        endIcon={<ArrowForwardIcon sx={{ fontSize: 15 }} />}
                        sx={{
                          bgcolor: "#183D35",
                          color: "#FFFFFF",
                          borderRadius: "9999px",
                          px: 2.2,
                          py: 0.8,
                          fontSize: "0.8rem",
                          fontWeight: 600,
                          "&:hover": { bgcolor: "#3D765D" },
                        }}
                      >
                        Ask Your Question
                      </Button>
                    </Link>
                    <Button
                      component="a"
                      href="mailto:hello.aetibar@gmail.com"
                      variant="outlined"
                      size="small"
                      startIcon={<EmailOutlinedIcon sx={{ fontSize: 15 }} />}
                      sx={{
                        borderColor: "rgba(24, 61, 53, 0.2)",
                        color: "#183D35",
                        borderRadius: "9999px",
                        px: 2,
                        py: 0.8,
                        fontSize: "0.8rem",
                        fontWeight: 600,
                        "&:hover": { borderColor: "#3D765D", bgcolor: "#F7F7F2" },
                      }}
                    >
                      Email Us
                    </Button>
                  </Box>
                </Box>
              </motion.div>
            </Box>
          </Grid>

          {/* Right Column: Accordions with Rotating + / × Icon */}
          <Grid size={{ xs: 12, lg: 7.5 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.8 }}>
              {faqs.map((faq, idx) => {
                const isExpanded = expandedFaq === idx;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Accordion
                      disableGutters
                      elevation={0}
                      expanded={isExpanded}
                      onChange={() => setExpandedFaq(isExpanded ? false : idx)}
                      sx={{
                        bgcolor: "#FFFFFF",
                        border: "1px solid",
                        borderColor: isExpanded
                          ? "#3D765D"
                          : "rgba(24, 61, 53, 0.08)",
                        borderRadius: "16px !important",
                        boxShadow: isExpanded
                          ? "0 14px 30px -12px rgba(61, 118, 93, 0.14)"
                          : "0 2px 8px rgba(24, 61, 53, 0.02)",
                        "&:before": { display: "none" },
                        overflow: "hidden",
                        transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                        "&:hover": {
                          borderColor: "rgba(61, 118, 93, 0.45)",
                        },
                      }}
                    >
                      <AccordionSummary
                        expandIcon={
                          <Box
                            sx={{
                              width: 28,
                              height: 28,
                              borderRadius: "50%",
                              bgcolor: isExpanded ? "#183D35" : "#F7F7F2",
                              color: isExpanded ? "#FFFFFF" : "#183D35",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              transition: "background-color 0.25s ease, color 0.25s ease, transform 0.25s ease",
                              transform: isExpanded ? "rotate(45deg)" : "rotate(0deg)",
                            }}
                          >
                            <AddRoundedIcon sx={{ fontSize: 18 }} />
                          </Box>
                        }
                        sx={{
                          px: { xs: 2.2, sm: 3.2 },
                          py: 1.1,
                          "& .MuiAccordionSummary-expandIconWrapper": {
                            transform: "none !important",
                          },
                          "& .MuiAccordionSummary-content": { my: 1.1 },
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily: '"DM Serif Display", serif',
                            fontWeight: 400,
                            fontSize: { xs: "1.02rem", sm: "1.14rem" },
                            color: "#183D35",
                            pr: 1.5,
                          }}
                        >
                          {faq.q}
                        </Typography>
                      </AccordionSummary>
                      <AccordionDetails sx={{ px: { xs: 2.2, sm: 3.2 }, pt: 0, pb: 2.8 }}>
                        <Typography
                          sx={{
                            color: "#52525B",
                            lineHeight: 1.72,
                            fontSize: "0.94rem",
                          }}
                        >
                          {faq.a}
                        </Typography>
                      </AccordionDetails>
                    </Accordion>
                  </motion.div>
                );
              })}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
