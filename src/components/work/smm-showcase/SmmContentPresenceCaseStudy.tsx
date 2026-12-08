"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Box, Container, Typography, Grid, Button, Chip } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { WorkProject } from "../../../data/workData";
import {
  ProjectScrollProgress,
  ProjectHeroEntrance,
  ProjectScrollReveal,
  ProjectAnimatedFrame,
  ProjectHoverCard,
} from "../ProjectMotion";

interface Props {
  project: WorkProject;
}

const smmCapabilities = [
  {
    title: "Social Media Strategy",
    desc: "Aligning content themes, audience hooks, and platform roles with how your customers actually browse and enquire.",
  },
  {
    title: "Content Planning",
    desc: "Balancing educational posts, product highlights, behind-the-scenes stories, and promotional offers across each month.",
  },
  {
    title: "Social Media Post Design",
    desc: "Tailored static visuals and layout typography built around each business identity instead of reused cookie-cutter templates.",
  },
  {
    title: "Carousel Design",
    desc: "Multi-slide Instagram swipe carousels that explain processes, compare options, and turn complex expertise into saveable cards.",
  },
  {
    title: "Reels & Short-Form Content",
    desc: "Cover designs, opening hooks, and shot-by-shot storyboards designed cleanly for 9:16 vertical viewing.",
  },
  {
    title: "Instagram Profile Optimization",
    desc: "Clear bio positioning, structured CTA placement, branded Highlight covers, and a cohesive first-impression grid.",
  },
  {
    title: "Social Media Calendar",
    desc: "Scheduled 4-week content calendars organizing posting dates, formats, pillars, and seasonal campaign moments.",
  },
  {
    title: "Social Media Page Management",
    desc: "Consistent publishing hygiene, caption structure, formatting checks, and brand visual discipline week after week.",
  },
  {
    title: "Campaign-Based Content Creation",
    desc: "Coordinated collections pairing feed creatives, story sequences, and reel hooks around product drops or seasonal launches.",
  },
];

function FramedVisual({
  src,
  alt,
  width,
  height,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
}) {
  return (
    <ProjectAnimatedFrame
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
    />
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <ProjectScrollReveal>
      <Box sx={{ maxWidth: 820, mb: { xs: 3.5, md: 4.5 } }}>
        <Typography
          sx={{
            fontSize: "0.78rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#3D765D",
            mb: 1,
          }}
        >
          {eyebrow}
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontFamily: '"DM Serif Display", serif',
            fontSize: { xs: "1.75rem", sm: "2.2rem", md: "2.55rem" },
            fontWeight: 400,
            color: "#183D35",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            mb: 1.5,
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            fontSize: { xs: "0.98rem", md: "1.06rem" },
            lineHeight: 1.68,
            color: "#52525B",
          }}
        >
          {description}
        </Typography>
      </Box>
    </ProjectScrollReveal>
  );
}

export default function SmmContentPresenceCaseStudy({ project }: Props) {
  const relatedServiceHref =
    project.relatedService?.href ||
    "/services/social-media-marketing-service-in-udaipur";

  return (
    <main
      style={{
        backgroundColor: "#FFFFFF",
        color: "#183D35",
        overflowX: "hidden",
      }}
    >
      <ProjectScrollProgress />
      {/* ===================================================================== */}
      {/* SECTION 1: PROJECT OVERVIEW + MAIN SOCIAL MEDIA SHOWCASE              */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          pt: { xs: 14, sm: 16, md: 18 },
          pb: { xs: 8, md: 11 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <ProjectHeroEntrance>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                mb: 3,
                flexWrap: "wrap",
              }}
            >
              <Link href="/work" style={{ textDecoration: "none" }}>
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.8,
                    color: "#3D765D",
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    "&:hover": { color: "#183D35" },
                  }}
                >
                  <ArrowBackIcon sx={{ fontSize: 16 }} />
                  Back to All Work
                </Box>
              </Link>
              <Typography sx={{ color: "#A1A1AA", fontSize: "0.85rem" }}>
                /
              </Typography>
              <Typography
                sx={{ color: "#52525B", fontSize: "0.85rem", fontWeight: 500 }}
              >
                Social Media Marketing
              </Typography>
            </Box>

            <Box
              sx={{
                maxWidth: 940,
                textAlign: "left",
                mb: { xs: 4, md: 5 },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1.2,
                  mb: 2.5,
                }}
              >
                <Chip
                  label="Self-Initiated Concept Project"
                  size="small"
                  sx={{
                    bgcolor: "#D8E5D5",
                    color: "#183D35",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    borderRadius: "9999px",
                    border: "1px solid rgba(61, 118, 93, 0.25)",
                  }}
                />
                <Chip
                  label="Social Media Marketing"
                  size="small"
                  sx={{
                    bgcolor: "#FFFFFF",
                    color: "#183D35",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                    borderRadius: "9999px",
                    border: "1px solid rgba(24, 61, 53, 0.14)",
                  }}
                />
              </Box>

              <Typography
                variant="h1"
                sx={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: {
                    xs: "2rem",
                    sm: "2.65rem",
                    md: "3.2rem",
                    lg: "3.45rem",
                  },
                  fontWeight: 400,
                  color: "#183D35",
                  lineHeight: { xs: 1.18, md: 1.12 },
                  letterSpacing: "-0.025em",
                  textWrap: "balance",
                  mb: 2,
                }}
              >
                {project.title}
              </Typography>

              <Typography
                sx={{
                  fontSize: { xs: "1.02rem", sm: "1.14rem" },
                  lineHeight: 1.7,
                  color: "#52525B",
                  maxWidth: 780,
                  mb: 3.5,
                }}
              >
                Aetibar helps businesses build a consistent and trustworthy
                social media presence through structured content strategy, custom
                creative design, and platform-native execution. All fictional
                brands, posts, carousels, and profile screens below are concept
                mockups demonstrating our craft—not live published accounts.
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1.8,
                }}
              >
                <Link href="#smm-showcase" style={{ textDecoration: "none" }}>
                  <Button
                    variant="contained"
                    endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                    sx={{
                      bgcolor: "#183D35",
                      color: "#FFFFFF",
                      borderRadius: "9999px",
                      px: 3.5,
                      py: 1.25,
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      transition: "all 0.25s ease",
                      "&:hover": { bgcolor: "#3D765D", transform: "translateY(-2px)" },
                    }}
                  >
                    Explore Social Content Examples
                  </Button>
                </Link>

                <Link href="#smm-scope" style={{ textDecoration: "none" }}>
                  <Button
                    variant="outlined"
                    sx={{
                      color: "#183D35",
                      borderColor: "rgba(24, 61, 53, 0.24)",
                      bgcolor: "#FFFFFF",
                      borderRadius: "9999px",
                      px: 3,
                      py: 1.25,
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      transition: "all 0.25s ease",
                      "&:hover": { borderColor: "#3D765D", bgcolor: "#FFFFFF", transform: "translateY(-2px)" },
                    }}
                  >
                    What Aetibar Can Handle
                  </Button>
                </Link>
              </Box>
            </Box>
          </ProjectHeroEntrance>

          {/* Visual 1: Main Social Media Showcase */}
          <FramedVisual
            src="/images/portfolio/smm-showcase/visual-1-main-showcase.png"
            alt="Multi-industry concept Instagram post showcase across Skincare, Architecture, Hospitality, and Real Estate"
            width={1400}
            height={683}
            priority
          />
          <Typography
            sx={{
              mt: 1.8,
              fontSize: "0.84rem",
              color: "#52525B",
              textAlign: "left",
            }}
          >
            Self-Initiated Concept Project—sample social posts shown use
            fictional handles and custom design directions, with zero invented
            engagement or follower metrics.
          </Typography>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2A: SOCIAL MEDIA POST DESIGNS                                 */}
      {/* ===================================================================== */}
      <Box
        id="smm-showcase"
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="A · Social Media Post Designs"
            title="Feed Creatives Across Seven Content Goals"
            description="Sample Instagram and Facebook post mockups tailored to product launches, educational breakdowns, workshop brand storytelling, service consultations, buyer FAQs, bundles, and festive hampers."
          />

          <FramedVisual
            src="/images/portfolio/smm-showcase/visual-2-post-designs.png"
            alt="Instagram and Facebook post design collection across product promos, educational guides, craft awareness, FB service highlight, customer FAQ, offer, and festival campaigns"
            width={1400}
            height={918}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2B: INSTAGRAM CAROUSEL DESIGNS                                */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="B · Instagram Carousel Designs"
            title="Multi-Slide Educational & Solution Carousels"
            description="Complete four-slide carousel sequences built to guide readers cleanly from an attention-earning cover slide through clear visual explanations and a final save-worthy call to action."
          />

          <FramedVisual
            src="/images/portfolio/smm-showcase/visual-3-carousel-examples.png"
            alt="Complete 4-slide Instagram carousel examples showing educational space planning tips and a step-by-step skincare routine guide"
            width={1400}
            height={873}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2C: REELS & SHORT-FORM VIDEO CONCEPTS                         */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="C · Reels & Short-Form Video Concepts"
            title="9:16 Reel Covers, Opening Hooks & Shot Storyboards"
            description="Pre-production concept previews showing custom vertical cover framing, opening hook lines, and timed shot beats across product demos, behind-the-scenes craft, advisory explainers, and cafe storytelling."
          />

          <FramedVisual
            src="/images/portfolio/smm-showcase/visual-4-reels-storyboards.png"
            alt="9:16 Instagram Reels cover mockups and 3-frame shot storyboards across audio product, craft workshop, advisory explainer, and bakehouse"
            width={1400}
            height={730}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2D: MULTI-BUSINESS CAMPAIGN COLLECTIONS                       */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="D · Coordinated Social Media Campaigns"
            title="Connected Feed, Story & Reel Sets Across Four Sectors"
            description="Coordinated multi-format mini campaigns for E-commerce, Cafe & Hospitality, Real Estate, and Boutique Fitness—each styled with its own industry palette and photography."
          />

          <FramedVisual
            src="/images/portfolio/smm-showcase/visual-5-campaign-collections.png"
            alt="Multi-business coordinated social campaign collections across E-commerce, Restaurant/Cafe, Real Estate, and Fitness Studio"
            width={1400}
            height={675}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2E: INSTAGRAM PROFILE OPTIMIZATION                            */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="E · Instagram Profile Optimization"
            title="Before & After Profile Bio, Highlights & Grid Concept"
            description="Sample profile makeover turning an unfocused bio and uneven feed into clear brand positioning, custom Highlight icons, an actionable booking link, and an organized visual grid."
          />

          <FramedVisual
            src="/images/portfolio/smm-showcase/visual-6-profile-makeover.png"
            alt="Before and after Instagram mobile profile optimization concept preview for a fictional bakery"
            width={1400}
            height={647}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2F: MONTHLY CONTENT CALENDAR                                  */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="F · Social Media Content Calendar"
            title="Sample 4-Week Publishing Mix Across Formats & Pillars"
            description="Structured monthly schedule blending educational carousels, reels, interactive stories, and product posts so pages stay consistent without last-minute scrambling."
          />

          <FramedVisual
            src="/images/portfolio/smm-showcase/visual-7-content-calendar.png"
            alt="Sample 4-week monthly social media content calendar mapping dates, formats, content pillars, topics, and campaign themes"
            width={1400}
            height={601}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2G: BRAND CONSISTENCY SYSTEM                                  */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="G · Brand Consistency System"
            title="Keeping Typography, Colors & Tone Cohesive Everywhere"
            description="One fictional furniture brand's color palette, editorial serif hierarchy, and calm photography rules carried cleanly across static product posts, carousel cards, and 9:16 stories."
          />

          <FramedVisual
            src="/images/portfolio/smm-showcase/visual-8-brand-consistency.png"
            alt="Brand consistency showcase applying one visual identity system across Instagram Feed post, Carousel slide, and 9:16 Story"
            width={1400}
            height={543}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 3 & 4: WORKFLOW + WHAT AETIBAR CAN HANDLE + FINAL CTA         */}
      {/* ===================================================================== */}
      <Box
        id="smm-scope"
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#F7F7F2",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="Workflow & Execution Scope"
            title="How Aetibar Plans & Produces Your Social Presence"
            description="A repeatable six-step workflow paired with end-to-end creative design, calendar planning, and page management support."
          />

          <Box sx={{ mb: { xs: 6, md: 7 } }}>
            <FramedVisual
              src="/images/portfolio/smm-showcase/visual-9-smm-workflow.png"
              alt="6-stage Social Media Marketing workflow diagram from Business Understanding to Performance Monitoring"
              width={1400}
              height={305}
            />
          </Box>

          <Grid container spacing={2.5} sx={{ mb: { xs: 6, md: 8 } }}>
            {smmCapabilities.map((item, idx) => (
              <Grid key={item.title} size={{ xs: 12, sm: 6, md: 4 }}>
                <ProjectHoverCard delay={(idx % 3) * 0.06}>
                  <Box
                    sx={{
                      height: "100%",
                      p: 3,
                      bgcolor: "#FFFFFF",
                      borderRadius: "16px",
                      border: "1px solid rgba(24, 61, 53, 0.1)",
                      transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                      "&:hover": {
                        borderColor: "rgba(61, 118, 93, 0.35)",
                        boxShadow: "0 14px 30px -14px rgba(24, 61, 53, 0.15)",
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "1.02rem",
                        fontWeight: 700,
                        color: "#183D35",
                        mb: 1,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.88rem",
                        lineHeight: 1.6,
                        color: "#52525B",
                      }}
                    >
                      {item.desc}
                    </Typography>
                  </Box>
                </ProjectHoverCard>
              </Grid>
            ))}
          </Grid>

          <Box
            sx={{
              p: { xs: 3.5, sm: 5 },
              bgcolor: "#FFFFFF",
              borderRadius: "20px",
              border: "1px solid rgba(24, 61, 53, 0.12)",
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { xs: "flex-start", md: "center" },
              justifyContent: "space-between",
              gap: 3,
            }}
          >
            <Box sx={{ maxWidth: 680 }}>
              <Typography
                variant="h3"
                sx={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: { xs: "1.55rem", md: "2rem" },
                  fontWeight: 400,
                  color: "#183D35",
                  mb: 1,
                }}
              >
                Ready to Build a Cohesive Social Media Presence?
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.96rem",
                  lineHeight: 1.65,
                  color: "#52525B",
                }}
              >
                Explore Aetibar&apos;s Social Media Marketing service scope or
                discuss custom content planning, design, and ongoing page
                management for your business.
              </Typography>
            </Box>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
              <Link href={relatedServiceHref} style={{ textDecoration: "none" }}>
                <Button
                  variant="outlined"
                  sx={{
                    color: "#183D35",
                    borderColor: "rgba(24, 61, 53, 0.25)",
                    borderRadius: "9999px",
                    px: 3,
                    py: 1.15,
                    fontSize: "0.92rem",
                    fontWeight: 600,
                    "&:hover": { borderColor: "#183D35", bgcolor: "#F7F7F2" },
                  }}
                >
                  View Social Media Services
                </Button>
              </Link>
              <Link href="/contact" style={{ textDecoration: "none" }}>
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                  sx={{
                    bgcolor: "#183D35",
                    color: "#FFFFFF",
                    borderRadius: "9999px",
                    px: 3.2,
                    py: 1.15,
                    fontSize: "0.92rem",
                    fontWeight: 700,
                    "&:hover": { bgcolor: "#3D765D" },
                  }}
                >
                  Discuss Social Content
                </Button>
              </Link>
            </Box>
          </Box>
        </Container>
      </Box>
    </main>
  );
}
