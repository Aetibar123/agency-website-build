"use client";
import React from "react";
import { Box, Typography } from "@mui/material";

const capabilities = [
  "Websites & Web Platforms",
  "iOS & Android Mobile Apps",
  "Technical & Local SEO",
  "Google & Meta Paid Ads",
  "Social Media & Content",
  "AI Workflow Automation",
  "Brand & Visual Systems",
  "B2B Enquiry Architecture",
];

/**
 * Editorial continuous horizontal discipline marquee strip.
 * Pauses gently on hover and respects reduced-motion preferences.
 */
export default function HomeCapabilityMarquee() {
  const repeated = [...capabilities, ...capabilities];

  return (
    <Box
      component="section"
      aria-label="Core Digital Capabilities"
      sx={{
        py: { xs: 2, md: 2.6 },
        bgcolor: "#183D35",
        color: "#FFFFFF",
        overflow: "hidden",
        borderTop: "1px solid rgba(216, 229, 213, 0.16)",
        borderBottom: "1px solid rgba(216, 229, 213, 0.16)",
        position: "relative",
        "@keyframes aetibarMarqueeScroll": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "&:hover .aetibar-marquee-track": {
          animationPlayState: "paused",
        },
        "@media (prefers-reduced-motion: reduce)": {
          "& .aetibar-marquee-track": {
            animation: "none",
          },
        },
      }}
    >
      {/* Soft edge fade masks */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: 0,
          width: { xs: 36, md: 96 },
          background:
            "linear-gradient(90deg, #183D35 0%, rgba(24, 61, 53, 0) 100%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: 0,
          bottom: 0,
          right: 0,
          width: { xs: 36, md: 96 },
          background:
            "linear-gradient(270deg, #183D35 0%, rgba(24, 61, 53, 0) 100%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      <Box
        className="aetibar-marquee-track"
        sx={{
          display: "flex",
          width: "max-content",
          alignItems: "center",
          animation: "aetibarMarqueeScroll 34s linear infinite",
        }}
      >
        {repeated.map((label, idx) => (
          <Box
            key={`${label}-${idx}`}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: { xs: 2.5, md: 3.5 },
              pr: { xs: 2.5, md: 3.5 },
              flexShrink: 0,
            }}
          >
            <Typography
              sx={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: { xs: "1.02rem", sm: "1.12rem", md: "1.22rem" },
                fontWeight: 400,
                letterSpacing: "-0.01em",
                color: idx % 2 === 0 ? "#FFFFFF" : "#D8E5D5",
                fontStyle: idx % 2 === 1 ? "italic" : "normal",
                whiteSpace: "nowrap",
              }}
            >
              {label}
            </Typography>
            <Box
              sx={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                bgcolor: "#62A486",
                flexShrink: 0,
              }}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
}
