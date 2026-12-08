"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Box, Container, Typography, Button, Chip } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { WorkProject } from "../../../data/workData";
import {
  ProjectScrollProgress,
  ProjectHeroEntrance,
  ProjectScrollReveal,
  ProjectAnimatedFrame,
} from "../ProjectMotion";

interface Props {
  project: WorkProject;
}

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

export default function SmmMonthlyCampaignCaseStudy({ project }: Props) {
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
      {/* SECTION 1: PROJECT OVERVIEW + BRAND IDENTITY SYSTEM                   */}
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
                A complete one-month Instagram management concept created around
                fictional specialty cafe <strong>Malt &amp; Crumb Bakehouse</strong>
                —illustrating how Aetibar plans 30-day calendars, coordinates
                feeds, stories, and reels, responds to customer enquiries, and
                delivers monthly visibility summaries.
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1.8,
                }}
              >
                <Link href="#monthly-calendar" style={{ textDecoration: "none" }}>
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
                    Explore 30-Day Campaign
                  </Button>
                </Link>

                <Link href="#management-workflow" style={{ textDecoration: "none" }}>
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
                    Management Process &amp; Delivery
                  </Button>
                </Link>
              </Box>
            </Box>
          </ProjectHeroEntrance>

          <FramedVisual
            src="/images/portfolio/smm-monthly/visual-01-brand-identity.png"
            alt="Malt and Crumb Bakehouse independent cafe brand color palette, typography, photography rules, and tone of voice"
            width={1400}
            height={627}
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
            Self-Initiated Concept Project—Malt &amp; Crumb Bakehouse is a
            fictional cafe identity built purely to illustrate ongoing monthly
            social management, not an actual client account.
          </Typography>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2: INSTAGRAM PROFILE PREVIEW                                  */}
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
            eyebrow="Account Positioning"
            title="Profile Setup, Highlights & Grid Foundation"
            description="Every monthly campaign begins by tightening bio clarity, direct menu/booking CTA placement, Highlight categories, and grid balance so first-time visitors immediately understand the cafe."
          />
          <FramedVisual
            src="/images/portfolio/smm-monthly/visual-02-instagram-profile.png"
            alt="Sample Instagram mobile profile mockup for Malt and Crumb Bakehouse showing bio, action links, highlights, and grid rhythm"
            width={1400}
            height={677}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 3: 30-DAY SAMPLE CONTENT CALENDAR                             */}
      {/* ===================================================================== */}
      <Box
        id="monthly-calendar"
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="Monthly Content Strategy"
            title="Planned 30-Day Publishing Calendar Across Eight Themes"
            description="A structured schedule balancing product highlights, new menu drops, kitchen BTS, cafe atmosphere, educational carousels, customer engagement prompts, offers, and seasonal content—clearly marked as a planned schedule."
          />
          <FramedVisual
            src="/images/portfolio/smm-monthly/visual-03-monthly-calendar.png"
            alt="Sample 30-day multi-format social media content calendar mapping dates, formats, category mix, topics, and creative direction"
            width={1400}
            height={686}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 4: COORDINATED FEED GRID                                      */}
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
            eyebrow="Feed Continuity"
            title="Coordinated 9-Post Monthly Feed Rhythm"
            description="Warm sunlit dish photography alternates evenly with calm editorial typography tiles so every row reads naturally without repetitive templates."
          />
          <FramedVisual
            src="/images/portfolio/smm-monthly/visual-04-coordinated-feed-grid.png"
            alt="Coordinated 9-post Instagram feed grid alternating bakehouse dish photography with editorial typography tiles"
            width={1400}
            height={940}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 5: INSTAGRAM STORY SEQUENCES                                  */}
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
            eyebrow="Daily Story Campaigns"
            title="Connected Five-Frame Instagram Story Sequences"
            description="Multi-screen story arcs tying morning batch reveals, coffee polls, autumn tartine updates, weekday pairing offers, and loaf pre-order questions together."
          />
          <FramedVisual
            src="/images/portfolio/smm-monthly/visual-05-story-sequences.png"
            alt="Five connected 9:16 Instagram Story campaign mockups with daily bakes, polls, seasonal menu, special offer, and Q and A prompt"
            width={1400}
            height={629}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 6: REELS COVERS & STORYBOARD CONCEPTS                         */}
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
            eyebrow="Short-Form Video Concepts"
            title="Three 9:16 Reel Covers & Shot-by-Shot Storyboards"
            description="Pre-production Reel plans covering behind-the-scenes baking, calm courtyard ambience, and seasonal menu announcements—presented honestly as storyboard concepts rather than published videos."
          />
          <FramedVisual
            src="/images/portfolio/smm-monthly/visual-06-reels-concepts.png"
            alt="Three 9:16 Instagram Reel cover and storyboard concept mockups for fermentation BTS, courtyard ambience, and menu launch"
            width={1400}
            height={714}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 7: SIX CAMPAIGN FEED POSTS                                    */}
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
            eyebrow="Campaign Creative Execution"
            title="Six Detailed Monthly Feed Posts With Purpose & Copy"
            description="Complete Instagram feed mockups spanning signature dishes, autumn launches, craft storytelling, morning bundles, pre-opening espresso setup, and weekend seat prompts."
          />
          <FramedVisual
            src="/images/portfolio/smm-monthly/visual-07-campaign-creatives.png"
            alt="Six detailed Instagram feed post mockups showcasing signature highlights, menu launch, storytelling, offer, BTS, and engagement prompt"
            width={1400}
            height={848}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 8: COMMUNITY MANAGEMENT EXAMPLES                              */}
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
            eyebrow="Inbox & Comment Moderation"
            title="Community Management & Customer Enquiry Replies"
            description="Illustrative direct message and public comment responses demonstrating how Aetibar helps handle loaf pre-order questions, morning hours, allergen notes, and warm guest replies."
          />
          <FramedVisual
            src="/images/portfolio/smm-monthly/visual-08-community-management.png"
            alt="Sample community management direct message and comment response mockups for a fictional bakehouse"
            width={1400}
            height={709}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 9: SAMPLE MONTHLY REPORTING PREVIEW                           */}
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
            eyebrow="Monthly Reporting Template"
            title="Illustrative Monthly Visibility & Content Performance Review"
            description="Clear end-of-month reporting layout summarizing published deliverables, reach, impressions, profile visits, interactions, and top-performing topics using strictly illustrative sample numbers."
          />
          <FramedVisual
            src="/images/portfolio/smm-monthly/visual-09-monthly-reporting.png"
            alt="Sample monthly social media reporting dashboard mockup displaying illustrative reach, impressions, engagement, and top content formats"
            width={1400}
            height={517}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 10: 7-STEP WORKFLOW, DELIVERY CADENCE & CTA                   */}
      {/* ===================================================================== */}
      <Box
        id="management-workflow"
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#FFFFFF",
        }}
      >
        <Container maxWidth="xl">
          <SectionHeading
            eyebrow="End-to-End Account Management"
            title="Seven-Stage Monthly Workflow & Delivery Cadence"
            description="Ongoing collaboration covering content planning, calendar sign-off, design production, scheduled publishing, community replies, and monthly reporting."
          />

          <Box sx={{ mb: { xs: 6, md: 7 } }}>
            <FramedVisual
              src="/images/portfolio/smm-monthly/visual-10-smm-workflow.png"
              alt="Seven-step ongoing social media management workflow and illustrative monthly content delivery cadence"
              width={1400}
              height={406}
            />
          </Box>

          <Box
            sx={{
              p: { xs: 3.5, sm: 5 },
              bgcolor: "#F7F7F2",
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
                Looking for Ongoing Monthly Social Media Management?
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.96rem",
                  lineHeight: 1.65,
                  color: "#52525B",
                }}
              >
                Explore Aetibar&apos;s full Social Media Marketing service scope
                or discuss a structured monthly calendar and creative workflow
                tailored to your business.
              </Typography>
            </Box>

            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
              <Link href={relatedServiceHref} style={{ textDecoration: "none" }}>
                <Button
                  variant="outlined"
                  sx={{
                    color: "#183D35",
                    borderColor: "rgba(24, 61, 53, 0.25)",
                    bgcolor: "#FFFFFF",
                    borderRadius: "9999px",
                    px: 3,
                    py: 1.15,
                    fontSize: "0.92rem",
                    fontWeight: 600,
                    "&:hover": { borderColor: "#183D35", bgcolor: "#FFFFFF" },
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
                  Plan a Monthly Retainer
                </Button>
              </Link>
            </Box>
          </Box>
        </Container>
      </Box>
    </main>
  );
}
