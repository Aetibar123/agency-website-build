"use client";
import React, { useState } from "react";
import {
  Box,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PlayCircleOutlineRoundedIcon from "@mui/icons-material/PlayCircleOutlineRounded";
import CollectionsOutlinedIcon from "@mui/icons-material/CollectionsOutlined";
import ThumbUpOffAltOutlinedIcon from "@mui/icons-material/ThumbUpOffAltOutlined";
import ChatBubbleOutlineOutlinedIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";
import { seoSearchExamples } from "./manufacturingData";
import {
  IndustryHoverCard,
  IndustryLoadingImage,
  IndustryScrollReveal,
  IndustryTabTransition,
} from "../IndustryMotion";

const enquiryModes = [
  {
    id: "rfq",
    label: "Product RFQ",
    heading: "Request for Quotation (Sample)",
    product: "CNC Machined Steel Flanges · IND-ME-204",
    fields: [
      { label: "Buyer / Organisation", value: "Kiran Engineering & Projects" },
      { label: "Material & Finish", value: "SS 316 · Machined & Passivated" },
      { label: "Estimated Quantity", value: "500 Units · Quarterly Schedule" },
    ],
    cta: "Submit Product RFQ",
  },
  {
    id: "bulk",
    label: "Bulk Purchase",
    heading: "Bulk & Wholesale Order Enquiry (Sample)",
    product: "3-Ply / 5-Ply Corrugated Dispatch Cartons",
    fields: [
      { label: "Business Type", value: "FMCG & Regional Distribution" },
      { label: "Box Dimensions & Print", value: "400 × 300 × 250 mm · 2-Colour Print" },
      { label: "Monthly Volume", value: "5,000+ Cartons · Palletised Delivery" },
    ],
    cta: "Request Bulk Pricing",
  },
  {
    id: "custom",
    label: "Custom Manufacturing",
    heading: "Custom / OEM Manufacturing Brief (Sample)",
    product: "Modular Solid Timber Joinery Units",
    fields: [
      { label: "Project Type", value: "Hospitality & Commercial Interiors" },
      { label: "Customisation Scope", value: "Custom Dimensions & Walnut Veneer" },
      { label: "Drawings / Reference", value: "CAD Elevation & Sample Request" },
    ],
    cta: "Discuss Custom Requirements",
  },
  {
    id: "technical",
    label: "Technical Query",
    heading: "Technical & Specification Enquiry (Sample)",
    product: "Powder-Coated Industrial Control Enclosures",
    fields: [
      { label: "Engineering Contact", value: "Procurement & Automation Team" },
      { label: "Technical Question", value: "IP Rating, Cut-out Options & Mounting Plate" },
      { label: "Documentation Needed", value: "Dimension Sheet & Material Grade Info" },
    ],
    cta: "Ask Technical Team",
  },
] as const;

/**
 * Section 07 Visual: Interactive B2B Product Enquiry & RFQ Experience
 */
export function ManufacturingEnquiryExperience() {
  const [activeModeId, setActiveModeId] =
    useState<(typeof enquiryModes)[number]["id"]>("rfq");
  const [submittedSample, setSubmittedSample] = useState(false);

  const activeMode =
    enquiryModes.find((m) => m.id === activeModeId) || enquiryModes[0];

  return (
    <IndustryScrollReveal delay={0.08}>
      <Box
        sx={{
          bgcolor: "#F7F7F2",
          borderRadius: "18px",
          border: "1px solid rgba(24, 61, 53, 0.14)",
          p: { xs: 2.2, sm: 3 },
          boxShadow: "0 12px 30px -16px rgba(24, 61, 53, 0.1)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
            mb: 2,
          }}
        >
          <Chip
            label="Interactive B2B Enquiry Experience"
            size="small"
            sx={{
              bgcolor: "#D8E5D5",
              color: "#183D35",
              fontWeight: 700,
              fontSize: "0.7rem",
              borderRadius: "9999px",
            }}
          />
          <Typography
            sx={{
              fontSize: "0.72rem",
              fontFamily: "monospace",
              color: "#52525B",
            }}
          >
            Illustrative Buyer Flow
          </Typography>
        </Box>

        {/* Enquiry Type Switcher */}
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mb: 2.2 }}>
          {enquiryModes.map((mode) => {
            const selected = mode.id === activeModeId;
            return (
              <Chip
                key={mode.id}
                label={mode.label}
                size="small"
                onClick={() => {
                  setActiveModeId(mode.id);
                  setSubmittedSample(false);
                }}
                sx={{
                  cursor: "pointer",
                  bgcolor: selected ? "#183D35" : "#FFFFFF",
                  color: selected ? "#FFFFFF" : "#183D35",
                  fontWeight: 600,
                  fontSize: "0.74rem",
                  border: "1px solid",
                  borderColor: selected ? "#183D35" : "rgba(24, 61, 53, 0.14)",
                }}
              />
            );
          })}
        </Box>

        <IndustryTabTransition activeKey={activeModeId}>
          <Box
            sx={{
              bgcolor: "#FFFFFF",
              borderRadius: "14px",
              border: "1px solid rgba(24, 61, 53, 0.12)",
              p: { xs: 2, sm: 2.5 },
              mb: 2,
            }}
          >
            <Typography
              sx={{
                fontSize: "0.7rem",
                fontWeight: 700,
                color: "#3D765D",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                mb: 0.4,
              }}
            >
              {activeMode.heading}
            </Typography>
            <Typography
              sx={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: "1.2rem",
                color: "#183D35",
                mb: 1.6,
              }}
            >
              {activeMode.product}
            </Typography>

            <Stack spacing={1} sx={{ mb: 1.8 }}>
              {activeMode.fields.map((field) => (
                <Box
                  key={field.label}
                  sx={{
                    px: 1.4,
                    py: 0.9,
                    borderRadius: "8px",
                    bgcolor: "#F7F7F2",
                    border: "1px solid rgba(24, 61, 53, 0.08)",
                  }}
                >
                  <Typography sx={{ fontSize: "0.66rem", color: "#52525B" }}>
                    {field.label}
                  </Typography>
                  <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: "#183D35" }}>
                    {field.value}
                  </Typography>
                </Box>
              ))}
            </Stack>

            <Box
              component="button"
              type="button"
              onClick={() => setSubmittedSample((prev) => !prev)}
              sx={{
                width: "100%",
                py: 1.05,
                px: 2,
                border: "none",
                borderRadius: "9999px",
                bgcolor: submittedSample ? "#3D765D" : "#183D35",
                color: "#FFFFFF",
                fontSize: "0.82rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "background-color 0.2s ease",
              }}
            >
              {submittedSample
                ? "Sample Enquiry Captured — Ready for Sales Review"
                : activeMode.cta}
            </Box>
          </Box>
        </IndustryTabTransition>

        {/* Brochure & Direct Contact Strip */}
        <Grid container spacing={1.5}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                p: 1.5,
                borderRadius: "12px",
                bgcolor: "#FFFFFF",
                border: "1px solid rgba(24, 61, 53, 0.1)",
                display: "flex",
                alignItems: "center",
                gap: 1.1,
                height: "100%",
              }}
            >
              <DescriptionOutlinedIcon sx={{ fontSize: 19, color: "#3D765D", flexShrink: 0 }} />
              <Box>
                <Typography sx={{ fontSize: "0.76rem", fontWeight: 700, color: "#183D35" }}>
                  Catalogue &amp; Spec Access
                </Typography>
                <Typography sx={{ fontSize: "0.7rem", color: "#52525B" }}>
                  PDF brochures alongside enquiry forms
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                p: 1.5,
                borderRadius: "12px",
                bgcolor: "#FFFFFF",
                border: "1px solid rgba(24, 61, 53, 0.1)",
                display: "flex",
                alignItems: "center",
                gap: 1.1,
                height: "100%",
              }}
            >
              <PhoneOutlinedIcon sx={{ fontSize: 19, color: "#3D765D", flexShrink: 0 }} />
              <Box>
                <Typography sx={{ fontSize: "0.76rem", fontWeight: 700, color: "#183D35" }}>
                  Direct Contact Options
                </Typography>
                <Typography sx={{ fontSize: "0.7rem", color: "#52525B" }}>
                  Email, phone &amp; factory address visible
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </IndustryScrollReveal>
  );
}

/**
 * Section 08 Visual: Practical Search Visibility & Keyword Structure Preview
 * without ranking guarantees.
 */
export function ManufacturingSeoVisual() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeQuery = seoSearchExamples[selectedIdx] || seoSearchExamples[0];

  return (
    <IndustryScrollReveal delay={0.08}>
      <Box
        sx={{
          bgcolor: "#FFFFFF",
          borderRadius: "18px",
          border: "1px solid rgba(24, 61, 53, 0.14)",
          boxShadow: "0 10px 28px -14px rgba(24, 61, 53, 0.1)",
          overflow: "hidden",
        }}
      >
        {/* Top Search Bar Preview */}
        <Box
          sx={{
            px: { xs: 2, sm: 3 },
            py: 1.6,
            bgcolor: "#D8E5D5",
            borderBottom: "1px solid rgba(24, 61, 53, 0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1.2,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              px: 1.8,
              py: 0.75,
              bgcolor: "#FFFFFF",
              borderRadius: "9999px",
              border: "1px solid rgba(24, 61, 53, 0.14)",
              flex: "1 1 220px",
            }}
          >
            <SearchOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
            <Typography sx={{ fontSize: "0.8rem", color: "#183D35", fontWeight: 600 }}>
              {activeQuery.query}
            </Typography>
          </Box>
          <Chip
            label="Illustrative Search Query"
            size="small"
            sx={{
              bgcolor: "#FFFFFF",
              color: "#183D35",
              fontWeight: 700,
              fontSize: "0.7rem",
              borderRadius: "9999px",
            }}
          />
        </Box>

        <Box sx={{ p: { xs: 2.2, sm: 3 } }}>
          <Typography
            sx={{
              fontSize: "0.72rem",
              fontWeight: 700,
              color: "#3D765D",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              mb: 1.2,
            }}
          >
            Select Example Industry Search Queries
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.85, mb: 2.5 }}>
            {seoSearchExamples.map((ex, idx) => {
              const selected = idx === selectedIdx;
              return (
                <Chip
                  key={ex.query}
                  label={ex.query}
                  size="small"
                  onClick={() => setSelectedIdx(idx)}
                  sx={{
                    cursor: "pointer",
                    bgcolor: selected ? "#183D35" : "#F7F7F2",
                    color: selected ? "#FFFFFF" : "#183D35",
                    fontWeight: 600,
                    fontSize: "0.74rem",
                    border: "1px solid",
                    borderColor: selected ? "#183D35" : "rgba(24, 61, 53, 0.14)",
                  }}
                />
              );
            })}
          </Box>

          {/* How Website Architecture Supports the Query */}
          <IndustryTabTransition activeKey={activeQuery.query}>
            <Box
              sx={{
                p: 2.2,
                borderRadius: "14px",
                bgcolor: "#F7F7F2",
                border: "1px solid rgba(24, 61, 53, 0.1)",
                mb: 2.2,
              }}
            >
              <Typography
                sx={{
                  fontSize: "0.68rem",
                  fontFamily: "monospace",
                  fontWeight: 700,
                  color: "#3D765D",
                  mb: 0.5,
                }}
              >
                {activeQuery.category} · Search Alignment Example
              </Typography>
              <Typography
                sx={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: "1.22rem",
                  color: "#183D35",
                  mb: 0.6,
                }}
              >
                {activeQuery.query}
              </Typography>
              <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55, mb: 1.5 }}>
                <strong style={{ color: "#183D35" }}>Buyer Search Focus:</strong>{" "}
                {activeQuery.intent}
              </Typography>

              <Stack spacing={0.85}>
                {[
                  "Dedicated product category page with clear headings and specifications",
                  "Structured technical descriptions, materials, and application use cases",
                  "Verified location and business details for regional or domestic buyers",
                ].map((item) => (
                  <Box key={item} sx={{ display: "flex", alignItems: "center", gap: 0.9 }}>
                    <CheckCircleOutlineRoundedIcon sx={{ fontSize: 16, color: "#3D765D", flexShrink: 0 }} />
                    <Typography sx={{ fontSize: "0.8rem", color: "#183D35", fontWeight: 500 }}>
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>
          </IndustryTabTransition>

          {/* Local & Supplier Profile Strip */}
          <Box
            sx={{
              p: 1.8,
              borderRadius: "12px",
              bgcolor: "#FFFFFF",
              border: "1px solid rgba(24, 61, 53, 0.12)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1.5,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <LocationOnOutlinedIcon sx={{ fontSize: 18, color: "#3D765D" }} />
              <Box>
                <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#183D35" }}>
                  Tailored to Products, Target Market &amp; Reach
                </Typography>
                <Typography sx={{ fontSize: "0.72rem", color: "#52525B" }}>
                  Keyword planning depends on your actual catalogue and target regions.
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
              <MailOutlineOutlinedIcon sx={{ fontSize: 15, color: "#3D765D" }} />
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 600, color: "#183D35" }}>
                On-Page + Technical + Local SEO
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </IndustryScrollReveal>
  );
}

/**
 * Section 09 Visual: LinkedIn Post, Instagram Product Creative, Multi-Slide Carousel,
 * Manufacturing Process Reel & Exhibition Promotional Graphic
 */
export function ManufacturingSocialMediaShowcase() {
  const cardSurfaceSx = {
    height: "100%",
    bgcolor: "#FFFFFF",
    borderRadius: "14px",
    border: "1px solid rgba(24, 61, 53, 0.12)",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    transition: "box-shadow 0.3s ease, border-color 0.3s ease",
    "&:hover": {
      borderColor: "rgba(61, 118, 93, 0.42)",
      boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.16)",
      "& .industry-hover-img": { transform: "scale(1.04)" },
    },
  };

  return (
    <Box>
      <Grid container spacing={2.5}>
        {/* 1. Realistic LinkedIn Company Post */}
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <IndustryHoverCard delay={0.04}>
            <Box sx={{ ...cardSurfaceSx, p: 2.2, justifyContent: "space-between" }}>
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 1.5,
                  }}
                >
                  <Chip
                    label="LinkedIn Company Post"
                    size="small"
                    sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 700, fontSize: "0.68rem" }}
                  />
                  <Typography sx={{ fontFamily: "monospace", fontSize: "0.7rem", color: "#3D765D", fontWeight: 700 }}>
                    01 · B2B
                  </Typography>
                </Box>

                {/* Post Header */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.2 }}>
                  <Box
                    sx={{
                      width: 34,
                      height: 34,
                      borderRadius: "8px",
                      bgcolor: "#183D35",
                      color: "#FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    MM
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, color: "#183D35", lineHeight: 1.2 }}>
                      Meridian Manufacturing
                    </Typography>
                    <Typography sx={{ fontSize: "0.66rem", color: "#52525B" }}>
                      Facility &amp; Process Update · Concept Post
                    </Typography>
                  </Box>
                </Box>

                <Typography sx={{ fontSize: "0.79rem", color: "#52525B", lineHeight: 1.55, mb: 1.4 }}>
                  A closer look at how our production team checks component
                  tolerances against engineering drawings prior to batch dispatch.
                </Typography>

                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "16 / 10",
                    borderRadius: "10px",
                    overflow: "hidden",
                    border: "1px solid rgba(24, 61, 53, 0.1)",
                    mb: 1.3,
                  }}
                >
                  <IndustryLoadingImage
                    src="/images/industries/manufacturing/mfg-facility-capability.jpg"
                    alt="Technician reviewing production blueprint and components in manufacturing workshop"
                    sizes="360px"
                  />
                </Box>
              </Box>

              <Box
                sx={{
                  pt: 1.2,
                  borderTop: "1px solid rgba(24, 61, 53, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  color: "#52525B",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <ThumbUpOffAltOutlinedIcon sx={{ fontSize: 15 }} />
                  <Typography sx={{ fontSize: "0.7rem", fontWeight: 500 }}>Capabilities</Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <ChatBubbleOutlineOutlinedIcon sx={{ fontSize: 15 }} />
                  <Typography sx={{ fontSize: "0.7rem", fontWeight: 500 }}>RFQ Link</Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <ShareOutlinedIcon sx={{ fontSize: 15 }} />
                  <Typography sx={{ fontSize: "0.7rem", fontWeight: 500 }}>Share</Typography>
                </Box>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 2. Instagram Product Creative */}
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <IndustryHoverCard delay={0.09}>
            <Box sx={{ ...cardSurfaceSx, p: 2.2, justifyContent: "space-between" }}>
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 1.5,
                  }}
                >
                  <Chip
                    label="Instagram Product Creative"
                    size="small"
                    sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 700, fontSize: "0.68rem" }}
                  />
                  <Typography sx={{ fontFamily: "monospace", fontSize: "0.7rem", color: "#3D765D", fontWeight: 700 }}>
                    02 · Product
                  </Typography>
                </Box>

                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "4 / 3",
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid rgba(24, 61, 53, 0.12)",
                    mb: 1.6,
                  }}
                >
                  <IndustryLoadingImage
                    src="/images/industries/manufacturing/mfg-furniture-interior.jpg"
                    alt="Finished modular solid wood credenza product showcase creative"
                    sizes="360px"
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 10,
                      left: 10,
                      right: 10,
                      bgcolor: "rgba(255, 255, 255, 0.95)",
                      borderRadius: "10px",
                      p: 1.1,
                      border: "1px solid rgba(24, 61, 53, 0.12)",
                    }}
                  >
                    <Typography sx={{ fontSize: "0.64rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                      Finished Product Showcase
                    </Typography>
                    <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#183D35" }}>
                      Fluted Oak Credenza · Commercial &amp; Custom Orders
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Box>
                <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#183D35", mb: 0.4 }}>
                  Product Finishes &amp; Applications
                </Typography>
                <Typography sx={{ fontSize: "0.8rem", color: "#52525B", lineHeight: 1.55 }}>
                  Clean product photography paired with material details, available
                  variations, and project application ideas.
                </Typography>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 3. Manufacturing Process Reel Cover */}
        <Grid size={{ xs: 12, md: 12, lg: 4 }}>
          <IndustryHoverCard delay={0.14}>
            <Box sx={{ ...cardSurfaceSx, p: 2.2, justifyContent: "space-between" }}>
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 1.5,
                  }}
                >
                  <Chip
                    label="Manufacturing Process Reel"
                    size="small"
                    sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 700, fontSize: "0.68rem" }}
                  />
                  <Typography sx={{ fontFamily: "monospace", fontSize: "0.7rem", color: "#3D765D", fontWeight: 700 }}>
                    03 · Process
                  </Typography>
                </Box>

                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "4 / 3",
                    borderRadius: "12px",
                    overflow: "hidden",
                    border: "1px solid rgba(24, 61, 53, 0.12)",
                    mb: 1.6,
                  }}
                >
                  <IndustryLoadingImage
                    src="/images/industries/manufacturing/mfg-metal-engineering.jpg"
                    alt="CNC milling machining process reel thumbnail"
                    sizes="360px"
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      p: 1.2,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Box
                        sx={{
                          px: 1,
                          py: 0.3,
                          borderRadius: "9999px",
                          bgcolor: "#FFFFFF",
                          fontSize: "0.62rem",
                          fontWeight: 700,
                          color: "#183D35",
                        }}
                      >
                        PROCESS REEL
                      </Box>
                      <PlayCircleOutlineRoundedIcon
                        sx={{ fontSize: 24, color: "#183D35", bgcolor: "#FFFFFF", borderRadius: "50%" }}
                      />
                    </Box>
                    <Box
                      sx={{
                        bgcolor: "rgba(255, 255, 255, 0.95)",
                        p: 1.1,
                        borderRadius: "10px",
                        border: "1px solid rgba(24, 61, 53, 0.12)",
                      }}
                    >
                      <Typography sx={{ fontSize: "0.64rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                        Inside the Production Floor
                      </Typography>
                      <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#183D35" }}>
                        From Raw Material to Machined Component
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>

              <Box>
                <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#183D35", mb: 0.4 }}>
                  Machinery &amp; Production Highlights
                </Typography>
                <Typography sx={{ fontSize: "0.8rem", color: "#52525B", lineHeight: 1.55 }}>
                  Short-form clips demonstrating real factory machinery, assembly
                  precision, and packaging workflows.
                </Typography>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 4. Product-Focused Carousel (3 Slides) */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <IndustryHoverCard delay={0.08}>
            <Box sx={{ ...cardSurfaceSx, p: 2.5, justifyContent: "space-between" }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 1,
                  mb: 2,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                  <CollectionsOutlinedIcon sx={{ fontSize: 17, color: "#3D765D" }} />
                  <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                    04 · Product-Focused Educational Carousel
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "0.72rem", fontFamily: "monospace", color: "#52525B" }}>
                  Carousel Slides 01–03
                </Typography>
              </Box>

              <Grid container spacing={1.5} sx={{ mb: 2 }}>
                {[
                  {
                    slide: "01 / 03",
                    tag: "Applications",
                    title: "Choosing the Right Packaging Ply for Heavy Industrial Dispatch",
                    bg: "#F7F7F2",
                    accent: "#3D765D",
                    text: "#183D35",
                  },
                  {
                    slide: "02 / 03",
                    tag: "Material Guide",
                    title: "SS 304 vs SS 316 Components: Where Each Grade Fits Best",
                    bg: "#D8E5D5",
                    accent: "#183D35",
                    text: "#183D35",
                  },
                  {
                    slide: "03 / 03",
                    tag: "Enquiry Info",
                    title: "Custom Sizes, Batch Quantities & Brochure Download Details",
                    bg: "#183D35",
                    accent: "#D8E5D5",
                    text: "#FFFFFF",
                  },
                ].map((slide) => (
                  <Grid size={{ xs: 12, sm: 4 }} key={slide.slide}>
                    <Box
                      sx={{
                        height: "100%",
                        minHeight: 145,
                        bgcolor: slide.bg,
                        borderRadius: "10px",
                        p: 1.7,
                        border: "1px solid rgba(24, 61, 53, 0.1)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Typography sx={{ fontSize: "0.64rem", fontWeight: 700, fontFamily: "monospace", color: slide.accent }}>
                          {slide.slide}
                        </Typography>
                        <Typography sx={{ fontSize: "0.62rem", fontWeight: 700, color: slide.accent, textTransform: "uppercase" }}>
                          {slide.tag}
                        </Typography>
                      </Box>
                      <Typography
                        sx={{
                          fontFamily: '"DM Serif Display", serif',
                          fontSize: "0.95rem",
                          color: slide.text,
                          lineHeight: 1.32,
                          mt: 1.4,
                        }}
                      >
                        {slide.title}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                Educational and product-comparison carousels that explain specifications,
                applications, and material options clearly to buyers.
              </Typography>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 5. Promotional Graphic & Exhibition Announcement */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <IndustryHoverCard delay={0.12}>
            <Box sx={{ ...cardSurfaceSx, p: 2.5, justifyContent: "space-between" }}>
              <Box>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 1.8,
                  }}
                >
                  <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                    05 · Exhibition &amp; Product Launch Graphic
                  </Typography>
                  <Chip
                    label="Graphic Creative"
                    size="small"
                    sx={{ bgcolor: "#F7F7F2", color: "#183D35", fontWeight: 600, fontSize: "0.68rem" }}
                  />
                </Box>

                <Box
                  sx={{
                    p: 2.2,
                    borderRadius: "12px",
                    bgcolor: "#F7F7F2",
                    border: "1px solid rgba(24, 61, 53, 0.12)",
                    mb: 2,
                  }}
                >
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.2 }}>
                    <Chip
                      label="Trade Expo Announcement (Sample)"
                      size="small"
                      sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 700, fontSize: "0.66rem" }}
                    />
                    <Typography sx={{ fontSize: "0.68rem", fontFamily: "monospace", color: "#3D765D", fontWeight: 700 }}>
                      HALL 04 · B12
                    </Typography>
                  </Box>
                  <Typography
                    sx={{
                      fontFamily: '"DM Serif Display", serif',
                      fontSize: "1.22rem",
                      color: "#183D35",
                      lineHeight: 1.25,
                      mb: 0.8,
                    }}
                  >
                    Visit Our Booth to Inspect Our Latest Product Line &amp; Samples
                  </Typography>
                  <Typography sx={{ fontSize: "0.78rem", color: "#52525B", lineHeight: 1.55, mb: 1.4 }}>
                    Meet our technical team, collect printed product catalogues, and
                    discuss custom manufacturing specifications in person.
                  </Typography>
                  <Box
                    sx={{
                      display: "inline-block",
                      px: 1.5,
                      py: 0.55,
                      borderRadius: "9999px",
                      bgcolor: "#183D35",
                      color: "#FFFFFF",
                      fontSize: "0.7rem",
                      fontWeight: 600,
                    }}
                  >
                    Schedule Booth Meeting
                  </Box>
                </Box>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <PaletteOutlinedIcon sx={{ fontSize: 18, color: "#3D765D", flexShrink: 0 }} />
                <Typography sx={{ fontSize: "0.82rem", color: "#52525B", lineHeight: 1.5 }}>
                  Consistent brochures, exhibition banners, company decks, and
                  promotional creatives across digital &amp; print.
                </Typography>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>
      </Grid>
    </Box>
  );
}

/**
 * Section 10 Visual: Paid Advertising Concepts for Manufacturing Businesses
 */
export function ManufacturingPaidAdsShowcase() {
  return (
    <Grid container spacing={3}>
      {/* 1. Google Search Ad Concept */}
      <Grid size={{ xs: 12, md: 4 }}>
        <IndustryHoverCard delay={0.05}>
          <Box
            sx={{
              height: "100%",
              bgcolor: "#FFFFFF",
              borderRadius: "16px",
              border: "1px solid rgba(24, 61, 53, 0.12)",
              p: 2.5,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "border-color 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                borderColor: "rgba(61, 118, 93, 0.45)",
                boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.16)",
              },
            }}
          >
            <Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
                <Chip
                  label="Search Ad Concept"
                  size="small"
                  sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 700, fontSize: "0.7rem" }}
                />
                <Typography sx={{ fontFamily: "monospace", fontSize: "0.74rem", fontWeight: 700, color: "#3D765D" }}>
                  01
                </Typography>
              </Box>

              <Box
                sx={{
                  p: 2,
                  borderRadius: "12px",
                  bgcolor: "#F7F7F2",
                  border: "1px solid rgba(24, 61, 53, 0.12)",
                  mb: 2,
                }}
              >
                <Typography sx={{ fontSize: "0.66rem", fontWeight: 700, color: "#183D35", mb: 0.3 }}>
                  Sponsored · Search Concept
                </Typography>
                <Typography sx={{ fontSize: "0.72rem", fontFamily: "monospace", color: "#52525B", mb: 0.8 }}>
                  meridian-industrial.example/packaging
                </Typography>
                <Typography sx={{ fontSize: "0.94rem", fontWeight: 700, color: "#183D35", lineHeight: 1.3, mb: 0.6 }}>
                  Custom Corrugated Boxes &amp; Industrial Containers | Bulk Supply
                </Typography>
                <Typography sx={{ fontSize: "0.78rem", color: "#52525B", lineHeight: 1.55, mb: 1.2 }}>
                  Explore 3-ply &amp; 5-ply shipping cartons and molded industrial
                  containers. Download specifications or submit a quotation enquiry.
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.7 }}>
                  {["Product Catalogue", "Request Quote", "Custom Dimensions"].map((ext) => (
                    <Typography
                      key={ext}
                      sx={{
                        fontSize: "0.68rem",
                        fontWeight: 600,
                        color: "#3D765D",
                        bgcolor: "#FFFFFF",
                        px: 1,
                        py: 0.35,
                        borderRadius: "6px",
                        border: "1px solid rgba(24, 61, 53, 0.1)",
                      }}
                    >
                      {ext}
                    </Typography>
                  ))}
                </Box>
              </Box>
            </Box>

            <Box>
              <Typography variant="h3" sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.2rem", color: "#183D35", mb: 0.5 }}>
                Product Category Search Ads
              </Typography>
              <Typography sx={{ fontSize: "0.86rem", color: "#52525B", lineHeight: 1.6 }}>
                Connect buyers actively searching for specific product categories
                directly with relevant product and RFQ landing pages.
              </Typography>
            </Box>
          </Box>
        </IndustryHoverCard>
      </Grid>

      {/* 2. LinkedIn B2B Sponsored Post Concept */}
      <Grid size={{ xs: 12, md: 4 }}>
        <IndustryHoverCard delay={0.11}>
          <Box
            sx={{
              height: "100%",
              bgcolor: "#FFFFFF",
              borderRadius: "16px",
              border: "1px solid rgba(24, 61, 53, 0.12)",
              p: 2.5,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "border-color 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                borderColor: "rgba(61, 118, 93, 0.45)",
                boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.16)",
                "& .industry-hover-img": { transform: "scale(1.04)" },
              },
            }}
          >
            <Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
                <Chip
                  label="B2B Audience Ad Concept"
                  size="small"
                  sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 700, fontSize: "0.7rem" }}
                />
                <Typography sx={{ fontFamily: "monospace", fontSize: "0.74rem", fontWeight: 700, color: "#3D765D" }}>
                  02
                </Typography>
              </Box>

              <Box
                sx={{
                  borderRadius: "12px",
                  border: "1px solid rgba(24, 61, 53, 0.12)",
                  overflow: "hidden",
                  bgcolor: "#F7F7F2",
                  mb: 2,
                }}
              >
                <Box sx={{ px: 1.5, py: 0.9, bgcolor: "#FFFFFF", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#183D35" }}>
                    Meridian Industrial
                  </Typography>
                  <Typography sx={{ fontSize: "0.64rem", color: "#52525B" }}>
                    Promoted (Concept)
                  </Typography>
                </Box>
                <Box sx={{ position: "relative", width: "100%", aspectRatio: "16 / 10", overflow: "hidden" }}>
                  <IndustryLoadingImage
                    src="/images/industries/manufacturing/mfg-electrical-electronics.jpg"
                    alt="Industrial electronic hardware and control components ad concept"
                    sizes="340px"
                  />
                </Box>
                <Box sx={{ p: 1.4, bgcolor: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                  <Box>
                    <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#183D35" }}>
                      Industrial Control &amp; Hardware Line
                    </Typography>
                    <Typography sx={{ fontSize: "0.68rem", color: "#52525B" }}>
                      Download technical brochure &amp; specs
                    </Typography>
                  </Box>
                  <Box sx={{ px: 1.1, py: 0.45, borderRadius: "6px", bgcolor: "#183D35", color: "#FFFFFF", fontSize: "0.66rem", fontWeight: 600, flexShrink: 0 }}>
                    Request Quote
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box>
              <Typography variant="h3" sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.2rem", color: "#183D35", mb: 0.5 }}>
                Industrial &amp; New Product Promotions
              </Typography>
              <Typography sx={{ fontSize: "0.86rem", color: "#52525B", lineHeight: 1.6 }}>
                Introduce new product ranges and specialised manufacturing
                solutions to relevant procurement and commercial audiences.
              </Typography>
            </Box>
          </Box>
        </IndustryHoverCard>
      </Grid>

      {/* 3. Exhibition & Trade Event Ad Concept */}
      <Grid size={{ xs: 12, md: 4 }}>
        <IndustryHoverCard delay={0.17}>
          <Box
            sx={{
              height: "100%",
              bgcolor: "#FFFFFF",
              borderRadius: "16px",
              border: "1px solid rgba(24, 61, 53, 0.12)",
              p: 2.5,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "border-color 0.3s ease, box-shadow 0.3s ease",
              "&:hover": {
                borderColor: "rgba(61, 118, 93, 0.45)",
                boxShadow: "0 16px 34px -16px rgba(24, 61, 53, 0.16)",
                "& .industry-hover-img": { transform: "scale(1.04)" },
              },
            }}
          >
            <Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
                <Chip
                  label="Trade Event Ad Concept"
                  size="small"
                  sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 700, fontSize: "0.7rem" }}
                />
                <Typography sx={{ fontFamily: "monospace", fontSize: "0.74rem", fontWeight: 700, color: "#3D765D" }}>
                  03
                </Typography>
              </Box>

              <Box
                sx={{
                  position: "relative",
                  borderRadius: "12px",
                  overflow: "hidden",
                  border: "1px solid rgba(24, 61, 53, 0.12)",
                  aspectRatio: "16 / 11",
                  mb: 2,
                }}
              >
                <IndustryLoadingImage
                  src="/images/industries/manufacturing/mfg-hero-showcase.jpg"
                  alt="Manufacturing exhibition and product samples showcase ad concept"
                  sizes="340px"
                />
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    p: 1.4,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        display: "inline-block",
                        px: 1,
                        py: 0.3,
                        borderRadius: "9999px",
                        bgcolor: "#FFFFFF",
                        fontSize: "0.64rem",
                        fontWeight: 700,
                        color: "#183D35",
                      }}
                    >
                      Industrial Expo Announcement
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      bgcolor: "#FFFFFF",
                      p: 1.2,
                      borderRadius: "10px",
                      border: "1px solid rgba(24, 61, 53, 0.12)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 1,
                    }}
                  >
                    <Box>
                      <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#183D35" }}>
                        Explore Samples at Hall 04
                      </Typography>
                      <Typography sx={{ fontSize: "0.66rem", color: "#52525B" }}>
                        Book a factory or booth discussion
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        px: 1.1,
                        py: 0.45,
                        borderRadius: "9999px",
                        bgcolor: "#3D765D",
                        color: "#FFFFFF",
                        fontSize: "0.66rem",
                        fontWeight: 600,
                        flexShrink: 0,
                      }}
                    >
                      Enquire
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box>
              <Typography variant="h3" sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.2rem", color: "#183D35", mb: 0.5 }}>
                Exhibitions &amp; Enquiry Campaigns
              </Typography>
              <Typography sx={{ fontSize: "0.86rem", color: "#52525B", lineHeight: 1.6 }}>
                Support trade fair participation and direct quotation enquiries
                around the platforms and budget that fit your market.
              </Typography>
            </Box>
          </Box>
        </IndustryHoverCard>
      </Grid>
    </Grid>
  );
}
