"use client";
import React, { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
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
        py: { xs: 10, md: 14 },
        bgcolor: "#F7F7F2",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(24, 61, 53, 0.06)",
        borderBottom: "1px solid rgba(24, 61, 53, 0.06)",
      }}
    >
      <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <Box
            sx={{
              textAlign: "center",
              maxWidth: 760,
              mx: "auto",
              mb: { xs: 5, md: 6.5 },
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
                FREQUENTLY ASKED QUESTIONS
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
                fontSize: { xs: "1rem", sm: "1.05rem", md: "1.125rem" },
                lineHeight: 1.7,
                color: "#52525B",
                fontWeight: 400,
              }}
            >
              Clear answers about our services, pricing, timelines, ownership, and how we work together.
            </Typography>
          </Box>
        </motion.div>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Accordion
                disableGutters
                elevation={0}
                expanded={expandedFaq === idx}
                onChange={() => setExpandedFaq(expandedFaq === idx ? false : idx)}
                sx={{
                  bgcolor: "#FFFFFF",
                  border: "1px solid",
                  borderColor:
                    expandedFaq === idx
                      ? "rgba(61, 118, 93, 0.4)"
                      : "rgba(24, 61, 53, 0.08)",
                  borderRadius: "16px !important",
                  boxShadow:
                    expandedFaq === idx
                      ? "0 14px 30px -12px rgba(61, 118, 93, 0.12)"
                      : "0 2px 8px rgba(24, 61, 53, 0.02)",
                  "&:before": { display: "none" },
                  overflow: "hidden",
                  transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                  "&:hover": {
                    borderColor: "rgba(61, 118, 93, 0.38)",
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon sx={{ color: "#3D765D" }} />}
                  sx={{
                    px: { xs: 2.5, sm: 3.5 },
                    py: 1.25,
                    "& .MuiAccordionSummary-content": { my: 1.25 },
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: '"DM Serif Display", serif',
                      fontWeight: 400,
                      fontSize: { xs: "1.05rem", sm: "1.18rem" },
                      color: "#183D35",
                    }}
                  >
                    {faq.q}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: { xs: 2.5, sm: 3.5 }, pt: 0, pb: 3 }}>
                  <Typography
                    sx={{
                      color: "#52525B",
                      lineHeight: 1.75,
                      fontSize: "0.95rem",
                    }}
                  >
                    {faq.a}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
