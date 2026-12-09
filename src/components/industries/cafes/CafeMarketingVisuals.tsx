"use client";
import React from "react";
import { Box, Chip, Grid, Stack, Typography } from "@mui/material";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import DirectionsOutlinedIcon from "@mui/icons-material/DirectionsOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import RestaurantMenuOutlinedIcon from "@mui/icons-material/RestaurantMenuOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import PlayCircleOutlineRoundedIcon from "@mui/icons-material/PlayCircleOutlineRounded";
import CollectionsOutlinedIcon from "@mui/icons-material/CollectionsOutlined";
import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";
import {
  IndustryHoverCard,
  IndustryLoadingImage,
  IndustryScrollReveal,
} from "../IndustryMotion";

/**
 * Section 05 Visual: Illustrative Google Search & Business Profile Concept
 * for Alder & Grain Coffee House without fabricated ratings or traffic claims.
 */
export function CafeGoogleProfileConcept() {
  return (
    <IndustryScrollReveal delay={0.1}>
      <Box
        sx={{
          bgcolor: "#FFFFFF",
          borderRadius: "16px",
          border: "1px solid rgba(24, 61, 53, 0.14)",
          boxShadow: "0 10px 28px -14px rgba(24, 61, 53, 0.1)",
          overflow: "hidden",
          transition:
            "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease, border-color 0.35s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            borderColor: "rgba(61, 118, 93, 0.4)",
            boxShadow: "0 20px 42px -14px rgba(24, 61, 53, 0.16)",
            "& .industry-hover-img": {
              transform: "scale(1.04)",
            },
          },
        }}
      >
        <Box
          sx={{
            px: { xs: 2, sm: 3 },
            py: 1.6,
            bgcolor: "#F7F7F2",
            borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1.5,
            flexWrap: "wrap",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              px: 1.8,
              py: 0.7,
              bgcolor: "#FFFFFF",
              borderRadius: "9999px",
              border: "1px solid rgba(24, 61, 53, 0.14)",
              flex: "1 1 220px",
            }}
          >
            <SearchOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
            <Typography sx={{ fontSize: "0.78rem", color: "#183D35", fontWeight: 500 }}>
              specialty coffee shop and bakery near me (illustrative search)
            </Typography>
          </Box>
          <Chip
            label="Illustrative Business Profile"
            size="small"
            sx={{
              bgcolor: "#D8E5D5",
              color: "#183D35",
              fontWeight: 700,
              fontSize: "0.7rem",
              borderRadius: "9999px",
            }}
          />
        </Box>

        <Box sx={{ p: { xs: 2.5, sm: 3 } }}>
          <Grid container spacing={2.5} sx={{ alignItems: "center", mb: 2.5 }}>
            <Grid size={{ xs: 12, sm: 7 }}>
              <Typography
                sx={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: "1.4rem",
                  color: "#183D35",
                  mb: 0.4,
                }}
              >
                Alder &amp; Grain Coffee House
              </Typography>
              <Typography sx={{ fontSize: "0.82rem", color: "#3D765D", fontWeight: 600, mb: 1.2 }}>
                Coffee Shop · Artisan Bakery Cafe (Sample Category)
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.9 }}>
                {[
                  { icon: <LanguageOutlinedIcon sx={{ fontSize: 15 }} />, label: "Website" },
                  { icon: <RestaurantMenuOutlinedIcon sx={{ fontSize: 15 }} />, label: "Menu" },
                  { icon: <DirectionsOutlinedIcon sx={{ fontSize: 15 }} />, label: "Directions" },
                  { icon: <PhoneOutlinedIcon sx={{ fontSize: 15 }} />, label: "Call" },
                ].map((action) => (
                  <Box
                    key={action.label}
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.6,
                      px: 1.4,
                      py: 0.6,
                      borderRadius: "9999px",
                      bgcolor: "#F7F7F2",
                      border: "1px solid rgba(24, 61, 53, 0.14)",
                      color: "#183D35",
                      fontSize: "0.74rem",
                      fontWeight: 600,
                    }}
                  >
                    {action.icon}
                    {action.label}
                  </Box>
                ))}
              </Box>
            </Grid>

            <Grid size={{ xs: 12, sm: 5 }}>
              <Box
                sx={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16 / 10",
                  borderRadius: "12px",
                  overflow: "hidden",
                  bgcolor: "#F7F7F2",
                  border: "1px solid rgba(24, 61, 53, 0.1)",
                }}
              >
                <IndustryLoadingImage
                  src="/images/industries/cafes/cafe-interior-bar.jpg"
                  alt="Illustrative Google Business Profile coffee house photo"
                  sizes="(max-width: 900px) 100vw, 240px"
                />
              </Box>
            </Grid>
          </Grid>

          <Stack spacing={1.2} sx={{ mb: 2.5 }}>
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
              <LocationOnOutlinedIcon sx={{ fontSize: 17, color: "#3D765D", mt: 0.2 }} />
              <Typography sx={{ fontSize: "0.84rem", color: "#52525B" }}>
                <strong style={{ color: "#183D35" }}>Location:</strong> Lane 3, Courtyard Street (Illustrative Sample Address)
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
              <AccessTimeOutlinedIcon sx={{ fontSize: 17, color: "#3D765D", mt: 0.2 }} />
              <Typography sx={{ fontSize: "0.84rem", color: "#52525B" }}>
                <strong style={{ color: "#183D35" }}>Hours:</strong> Open Daily · 8:00 AM – 10:30 PM · Dine-In &amp; Bakery Counter
              </Typography>
            </Box>
          </Stack>

          <Box
            sx={{
              p: 2,
              borderRadius: "12px",
              bgcolor: "#F7F7F2",
              border: "1px solid rgba(24, 61, 53, 0.08)",
            }}
          >
            <Typography
              sx={{
                fontSize: "0.72rem",
                fontWeight: 700,
                color: "#3D765D",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                mb: 1,
              }}
            >
              Clear Menu &amp; Experience Highlights
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
              {[
                "Specialty Espresso",
                "Cold Brew & Matcha",
                "Sourdough Toast",
                "Croissants & Tarts",
                "Wi-Fi & Work Tables",
              ].map((tag) => (
                <Chip
                  key={tag}
                  icon={<CheckCircleOutlineRoundedIcon sx={{ fontSize: 14, color: "#3D765D" }} />}
                  label={tag}
                  size="small"
                  sx={{
                    bgcolor: "#FFFFFF",
                    color: "#183D35",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    border: "1px solid rgba(24, 61, 53, 0.12)",
                  }}
                />
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </IndustryScrollReveal>
  );
}

/**
 * Section 06 Social Media Grid: Cohesive Instagram creative showcase
 * covering all 9 requested formats for fictional Alder & Grain Coffee House.
 */
export function CafeSocialMediaMockupGrid() {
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
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1.5,
          mb: 3,
        }}
      >
        <Typography sx={{ fontSize: "0.86rem", color: "#52525B" }}>
          Coordinated feed posts, carousels, stories, and reel concepts built around fictional{" "}
          <strong style={{ color: "#183D35" }}>Alder &amp; Grain Coffee House</strong> — combining graphic design, content planning, and ongoing social management.
        </Typography>
        <Chip
          label="Illustrative Portfolio Concepts"
          size="small"
          sx={{
            bgcolor: "#D8E5D5",
            color: "#183D35",
            fontWeight: 700,
            fontSize: "0.72rem",
            borderRadius: "9999px",
          }}
        />
      </Box>

      <Grid container spacing={2.5}>
        {/* 1. Signature Coffee & Beverage Posts */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <IndustryHoverCard delay={0.04}>
            <Box sx={cardSurfaceSx}>
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "1 / 1", bgcolor: "#F7F7F2", overflow: "hidden" }}>
                <IndustryLoadingImage
                  src="/images/industries/cafes/cafe-espresso-latte.jpg"
                  alt="Signature coffee and croissant Instagram post concept"
                  sizes="(max-width: 900px) 100vw, 280px"
                />
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 10,
                    left: 10,
                    right: 10,
                    bgcolor: "rgba(255, 255, 255, 0.94)",
                    borderRadius: "10px",
                    p: 1.2,
                    border: "1px solid rgba(24, 61, 53, 0.12)",
                  }}
                >
                  <Typography sx={{ fontSize: "0.66rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                    Signature Brew
                  </Typography>
                  <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#183D35" }}>
                    Single-Origin House Cortado
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ p: 2 }}>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                  01 · Signature Coffee Posts
                </Typography>
                <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                  Highlights espresso craft, origin notes, and morning beverage pairings cleanly.
                </Typography>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 2. Food & Dessert Highlights */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <IndustryHoverCard delay={0.09}>
            <Box sx={cardSurfaceSx}>
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "1 / 1", bgcolor: "#F7F7F2", overflow: "hidden" }}>
                <IndustryLoadingImage
                  src="/images/industries/cafes/cafe-dessert-tart.jpg"
                  alt="Artisanal berry chocolate tart dessert post concept"
                  sizes="(max-width: 900px) 100vw, 280px"
                />
                <Box
                  sx={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    bgcolor: "#FFFFFF",
                    px: 1.2,
                    py: 0.4,
                    borderRadius: "9999px",
                    border: "1px solid rgba(24, 61, 53, 0.12)",
                  }}
                >
                  <Typography sx={{ fontSize: "0.66rem", fontWeight: 700, color: "#183D35" }}>
                    Pastry Counter
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ p: 2 }}>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                  02 · Food &amp; Dessert Highlights
                </Typography>
                <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                  Showcases fresh cakes, tarts, and signature plates with natural food presentation.
                </Typography>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 3. New Menu Announcements */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <IndustryHoverCard delay={0.14}>
            <Box sx={cardSurfaceSx}>
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "1 / 1", bgcolor: "#F7F7F2", overflow: "hidden" }}>
                <IndustryLoadingImage
                  src="/images/industries/cafes/cafe-brunch-spread.jpg"
                  alt="Weekend seasonal brunch menu announcement post concept"
                  sizes="(max-width: 900px) 100vw, 280px"
                />
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 10,
                    left: 10,
                    right: 10,
                    bgcolor: "#D8E5D5",
                    borderRadius: "10px",
                    p: 1.2,
                    border: "1px solid rgba(24, 61, 53, 0.14)",
                  }}
                >
                  <Typography sx={{ fontSize: "0.66rem", fontWeight: 700, color: "#183D35", textTransform: "uppercase" }}>
                    New Addition · Saturday Kitchen
                  </Typography>
                  <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#183D35" }}>
                    All-Day Sourdough &amp; Filter Flight
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ p: 2 }}>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                  03 · New Menu Announcements
                </Typography>
                <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                  Introduces seasonal additions and weekend specials clearly to local followers.
                </Typography>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 4. Cafe Ambience & Interior Posts */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <IndustryHoverCard delay={0.19}>
            <Box sx={cardSurfaceSx}>
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "1 / 1", bgcolor: "#F7F7F2", overflow: "hidden" }}>
                <IndustryLoadingImage
                  src="/images/industries/cafes/cafe-interior-bar.jpg"
                  alt="Calm sunlit cafe interior seating post concept"
                  sizes="(max-width: 900px) 100vw, 280px"
                />
                <Box
                  sx={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    bgcolor: "#FFFFFF",
                    px: 1.2,
                    py: 0.4,
                    borderRadius: "9999px",
                    border: "1px solid rgba(24, 61, 53, 0.12)",
                  }}
                >
                  <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#183D35" }}>
                    Morning Spaces
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ p: 2 }}>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                  04 · Ambience &amp; Interiors
                </Typography>
                <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                  Conveys seating calm, natural lighting, and atmosphere so guests want to visit.
                </Typography>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 5. Promotional & Seasonal Creatives + 6. Instagram Carousel Designs */}
        <Grid size={{ xs: 12, md: 7 }}>
          <IndustryHoverCard delay={0.08}>
            <Box sx={{ ...cardSurfaceSx, p: 2.5, justifyContent: "space-between" }}>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1, mb: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                  <CollectionsOutlinedIcon sx={{ fontSize: 17, color: "#3D765D" }} />
                  <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                    05 &amp; 06 · Seasonal Offer &amp; Multi-Slide Instagram Carousel
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "0.72rem", fontFamily: "monospace", color: "#52525B" }}>
                  Slides 01–03
                </Typography>
              </Box>

              <Grid container spacing={1.5} sx={{ mb: 2 }}>
                {[
                  {
                    slide: "01 / 04",
                    tag: "Carousel Cover",
                    title: "Weekend Pairing Guide: Coffee & Warm Viennoiserie",
                    bg: "#F7F7F2",
                  },
                  {
                    slide: "02 / 04",
                    tag: "Seasonal Offer",
                    title: "Any Pour-Over + Butter Croissant · Served Till Noon",
                    bg: "#D8E5D5",
                  },
                  {
                    slide: "03 / 04",
                    tag: "Location Note",
                    title: "Find Us at Lane 3 · Courtyard Outdoor Patio Open",
                    bg: "#F7F7F2",
                  },
                ].map((card) => (
                  <Grid size={{ xs: 12, sm: 4 }} key={card.slide}>
                    <Box
                      sx={{
                        height: "100%",
                        minHeight: 145,
                        bgcolor: card.bg,
                        borderRadius: "10px",
                        p: 1.6,
                        border: "1px solid rgba(24, 61, 53, 0.1)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Typography sx={{ fontSize: "0.64rem", fontWeight: 700, fontFamily: "monospace", color: "#3D765D" }}>
                          {card.slide}
                        </Typography>
                        <Typography sx={{ fontSize: "0.62rem", fontWeight: 700, color: "#183D35", textTransform: "uppercase" }}>
                          {card.tag}
                        </Typography>
                      </Box>
                      <Typography sx={{ fontSize: "0.78rem", fontWeight: 600, color: "#183D35", lineHeight: 1.4, mt: 1.5 }}>
                        {card.title}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                Structured graphic carousels and promotional creatives that spotlight seasonal cafe bundles without cluttered discount posters.
              </Typography>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 7. Reel Cover + 8. Stories Daily Specials */}
        <Grid size={{ xs: 12, sm: 6, md: 5 }}>
          <IndustryHoverCard delay={0.14}>
            <Box sx={{ ...cardSurfaceSx, p: 2.5, justifyContent: "space-between" }}>
              <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 1.8 }}>
                07 &amp; 08 · Reel Cover &amp; Daily Stories
              </Typography>

              <Grid container spacing={1.8} sx={{ mb: 2 }}>
                <Grid size={{ xs: 6 }}>
                  <Box
                    sx={{
                      position: "relative",
                      aspectRatio: "4 / 5",
                      borderRadius: "12px",
                      overflow: "hidden",
                      border: "1px solid rgba(24, 61, 53, 0.12)",
                    }}
                  >
                    <IndustryLoadingImage
                      src="/images/industries/cafes/cafe-iced-coffee.jpg"
                      alt="Iced coffee reel cover concept"
                      sizes="220px"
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
                        <Box sx={{ px: 0.9, py: 0.25, borderRadius: "9999px", bgcolor: "#FFFFFF", fontSize: "0.6rem", fontWeight: 700, color: "#183D35" }}>
                          REEL COVER
                        </Box>
                        <PlayCircleOutlineRoundedIcon sx={{ fontSize: 20, color: "#183D35", bgcolor: "#FFFFFF", borderRadius: "50%" }} />
                      </Box>
                      <Box sx={{ bgcolor: "#FFFFFF", p: 1, borderRadius: "8px", border: "1px solid rgba(24, 61, 53, 0.12)" }}>
                        <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#183D35", lineHeight: 1.3 }}>
                          How We Brew Our Iced Tonic
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Grid>

                <Grid size={{ xs: 6 }}>
                  <Box
                    sx={{
                      position: "relative",
                      aspectRatio: "4 / 5",
                      borderRadius: "12px",
                      overflow: "hidden",
                      border: "1px solid rgba(24, 61, 53, 0.12)",
                    }}
                  >
                    <IndustryLoadingImage
                      src="/images/industries/cafes/cafe-pastry-counter.jpg"
                      alt="Daily bakery batch Instagram story concept"
                      sizes="220px"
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
                      <Box sx={{ display: "flex", gap: 0.5 }}>
                        <Box sx={{ flex: 1, height: 3, borderRadius: "9999px", bgcolor: "#FFFFFF" }} />
                        <Box sx={{ flex: 1, height: 3, borderRadius: "9999px", bgcolor: "rgba(255,255,255,0.5)" }} />
                        <Box sx={{ flex: 1, height: 3, borderRadius: "9999px", bgcolor: "rgba(255,255,255,0.5)" }} />
                      </Box>
                      <Box sx={{ bgcolor: "#FFFFFF", p: 1, borderRadius: "8px", border: "1px solid rgba(24, 61, 53, 0.12)" }}>
                        <Typography sx={{ fontSize: "0.62rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                          Daily Story Update
                        </Typography>
                        <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#183D35", lineHeight: 1.3 }}>
                          Fresh Croissants Out of the Oven · 10 AM
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Grid>
              </Grid>

              <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                Consistent vertical covers for coffee preparation reels and daily batch stories.
              </Typography>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 9. Brand Identity & Visual Consistency Bar */}
        <Grid size={{ xs: 12 }}>
          <IndustryHoverCard delay={0.1} lift={-3}>
            <Box
              sx={{
                ...cardSurfaceSx,
                p: { xs: 2.5, sm: 3 },
                flexDirection: { xs: "column", md: "row" },
                alignItems: { xs: "flex-start", md: "center" },
                justifyContent: "space-between",
                gap: 2.5,
              }}
            >
              <Box sx={{ maxWidth: 640 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.6 }}>
                  <PaletteOutlinedIcon sx={{ fontSize: 18, color: "#3D765D" }} />
                  <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                    09 · Brand Identity &amp; Visual Consistency
                  </Typography>
                </Box>
                <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.25rem", color: "#183D35", mb: 0.5 }}>
                  One Recognizable Feed Style Across Posts, Stories &amp; Reels
                </Typography>
                <Typography sx={{ fontSize: "0.86rem", color: "#52525B", lineHeight: 1.6 }}>
                  Warm daylight photography, restrained palette, clean typography, and balanced layouts keep every update clearly recognizable as your cafe.
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, flexWrap: "wrap" }}>
                {[
                  { hex: "#F7F7F2", label: "Warm Canvas" },
                  { hex: "#D8E5D5", label: "Soft Sage" },
                  { hex: "#3D765D", label: "Botanical Green" },
                  { hex: "#183D35", label: "Deep Roast" },
                ].map((swatch) => (
                  <Box
                    key={swatch.hex}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.8,
                      px: 1.2,
                      py: 0.7,
                      borderRadius: "9999px",
                      bgcolor: "#F7F7F2",
                      border: "1px solid rgba(24, 61, 53, 0.12)",
                    }}
                  >
                    <Box
                      sx={{
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        bgcolor: swatch.hex,
                        border: "1px solid rgba(24, 61, 53, 0.2)",
                      }}
                    />
                    <Typography sx={{ fontSize: "0.72rem", fontWeight: 600, color: "#183D35" }}>
                      {swatch.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>
      </Grid>
    </Box>
  );
}

/**
 * Section 07 Visuals: Three Paid Advertising Creative Concepts
 * (Meta Feed Ad, Instagram Story Ad, Google Search Ad) — no fake metrics or spend data.
 */
export function CafePaidAdvertisingShowcase() {
  return (
    <Grid container spacing={3}>
      {/* 1. Local Awareness Meta Feed Ad Concept */}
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
                "& .industry-hover-img": { transform: "scale(1.04)" },
              },
            }}
          >
            <Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
                <Chip
                  label="Meta Feed Ad Concept"
                  size="small"
                  sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 700, fontSize: "0.7rem" }}
                />
                <Typography sx={{ fontFamily: "monospace", fontSize: "0.74rem", fontWeight: 700, color: "#3D765D" }}>
                  01
                </Typography>
              </Box>

              {/* Feed Post Mockup */}
              <Box
                sx={{
                  borderRadius: "12px",
                  border: "1px solid rgba(24, 61, 53, 0.12)",
                  overflow: "hidden",
                  bgcolor: "#F7F7F2",
                  mb: 2,
                }}
              >
                <Box sx={{ px: 1.5, py: 1, bgcolor: "#FFFFFF", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#183D35" }}>
                    Alder &amp; Grain Coffee House
                  </Typography>
                  <Typography sx={{ fontSize: "0.64rem", color: "#52525B" }}>
                    Sponsored (Concept)
                  </Typography>
                </Box>
                <Box sx={{ position: "relative", width: "100%", aspectRatio: "16 / 10", overflow: "hidden" }}>
                  <IndustryLoadingImage
                    src="/images/industries/cafes/cafe-interior-bar.jpg"
                    alt="Meta feed awareness ad concept for neighborhood coffee shop"
                    sizes="340px"
                  />
                </Box>
                <Box sx={{ p: 1.4, bgcolor: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                  <Box>
                    <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#183D35" }}>
                      Quiet Tables &amp; Morning Coffee Nearby
                    </Typography>
                    <Typography sx={{ fontSize: "0.68rem", color: "#52525B" }}>
                      Open daily from 8:00 AM
                    </Typography>
                  </Box>
                  <Box sx={{ px: 1.2, py: 0.5, borderRadius: "6px", bgcolor: "#183D35", color: "#FFFFFF", fontSize: "0.68rem", fontWeight: 600, flexShrink: 0 }}>
                    Get Directions
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box>
              <Typography variant="h3" sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.22rem", color: "#183D35", mb: 0.6 }}>
                Local Awareness Campaigns
              </Typography>
              <Typography sx={{ fontSize: "0.88rem", color: "#52525B", lineHeight: 1.6 }}>
                Introduce your cafe to people in selected nearby areas.
              </Typography>
            </Box>
          </Box>
        </IndustryHoverCard>
      </Grid>

      {/* 2. Menu & Product Promotions — Instagram Story Concept */}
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
                  label="Instagram Story Concept"
                  size="small"
                  sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 700, fontSize: "0.7rem" }}
                />
                <Typography sx={{ fontFamily: "monospace", fontSize: "0.74rem", fontWeight: 700, color: "#3D765D" }}>
                  02
                </Typography>
              </Box>

              {/* Story Ad Frame Mockup */}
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
                  src="/images/industries/cafes/cafe-iced-coffee.jpg"
                  alt="Instagram story promotion concept for seasonal iced coffee"
                  sizes="340px"
                />
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    p: 1.5,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Typography sx={{ px: 1, py: 0.3, borderRadius: "9999px", bgcolor: "#FFFFFF", fontSize: "0.64rem", fontWeight: 700, color: "#183D35" }}>
                      Alder &amp; Grain · Seasonal Menu
                    </Typography>
                  </Box>
                  <Box sx={{ bgcolor: "#FFFFFF", p: 1.3, borderRadius: "10px", border: "1px solid rgba(24, 61, 53, 0.12)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                    <Box>
                      <Typography sx={{ fontSize: "0.76rem", fontWeight: 700, color: "#183D35" }}>
                        Citrus Cold Brew &amp; Fruit Tart Pairing
                      </Typography>
                      <Typography sx={{ fontSize: "0.66rem", color: "#52525B" }}>
                        Concept promotional story card
                      </Typography>
                    </Box>
                    <Box sx={{ px: 1.1, py: 0.45, borderRadius: "9999px", bgcolor: "#3D765D", color: "#FFFFFF", fontSize: "0.66rem", fontWeight: 600, flexShrink: 0 }}>
                      View Menu
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box>
              <Typography variant="h3" sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.22rem", color: "#183D35", mb: 0.6 }}>
                Menu &amp; Product Promotions
              </Typography>
              <Typography sx={{ fontSize: "0.88rem", color: "#52525B", lineHeight: 1.6 }}>
                Highlight signature beverages, popular dishes, new arrivals, and seasonal specials.
              </Typography>
            </Box>
          </Box>
        </IndustryHoverCard>
      </Grid>

      {/* 3. Special Offers & Events — Google Search Ad Concept */}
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
              },
            }}
          >
            <Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
                <Chip
                  label="Google Search Ad Concept"
                  size="small"
                  sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 700, fontSize: "0.7rem" }}
                />
                <Typography sx={{ fontFamily: "monospace", fontSize: "0.74rem", fontWeight: 700, color: "#3D765D" }}>
                  03
                </Typography>
              </Box>

              {/* Google Search Text Ad Preview */}
              <Box
                sx={{
                  p: 2,
                  borderRadius: "12px",
                  bgcolor: "#F7F7F2",
                  border: "1px solid rgba(24, 61, 53, 0.12)",
                  mb: 2,
                }}
              >
                <Typography sx={{ fontSize: "0.66rem", fontWeight: 700, color: "#183D35", mb: 0.4 }}>
                  Sponsored · Advertising Concept
                </Typography>
                <Typography sx={{ fontSize: "0.72rem", fontFamily: "monospace", color: "#52525B", mb: 0.8 }}>
                  alderandgrain.example/events
                </Typography>
                <Typography sx={{ fontSize: "0.94rem", fontWeight: 700, color: "#183D35", lineHeight: 1.3, mb: 0.7 }}>
                  Alder &amp; Grain Coffee House | Seasonal Brunch &amp; Weekend Tastings
                </Typography>
                <Typography sx={{ fontSize: "0.78rem", color: "#52525B", lineHeight: 1.55, mb: 1.2 }}>
                  Explore our weekend tasting flights, artisan bakery plates, and group seating options in Courtyard Street.
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                  {["Weekend Specials", "Outdoor Patio", "Open Daily 8 AM"].map((ext) => (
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
              <Typography variant="h3" sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.22rem", color: "#183D35", mb: 0.6 }}>
                Special Offers &amp; Events
              </Typography>
              <Typography sx={{ fontSize: "0.88rem", color: "#52525B", lineHeight: 1.6 }}>
                Promote limited-time offers, festive menus, cafe events, and special experiences.
              </Typography>
            </Box>
          </Box>
        </IndustryHoverCard>
      </Grid>
    </Grid>
  );
}
