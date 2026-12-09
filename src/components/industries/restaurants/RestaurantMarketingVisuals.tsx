"use client";
import React from "react";
import { Box, Chip, Grid, Stack, Typography } from "@mui/material";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import DirectionsOutlinedIcon from "@mui/icons-material/DirectionsOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import PlayCircleOutlineRoundedIcon from "@mui/icons-material/PlayCircleOutlineRounded";
import {
  IndustryHoverCard,
  IndustryLoadingImage,
  IndustryScrollReveal,
} from "../IndustryMotion";

/**
 * Section 06 Visual: Illustrative Google Search & Business Profile Preview
 * for Saffron & Courtyard Dining without fabricated rankings or review claims.
 */
export function RestaurantGoogleProfileConcept() {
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
              indian &amp; courtyard dining restaurant near me (illustrative)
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
                Saffron &amp; Courtyard Dining
              </Typography>
              <Typography sx={{ fontSize: "0.82rem", color: "#3D765D", fontWeight: 600, mb: 1.2 }}>
                Contemporary Regional Kitchen · Family Dining (Sample Category)
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.9 }}>
                {[
                  { icon: <LanguageOutlinedIcon sx={{ fontSize: 15 }} />, label: "Website" },
                  { icon: <MenuBookOutlinedIcon sx={{ fontSize: 15 }} />, label: "Menu" },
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
                  src="/images/industries/restaurants/restaurant-dining-room.jpg"
                  alt="Illustrative Google Business Profile restaurant dining hall photo"
                  sizes="(max-width: 900px) 100vw, 240px"
                />
              </Box>
            </Grid>
          </Grid>

          <Stack spacing={1.2} sx={{ mb: 2.5 }}>
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
              <LocationOnOutlinedIcon sx={{ fontSize: 17, color: "#3D765D", mt: 0.2 }} />
              <Typography sx={{ fontSize: "0.84rem", color: "#52525B" }}>
                <strong style={{ color: "#183D35" }}>Address:</strong> 14 Heritage Road, Courtyard Enclave (Illustrative Sample)
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
              <AccessTimeOutlinedIcon sx={{ fontSize: 17, color: "#3D765D", mt: 0.2 }} />
              <Typography sx={{ fontSize: "0.84rem", color: "#52525B" }}>
                <strong style={{ color: "#183D35" }}>Hours:</strong> Tue – Sun · 12:00 PM – 11:00 PM · Courtyard &amp; Indoor Dining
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
              Cuisine, Menu &amp; Facility Consistency
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
              {[
                "Regional Indian Mains",
                "Wood-Fired Flatbreads",
                "Family Table Seating",
                "Private Dining Alcove",
                "Zero-Proof Mocktails",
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
 * Section 07 Social Media & Content Creation Grid: Visual-first Instagram
 * and creative design showcase covering all 8 required restaurant formats.
 */
export function RestaurantSocialMediaShowcase() {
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
          Illustrative feed posts, reels, seasonal offers, and story mockups styled around fictional{" "}
          <strong style={{ color: "#183D35" }}>Saffron &amp; Courtyard Dining</strong> — showing graphic design and content creation for restaurants.
        </Typography>
        <Chip
          label="Illustrative Content Concepts"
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
        {/* 1. Signature Dish Photography */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <IndustryHoverCard delay={0.04}>
            <Box sx={cardSurfaceSx}>
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "1 / 1", bgcolor: "#F7F7F2", overflow: "hidden" }}>
                <IndustryLoadingImage
                  src="/images/industries/restaurants/restaurant-signature-plate.jpg"
                  alt="Signature dish photography Instagram post concept"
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
                    Chef&apos;s Spotlight
                  </Typography>
                  <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#183D35" }}>
                    Herb-Crusted Main Course
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ p: 2 }}>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                  01 · Signature Dish Photography
                </Typography>
                <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                  Highlights plating texture and fresh kitchen craft cleanly on Instagram feeds.
                </Typography>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 2. Food Preparation & Presentation Reels */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <IndustryHoverCard delay={0.09}>
            <Box sx={cardSurfaceSx}>
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "1 / 1", bgcolor: "#F7F7F2", overflow: "hidden" }}>
                <IndustryLoadingImage
                  src="/images/industries/restaurants/restaurant-dining-room.jpg"
                  alt="Restaurant ambience and plating preparation reel cover concept"
                  sizes="(max-width: 900px) 100vw, 280px"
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
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Box sx={{ px: 1, py: 0.3, borderRadius: "9999px", bgcolor: "#FFFFFF", fontSize: "0.64rem", fontWeight: 700, color: "#183D35" }}>
                      REEL CONCEPT
                    </Box>
                    <PlayCircleOutlineRoundedIcon sx={{ fontSize: 22, color: "#183D35", bgcolor: "#FFFFFF", borderRadius: "50%" }} />
                  </Box>
                  <Box sx={{ bgcolor: "#FFFFFF", p: 1.1, borderRadius: "8px", border: "1px solid rgba(24, 61, 53, 0.12)" }}>
                    <Typography sx={{ fontSize: "0.76rem", fontWeight: 700, color: "#183D35" }}>
                      Table-Side Pour &amp; Herb Finish
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Box sx={{ p: 2 }}>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                  02 · Preparation &amp; Plating Reels
                </Typography>
                <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                  Short-form video concepts showing kitchen prep, garnishes, and final table service.
                </Typography>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 3. Menu Highlights */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <IndustryHoverCard delay={0.14}>
            <Box sx={cardSurfaceSx}>
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "1 / 1", bgcolor: "#F7F7F2", overflow: "hidden" }}>
                <IndustryLoadingImage
                  src="/images/industries/restaurants/restaurant-appetizer-platter.jpg"
                  alt="Shared starters menu highlight graphic concept"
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
                  <Typography sx={{ fontSize: "0.66rem", fontWeight: 700, color: "#183D35" }}>
                    Starters to Share
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ p: 2 }}>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                  03 · Menu Highlights
                </Typography>
                <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                  Turns key menu sections like small plates and platters into clean graphic features.
                </Typography>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 4. New Dish Announcements */}
        <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
          <IndustryHoverCard delay={0.19}>
            <Box sx={cardSurfaceSx}>
              <Box sx={{ position: "relative", width: "100%", aspectRatio: "1 / 1", bgcolor: "#F7F7F2", overflow: "hidden" }}>
                <IndustryLoadingImage
                  src="/images/industries/restaurants/restaurant-bistro-spread.jpg"
                  alt="New winter kitchen table spread announcement post concept"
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
                  <Typography sx={{ fontSize: "0.64rem", fontWeight: 700, color: "#183D35", textTransform: "uppercase" }}>
                    Now on the Evening Menu
                  </Typography>
                  <Typography sx={{ fontSize: "0.82rem", fontWeight: 700, color: "#183D35" }}>
                    Regional Spice Tasting Spread
                  </Typography>
                </Box>
              </Box>
              <Box sx={{ p: 2 }}>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.4 }}>
                  04 · New Dish Announcements
                </Typography>
                <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                  Introduces new kitchen additions with crisp launch announcements and dish context.
                </Typography>
              </Box>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 5. Special Offers & Seasonal Promotions + 7. Festival & Occasion Creatives */}
        <Grid size={{ xs: 12, md: 6 }}>
          <IndustryHoverCard delay={0.08}>
            <Box sx={{ ...cardSurfaceSx, p: 2.5, justifyContent: "space-between" }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                  05 &amp; 07 · Seasonal Promotions &amp; Occasion Creatives
                </Typography>
                <Chip label="Graphic Design" size="small" sx={{ bgcolor: "#F7F7F2", fontSize: "0.68rem", fontWeight: 600, color: "#183D35" }} />
              </Box>

              <Grid container spacing={1.8} sx={{ mb: 2 }}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: "12px",
                      bgcolor: "#F7F7F2",
                      border: "1px solid rgba(24, 61, 53, 0.1)",
                      height: "100%",
                    }}
                  >
                    <Typography sx={{ fontSize: "0.66rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.8 }}>
                      Seasonal Promo Concept
                    </Typography>
                    <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.18rem", color: "#183D35", mb: 0.8 }}>
                      Midweek Family Lunch Set
                    </Typography>
                    <Typography sx={{ fontSize: "0.78rem", color: "#52525B", lineHeight: 1.5 }}>
                      Clean typography layout sharing curated lunch combos without noisy discount templates.
                    </Typography>
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: "12px",
                      bgcolor: "#D8E5D5",
                      border: "1px solid rgba(24, 61, 53, 0.12)",
                      height: "100%",
                    }}
                  >
                    <Typography sx={{ fontSize: "0.66rem", fontWeight: 700, color: "#183D35", textTransform: "uppercase", mb: 0.8 }}>
                      Festival &amp; Occasion Post
                    </Typography>
                    <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.18rem", color: "#183D35", mb: 0.8 }}>
                      Festive Courtyard Dinner Menu
                    </Typography>
                    <Typography sx={{ fontSize: "0.78rem", color: "#183D35", lineHeight: 1.5 }}>
                      Bespoke occasion creatives for festive celebrations, group dinners, and tasting nights.
                    </Typography>
                  </Box>
                </Grid>
              </Grid>

              <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                Custom graphic design systems built around your menu colors, seasonal themes, and dining occasions.
              </Typography>
            </Box>
          </IndustryHoverCard>
        </Grid>

        {/* 6. Interiors & Ambience + 8. Stories & Promo Campaigns */}
        <Grid size={{ xs: 12, md: 6 }}>
          <IndustryHoverCard delay={0.14}>
            <Box sx={{ ...cardSurfaceSx, p: 2.5, justifyContent: "space-between" }}>
              <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 2 }}>
                06 &amp; 08 · Interiors, Ambience &amp; Stories Campaigns
              </Typography>

              <Grid container spacing={1.8} sx={{ mb: 2 }}>
                <Grid size={{ xs: 6 }}>
                  <Box
                    sx={{
                      position: "relative",
                      aspectRatio: "16 / 11",
                      borderRadius: "12px",
                      overflow: "hidden",
                      border: "1px solid rgba(24, 61, 53, 0.12)",
                    }}
                  >
                    <IndustryLoadingImage
                      src="/images/industries/restaurants/restaurant-dining-room.jpg"
                      alt="Restaurant seating ambience Instagram post concept"
                      sizes="260px"
                    />
                    <Box sx={{ position: "absolute", bottom: 8, left: 8, right: 8, bgcolor: "#FFFFFF", p: 0.9, borderRadius: "8px", border: "1px solid rgba(24, 61, 53, 0.12)" }}>
                      <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#183D35" }}>
                        Inside the Dining Room
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid size={{ xs: 6 }}>
                  <Box
                    sx={{
                      position: "relative",
                      aspectRatio: "16 / 11",
                      borderRadius: "12px",
                      overflow: "hidden",
                      border: "1px solid rgba(24, 61, 53, 0.12)",
                    }}
                  >
                    <IndustryLoadingImage
                      src="/images/industries/restaurants/restaurant-signature-plate.jpg"
                      alt="Evening table reservation story campaign concept"
                      sizes="260px"
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        inset: 0,
                        p: 1,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <Box sx={{ display: "flex", gap: 0.5 }}>
                        <Box sx={{ flex: 1, height: 3, borderRadius: "9999px", bgcolor: "#FFFFFF" }} />
                        <Box sx={{ flex: 1, height: 3, borderRadius: "9999px", bgcolor: "rgba(255,255,255,0.5)" }} />
                      </Box>
                      <Box sx={{ bgcolor: "#FFFFFF", p: 0.9, borderRadius: "8px", border: "1px solid rgba(24, 61, 53, 0.12)" }}>
                        <Typography sx={{ fontSize: "0.62rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                          Story · Tonight
                        </Typography>
                        <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#183D35" }}>
                          Courtyard Tables Ready for Dinner
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Grid>
              </Grid>

              <Typography sx={{ fontSize: "0.84rem", color: "#52525B", lineHeight: 1.55 }}>
                Balanced interior storytelling paired with timely Instagram Stories sharing seating updates and dinner specials.
              </Typography>
            </Box>
          </IndustryHoverCard>
        </Grid>
      </Grid>
    </Box>
  );
}

/**
 * Section 08 Visuals: Paid Advertising Creative Concepts for Restaurants
 * showing Meta Feed Ad, Instagram Story Ad, and Google Search Ad examples.
 */
export function RestaurantPaidAdvertisingShowcase() {
  return (
    <Grid container spacing={3}>
      {/* 1. Meta Feed Ad — Local Restaurant Awareness */}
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
                    Saffron &amp; Courtyard Dining
                  </Typography>
                  <Typography sx={{ fontSize: "0.64rem", color: "#52525B" }}>
                    Sponsored (Concept)
                  </Typography>
                </Box>
                <Box sx={{ position: "relative", width: "100%", aspectRatio: "16 / 10", overflow: "hidden" }}>
                  <IndustryLoadingImage
                    src="/images/industries/restaurants/restaurant-dining-room.jpg"
                    alt="Meta feed local restaurant awareness concept creative"
                    sizes="340px"
                  />
                </Box>
                <Box sx={{ p: 1.4, bgcolor: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                  <Box>
                    <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#183D35" }}>
                      Courtyard Family Dining in Heritage Road
                    </Typography>
                    <Typography sx={{ fontSize: "0.68rem", color: "#52525B" }}>
                      Lunch &amp; Dinner · Open Tue–Sun
                    </Typography>
                  </Box>
                  <Box sx={{ px: 1.2, py: 0.5, borderRadius: "6px", bgcolor: "#183D35", color: "#FFFFFF", fontSize: "0.68rem", fontWeight: 600, flexShrink: 0 }}>
                    View Menu
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box>
              <Typography variant="h3" sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.22rem", color: "#183D35", mb: 0.6 }}>
                Local Awareness &amp; Visits
              </Typography>
              <Typography sx={{ fontSize: "0.88rem", color: "#52525B", lineHeight: 1.6 }}>
                Introduce your dining room, cuisine, and ambience to nearby audiences looking for places to dine.
              </Typography>
            </Box>
          </Box>
        </IndustryHoverCard>
      </Grid>

      {/* 2. Instagram Story Ad — New Menu Launch */}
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
                  src="/images/industries/restaurants/restaurant-signature-plate.jpg"
                  alt="Instagram story new menu dish launch concept creative"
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
                  <Box>
                    <Typography component="span" sx={{ px: 1.1, py: 0.35, borderRadius: "9999px", bgcolor: "#FFFFFF", fontSize: "0.64rem", fontWeight: 700, color: "#183D35" }}>
                      New Chef&apos;s Addition · Sample Ad
                    </Typography>
                  </Box>
                  <Box sx={{ bgcolor: "#FFFFFF", p: 1.3, borderRadius: "10px", border: "1px solid rgba(24, 61, 53, 0.12)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
                    <Box>
                      <Typography sx={{ fontSize: "0.76rem", fontWeight: 700, color: "#183D35" }}>
                        Seasonal Tasting Dishes
                      </Typography>
                      <Typography sx={{ fontSize: "0.66rem", color: "#52525B" }}>
                        Illustrative ad story concept
                      </Typography>
                    </Box>
                    <Box sx={{ px: 1.1, py: 0.45, borderRadius: "9999px", bgcolor: "#3D765D", color: "#FFFFFF", fontSize: "0.66rem", fontWeight: 600, flexShrink: 0 }}>
                      Explore Menu
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box>
              <Typography variant="h3" sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.22rem", color: "#183D35", mb: 0.6 }}>
                Menu &amp; Dish Promotions
              </Typography>
              <Typography sx={{ fontSize: "0.88rem", color: "#52525B", lineHeight: 1.6 }}>
                Spotlight new menu launches and signature dishes visually with clear food imagery.
              </Typography>
            </Box>
          </Box>
        </IndustryHoverCard>
      </Grid>

      {/* 3. Google Search Ad — Offers & Celebrations */}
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
                  saffroncourtyard.example/celebrations
                </Typography>
                <Typography sx={{ fontSize: "0.94rem", fontWeight: 700, color: "#183D35", lineHeight: 1.3, mb: 0.7 }}>
                  Saffron &amp; Courtyard | Seasonal Menus &amp; Private Family Dinners
                </Typography>
                <Typography sx={{ fontSize: "0.78rem", color: "#52525B", lineHeight: 1.55, mb: 1.2 }}>
                  Explore curated group menus, courtyard tables, and festive evening celebrations on Heritage Road.
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                  {["Curated Menu", "Family Celebrations", "Table Enquiries"].map((ext) => (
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
                Offers &amp; Special Events
              </Typography>
              <Typography sx={{ fontSize: "0.88rem", color: "#52525B", lineHeight: 1.6 }}>
                Promote seasonal tasting menus, festive evenings, and group celebrations cleanly.
              </Typography>
            </Box>
          </Box>
        </IndustryHoverCard>
      </Grid>
    </Grid>
  );
}
