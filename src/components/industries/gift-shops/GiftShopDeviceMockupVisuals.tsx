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
import CardGiftcardOutlinedIcon from "@mui/icons-material/CardGiftcardOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import EditNoteOutlinedIcon from "@mui/icons-material/EditNoteOutlined";
import {
  giftShopWebsiteFeatures,
  giftShopWebsiteTabs,
  sampleGiftProducts,
  type SampleGiftProduct,
} from "./giftShopsData";
import {
  IndustryHoverCard,
  IndustryLoadEntrance,
  IndustryLoadingImage,
  IndustryScrollReveal,
  IndustryTabTransition,
} from "../IndustryMotion";

const productCategories: Array<"All" | SampleGiftProduct["category"]> = [
  "All",
  "Gift Hampers",
  "Personalised Gifts",
  "Home Decor",
  "Greeting Cards",
];

/**
 * Section 01 Hero Visual: Desktop gift shop website preview paired with
 * a mobile showcase preview featuring curated gift boxes and personalised items.
 */
export function GiftShopHeroDeviceVisual() {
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
              verveandribbon.example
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

          {/* Concept Gift Shop Header */}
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
                <CardGiftcardOutlinedIcon sx={{ fontSize: 15 }} />
              </Box>
              <Typography sx={{ fontWeight: 700, fontSize: "0.88rem", color: "#183D35" }}>
                Verve &amp; Ribbon Gift Studio
              </Typography>
            </Box>
            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                alignItems: "center",
                gap: 2,
              }}
            >
              {["Collections", "Personalised", "Occasions", "Visit Shop"].map((nav) => (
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
                Custom Enquiry
              </Box>
            </Box>
          </Box>

          {/* Desktop Hero Content */}
          <Box sx={{ p: { xs: 2, sm: 3 } }}>
            <Grid container spacing={2.5} sx={{ alignItems: "center" }}>
              <Grid size={{ xs: 12, sm: 6.5 }}>
                <Chip
                  label="Curated Hampers & Personalised Gifts"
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
                  Thoughtful Gift Boxes, Custom Keepsakes &amp; Seasonal Curations
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.8rem",
                    color: "#52525B",
                    lineHeight: 1.6,
                    mb: 1.8,
                  }}
                >
                  Explore handcrafted hampers, home decor gifts, occasion collections,
                  and customisation enquiries tailored for every celebration.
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
                    Browse Collections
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
                    Personalised Enquiry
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
                    src="/images/industries/gift-shops/gift-shop-hero-curated.jpg"
                    alt="Curated linen gift boxes tied with sage ribbon and brass accents in desktop gift shop preview"
                    priority
                    sizes="(max-width: 900px) 100vw, 340px"
                  />
                </Box>
              </Grid>
            </Grid>

            {/* Mini Product Category Strip inside Desktop Mockup */}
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
                {
                  img: "/images/industries/gift-shops/gift-box-hamper.jpg",
                  title: "Curated Hampers",
                  sub: "From ₹1,450 · Ready & Custom",
                },
                {
                  img: "/images/industries/gift-shops/gift-home-decor.jpg",
                  title: "Home Decor Gifts",
                  sub: "Ceramics, Candles & Accents",
                },
                {
                  img: "/images/industries/gift-shops/gift-handcrafted-parcel.jpg",
                  title: "Personalised Gifts",
                  sub: "Custom Names & Gift Notes",
                },
              ].map((item) => (
                <Box
                  key={item.title}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.1,
                    p: 1,
                    borderRadius: "10px",
                    bgcolor: "#F7F7F2",
                    border: "1px solid rgba(24, 61, 53, 0.08)",
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      width: 40,
                      height: 40,
                      borderRadius: "8px",
                      overflow: "hidden",
                      flexShrink: 0,
                    }}
                  >
                    <IndustryLoadingImage
                      src={item.img}
                      alt={item.title}
                      sizes="40px"
                    />
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: "0.74rem", fontWeight: 700, color: "#183D35", lineHeight: 1.2 }}>
                      {item.title}
                    </Typography>
                    <Typography sx={{ fontSize: "0.66rem", color: "#52525B" }}>
                      {item.sub}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </IndustryLoadEntrance>

      {/* Bottom Row: Concept Explanation + Mobile Gift Shop Frame */}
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
                Desktop &amp; Mobile Gift Shop Concept
              </Typography>
              <Typography sx={{ fontSize: "0.82rem", color: "#52525B", lineHeight: 1.6 }}>
                Shoppers browsing on mobile can explore gift boxes, personalised keepsakes,
                occasion ideas, and send custom-order enquiries effortlessly.
              </Typography>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Box
              sx={{
                maxWidth: { xs: "100%", sm: 300 },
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
                  Mobile Collection Preview
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1.4 }}>
                  <Box
                    sx={{
                      position: "relative",
                      width: 50,
                      height: 50,
                      borderRadius: "10px",
                      overflow: "hidden",
                      flexShrink: 0,
                      border: "1px solid rgba(24, 61, 53, 0.12)",
                    }}
                  >
                    <IndustryLoadingImage
                      src="/images/industries/gift-shops/gift-botanical-set.jpg"
                      alt="Botanical gift jar and amber bottle inside mobile gift shop preview"
                      sizes="50px"
                    />
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: "0.8rem", fontWeight: 700, color: "#183D35", lineHeight: 1.2 }}>
                      Botanical Calm Gift Box
                    </Typography>
                    <Typography sx={{ fontSize: "0.7rem", color: "#52525B" }}>
                      Sample Price · ₹1,650 · Custom Note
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
                    Explore Gift Categories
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
                    Enquire for Customisation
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
 * Interactive Feature Showcase for Section 05 ("Give Customers a Better Way to Explore Your Gift Collections")
 * presenting all 8 feature cards linked to an interactive Desktop & Mobile Gift Shop Website Preview.
 */
export function GiftShopWebsiteFeatureShowcase() {
  const [activeTabId, setActiveTabId] =
    useState<(typeof giftShopWebsiteTabs)[number]["id"]>("collections");
  const [selectedCategory, setSelectedCategory] =
    useState<"All" | SampleGiftProduct["category"]>("All");

  const activeTab =
    giftShopWebsiteTabs.find((t) => t.id === activeTabId) ||
    giftShopWebsiteTabs[0];

  const visibleProducts =
    selectedCategory === "All"
      ? sampleGiftProducts.slice(0, 4)
      : sampleGiftProducts.filter((p) => p.category === selectedCategory);

  return (
    <Box>
      {/* 8 Website Feature Cards (4x2 on desktop) */}
      <Grid container spacing={2.2} sx={{ mb: { xs: 5, md: 6 } }}>
        {giftShopWebsiteFeatures.map((item, idx) => {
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
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-start",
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
                      fontSize: "1.16rem",
                      fontWeight: 400,
                      color: "#183D35",
                      mb: 0.75,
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
                label="Illustrative Gift Shop Website Concept · Fictional Store"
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
              <Typography sx={{ fontSize: "0.92rem", color: "#52525B", mt: 0.4, maxWidth: 660 }}>
                {activeTab.desc}
              </Typography>
            </Box>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {giftShopWebsiteTabs.map((tab) => {
                const selected = tab.id === activeTabId;
                return (
                  <Button
                    key={tab.id}
                    onClick={() => setActiveTabId(tab.id)}
                    variant={selected ? "contained" : "outlined"}
                    size="small"
                    sx={{
                      borderRadius: "9999px",
                      px: 2.1,
                      py: 0.75,
                      fontSize: "0.8rem",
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
                      flexWrap: "wrap",
                      gap: 1,
                    }}
                  >
                    <Typography sx={{ fontSize: "0.75rem", fontWeight: 700, color: "#183D35" }}>
                      Desktop View · Verve &amp; Ribbon Gift Studio (Illustrative Sample)
                    </Typography>
                    <Typography sx={{ fontSize: "0.72rem", fontFamily: "monospace", color: "#52525B" }}>
                      /{activeTab.id}
                    </Typography>
                  </Box>

                  <Box sx={{ p: { xs: 2.2, sm: 3.2 } }}>
                    {activeTabId === "collections" && (
                      <Box>
                        {/* Featured Promotional Strip */}
                        <Box
                          sx={{
                            p: 1.8,
                            borderRadius: "12px",
                            bgcolor: "#F7F7F2",
                            border: "1px solid rgba(24, 61, 53, 0.1)",
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 1.5,
                            mb: 2.2,
                          }}
                        >
                          <Box>
                            <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                              Featured Seasonal Collection
                            </Typography>
                            <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.18rem", color: "#183D35" }}>
                              Curated Gift Hampers &amp; Custom Ribbon Packaging
                            </Typography>
                          </Box>
                          <Box
                            sx={{
                              px: 1.6,
                              py: 0.65,
                              borderRadius: "9999px",
                              bgcolor: "#183D35",
                              color: "#FFFFFF",
                              fontSize: "0.74rem",
                              fontWeight: 600,
                            }}
                          >
                            Enquire for Custom Box
                          </Box>
                        </Box>

                        {/* Interactive Product Category Navigation */}
                        <Box
                          sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            gap: 0.8,
                            mb: 2,
                          }}
                        >
                          {productCategories.map((cat) => {
                            const isSelected = selectedCategory === cat;
                            return (
                              <Chip
                                key={cat}
                                label={cat}
                                size="small"
                                onClick={() => setSelectedCategory(cat)}
                                sx={{
                                  cursor: "pointer",
                                  bgcolor: isSelected ? "#183D35" : "#F7F7F2",
                                  color: isSelected ? "#FFFFFF" : "#183D35",
                                  fontWeight: 600,
                                  fontSize: "0.72rem",
                                  border: "1px solid",
                                  borderColor: isSelected ? "#183D35" : "rgba(24, 61, 53, 0.12)",
                                }}
                              />
                            );
                          })}
                        </Box>

                        {/* Sample Product Cards */}
                        <Grid container spacing={2}>
                          {visibleProducts.map((product) => (
                            <Grid size={{ xs: 12, sm: 6 }} key={product.name}>
                              <Box
                                sx={{
                                  display: "flex",
                                  gap: 1.5,
                                  p: 1.5,
                                  borderRadius: "12px",
                                  bgcolor: "#F7F7F2",
                                  border: "1px solid rgba(24, 61, 53, 0.08)",
                                  height: "100%",
                                }}
                              >
                                <Box
                                  sx={{
                                    position: "relative",
                                    width: 74,
                                    height: 74,
                                    borderRadius: "10px",
                                    overflow: "hidden",
                                    flexShrink: 0,
                                    border: "1px solid rgba(24, 61, 53, 0.1)",
                                  }}
                                >
                                  <IndustryLoadingImage
                                    src={product.img}
                                    alt={product.name}
                                    sizes="74px"
                                  />
                                </Box>
                                <Box sx={{ flex: 1, minWidth: 0 }}>
                                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 0.5, mb: 0.25 }}>
                                    <Typography sx={{ fontSize: "0.64rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                                      {product.category}
                                    </Typography>
                                    <Typography sx={{ fontSize: "0.76rem", fontWeight: 700, color: "#183D35" }}>
                                      {product.price}
                                    </Typography>
                                  </Box>
                                  <Typography sx={{ fontSize: "0.86rem", fontWeight: 700, color: "#183D35", mb: 0.3, lineHeight: 1.25 }}>
                                    {product.name}
                                  </Typography>
                                  <Typography sx={{ fontSize: "0.74rem", color: "#52525B", lineHeight: 1.45 }}>
                                    {product.desc}
                                  </Typography>
                                </Box>
                              </Box>
                            </Grid>
                          ))}
                        </Grid>
                      </Box>
                    )}

                    {activeTabId === "personalised" && (
                      <Grid container spacing={2.5} sx={{ alignItems: "center" }}>
                        <Grid size={{ xs: 12, sm: 6 }}>
                          <Chip
                            label="Custom & Personalised Gifting"
                            size="small"
                            sx={{ bgcolor: "#D8E5D5", color: "#183D35", fontWeight: 600, fontSize: "0.7rem", mb: 1.2 }}
                          />
                          <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.35rem", color: "#183D35", mb: 1 }}>
                            Make Custom Gift Enquiries Effortless
                          </Typography>
                          <Typography sx={{ fontSize: "0.85rem", color: "#52525B", lineHeight: 1.6, mb: 2 }}>
                            Customers can specify engraved names, custom gift card messages,
                            ribbon colours, or bulk occasion requirements without back-and-forth confusion.
                          </Typography>
                          <Stack spacing={1.1}>
                            {[
                              "Engraving, monogramming & custom name tags",
                              "Handwritten occasion notes & ribbon choices",
                              "Direct WhatsApp or enquiry form submission",
                            ].map((point) => (
                              <Box key={point} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <CheckCircleOutlineRoundedIcon sx={{ fontSize: 17, color: "#3D765D" }} />
                                <Typography sx={{ fontSize: "0.82rem", color: "#183D35", fontWeight: 500 }}>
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
                            <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 1.4 }}>
                              Personalised Gift Enquiry Preview
                            </Typography>
                            <Stack spacing={1}>
                              {[
                                { label: "Selected Gift Item", value: "Monogram Keepsake & Candle Hamper" },
                                { label: "Name / Customisation Note", value: "Engrave 'Ananya' + Sage Ribbon" },
                                { label: "Occasion & Delivery Date", value: "Anniversary · 18 Oct · 1 Box" },
                              ].map((field) => (
                                <Box
                                  key={field.label}
                                  sx={{
                                    px: 1.4,
                                    py: 0.85,
                                    borderRadius: "8px",
                                    bgcolor: "#FFFFFF",
                                    border: "1px solid rgba(24, 61, 53, 0.1)",
                                  }}
                                >
                                  <Typography sx={{ fontSize: "0.65rem", color: "#52525B" }}>
                                    {field.label}
                                  </Typography>
                                  <Typography sx={{ fontSize: "0.78rem", fontWeight: 600, color: "#183D35" }}>
                                    {field.value}
                                  </Typography>
                                </Box>
                              ))}
                              <Box
                                sx={{
                                  py: 0.95,
                                  borderRadius: "9999px",
                                  bgcolor: "#183D35",
                                  color: "#FFFFFF",
                                  fontSize: "0.78rem",
                                  fontWeight: 600,
                                  textAlign: "center",
                                }}
                              >
                                Request Custom Gift Quote
                              </Box>
                            </Stack>
                          </Box>
                        </Grid>
                      </Grid>
                    )}

                    {activeTabId === "occasions" && (
                      <Box>
                        <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.32rem", color: "#183D35", mb: 1.8 }}>
                          Occasion-Based Collections &amp; New Arrivals
                        </Typography>
                        <Grid container spacing={1.5} sx={{ mb: 2.2 }}>
                          {[
                            { title: "Birthdays", count: "Curated Boxes & Cards" },
                            { title: "Anniversaries", count: "Keepsakes & Decor" },
                            { title: "Weddings", count: "Return Favours & Trousseau" },
                            { title: "Festivals", count: "Diwali & Seasonal Hampers" },
                          ].map((occ) => (
                            <Grid size={{ xs: 6, sm: 3 }} key={occ.title}>
                              <Box
                                sx={{
                                  p: 1.4,
                                  borderRadius: "10px",
                                  bgcolor: "#F7F7F2",
                                  border: "1px solid rgba(24, 61, 53, 0.1)",
                                  height: "100%",
                                }}
                              >
                                <Typography sx={{ fontSize: "0.84rem", fontWeight: 700, color: "#183D35", mb: 0.2 }}>
                                  {occ.title}
                                </Typography>
                                <Typography sx={{ fontSize: "0.7rem", color: "#52525B" }}>
                                  {occ.count}
                                </Typography>
                              </Box>
                            </Grid>
                          ))}
                        </Grid>

                        <Grid container spacing={2}>
                          {[
                            {
                              img: "/images/industries/gift-shops/gift-home-decor.jpg",
                              badge: "New Arrival",
                              name: "Stoneware Ceramic Vase Set",
                              price: "₹1,850",
                            },
                            {
                              img: "/images/industries/gift-shops/gift-candle-evening.jpg",
                              badge: "Seasonal Highlight",
                              name: "Warm Amber Scented Glass Candle",
                              price: "₹920",
                            },
                          ].map((arrival) => (
                            <Grid size={{ xs: 12, sm: 6 }} key={arrival.name}>
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1.5,
                                  p: 1.4,
                                  borderRadius: "12px",
                                  bgcolor: "#F7F7F2",
                                  border: "1px solid rgba(24, 61, 53, 0.08)",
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
                                  }}
                                >
                                  <IndustryLoadingImage
                                    src={arrival.img}
                                    alt={arrival.name}
                                    sizes="68px"
                                  />
                                </Box>
                                <Box>
                                  <Typography sx={{ fontSize: "0.64rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase" }}>
                                    {arrival.badge}
                                  </Typography>
                                  <Typography sx={{ fontSize: "0.86rem", fontWeight: 700, color: "#183D35" }}>
                                    {arrival.name}
                                  </Typography>
                                  <Typography sx={{ fontSize: "0.74rem", color: "#52525B" }}>
                                    Sample Price · {arrival.price}
                                  </Typography>
                                </Box>
                              </Box>
                            </Grid>
                          ))}
                        </Grid>
                      </Box>
                    )}

                    {activeTabId === "shop-info" && (
                      <Grid container spacing={2.5} sx={{ alignItems: "center" }}>
                        <Grid size={{ xs: 12, sm: 6.5 }}>
                          <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.35rem", color: "#183D35", mb: 1 }}>
                            Clear Shop Information &amp; Walk-In Details
                          </Typography>
                          <Typography sx={{ fontSize: "0.85rem", color: "#52525B", lineHeight: 1.6, mb: 2 }}>
                            Make it easy for local shoppers to verify your store address,
                            opening hours, custom-order lead times, and direct contact options.
                          </Typography>
                          <Stack spacing={1.2}>
                            {[
                              { icon: <LocationOnOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />, text: "Shop No. 12, Market Arcade (Illustrative Address)" },
                              { icon: <AccessTimeOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />, text: "Open Mon–Sun · 10:30 AM – 9:00 PM" },
                              { icon: <PhoneOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />, text: "Phone & WhatsApp Enquiry Desk for Gift Wrapping" },
                            ].map((row) => (
                              <Box key={row.text} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                {row.icon}
                                <Typography sx={{ fontSize: "0.82rem", color: "#183D35", fontWeight: 500 }}>
                                  {row.text}
                                </Typography>
                              </Box>
                            ))}
                          </Stack>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 5.5 }}>
                          <Box
                            sx={{
                              p: 2.2,
                              borderRadius: "12px",
                              bgcolor: "#F7F7F2",
                              border: "1px solid rgba(24, 61, 53, 0.12)",
                            }}
                          >
                            <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#3D765D", textTransform: "uppercase", mb: 0.8 }}>
                              Showcase First, Scale When Needed
                            </Typography>
                            <Typography sx={{ fontSize: "0.82rem", color: "#52525B", lineHeight: 1.6 }}>
                              This structure focuses on digital presence, product discovery,
                              and custom enquiries—without unnecessary payment or inventory complexity.
                              Full ecommerce capabilities can be considered separately if your shop needs them.
                            </Typography>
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
                          Verve &amp; Ribbon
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
                      <Typography sx={{ fontFamily: '"DM Serif Display", serif', fontSize: "1.08rem", color: "#183D35", mb: 1 }}>
                        {activeTab.title}
                      </Typography>
                      <Typography sx={{ fontSize: "0.78rem", color: "#52525B", lineHeight: 1.55, mb: 2 }}>
                        Smartphone-friendly navigation designed so gift buyers can browse categories, check sample prices, and send enquiries on the go.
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
                          <CategoryOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
                          <Typography sx={{ fontSize: "0.76rem", fontWeight: 600, color: "#183D35" }}>
                            Browse Categories &amp; Hampers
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
                          <EditNoteOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
                          <Typography sx={{ fontSize: "0.76rem", fontWeight: 600, color: "#183D35" }}>
                            Personalised Gift Enquiry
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
                          <AutoAwesomeOutlinedIcon sx={{ fontSize: 16, color: "#3D765D" }} />
                          <Typography sx={{ fontSize: "0.76rem", fontWeight: 600, color: "#183D35" }}>
                            Occasions &amp; Seasonal Offers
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
