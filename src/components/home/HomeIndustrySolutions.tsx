"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Box, Button, Container, Grid, Typography } from "@mui/material";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import LocalHospitalOutlinedIcon from "@mui/icons-material/LocalHospitalOutlined";
import LocalCafeOutlinedIcon from "@mui/icons-material/LocalCafeOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import CardGiftcardOutlinedIcon from "@mui/icons-material/CardGiftcardOutlined";
import ApartmentOutlinedIcon from "@mui/icons-material/ApartmentOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import PrecisionManufacturingOutlinedIcon from "@mui/icons-material/PrecisionManufacturingOutlined";
import { motion } from "framer-motion";

interface IndustryCardItem {
  num: string;
  title: string;
  desc: string;
  image: string;
  objectPosition?: string;
  icon: React.ReactNode;
  href?: string;
  ctaLabel?: string;
  status: "live" | "upcoming";
}

const getIcon = (Icon: React.ElementType, isLive: boolean) => (
  <Icon sx={{ fontSize: 16, color: isLive ? "#183D35" : "#3D765D" }} />
);

const industries: IndustryCardItem[] = [
  {
    num: "01",
    title: "Clinics & Healthcare",
    desc: "Websites, local SEO, social content, paid ads, and appointment enquiry flows for medical clinics.",
    image: "/images/industries/clinics/clinic-reception.jpg",
    objectPosition: "center",
    icon: getIcon(LocalHospitalOutlinedIcon, true),
    href: "/industries/clinics",
    ctaLabel: "Explore Clinics & Healthcare",
    status: "live",
  },
  {
    num: "02",
    title: "Cafes & Coffee Shops",
    desc: "Cafe websites, digital menus, local Google visibility, Instagram creatives, and local ad campaigns.",
    image: "/images/industries/cafes/cafe-interior-bar.jpg",
    objectPosition: "center",
    icon: getIcon(LocalCafeOutlinedIcon, true),
    href: "/industries/cafes",
    ctaLabel: "Explore Cafes & Coffee Shops",
    status: "live",
  },
  {
    num: "03",
    title: "Gift Shops",
    desc: "Product showcase sites, bespoke gift enquiries, local SEO, social creatives, and seasonal campaigns.",
    image: "/images/industries/gift-shops/gift-shop-hero-curated.jpg",
    objectPosition: "center",
    icon: getIcon(CardGiftcardOutlinedIcon, true),
    href: "/industries/gift-shops",
    ctaLabel: "Explore Gift Shops",
    status: "live",
  },
  {
    num: "04",
    title: "Restaurants",
    desc: "Restaurant websites, digital menus, local search visibility, dining content, and seasonal campaigns.",
    image: "/images/industries/restaurants/restaurant-dining-room.jpg",
    objectPosition: "center",
    icon: getIcon(RestaurantOutlinedIcon, true),
    href: "/industries/restaurants",
    ctaLabel: "Explore Restaurants",
    status: "live",
  },
  {
    num: "05",
    title: "Real Estate & Hospitality",
    desc: "Property showcases, project launch pages, enquiry systems, and targeted local campaigns.",
    image: "/images/portfolio/paid-ads-showcase/photos/realestate-villa.jpg",
    objectPosition: "center",
    icon: getIcon(ApartmentOutlinedIcon, false),
    status: "upcoming",
  },
  {
    num: "06",
    title: "Retail & E-Commerce",
    desc: "Structured storefronts, curated catalogs, smooth checkout flows, and growth ad campaigns.",
    image: "/images/portfolio/paid-ads-showcase/photos/ecom-watch.jpg",
    objectPosition: "center",
    icon: getIcon(StorefrontOutlinedIcon, false),
    status: "upcoming",
  },
  {
    num: "07",
    title: "Professional Services",
    desc: "High-trust websites, search visibility, and lead enquiry workflows for firms and consultants.",
    image: "/images/home/editorial-client-consultation.jpg",
    objectPosition: "top center",
    icon: getIcon(WorkOutlineOutlinedIcon, false),
    status: "upcoming",
  },
  {
    num: "08",
    title: "Manufacturing & B2B",
    desc: "Product catalogues, capability showcases, SEO, social media, and B2B enquiry systems for manufacturers.",
    image: "/images/industries/manufacturing/mfg-hero-showcase.jpg",
    objectPosition: "top center",
    icon: getIcon(PrecisionManufacturingOutlinedIcon, true),
    href: "/industries/manufacturing",
    ctaLabel: "Explore Manufacturing & B2B",
    status: "live",
  },
];

export default function HomeIndustrySolutions() {
  const [showAllMobile, setShowAllMobile] = useState(false);

  return (
    <Box
      component="section"
      id="industry-solutions"
      sx={{
        py: { xs: 10, md: 14 },
        bgcolor: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid rgba(24, 61, 53, 0.06)",
      }}
    >
      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <Box
            sx={{
              maxWidth: { xs: "100%", sm: 760, md: 820 },
              textAlign: "left",
              mb: { xs: 5, md: 7 },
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
                SOLUTIONS FOR INDUSTRIES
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
                mb: 2.2,
              }}
            >
              Solutions for{" "}
              <Box
                component="span"
                sx={{
                  fontStyle: "italic",
                  color: "#3D765D",
                }}
              >
                Industries
              </Box>
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "1rem", sm: "1.05rem", md: "1.125rem" },
                lineHeight: 1.7,
                color: "#52525B",
                fontWeight: 400,
                maxWidth: { xs: "100%", md: 740 },
              }}
            >
              Industry-specific digital solutions tailored around how different businesses attract customers, present services, and manage enquiries.
            </Typography>
          </Box>
        </motion.div>

        <Grid container spacing={{ xs: 2.5, sm: 3, md: 3.5 }}>
          {industries.map((item, idx) => {
            const isLive = item.status === "live" && item.href;

            const cardContent = (
              <Box
                sx={{
                  position: "relative",
                  bgcolor: "#183D35",
                  borderRadius: "22px",
                  border: isLive
                    ? "1px solid rgba(24, 61, 53, 0.16)"
                    : "1px solid rgba(24, 61, 53, 0.12)",
                  overflow: "hidden",
                  width: "100%",
                  maxWidth: { xs: 330, sm: "100%" },
                  mx: "auto",
                  aspectRatio: "4 / 5",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  p: 1.5,
                  boxShadow: "0 10px 28px rgba(24, 61, 53, 0.08)",
                  transition: "box-shadow 0.35s ease, border-color 0.35s ease",
                  "@keyframes industryCardImgShimmer": {
                    "0%": { backgroundPosition: "-200% 0" },
                    "100%": { backgroundPosition: "200% 0" },
                  },
                  "&:hover": {
                    boxShadow: isLive
                      ? "0 24px 48px -12px rgba(24, 61, 53, 0.28)"
                      : "0 16px 32px -12px rgba(24, 61, 53, 0.18)",
                    borderColor: isLive ? "#3D765D" : "rgba(24, 61, 53, 0.25)",
                    "& .industry-card-bg-image": {
                      transform: "scale(1.06)",
                    },
                    "& .industry-floating-panel": {
                      bgcolor: "#F7F7F2",
                      borderColor: "#FFFFFF",
                    },
                    "& .industry-card-arrow-btn": {
                      bgcolor: "#183D35",
                      color: "#FFFFFF",
                      transform: "translate(2px, -2px) scale(1.06)",
                    },
                  },
                }}
              >
                {/* Full-Bleed Background Photography */}
                <Box
                  className="industry-card-bg-image"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                    backgroundImage:
                      "linear-gradient(90deg, #183D35 25%, #235449 50%, #183D35 75%)",
                    backgroundSize: "200% 100%",
                    animation: "industryCardImgShimmer 1.8s infinite linear",
                    zIndex: 0,
                  }}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    style={{
                      objectFit: "cover",
                      objectPosition: item.objectPosition ?? "center",
                    }}
                    sizes="(max-width: 600px) 330px, (max-width: 1200px) 360px, 380px"
                  />
                </Box>

                {/* Light Editorial Top Index Tag — Leaves Photo Crisp & Unobscured */}
                <Box
                  sx={{
                    position: "relative",
                    zIndex: 2,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      px: 1.15,
                      py: 0.45,
                      borderRadius: "10px",
                      bgcolor: "rgba(247, 247, 242, 0.88)",
                      backdropFilter: "blur(8px)",
                      WebkitBackdropFilter: "blur(8px)",
                      border: "1px solid rgba(255, 255, 255, 0.7)",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: '"DM Serif Display", serif',
                        fontSize: "0.78rem",
                        color: "#183D35",
                        lineHeight: 1,
                      }}
                    >
                      {item.num}
                    </Typography>
                  </Box>
                </Box>

                {/* Distinct Docked Frosted Cream Content Panel at Bottom */}
                <Box
                  className="industry-floating-panel"
                  sx={{
                    position: "relative",
                    zIndex: 2,
                    bgcolor: "rgba(247, 247, 242, 0.94)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    borderRadius: "16px",
                    border: "1px solid rgba(255, 255, 255, 0.75)",
                    p: 2,
                    boxShadow: "0 10px 28px rgba(14, 34, 29, 0.16)",
                    transition: "background-color 0.25s ease, border-color 0.25s ease",
                  }}
                >
                  {/* Meta Header Inside Panel: Icon + Status Pill + Action Arrow */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 1,
                      mb: 1.1,
                    }}
                  >
                    <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.9 }}>
                      <Box
                        sx={{
                          width: 28,
                          height: 28,
                          borderRadius: "8px",
                          bgcolor: isLive ? "#D8E5D5" : "rgba(24, 61, 53, 0.08)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {item.icon}
                      </Box>
                      <Typography
                        sx={{
                          fontSize: "0.66rem",
                          fontWeight: 700,
                          letterSpacing: "0.07em",
                          textTransform: "uppercase",
                          color: isLive ? "#3D765D" : "#71717A",
                          lineHeight: 1,
                        }}
                      >
                        {isLive ? "Live Guide" : "Coming Soon"}
                      </Typography>
                    </Box>

                    {isLive && (
                      <Box
                        className="industry-card-arrow-btn"
                        sx={{
                          width: 28,
                          height: 28,
                          borderRadius: "50%",
                          bgcolor: "#D8E5D5",
                          color: "#183D35",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          transition: "all 0.25s ease",
                        }}
                      >
                        <ArrowOutwardRoundedIcon sx={{ fontSize: 14 }} />
                      </Box>
                    )}
                  </Box>

                  {/* Title + Description */}
                  <Typography
                    variant="h3"
                    sx={{
                      fontFamily: '"DM Serif Display", serif',
                      fontSize: { xs: "1.15rem", sm: "1.18rem", md: "1.26rem" },
                      fontWeight: 400,
                      letterSpacing: "-0.015em",
                      color: "#183D35",
                      lineHeight: 1.22,
                      minHeight: "2.44em",
                      mb: 0.75,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      textWrap: "balance",
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "0.8rem",
                      lineHeight: 1.48,
                      color: "#52525B",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {item.desc}
                  </Typography>
                </Box>
              </Box>
            );

            return (
              <Grid
                size={{ xs: 12, sm: 6, lg: 3 }}
                key={item.title}
                sx={{
                  display: {
                    xs: !showAllMobile && idx >= 4 ? "none" : "block",
                    sm: "block",
                  },
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 36, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: isLive ? -7 : -4 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.65,
                    delay: (idx % 4) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ height: "100%" }}
                >
                  {isLive && item.href ? (
                    <Link
                      href={item.href}
                      aria-label={item.ctaLabel ?? item.title}
                      style={{
                        textDecoration: "none",
                        display: "block",
                        height: "100%",
                      }}
                    >
                      {cardContent}
                    </Link>
                  ) : (
                    cardContent
                  )}
                </motion.div>
              </Grid>
            );
          })}
        </Grid>

        {/* Mobile-only expand toggle so all 8 industries (including Manufacturing) remain accessible */}
        <Box
          sx={{
            display: { xs: "flex", sm: "none" },
            justifyContent: "center",
            mt: 3.5,
          }}
        >
          <Button
            variant="outlined"
            onClick={() => setShowAllMobile((prev) => !prev)}
            endIcon={
              <ExpandMoreRoundedIcon
                sx={{
                  fontSize: 18,
                  transform: showAllMobile ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.25s ease",
                }}
              />
            }
            sx={{
              color: "#183D35",
              borderColor: "rgba(24, 61, 53, 0.22)",
              bgcolor: "#F7F7F2",
              borderRadius: "9999px",
              px: 2.8,
              py: 1,
              fontSize: "0.86rem",
              fontWeight: 600,
              textTransform: "none",
              "&:hover": {
                borderColor: "#3D765D",
                bgcolor: "#D8E5D5",
              },
            }}
          >
            {showAllMobile ? "Show Fewer Industries" : "View All 8 Industries"}
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
