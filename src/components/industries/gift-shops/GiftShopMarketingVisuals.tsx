"use client";
import React from "react";
import { Box, Chip, Grid, Stack, Typography } from "@mui/material";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import DirectionsOutlinedIcon from "@mui/icons-material/DirectionsOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import CardGiftcardOutlinedIcon from "@mui/icons-material/CardGiftcardOutlined";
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
 * Section 06 Visual: Illustrative Google Search & Business Profile Concept
 * for fictional Verve & Ribbon Gift Studio without fabricated ratings or ranking claims.
 */
export function GiftShopGoogleProfileConcept() {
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
        {/* Simulated Local Search Bar */}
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
              personalised gifts &amp; birthday gift hampers near me (illustrative search)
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
                Verve &amp; Ribbon Gift Studio
              </Typography>
              <Typography sx={{ fontSize: "0.82rem", color: "#3D765D", fontWeight: 600, mb: 1.2 }}>
                Gift Shop · Personalised Gifts &amp; Hampers (Sample Category)
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.9 }}>
                {[
                  { icon: <LanguageOutlinedIcon sx={{ fontSize: 15 }} />, label: "Website" },
                  { icon: <CardGiftcardOutlinedIcon sx={{ fontSize: 15 }} />, label: "Collections" },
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
                  src="/images/industries/gift-shops/gift-shop-hero-curated.jpg"
                  alt="Illustrative Google Business Profile gift shop collection photo"
                  sizes="(max-width: 900px) 100vw, 240px"
                />
              </Box>
            </Grid>
          </Grid>

          <Stack spacing={1.2} sx={{ mb: 2.5 }}>
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
              <LocationOnOutlinedIcon sx={{ fontSize: 17, color: "#3D765D", mt: 0.2 }} />
              <Typography sx={{ fontSize: "0.84rem", color: "#52525B" }}>
                <strong style={{ color: "#183D35" }}>Location:</strong> Shop No. 12, Market Arcade (Illustrative Address)
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
              <AccessTimeOutlinedIcon sx={{ fontSize: 17, color: "#3D765D", mt: 0.2 }} />
              <Typography sx={{ fontSize: "0.84rem", color: "#52525B" }}>
                <strong style={{ color: "#183D35" }}>Hours:</strong> Open Daily · 10:30 AM – 9:00 PM · Walk-In &amp; Custom Orders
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
              Local Search &amp; Category Highlights
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
              {[
                "Gift Shops Nearby",
                "Personalised Gifts",
                "Birthday Gift Hampers",
                "Home Decor & Candles",
                "Festive & Wedding Boxes",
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
 * Section 07 Visual: Instagram-style Gift Shop Social Media & Graphic Design Showcase
 * covering product showcases, personalised gift demos, hamper packaging, carousels, reels, and stories.
 */
export function GiftShopSocialMediaMockupGrid() {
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
          Coordinated feed posts, graphic carousels, story updates, and reel covers designed around fictional{" "}
          <strong style={{ color: "#183D35" }}>Verve &amp; Ribbon Gift Studio</strong>.
        </Typography>
        <Chip
          label="Illustrative Social & Graphic Concepts"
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
        {/* 1. Product Photography & Showcases */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <IndustryHoverCard delay={0.04}>
            <Box sx={cardSurfaceSx}>
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "1 / 1", bgcolor: "#F7F7F2", overflow: "hidden" }}>
                <IndustryLoadingImage
                  src="/images/industries/gift-shops/gift-botanical-set.jpg"
                  alt="Product photography showcase of botanical gift jar and apothecary bottle"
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
                    Product Showcase
                  </Typography>
                  <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#183D35" }}>
                    Botanical Self-Care Gift Duo
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ p: 2 }}>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                  01 · Product Showcases
                </Typography>
                <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                  Highlights textures, craftsmanship, and gift-ready presentation in natural light.
                </Typography>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 2. Personalised Gift Demonstrations */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <IndustryHoverCard delay={0.09}>
            <Box sx={cardSurfaceSx}>
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "1 / 1", bgcolor: "#F7F7F2", overflow: "hidden" }}>
                <IndustryLoadingImage
                  src="/images/industries/gift-shops/gift-handcrafted-parcel.jpg"
                  alt="Personalised gift wrapping and custom ribbon demonstration post concept"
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
                    Custom Name &amp; Note
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ p: 2 }}>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                  02 · Personalised Gift Demos
                </Typography>
                <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                  Shows custom engraving, monogramming, and handwritten message cards up close.
                </Typography>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 3. Gift Hamper & Packaging Showcases */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <IndustryHoverCard delay={0.14}>
            <Box sx={cardSurfaceSx}>
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "1 / 1", bgcolor: "#F7F7F2", overflow: "hidden" }}>
                <IndustryLoadingImage
                  src="/images/industries/gift-shops/gift-box-hamper.jpg"
                  alt="Artisanal gift hamper packing with candles and dried flowers"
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
                    Behind the Wrapping Table
                  </Typography>
                  <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#183D35" }}>
                    Custom Candle &amp; Floral Hampers
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ p: 2 }}>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                  03 · Hamper &amp; Packaging
                </Typography>
                <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                  Builds trust by showing how thoughtful hampers are assembled and ribbon-wrapped.
                </Typography>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 4. New Arrivals & Collection Launches */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <IndustryHoverCard delay={0.19}>
            <Box sx={cardSurfaceSx}>
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "1 / 1", bgcolor: "#F7F7F2", overflow: "hidden" }}>
                <IndustryLoadingImage
                  src="/images/industries/gift-shops/gift-home-decor.jpg"
                  alt="New arrival home decor ceramic vases and wooden accents gift post"
                  sizes="(max-width: 900px) 100vw, 280px"
                />
                <Box
                  sx={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    bgcolor: "#183D35",
                    px: 1.2,
                    py: 0.4,
                    borderRadius: "9999px",
                  }}
                >
                  <Typography sx={{ fontSize: "0.66rem", fontWeight: 700, color: "#FFFFFF" }}>
                    New Arrival
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ p: 2 }}>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                  04 · New Collection Launches
                </Typography>
                <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                  Introduces new home decor pieces, ceramics, and seasonal stock to followers.
                </Typography>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 5 & 6. Graphic Design Creatives: Multi-Slide Occasion & Festival Carousel */}
        <Grid size={{ xs: 12, md: 7 }}>
          <IndustryHoverCard delay={0.08}>
            <Box sx={{ ...cardSurfaceSx, p: 2.5, justifyContent: "space-between" }}>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1, mb: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                  <CollectionsOutlinedIcon sx={{ fontSize: 17, color: "#3D765D" }} />
                  <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                    05 &amp; 06 · Occasion Gift Ideas &amp; Festive Graphic Carousel
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: "0.72rem", fontFamily: "monospace", color: "#52525B" }}>
                  Graphic Design Slides 01–03
                </Typography>
              </Box>

              <Grid container spacing={1.5} sx={{ mb: 2 }}>
                {[
                  {
                    slide: "01 / 04",
                    tag: "Birthday Ideas",
                    title: "5 Thoughtful Birthday Gift Boxes Under ₹1,500",
                    bg: "#F7F7F2",
                    accent: "#3D765D",
                    text: "#183D35",
                  },
                  {
                    slide: "02 / 04",
                    tag: "Festive Promo",
                    title: "Diwali & Wedding Hamper Pre-Bookings Now Open",
                    bg: "#D8E5D5",
                    accent: "#183D35",
                    text: "#183D35",
                  },
                  {
                    slide: "03 / 04",
                    tag: "Anniversary",
                    title: "Custom Engraved Keepsakes + Handwritten Note Card",
                    bg: "#183D35",
                    accent: "#D8E5D5",
                    text: "#FFFFFF",
                  },
                ].map((card) => (
                  <Grid size={{ xs: 12, sm: 4 }} key={card.slide}>
                    <Box
                      sx={{
                        height: "100%",
                        minHeight: 150,
                        bgcolor: card.bg,
                        borderRadius: "10px",
                        p: 1.7,
                        border: "1px solid rgba(24, 61, 53, 0.1)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Typography sx={{ fontSize: "0.64rem", fontWeight: 700, fontFamily: "monospace", color: card.accent }}>
                          {card.slide}
                        </Typography>
                        <Typography sx={{ fontSize: "0.62rem", fontWeight: 700, color: card.accent, textTransform: "uppercase" }}>
                          {card.tag}
                        </Typography>
                      </Box>
                      <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "0.95rem", color: card.text, lineHeight: 1.32, mt: 1.5 }}>
                        {card.title}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                Clean graphic design carousels and promotional creatives tailored for birthdays, anniversaries, weddings, and seasonal festivals.
              </Typography>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 7 & 8. Reel Cover + Instagram Story Sequence */}
        <Grid size={{ xs: 12, sm: 6, md: 5 }}>
          <IndustryHoverCard delay={0.14}>
            <Box sx={{ ...cardSurfaceSx, p: 2.5, justifyContent: "space-between" }}>
              <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 1.8 }}>
                07 &amp; 08 · Reel Cover &amp; Gift Story Formats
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
                      src="/images/industries/gift-shops/gift-celebration-box.jpg"
                      alt="Gift wrapping reel cover design concept"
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
                          3 Ways to Personalise a Birthday Box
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
                      src="/images/industries/gift-shops/gift-candle-evening.jpg"
                      alt="Scented candle seasonal promotion Instagram story concept"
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
                          Story Highlight
                        </Typography>
                        <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#183D35", lineHeight: 1.3 }}>
                          Festive Candle Hampers Ready · Enquire via DM
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Grid>
              </Grid>

              <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                Cohesive reel thumbnails and story templates for unboxing clips, gift guides, and festive launches.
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
                    Consistent Visual Branding Across Every Format
                  </Typography>
                </Box>
                <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.25rem", color: "#183D35", mb: 0.5 }}>
                  Unified Typography, Photography &amp; Graphic Templates
                </Typography>
                <Typography sx={{ fontSize: "0.86rem", color: "#52525B", lineHeight: 1.6 }}>
                  Coordinated colour palettes, thoughtful packaging visuals, and structured layouts ensure your gift shop&apos;s posts, reels, and seasonal banners look unmistakably yours.
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, flexWrap: "wrap" }}>
                {[
                  { hex: "#F7F7F2", label: "Warm Ivory" },
                  { hex: "#D8E5D5", label: "Soft Sage" },
                  { hex: "#3D765D", label: "Botanical Green" },
                  { hex: "#183D35", label: "Deep Forest" },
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
 * Section 08 Visuals: Three Paid Advertising Creative Concepts for Seasonal & Occasion Gift Campaigns
 * (Meta Feed Ad, Instagram Story Ad, Google Search Ad) — no fake performance or sales claims.
 */
export function GiftShopPaidAdvertisingShowcase() {
  return (
    <Grid container spacing={3}>
      {/* 1. Diwali & Festive Collection Meta Feed Ad Concept */}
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
                    Verve &amp; Ribbon Gift Studio
                  </Typography>
                  <Typography sx={{ fontSize: "0.64rem", color: "#52525B" }}>
                    Sponsored (Concept)
                  </Typography>
                </Box>
                <Box sx={{ position: "relative", width: "100%", aspectRatio: "16 / 10", overflow: "hidden" }}>
                  <IndustryLoadingImage
                    src="/images/industries/gift-shops/gift-shop-hero-curated.jpg"
                    alt="Diwali and festive gift hamper Meta feed ad concept"
                    sizes="340px"
                  />
                </Box>
                <Box sx={{ p: 1.4, bgcolor: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                  <Box>
                    <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#183D35" }}>
                      Diwali &amp; Festive Gift Hampers
                    </Typography>
                    <Typography sx={{ fontSize: "0.68rem", color: "#52525B" }}>
                      Custom packaging for family &amp; corporate gifting
                    </Typography>
                  </Box>
                  <Box sx={{ px: 1.2, py: 0.5, borderRadius: "6px", bgcolor: "#183D35", color: "#FFFFFF", fontSize: "0.68rem", fontWeight: 600, flexShrink: 0 }}>
                    Enquire Now
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box>
              <Typography variant="h3" sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.22rem", color: "#183D35", mb: 0.6 }}>
                Festive &amp; Seasonal Campaigns
              </Typography>
              <Typography sx={{ fontSize: "0.88rem", color: "#52525B", lineHeight: 1.6 }}>
                Promote Diwali hampers, Raksha Bandhan gift sets, and Valentine&apos;s Day collections ahead of key shopping dates.
              </Typography>
            </Box>
          </Box>
        </IndustryHoverCard>
      </Grid>

      {/* 2. Personalised & Occasion Gift Promotions — Instagram Story Concept */}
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
                  src="/images/industries/gift-shops/gift-celebration-box.jpg"
                  alt="Birthday and Valentine's Day gift box Instagram story promotion concept"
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
                      Personalised &amp; Occasion Gifts
                    </Typography>
                  </Box>
                  <Box sx={{ bgcolor: "#FFFFFF", p: 1.3, borderRadius: "10px", border: "1px solid rgba(24, 61, 53, 0.12)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                    <Box>
                      <Typography sx={{ fontSize: "0.76rem", fontWeight: 700, color: "#183D35" }}>
                        Custom Name Boxes &amp; Celebration Hampers
                      </Typography>
                      <Typography sx={{ fontSize: "0.66rem", color: "#52525B" }}>
                        Birthdays, anniversaries &amp; special offers
                      </Typography>
                    </Box>
                    <Box sx={{ px: 1.1, py: 0.45, borderRadius: "9999px", bgcolor: "#3D765D", color: "#FFFFFF", fontSize: "0.66rem", fontWeight: 600, flexShrink: 0 }}>
                      View Gifts
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box>
              <Typography variant="h3" sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.22rem", color: "#183D35", mb: 0.6 }}>
                Personalised &amp; New Launches
              </Typography>
              <Typography sx={{ fontSize: "0.88rem", color: "#52525B", lineHeight: 1.6 }}>
                Showcase custom gifting options, birthday and anniversary highlights, special offers, and new product launches.
              </Typography>
            </Box>
          </Box>
        </IndustryHoverCard>
      </Grid>

      {/* 3. Wedding & Corporate Gifting — Google Search Ad Concept */}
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
                  verveandribbon.example/custom-gifting
                </Typography>
                <Typography sx={{ fontSize: "0.94rem", fontWeight: 700, color: "#183D35", lineHeight: 1.3, mb: 0.7 }}>
                  Verve &amp; Ribbon | Wedding Favours &amp; Corporate Gift Hampers
                </Typography>
                <Typography sx={{ fontSize: "0.78rem", color: "#52525B", lineHeight: 1.55, mb: 1.2 }}>
                  Explore curated wedding return gifts, corporate hampers, and personalised keepsakes with custom packaging enquiries.
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                  {["Corporate Hampers", "Wedding Favours", "Custom Name Gifts"].map((ext) => (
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
                Wedding &amp; Corporate Gifting
              </Typography>
              <Typography sx={{ fontSize: "0.88rem", color: "#52525B", lineHeight: 1.6 }}>
                Reach local buyers actively searching for wedding return favours, bulk hampers, and custom celebration gifts.
              </Typography>
            </Box>
          </Box>
        </IndustryHoverCard>
      </Grid>
    </Grid>
  );
}
