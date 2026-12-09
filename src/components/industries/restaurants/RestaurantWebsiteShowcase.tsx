"use client";
import React, { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import {
  restaurantWebsiteFeatures,
  restaurantWebsiteTabs,
} from "./restaurantsData";
import {
  IndustryHoverCard,
  IndustryLoadEntrance,
  IndustryLoadingImage,
  IndustryScrollReveal,
  IndustryTabTransition,
} from "../IndustryMotion";

/**
 * Hero Composite Visual: Desktop restaurant website preview paired with
 * a clean mobile screen frame alongside it (no overlapping occlusion).
 */
export function RestaurantHeroDeviceVisual() {
  return (
    <Box sx={{ position: "relative" }}>
      <IndustryLoadEntrance delay={0.14}>
        <Box
          sx={{
            bgcolor: "#FFFFFF",
            borderRadius: "16px",
            border: "1px solid rgba(24, 61, 53, 0.14)",
            boxShadow: "0 12px 32px -12px rgba(24, 61, 53, 0.1)",
            overflow: "hidden",
            transition:
              "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease, border-color 0.35s ease",
            "&:hover": {
              transform: "translateY(-4px)",
              borderColor: "rgba(61, 118, 93, 0.38)",
              boxShadow: "0 20px 42px -14px rgba(24, 61, 53, 0.16)",
              "& .industry-hover-img": {
                transform: "scale(1.03)",
              },
            },
          }}
        >
          {/* Minimal Browser Top Chrome */}
          <Box
            sx={{
              px: 2.2,
              py: 1.2,
              bgcolor: "#F7F7F2",
              borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
              <Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#D8E5D5" }} />
              <Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#D8E5D5" }} />
              <Box sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: "#D8E5D5" }} />
            </Box>
            <Typography
              sx={{
                fontSize: "0.72rem",
                fontFamily: "monospace",
                color: "#52525B",
                bgcolor: "#FFFFFF",
                px: 1.8,
                py: 0.35,
                borderRadius: "9999px",
                border: "1px solid rgba(24, 61, 53, 0.08)",
              }}
            >
              saffroncourtyard.example
            </Typography>
            <Typography
              sx={{
                fontSize: "0.68rem",
                fontWeight: 600,
                color: "#3D765D",
                textTransform: "uppercase",
                letterSpacing: "0.04em",
              }}
            >
              Concept UI
            </Typography>
          </Box>

          {/* Concept Restaurant Site Navigation */}
          <Box
            sx={{
              px: { xs: 2, sm: 3 },
              py: 1.5,
              borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 1.5,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Box
                sx={{
                  width: 24,
                  height: 24,
                  borderRadius: "6px",
                  bgcolor: "#D8E5D5",
                  color: "#183D35",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <RestaurantOutlinedIcon sx={{ fontSize: 15 }} />
              </Box>
              <Typography sx={{ fontWeight: 700, fontSize: "0.88rem", color: "#183D35" }}>
                Saffron &amp; Courtyard Dining
              </Typography>
            </Box>
            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                alignItems: "center",
                gap: 2,
              }}
            >
              {["Menu", "Specialities", "Gallery", "Reserve"].map((nav) => (
                <Typography
                  key={nav}
                  sx={{ fontSize: "0.76rem", color: "#52525B", fontWeight: 500 }}
                >
                  {nav}
                </Typography>
              ))}
              <Box
                sx={{
                  px: 1.5,
                  py: 0.45,
                  borderRadius: "9999px",
                  bgcolor: "#183D35",
                  color: "#FFFFFF",
                  fontSize: "0.72rem",
                  fontWeight: 600,
                }}
              >
                Table Enquiry
              </Box>
            </Box>
          </Box>

          {/* Desktop Hero Interior */}
          <Box sx={{ p: { xs: 2, sm: 3 } }}>
            <Grid container spacing={2.5} sx={{ alignItems: "center" }}>
              <Grid size={{ xs: 12, sm: 6.5 }}>
                <Chip
                  label="Regional Kitchen & Courtyard Dining"
                  size="small"
                  sx={{
                    bgcolor: "#D8E5D5",
                    color: "#183D35",
                    fontWeight: 600,
                    fontSize: "0.7rem",
                    borderRadius: "9999px",
                    mb: 1.3,
                  }}
                />
                <Typography
                  sx={{
                    fontFamily: '"DM Serif Display", serif',
                    fontSize: { xs: "1.25rem", sm: "1.45rem" },
                    color: "#183D35",
                    lineHeight: 1.2,
                    mb: 1,
                  }}
                >
                  Warm Hospitality, Curated Plates &amp; Unhurried Evenings
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.8rem",
                    color: "#52525B",
                    lineHeight: 1.6,
                    mb: 1.8,
                  }}
                >
                  Explore seasonal small plates, family platters, courtyard seating,
                  and table reservation enquiries in seconds.
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  <Box
                    sx={{
                      px: 1.8,
                      py: 0.75,
                      borderRadius: "9999px",
                      bgcolor: "#3D765D",
                      color: "#FFFFFF",
                      fontSize: "0.74rem",
                      fontWeight: 600,
                    }}
                  >
                    Explore Digital Menu
                  </Box>
                  <Box
                    sx={{
                      px: 1.8,
                      py: 0.75,
                      borderRadius: "9999px",
                      bgcolor: "#F7F7F2",
                      color: "#183D35",
                      border: "1px solid rgba(24, 61, 53, 0.16)",
                      fontSize: "0.74rem",
                      fontWeight: 600,
                    }}
                  >
                    Table Enquiry
                  </Box>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, sm: 5.5 }}>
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
                    src="/images/industries/restaurants/restaurant-bistro-spread.jpg"
                    alt="Curated restaurant dishes spread inside desktop concept mockup"
                    priority
                    sizes="(max-width: 900px) 100vw, 340px"
                  />
                </Box>
              </Grid>
            </Grid>

            {/* Bottom Key Dining Info Strip */}
            <Box
              sx={{
                mt: 2.5,
                pt: 2,
                borderTop: "1px solid rgba(24, 61, 53, 0.08)",
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
                gap: 1.5,
              }}
            >
              {[
                { icon: <AccessTimeOutlinedIcon sx={{ fontSize: 15 }} />, label: "Tue–Sun · 12:00 PM – 11:00 PM" },
                { icon: <LocationOnOutlinedIcon sx={{ fontSize: 15 }} />, label: "14 Heritage Road · Courtyard" },
                { icon: <PhoneOutlinedIcon sx={{ fontSize: 15 }} />, label: "Direct Call & Group Enquiries" },
              ].map((meta) => (
                <Box
                  key={meta.label}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.8,
                    px: 1.2,
                    py: 0.8,
                    borderRadius: "8px",
                    bgcolor: "#F7F7F2",
                  }}
                >
                  <Box sx={{ color: "#3D765D", display: "flex" }}>{meta.icon}</Box>
                  <Typography sx={{ fontSize: "0.72rem", fontWeight: 600, color: "#183D35" }}>
                    {meta.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </IndustryLoadEntrance>

      {/* Bottom Row: Concept Overview + Clean Mobile Mockup */}
      <IndustryLoadEntrance delay={0.24}>
        <Grid container spacing={2.5} sx={{ mt: 2.5, alignItems: "center" }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                p: 2.2,
                borderRadius: "14px",
                bgcolor: "#FFFFFF",
                border: "1px solid rgba(24, 61, 53, 0.12)",
                transition:
                  "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  borderColor: "rgba(61, 118, 93, 0.35)",
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: "#3D765D",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  mb: 0.6,
                }}
              >
                Desktop &amp; Mobile Dining Preview
              </Typography>
              <Typography sx={{ fontSize: "0.82rem", color: "#52525B", lineHeight: 1.6 }}>
                Guests comparing places to dine can browse dishes, pricing, dining
                ambience, and table enquiry options on any device.
              </Typography>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                maxWidth: { xs: "100%", sm: 295 },
                ml: { xs: 0, sm: "auto" },
                bgcolor: "#FFFFFF",
                borderRadius: "20px",
                border: "2px solid #183D35",
                boxShadow: "0 12px 24px -12px rgba(24, 61, 53, 0.14)",
                p: 1.6,
                transition:
                  "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 20px 36px -14px rgba(24, 61, 53, 0.2)",
                },
              }}
            >
              <Box
                sx={{
                  width: 36,
                  height: 4,
                  borderRadius: "9999px",
                  bgcolor: "#D8E5D5",
                  mx: "auto",
                  mb: 1.4,
                }}
              />
              <Box
                sx={{
                  bgcolor: "#F7F7F2",
                  borderRadius: "12px",
                  p: 1.6,
                  border: "1px solid rgba(24, 61, 53, 0.08)",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    color: "#3D765D",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    mb: 0.8,
                  }}
                >
                  Mobile Menu &amp; Reserve UI
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1.4 }}>
                  <Box
                    sx={{
                      position: "relative",
                      width: 48,
                      height: 48,
                      borderRadius: "10px",
                      overflow: "hidden",
                      flexShrink: 0,
                      border: "1px solid rgba(24, 61, 53, 0.12)",
                    }}
                  >
                    <IndustryLoadingImage
                      src="/images/industries/restaurants/restaurant-signature-plate.jpg"
                      alt="Signature restaurant dish inside mobile website preview"
                      sizes="48px"
                    />
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, color: "#183D35", lineHeight: 1.2 }}>
                      Evening Tasting Menu
                    </Typography>
                    <Typography sx={{ fontSize: "0.7rem", color: "#52525B" }}>
                      Starters · Mains · Desserts
                    </Typography>
                  </Box>
                </Box>
                <Stack spacing={0.8}>
                  <Box
                    sx={{
                      py: 0.8,
                      px: 1.2,
                      borderRadius: "9999px",
                      bgcolor: "#183D35",
                      color: "#FFFFFF",
                      fontSize: "0.74rem",
                      fontWeight: 600,
                      textAlign: "center",
                    }}
                  >
                    View Dishes &amp; Prices
                  </Box>
                  <Box
                    sx={{
                      py: 0.72,
                      px: 1.2,
                      borderRadius: "9999px",
                      bgcolor: "#FFFFFF",
                      color: "#183D35",
                      border: "1px solid rgba(24, 61, 53, 0.16)",
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      textAlign: "center",
                    }}
                  >
                    Enquire for Table Reservation
                  </Box>
                </Stack>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </IndustryLoadEntrance>
    </Box>
  );
}

/**
 * Interactive Feature Showcase for Section 05 ("Give Customers a Better Way to Explore Your Restaurant")
 * combining all 8 feature cards with an interactive Desktop + Mobile restaurant website concept.
 */
export function RestaurantWebsiteFeatureShowcase() {
  const [activeTabId, setActiveTabId] =
    useState<(typeof restaurantWebsiteTabs)[number]["id"]>("menu-dishes");

  const activeTab =
    restaurantWebsiteTabs.find((t) => t.id === activeTabId) ||
    restaurantWebsiteTabs[0];

  return (
    <Box>
      {/* 8 Restaurant Website Feature Cards */}
      <Grid container spacing={2.2} sx={{ mb: { xs: 5, md: 6 } }}>
        {restaurantWebsiteFeatures.map((item, idx) => {
          const isLinkedActive = item.tabId === activeTabId;
          return (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.title}>
              <IndustryHoverCard delay={(idx % 4) * 0.06} lift={-4}>
                <Box
                  component="button"
                  type="button"
                  onClick={() => setActiveTabId(item.tabId)}
                  sx={{
                    width: "100%",
                    height: "100%",
                    textAlign: "left",
                    p: 2.6,
                    borderRadius: "14px",
                    bgcolor: isLinkedActive ? "#F7F7F2" : "#FFFFFF",
                    border: "1px solid",
                    borderColor: isLinkedActive
                      ? "#3D765D"
                      : "rgba(24, 61, 53, 0.12)",
                    cursor: "pointer",
                    transition:
                      "border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease",
                    "&:hover": {
                      borderColor: "#3D765D",
                      bgcolor: "#F7F7F2",
                      boxShadow: "0 14px 30px -16px rgba(24, 61, 53, 0.16)",
                    },
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      fontFamily: '"DM Serif Display", serif',
                      fontSize: "1.18rem",
                      fontWeight: 400,
                      color: "#183D35",
                      mb: 0.6,
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.88rem",
                      color: "#52525B",
                      lineHeight: 1.6,
                    }}
                  >
                    {item.desc}
                  </Typography>
                </Box>
              </IndustryHoverCard>
            </Grid>
          );
        })}
      </Grid>

      {/* Interactive Website Interface Preview */}
      <IndustryScrollReveal>
        <Box
          sx={{
            p: { xs: 2.5, sm: 3.5, md: 4 },
            borderRadius: "18px",
            bgcolor: "#F7F7F2",
            border: "1px solid rgba(24, 61, 53, 0.12)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              mb: 3,
            }}
          >
            <Box>
              <Chip
                label="Illustrative Restaurant Website Concept"
                size="small"
                sx={{
                  bgcolor: "#D8E5D5",
                  color: "#183D35",
                  fontWeight: 700,
                  fontSize: "0.72rem",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  borderRadius: "9999px",
                  mb: 1,
                }}
              />
              <Typography
                variant="h3"
                sx={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: { xs: "1.35rem", md: "1.65rem" },
                  fontWeight: 400,
                  color: "#183D35",
                }}
              >
                {activeTab.title}
              </Typography>
              <Typography sx={{ fontSize: "0.92rem", color: "#52525B", mt: 0.4, maxWidth: 640 }}>
                {activeTab.desc}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {restaurantWebsiteTabs.map((tab) => {
                const selected = tab.id === activeTabId;
                return (
                  <Button
                    key={tab.id}
                    onClick={() => setActiveTabId(tab.id)}
                    variant={selected ? "contained" : "outlined"}
                    size="small"
                    sx={{
                      borderRadius: "9999px",
                      px: 2.2,
                      py: 0.75,
                      fontSize: "0.82rem",
                      fontWeight: 600,
                      bgcolor: selected ? "#183D35" : "#FFFFFF",
                      color: selected ? "#FFFFFF" : "#183D35",
                      borderColor: selected ? "#183D35" : "rgba(24, 61, 53, 0.18)",
                      "&:hover": {
                        bgcolor: selected ? "#183D35" : "#FFFFFF",
                        borderColor: "#3D765D",
                      },
                    }}
                  >
                    {tab.tabLabel}
                  </Button>
                );
              })}
            </Box>
          </Box>

          <IndustryTabTransition activeKey={activeTabId}>
            <Grid container spacing={3} sx={{ alignItems: "stretch" }}>
              {/* Desktop Website Screen */}
              <Grid size={{ xs: 12, lg: 8 }}>
                <Box
                  sx={{
                    height: "100%",
                    bgcolor: "#FFFFFF",
                    borderRadius: "14px",
                    border: "1px solid rgba(24, 61, 53, 0.12)",
                    overflow: "hidden",
                  }}
                >
                  <Box
                    sx={{
                      px: 2.5,
                      py: 1.2,
                      borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#183D35" }}>
                      Desktop View · Saffron &amp; Courtyard Dining (Sample)
                    </Typography>
                    <Typography sx={{ fontSize: "0.72rem", fontFamily: "monospace", color: "#52525B" }}>
                      /{activeTab.id}
                    </Typography>
                  </Box>

                  <Box sx={{ p: { xs: 2.5, sm: 3.5 } }}>
                    {activeTabId === "menu-dishes" && (
                      <Box>
                        <Box
                          sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 1,
                            mb: 2,
                          }}
                        >
                          <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.32rem", color: "#183D35" }}>
                            Digital Menu &amp; Signature Dishes
                          </Typography>
                          <Box sx={{ display: "flex", gap: 0.8, flexWrap: "wrap" }}>
                            {["All Categories", "Small Plates", "Signature Mains", "Shared Platters", "Drinks"].map((cat, idx) => (
                              <Chip
                                key={cat}
                                label={cat}
                                size="small"
                                sx={{
                                  bgcolor: idx === 0 ? "#183D35" : "#F7F7F2",
                                  color: idx === 0 ? "#FFFFFF" : "#183D35",
                                  fontWeight: 600,
                                  fontSize: "0.7rem",
                                }}
                              />
                            ))}
                          </Box>
                        </Box>

                        <Grid container spacing={2}>
                          {[
                            {
                              name: "Herb-Crusted Roast Platter",
                              price: "₹640 (Sample)",
                              cat: "Signature Main",
                              desc: "Chef's signature oven-roasted main served with seasonal root vegetables and jus.",
                              img: "/images/industries/restaurants/restaurant-signature-plate.jpg",
                            },
                            {
                              name: "Courtyard Shared Bistro Spread",
                              price: "₹780 (Sample)",
                              cat: "Shared Platter",
                              desc: "Artisan burrata tartine, crisp seasonal greens, and house espresso pairings served on oak tables.",
                              img: "/images/industries/restaurants/restaurant-bistro-spread.jpg",
                            },
                            {
                              name: "Charred Skewers & Mezze Board",
                              price: "₹460 (Sample)",
                              cat: "Small Plates",
                              desc: "Glazed grilled skewers served alongside whipped herb dip, charred lemon, and pita.",
                              img: "/images/industries/restaurants/restaurant-appetizer-platter.jpg",
                            },
                            {
                              name: "Chef's Courtyard Tasting Table",
                              price: "₹1,250 (Sample)",
                              cat: "Dining Special",
                              desc: "Multi-course evening sharing experience crafted for tables and small celebrations.",
                              img: "/images/industries/restaurants/restaurant-dining-room.jpg",
                            },
                          ].map((dish) => (
                            <Grid size={{ xs: 12, sm: 6 }} key={dish.name}>
                              <Box
                                sx={{
                                  display: "flex",
                                  gap: 1.5,
                                  p: 1.6,
                                  borderRadius: "12px",
                                  bgcolor: "#F7F7F2",
                                  border: "1px solid rgba(24, 61, 53, 0.08)",
                                  height: "100%",
                                }}
                              >
                                <Box
                                  sx={{
                                    position: "relative",
                                    width: 72,
                                    height: 72,
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    flexShrink: 0,
                                    border: "1px solid rgba(24, 61, 53, 0.1)",
                                  }}
                                >
                                  <IndustryLoadingImage
                                    src={dish.img}
                                    alt={dish.name}
                                    sizes="72px"
                                  />
                                </Box>
                                <Box sx={{ flex: 1 }}>
                                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1, mb: 0.2 }}>
                                    <Typography sx={{ fontSize: "0.66rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                                      {dish.cat}
                                    </Typography>
                                    <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#183D35" }}>
                                      {dish.price}
                                    </Typography>
                                  </Box>
                                  <Typography sx={{ fontSize: "0.88rem", fontWeight: 700, color: "#183D35", mb: 0.3 }}>
                                    {dish.name}
                                  </Typography>
                                  <Typography sx={{ fontSize: "0.76rem", color: "#52525B", lineHeight: 1.45 }}>
                                    {dish.desc}
                                  </Typography>
                                </Box>
                              </Box>
                            </Grid>
                          ))}
                        </Grid>
                      </Box>
                    )}

                    {activeTabId === "story-gallery" && (
                      <Box>
                        <Grid container spacing={2.5} sx={{ alignItems: "center", mb: 2.5 }}>
                          <Grid size={{ xs: 12, sm: 5.5 }}>
                            <Box
                              sx={{
                                position: "relative",
                                width: "100%",
                                aspectRatio: "16 / 10",
                                borderRadius: "12px",
                                overflow: "hidden",
                                border: "1px solid rgba(24, 61, 53, 0.1)",
                              }}
                            >
                              <IndustryLoadingImage
                                src="/images/industries/restaurants/restaurant-dining-room.jpg"
                                alt="Sunlit restaurant dining hall inside story showcase"
                                sizes="(max-width: 900px) 100vw, 320px"
                              />
                            </Box>
                          </Grid>
                          <Grid size={{ xs: 12, sm: 6.5 }}>
                            <Chip
                              label="Our Kitchen Story & Identity"
                              size="small"
                              sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 600, fontSize: "0.72rem", mb: 1 }}
                            />
                            <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.36rem", color: "#183D35", mb: 0.8 }}>
                              Crafted Around Shared Tables &amp; Seasonal Produce
                            </Typography>
                            <Typography sx={{ fontSize: "0.85rem", color: "#52525B", lineHeight: 1.65 }}>
                              From bright daylight family lunches to candlelit evening courtyards,
                              every space and course is designed to make guests feel at home.
                            </Typography>
                          </Grid>
                        </Grid>

                        <Grid container spacing={1.5}>
                          {[
                            { src: "/images/industries/restaurants/restaurant-bistro-spread.jpg", caption: "Semi-Private Family Dining Table" },
                            { src: "/images/industries/restaurants/restaurant-signature-plate.jpg", caption: "Seasonal Chef's Plating" },
                            { src: "/images/industries/restaurants/restaurant-appetizer-platter.jpg", caption: "Botanical Beverage Bar" },
                          ].map((g) => (
                            <Grid size={{ xs: 12, sm: 4 }} key={g.caption}>
                              <Box
                                sx={{
                                  p: 1,
                                  borderRadius: "10px",
                                  bgcolor: "#F7F7F2",
                                  border: "1px solid rgba(24, 61, 53, 0.08)",
                                }}
                              >
                                <Box
                                  sx={{
                                    position: "relative",
                                    width: "100%",
                                    aspectRatio: "16 / 10",
                                    borderRadius: "8px",
                                    overflow: "hidden",
                                    mb: 0.8,
                                  }}
                                >
                                  <IndustryLoadingImage src={g.src} alt={g.caption} sizes="220px" />
                                </Box>
                                <Typography sx={{ fontSize: "0.74rem", fontWeight: 600, color: "#183D35" }}>
                                  {g.caption}
                                </Typography>
                              </Box>
                            </Grid>
                          ))}
                        </Grid>
                      </Box>
                    )}

                    {activeTabId === "reserve-contact" && (
                      <Grid container spacing={2.5} sx={{ alignItems: "center" }}>
                        <Grid size={{ xs: 12, sm: 6 }}>
                          <Chip
                            label="Offers, Location & Table Enquiries"
                            size="small"
                            sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 600, fontSize: "0.72rem", mb: 1.2 }}
                          />
                          <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.35rem", color: "#183D35", mb: 1 }}>
                            Table Reservation Enquiries &amp; Seasonal Events
                          </Typography>
                          <Typography sx={{ fontSize: "0.85rem", color: "#52525B", lineHeight: 1.6, mb: 2 }}>
                            Visitors can check weekend tasting nights, opening hours, directions,
                            and send a table enquiry directly without needing heavy restaurant portals.
                          </Typography>
                          <Stack spacing={1.1}>
                            {[
                              "Weekend Evening Courtyard Menu (Sample Promo)",
                              "14 Heritage Road · Open Tue–Sun, 12 PM – 11 PM",
                              "Direct Call, Map Pin & Family Table Enquiries",
                            ].map((point) => (
                              <Box key={point} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <CheckCircleOutlineRoundedIcon sx={{ fontSize: 17, color: "#3D765D" }} />
                                <Typography sx={{ fontSize: "0.84rem", color: "#183D35", fontWeight: 500 }}>
                                  {point}
                                </Typography>
                              </Box>
                            ))}
                          </Stack>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                          <Box
                            sx={{
                              p: 2.2,
                              borderRadius: "12px",
                              bgcolor: "#F7F7F2",
                              border: "1px solid rgba(24, 61, 53, 0.12)",
                            }}
                          >
                            <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 1.4 }}>
                              Table Reservation Enquiry (Sample UI)
                            </Typography>
                            <Stack spacing={1.1}>
                              {[
                                { label: "Guest Name", value: "Kabir Malhotra (Sample)" },
                                { label: "Party Size & Date", value: "4 Guests · Friday Dinner, 8:00 PM" },
                                { label: "Seating Preference", value: "Courtyard Table / Celebration" },
                              ].map((field) => (
                                <Box
                                  key={field.label}
                                  sx={{
                                    px: 1.4,
                                    py: 0.9,
                                    borderRadius: "8px",
                                    bgcolor: "#FFFFFF",
                                    border: "1px solid rgba(24, 61, 53, 0.1)",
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
                              <Box
                                sx={{
                                  py: 1,
                                  borderRadius: "9999px",
                                  bgcolor: "#183D35",
                                  color: "#FFFFFF",
                                  fontSize: "0.8rem",
                                  fontWeight: 600,
                                  textAlign: "center",
                                }}
                              >
                                Request Table Confirmation
                              </Box>
                            </Stack>
                          </Box>
                        </Grid>
                      </Grid>
                    )}
                  </Box>
                </Box>
              </Grid>

              {/* Mobile Friendly View Synced Beside Desktop */}
              <Grid size={{ xs: 12, lg: 4 }}>
                <Box
                  sx={{
                    height: "100%",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Box
                    sx={{
                      width: "100%",
                      maxWidth: 320,
                      bgcolor: "#FFFFFF",
                      borderRadius: "24px",
                      border: "2px solid #183D35",
                      p: 1.8,
                    }}
                  >
                    <Box
                      sx={{
                        width: 44,
                        height: 5,
                        borderRadius: "9999px",
                        bgcolor: "#D8E5D5",
                        mx: "auto",
                        mb: 1.5,
                      }}
                    />
                    <Box
                      sx={{
                        bgcolor: "#F7F7F2",
                        borderRadius: "16px",
                        p: 2,
                        border: "1px solid rgba(24, 61, 53, 0.08)",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          mb: 1.5,
                        }}
                      >
                        <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#183D35" }}>
                          Saffron &amp; Courtyard
                        </Typography>
                        <Chip
                          label="Mobile UI"
                          size="small"
                          sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontSize: "0.66rem", fontWeight: 700, height: 22 }}
                        />
                      </Box>

                      <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.6 }}>
                        {activeTab.tabLabel}
                      </Typography>
                      <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.1rem", color: "#183D35", mb: 1 }}>
                        {activeTab.title}
                      </Typography>
                      <Typography sx={{ fontSize: "0.78rem", color: "#52525B", lineHeight: 1.55, mb: 2 }}>
                        Diners on smartphones can open categorized menus, inspect dishes, and send table enquiries cleanly.
                      </Typography>

                      <Stack spacing={1}>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            p: 1.2,
                            borderRadius: "10px",
                            bgcolor: "#FFFFFF",
                            border: "1px solid rgba(24, 61, 53, 0.08)",
                          }}
                        >
                          <MenuBookOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
                          <Typography sx={{ fontSize: "0.76rem", fontWeight: 600, color: "#183D35" }}>
                            Explore Menu &amp; Dish Prices
                          </Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            p: 1.2,
                            borderRadius: "10px",
                            bgcolor: "#FFFFFF",
                            border: "1px solid rgba(24, 61, 53, 0.08)",
                          }}
                        >
                          <EventAvailableOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
                          <Typography sx={{ fontSize: "0.76rem", fontWeight: 600, color: "#183D35" }}>
                            Table Reservation Enquiry
                          </Typography>
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            p: 1.2,
                            borderRadius: "10px",
                            bgcolor: "#FFFFFF",
                            border: "1px solid rgba(24, 61, 53, 0.08)",
                          }}
                        >
                          <LocationOnOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
                          <Typography sx={{ fontSize: "0.76rem", fontWeight: 600, color: "#183D35" }}>
                            Location Map &amp; Opening Hours
                          </Typography>
                        </Box>
                      </Stack>
                    </Box>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </IndustryTabTransition>
        </Box>
      </IndustryScrollReveal>
    </Box>
  );
}
