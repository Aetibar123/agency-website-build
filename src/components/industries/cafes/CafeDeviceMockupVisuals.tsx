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
import LocalCafeOutlinedIcon from "@mui/icons-material/LocalCafeOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import RestaurantMenuOutlinedIcon from "@mui/icons-material/RestaurantMenuOutlined";
import {
  cafeWebsiteHighlights,
  cafeWebsiteTabs,
} from "./cafesData";
import {
  IndustryHoverCard,
  IndustryLoadEntrance,
  IndustryLoadingImage,
  IndustryScrollReveal,
  IndustryTabTransition,
} from "../IndustryMotion";

/**
 * Section 01 Hero Visual: Desktop cafe website preview paired with an unobstructed
 * mobile screen preview alongside/beneath it.
 */
export function CafeHeroDeviceVisual() {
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
          {/* Browser Frame Top Bar */}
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
              alderandgrain.example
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

          {/* Concept Cafe Header */}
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
                <LocalCafeOutlinedIcon sx={{ fontSize: 15 }} />
              </Box>
              <Typography sx={{ fontWeight: 700, fontSize: "0.88rem", color: "#183D35" }}>
                Alder &amp; Grain Coffee House
              </Typography>
            </Box>
            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                alignItems: "center",
                gap: 2,
              }}
            >
              {["Our Story", "Menu", "Gallery", "Visit Us"].map((nav) => (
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
                Explore Menu
              </Box>
            </Box>
          </Box>

          {/* Desktop Hero Content */}
          <Box sx={{ p: { xs: 2, sm: 3 } }}>
            <Grid container spacing={2.5} sx={{ alignItems: "center" }}>
              <Grid size={{ xs: 12, sm: 6.5 }}>
                <Chip
                  label="Specialty Coffee & All-Day Bakery"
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
                  Freshly Roasted Pour-Overs, Warm Sourdough &amp; Morning Pastries
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.8rem",
                    color: "#52525B",
                    lineHeight: 1.6,
                    mb: 1.8,
                  }}
                >
                  Browse seasonal espresso drinks, bakery highlights, seating
                  ambience, daily hours, and directions before you drop in.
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
                    View Cafe Menu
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
                    Location &amp; Contact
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
                    src="/images/industries/cafes/cafe-interior-bar.jpg"
                    alt="Warm daylight specialty coffee shop interior inside desktop website mockup"
                    priority
                    sizes="(max-width: 900px) 100vw, 340px"
                  />
                </Box>
              </Grid>
            </Grid>

            {/* Bottom Key Cafe Info Strip */}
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
                { icon: <AccessTimeOutlinedIcon sx={{ fontSize: 15 }} />, label: "Daily · 8:00 AM – 10:30 PM" },
                { icon: <LocationOnOutlinedIcon sx={{ fontSize: 15 }} />, label: "Lane 3, Courtyard Street" },
                { icon: <PhoneOutlinedIcon sx={{ fontSize: 15 }} />, label: "Call & WhatsApp Table Desk" },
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

      {/* Bottom Row: Concept Explanation + Mobile Menu Frame Side-by-Side */}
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
                Desktop &amp; Mobile Cafe Concept
              </Typography>
              <Typography sx={{ fontSize: "0.82rem", color: "#52525B", lineHeight: 1.6 }}>
                Guests exploring your cafe from their phone can immediately browse
                signature drinks, bakery specials, hours, and directions.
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
                  Mobile Menu Preview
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
                      src="/images/industries/cafes/cafe-espresso-latte.jpg"
                      alt="Artisan latte and croissant inside mobile cafe menu preview"
                      sizes="48px"
                    />
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, color: "#183D35", lineHeight: 1.2 }}>
                      Morning Pairing Menu
                    </Typography>
                    <Typography sx={{ fontSize: "0.7rem", color: "#52525B" }}>
                      Espresso · Pastries · Brunch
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
                    Browse Full Cafe Menu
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
                    Directions &amp; Group Enquiries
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
 * Interactive Feature Showcase for Section 04 ("Give Customers a Better Look at Your Cafe")
 * presenting Desktop & Mobile website screens for Homepage/Ambience, Digital Menu, and Location/Contact.
 */
export function CafeWebsiteFeatureShowcase() {
  const [activeTabId, setActiveTabId] =
    useState<(typeof cafeWebsiteTabs)[number]["id"]>("homepage");

  const activeTab =
    cafeWebsiteTabs.find((t) => t.id === activeTabId) || cafeWebsiteTabs[0];

  return (
    <Box>
      {/* 6 Website Feature Cards */}
      <Grid container spacing={2.5} sx={{ mb: { xs: 5, md: 6 } }}>
        {cafeWebsiteHighlights.map((item, idx) => {
          const isLinkedActive = item.tabId === activeTabId;
          return (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.title}>
              <IndustryHoverCard delay={(idx % 3) * 0.06} lift={-4}>
                <Box
                  component="button"
                  type="button"
                  onClick={() => setActiveTabId(item.tabId)}
                  sx={{
                    width: "100%",
                    height: "100%",
                    textAlign: "left",
                    p: 3,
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
                      fontSize: "1.22rem",
                      fontWeight: 400,
                      color: "#183D35",
                      mb: 0.8,
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.92rem",
                      color: "#52525B",
                      lineHeight: 1.65,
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

      {/* Interactive Website Preview Frame */}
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
                label="Illustrative Cafe Website Concept"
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
              {cafeWebsiteTabs.map((tab) => {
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
              {/* Desktop Screen View */}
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
                      Desktop View · Alder &amp; Grain Coffee House (Sample)
                    </Typography>
                    <Typography sx={{ fontSize: "0.72rem", fontFamily: "monospace", color: "#52525B" }}>
                      /{activeTab.id}
                    </Typography>
                  </Box>

                  <Box sx={{ p: { xs: 2.5, sm: 3.5 } }}>
                    {activeTabId === "homepage" && (
                      <Grid container spacing={2.5} sx={{ alignItems: "center" }}>
                        <Grid size={{ xs: 12, sm: 5 }}>
                          <Box
                            sx={{
                              position: "relative",
                              width: "100%",
                              aspectRatio: "4 / 3.4",
                              borderRadius: "12px",
                              overflow: "hidden",
                              bgcolor: "#F7F7F2",
                              border: "1px solid rgba(24, 61, 53, 0.1)",
                            }}
                          >
                            <IndustryLoadingImage
                              src="/images/industries/cafes/cafe-pastry-counter.jpg"
                              alt="Cafe pastry counter and coffee bar inside homepage concept preview"
                              sizes="(max-width: 900px) 100vw, 320px"
                            />
                          </Box>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 7 }}>
                          <Chip
                            label="Our Story & Seating Ambience"
                            size="small"
                            sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 600, fontSize: "0.72rem", mb: 1.2 }}
                          />
                          <Typography
                            sx={{
                              fontFamily: '"DM Serif Display", serif',
                              fontSize: "1.4rem",
                              color: "#183D35",
                              mb: 0.8,
                            }}
                          >
                            Roasted in Small Batches, Baked Fresh Each Morning
                          </Typography>
                          <Typography sx={{ fontSize: "0.86rem", color: "#52525B", lineHeight: 1.65, mb: 2 }}>
                            Warm sunlit tables, specialty filter coffees, viennoiserie
                            pastries, and seasonal brunch plates prepared daily.
                          </Typography>
                          <Grid container spacing={1.2}>
                            <Grid size={{ xs: 6 }}>
                              <Box sx={{ p: 1.3, borderRadius: "10px", bgcolor: "#F7F7F2" }}>
                                <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                                  Seating Spaces
                                </Typography>
                                <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: "#183D35" }}>
                                  Indoor Lounge &amp; Patio
                                </Typography>
                              </Box>
                            </Grid>
                            <Grid size={{ xs: 6 }}>
                              <Box sx={{ p: 1.3, borderRadius: "10px", bgcolor: "#F7F7F2" }}>
                                <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                                  House Bakes
                                </Typography>
                                <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, color: "#183D35" }}>
                                  8:00 AM Oven Batch
                                </Typography>
                              </Box>
                            </Grid>
                          </Grid>
                        </Grid>
                      </Grid>
                    )}

                    {activeTabId === "menu" && (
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
                            Curated Cafe Menu Categories
                          </Typography>
                          <Box sx={{ display: "flex", gap: 0.8, flexWrap: "wrap" }}>
                            {["Espresso Bar", "Iced Coffees", "Bakery", "All-Day Brunch"].map((cat, idx) => (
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
                              name: "Single-Origin Pour Over",
                              cat: "Signature Coffee",
                              desc: "Medium-light roast brewed to order with tasting notes clearly described.",
                              img: "/images/industries/cafes/cafe-espresso-latte.jpg",
                            },
                            {
                              name: "Sourdough Avocado Tartine",
                              cat: "All-Day Kitchen",
                              desc: "House-baked sourdough served warm with herb olive oil and toasted seeds.",
                              img: "/images/industries/cafes/cafe-brunch-spread.jpg",
                            },
                            {
                              name: "Berry & Dark Cocoa Tart",
                              cat: "Dessert Counter",
                              desc: "Flaky pastry shell paired with seasonal berries and espresso glaze.",
                              img: "/images/industries/cafes/cafe-dessert-tart.jpg",
                            },
                            {
                              name: "Citrus Cold Brew Tonic",
                              cat: "Iced Specials",
                              desc: "Slow-steeped cold brew poured over ice with fresh citrus zest.",
                              img: "/images/industries/cafes/cafe-iced-coffee.jpg",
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
                                    width: 68,
                                    height: 68,
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    flexShrink: 0,
                                    border: "1px solid rgba(24, 61, 53, 0.1)",
                                  }}
                                >
                                  <IndustryLoadingImage
                                    src={dish.img}
                                    alt={dish.name}
                                    sizes="68px"
                                  />
                                </Box>
                                <Box>
                                  <Typography sx={{ fontSize: "0.66rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                                    {dish.cat}
                                  </Typography>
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

                    {activeTabId === "location" && (
                      <Grid container spacing={2.5} sx={{ alignItems: "center" }}>
                        <Grid size={{ xs: 12, sm: 6 }}>
                          <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.35rem", color: "#183D35", mb: 1 }}>
                            Find Us &amp; Plan Your Visit
                          </Typography>
                          <Typography sx={{ fontSize: "0.85rem", color: "#52525B", lineHeight: 1.6, mb: 2 }}>
                            Clear address details, opening times, and direct contact options
                            for table questions, private gatherings, or bakery pre-enquiries.
                          </Typography>
                          <Stack spacing={1.1}>
                            {[
                              "Address: Lane 3, Courtyard Street (Sample)",
                              "Hours: Daily 8:00 AM – 10:30 PM",
                              "Direct Call, WhatsApp & Map Directions",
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
                              Visit &amp; Group Enquiry Concept
                            </Typography>
                            <Stack spacing={1.1}>
                              {[
                                { label: "Name", value: "Meera Nair (Sample)" },
                                { label: "Phone / WhatsApp", value: "+91 98XXX XXXXX" },
                                { label: "Enquiry Note", value: "Table for 6 · Saturday Morning" },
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
                                Send Visit Enquiry
                              </Box>
                            </Stack>
                          </Box>
                        </Grid>
                      </Grid>
                    )}
                  </Box>
                </Box>
              </Grid>

              {/* Synced Mobile Frame */}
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
                          Alder &amp; Grain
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
                        Clean mobile navigation built so guests on the move can open the menu, check hours, and tap for directions.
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
                          <RestaurantMenuOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
                          <Typography sx={{ fontSize: "0.76rem", fontWeight: 600, color: "#183D35" }}>
                            Explore Categories &amp; Specials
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
                            Open Maps &amp; Cafe Hours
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
                          <PhoneOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
                          <Typography sx={{ fontSize: "0.76rem", fontWeight: 600, color: "#183D35" }}>
                            Call or WhatsApp Cafe Desk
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
