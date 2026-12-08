"use client";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Chip,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import MarkEmailReadOutlinedIcon from "@mui/icons-material/MarkEmailReadOutlined";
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

type LeadStatus =
  | "New Enquiry"
  | "Follow-Up Pending"
  | "Contacted"
  | "Converted";
type LeadPriority = "High" | "Medium" | "Low";
type ServiceCategory =
  | "Web Development"
  | "AI Automation"
  | "SEO Services"
  | "Mobile Apps"
  | "Paid Advertising";

interface SampleLead {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  channel: string;
  service: ServiceCategory;
  priority: LeadPriority;
  status: LeadStatus;
  lastInteraction: string;
  nextFollowUp: string;
  rawMessage: string;
  aiIntent: string;
  aiSummary: string;
  requirements: string[];
  suggestedAction: string;
  followUpStatus: string;
  conversation: Array<{
    sender: "Customer" | "Draft Bot";
    label: string;
    text: string;
  }>;
  drafts: {
    ack: string;
    noReply: string;
    details: string;
    reminder: string;
  };
}

interface SampleNotification {
  id: string;
  type:
    | "New lead received"
    | "High-priority enquiry identified"
    | "Follow-up due"
    | "Customer responded"
    | "Lead status updated";
  message: string;
  time: string;
  tone: "green" | "red" | "amber" | "blue";
}

const initialLeads: SampleLead[] = [
  {
    id: "lead-1",
    name: "Rohan Mehta",
    role: "Real Estate Agency Founder (Fictional)",
    email: "rohan.mehta@example-realty.demo",
    phone: "+91 98290 00112 (Demo)",
    channel: "Website Contact Form",
    service: "Web Development",
    priority: "Medium",
    status: "New Enquiry",
    lastInteraction: "12 mins ago",
    nextFollowUp: "Today · Initial Draft Ready",
    rawMessage:
      "I'm looking for a website for my new real estate business. Can you share pricing and how long it would take?",
    aiIntent: "Website development enquiry (pricing & delivery timeline)",
    aiSummary:
      "Prospective real estate founder requesting scope pricing and build timeframe for a new property showcase website.",
    requirements: [
      "Business website for new real estate firm",
      "Pricing & timeline expectations",
      "Property listings & lead capture layout",
    ],
    suggestedAction:
      "Share relevant real estate portfolio examples and ask about estimated property listing count.",
    followUpStatus: "Draft Prepared (Not Sent)",
    conversation: [
      {
        sender: "Customer",
        label: "Submitted Website Form · 12 mins ago",
        text: "I'm looking for a website for my new real estate business. Can you share pricing and how long it would take?",
      },
      {
        sender: "Draft Bot",
        label: "Generated Initial Draft (Simulated)",
        text: "Hi Rohan, thanks for reaching out! We build property websites with structured listing pages and lead forms. Could you confirm how many listings or key sections you plan to launch with?",
      },
    ],
    drafts: {
      ack: "Hi Rohan, thanks for reaching out! We have built dedicated real estate showcases with property filtering and enquiry forms. Depending on page scope, builds typically move through discovery, UI preview, and launch milestones. Could you share roughly how many properties or pages you need at launch?",
      noReply:
        "Hi Rohan, quick check-in regarding your new real estate website enquiry—happy to share a sample property site walkthrough along with typical timeline phases whenever you have a moment.",
      details:
        "Before putting together an accurate estimate for your real estate site, could you let us know: (1) total initial property pages, (2) preferred launch month, and (3) whether WhatsApp/CRM enquiry routing is needed?",
      reminder:
        "Friendly reminder for our upcoming 20-minute Real Estate Website Walkthrough call tomorrow at 11:00 AM IST. Reply here if you need to reschedule.",
    },
  },
  {
    id: "lead-2",
    name: "Ananya Kapoor",
    role: "Dental Clinic Director (Fictional)",
    email: "ananya.k@example-dental.demo",
    phone: "+91 98290 00145 (Demo)",
    channel: "Consultation Landing Page",
    service: "AI Automation",
    priority: "High",
    status: "Follow-Up Pending",
    lastInteraction: "2 hours ago",
    nextFollowUp: "In 2 hours · Follow-Up Reminder",
    rawMessage:
      "Our clinic team manually copies website booking forms into Google Sheets and misses weekend callbacks. Can you automate intake and reminders this month?",
    aiIntent: "Workflow automation for patient booking intake & reminders",
    aiSummary:
      "High-urgency clinic team losing weekend booking visibility due to manual spreadsheet entry; seeks automated capture and reminder scheduling.",
    requirements: [
      "Automated form-to-sheet / CRM sync",
      "Instant owner alerts for new bookings",
      "Appointment reminder scheduling logic",
    ],
    suggestedAction:
      "Prioritize callback today and map existing booking form tools.",
    followUpStatus: "48h Follow-Up Queued (Simulated)",
    conversation: [
      {
        sender: "Customer",
        label: "Submitted Form · Yesterday",
        text: "Our clinic team manually copies website booking forms into Google Sheets and misses weekend callbacks. Can you automate intake and reminders this month?",
      },
      {
        sender: "Draft Bot",
        label: "Simulated Acknowledgement Draft",
        text: "Hi Dr. Ananya, we specialize in connecting booking forms directly with central dashboards and scheduled follow-ups so weekend enquiries aren't missed.",
      },
    ],
    drafts: {
      ack: "Hi Dr. Ananya, thanks for sharing your clinic workflow details. Removing manual form-to-sheet copying with automated intake notifications is straightforward to scope. Which booking form tool is your clinic currently using?",
      noReply:
        "Hi Dr. Ananya, following up on your clinic booking automation note—let us know if you would like a 15-minute screen-share showing how central intake + reminder scheduling works.",
      details:
        "To plan your clinic automation cleanly, could you confirm: (1) average weekly booking enquiries, (2) whether reminders go via email or staff dashboard, and (3) your current spreadsheet/calendar setup?",
      reminder:
        "Reminder: Your 20-minute Clinic Workflow Audit review is scheduled for Friday at 4:00 PM IST.",
    },
  },
  {
    id: "lead-3",
    name: "Vikram Sethi",
    role: "Tax & Advisory Partner (Fictional)",
    email: "vikram@example-advisory.demo",
    phone: "+91 98290 00208 (Demo)",
    channel: "SEO Showcase Page",
    service: "SEO Services",
    priority: "Low",
    status: "Contacted",
    lastInteraction: "Yesterday",
    nextFollowUp: "Thu · Audit Scope Review",
    rawMessage:
      "We want our advisory firm's service pages and Google Business Profile to rank more consistently for local tax searches.",
    aiIntent: "Local & website SEO retainer enquiry",
    aiSummary:
      "Advisory firm requesting local search visibility audit and service-page optimization without urgent launch deadline.",
    requirements: [
      "Google Business Profile audit",
      "Local service keyword structure",
      "Technical on-page cleanup",
    ],
    suggestedAction:
      "Review firm domain structure and prepare initial SEO check summary.",
    followUpStatus: "Details Requested (Drafted)",
    conversation: [
      {
        sender: "Customer",
        label: "Submitted Enquiry · 2 days ago",
        text: "We want our advisory firm's service pages and Google Business Profile to rank more consistently for local tax searches.",
      },
      {
        sender: "Customer",
        label: "Sample Reply · Yesterday",
        text: "Our website domain is advisory-partner.demo and we have two office locations.",
      },
    ],
    drafts: {
      ack: "Hi Vikram, appreciate your note. Reviewing both your service-page structure and local Business Profile alignment is a practical first step. Could you share your current website URL?",
      noReply:
        "Hi Vikram, circling back on your SEO & Google Business Profile request—send over your site link whenever ready and we will note initial audit areas.",
      details:
        "Thanks for sharing your two office locations! Could you confirm which three advisory services bring your highest priority enquiries?",
      reminder:
        "Reminder: Your SEO Audit Summary Walkthrough is scheduled for Thursday at 3:00 PM IST.",
    },
  },
  {
    id: "lead-4",
    name: "Meera Deshmukh",
    role: "Studio Owner (Fictional)",
    email: "meera@example-pilates.demo",
    phone: "+91 98290 00291 (Demo)",
    channel: "Paid Ads Inquiry Form",
    service: "Paid Advertising",
    priority: "High",
    status: "New Enquiry",
    lastInteraction: "35 mins ago",
    nextFollowUp: "Immediate Owner Alert",
    rawMessage:
      "Opening our second fitness studio branch next month and need Instagram/Meta ads plus trial class enquiry tracking.",
    aiIntent: "Local branch launch paid campaign + lead capture setup",
    aiSummary:
      "Time-sensitive studio launch next month requiring Meta Ads creatives paired with tracked trial-class enquiries.",
    requirements: [
      "New branch launch campaign creatives",
      "Instagram Feed & Story ads",
      "Enquiry tracking setup",
    ],
    suggestedAction:
      "Send Paid Advertising showcase link and propose kickoff slot.",
    followUpStatus: "Alert Raised · Draft Ready",
    conversation: [
      {
        sender: "Customer",
        label: "Submitted Form · 35 mins ago",
        text: "Opening our second fitness studio branch next month and need Instagram/Meta ads plus trial class enquiry tracking.",
      },
    ],
    drafts: {
      ack: "Hi Meera, congrats on opening branch #2! Since your launch is next month, we can prepare tailored Meta Feed/Story creative sets paired with clean trial enquiry forms. Which neighborhood is the new branch opening in?",
      noReply:
        "Hi Meera, checking back in on your upcoming fitness studio launch—happy to share sample studio ad formats and monthly budget planning notes.",
      details:
        "To prepare a launch plan ahead of next month, could you share your planned opening date and whether trial signups should notify your front desk directly?",
      reminder:
        "Reminder: Your Paid Ads Campaign Planning call is set for tomorrow at 5:30 PM IST.",
    },
  },
  {
    id: "lead-5",
    name: "Karthik Rao",
    role: "B2B Stone Distributor (Fictional)",
    email: "karthik@example-stone.demo",
    phone: "+91 98290 00317 (Demo)",
    channel: "Direct Website Form",
    service: "Mobile Apps",
    priority: "Medium",
    status: "Converted",
    lastInteraction: "3 days ago",
    nextFollowUp: "Completed · Kickoff Active",
    rawMessage:
      "Need a compact mobile catalog concept app our sales reps can carry to architect visits for browsing slab specs.",
    aiIntent: "B2B sales catalog mobile application scope",
    aiSummary:
      "Trade distributor wanting portable mobile product discovery tool for field representatives visiting architects.",
    requirements: [
      "Filterable mobile product catalog",
      "Specification sheets per SKU",
      "Quote submission handoff",
    ],
    suggestedAction: "Keep archived in Converted column for reference.",
    followUpStatus: "Converted (Sample State)",
    conversation: [
      {
        sender: "Customer",
        label: "Submitted Form · Last week",
        text: "Need a compact mobile catalog concept app our sales reps can carry to architect visits for browsing slab specs.",
      },
    ],
    drafts: {
      ack: "Hi Karthik, a focused mobile catalog tailored for architect meetings makes slab selection far smoother. Let us walk you through our mobile showcase structure.",
      noReply:
        "Hi Karthik, checking in cleanly on your field catalog app requirements.",
      details:
        "Could you share the total number of material families your reps present on site?",
      reminder: "Kickoff Milestone Review call scheduled for Monday at 11:30 AM IST.",
    },
  },
];

const initialNotifications: SampleNotification[] = [
  {
    id: "n-1",
    type: "New lead received",
    message: "Rohan Mehta submitted a Web Development enquiry via Website Form.",
    time: "12m ago",
    tone: "green",
  },
  {
    id: "n-2",
    type: "High-priority enquiry identified",
    message: "Meera Deshmukh flagged High Priority (New branch launch next month).",
    time: "35m ago",
    tone: "red",
  },
  {
    id: "n-3",
    type: "Follow-up due",
    message: "Scheduled follow-up draft ready for Ananya Kapoor (AI Automation).",
    time: "2h ago",
    tone: "amber",
  },
  {
    id: "n-4",
    type: "Customer responded",
    message: "Vikram Sethi shared firm domain & two office locations for SEO audit.",
    time: "1d ago",
    tone: "blue",
  },
  {
    id: "n-5",
    type: "Lead status updated",
    message: "Karthik Rao updated to Converted in sample pipeline.",
    time: "3d ago",
    tone: "green",
  },
];

const aiEnquiryPresets = [
  {
    id: "p1",
    label: "Real Estate Website",
    message:
      "I'm looking for a website for my new real estate business. Can you share pricing and how long it would take?",
    intent: "Website development enquiry",
    service: "Web Development",
    priority: "Medium",
    requirement: "Business website",
    suggestedAction:
      "Share relevant portfolio and request project details (page count & timeline)",
  },
  {
    id: "p2",
    label: "Clinic Intake Automation",
    message:
      "Our dental clinic keeps losing weekend patient form enquiries in spreadsheets. We urgently need automated tracking and reminders.",
    intent: "Booking & CRM follow-up automation",
    service: "AI Automation",
    priority: "High",
    requirement: "Form capture, owner notifications & reminder automation",
    suggestedAction:
      "Trigger High-Priority alert and send intake discovery checklist today",
  },
  {
    id: "p3",
    label: "Local SEO Visibility",
    message:
      "We run an advisory office and want our service pages and Google Business Profile optimized for local searches.",
    intent: "Local SEO & technical optimization enquiry",
    service: "SEO Services",
    priority: "Low",
    requirement: "On-page SEO & Business Profile optimization",
    suggestedAction:
      "Request domain URL and share sample SEO audit deliverable preview",
  },
  {
    id: "p4",
    label: "Mobile App & Launch Ads",
    message:
      "We need a mobile fitness companion app concept for our gym members before next quarter.",
    intent: "Mobile product design & development enquiry",
    service: "Mobile Apps",
    priority: "Medium",
    requirement: "Mobile app interface & membership features",
    suggestedAction:
      "Share IRONVAULT mobile concept case study and request feature list",
  },
];

const businessBenefits = [
  {
    title: "Organizing Incoming Enquiries",
    desc: "Brings scattered website forms, ad leads, and consultation enquiries into one structured list instead of buried email threads.",
  },
  {
    title: "Reducing Manual Lead Entry",
    desc: "Automatically logs contact details, timestamps, and parsed requirements so teams skip repetitive copy-paste work.",
  },
  {
    title: "Understanding Requirements Faster",
    desc: "Turns long unstructured messages into clear intent, service tags, and priority indicators before your team opens the full note.",
  },
  {
    title: "Maintaining Consistent Follow-Ups",
    desc: "Prepares timely initial acknowledgements and check-in drafts so enquiries receive helpful responses even during busy periods.",
  },
  {
    title: "Avoiding Overlooked Enquiries",
    desc: "Urgency flags and due reminders highlight unanswered high-priority leads before opportunities slip quietly away.",
  },
  {
    title: "Keeping Information Centralized",
    desc: "Keeps original customer messages, AI summaries, conversation history, and current status together in one searchable view.",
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

function getToneColors(tone: SampleNotification["tone"]) {
  switch (tone) {
    case "red":
      return { bg: "#FDECE8", color: "#9F2D18" };
    case "amber":
      return { bg: "#FEF5E4", color: "#8A5300" };
    case "blue":
      return { bg: "#DBEAFE", color: "#1E40AF" };
    default:
      return { bg: "#D8E5D5", color: "#183D35" };
  }
}

export default function AiLeadAutomationCaseStudy({ project }: Props) {
  const relatedServiceHref =
    project.relatedService?.href || "/services/ai-automation-company-in-udaipur";

  const [activeTab, setActiveTab] = useState<
    "dashboard" | "analyzer" | "followups" | "notifications"
  >("dashboard");
  const [leads, setLeads] = useState<SampleLead[]>(initialLeads);
  const [selectedLeadId, setSelectedLeadId] = useState<string>(initialLeads[0].id);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [priorityFilter, setPriorityFilter] = useState<string>("All");
  const [serviceFilter, setServiceFilter] = useState<string>("All");
  const [activePresetId, setActivePresetId] = useState<string>("p1");
  const [activeDraftStep, setActiveDraftStep] = useState<
    "ack" | "noReply" | "details" | "reminder"
  >("ack");
  const [notifications, setNotifications] =
    useState<SampleNotification[]>(initialNotifications);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const okStatus = statusFilter === "All" || lead.status === statusFilter;
      const okPriority =
        priorityFilter === "All" || lead.priority === priorityFilter;
      const okService =
        serviceFilter === "All" || lead.service === serviceFilter;
      return okStatus && okPriority && okService;
    });
  }, [leads, statusFilter, priorityFilter, serviceFilter]);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) || leads[0],
    [leads, selectedLeadId]
  );

  const activePreset = useMemo(
    () => aiEnquiryPresets.find((p) => p.id === activePresetId) || aiEnquiryPresets[0],
    [activePresetId]
  );

  const stats = useMemo(() => {
    return {
      total: leads.length,
      newCount: leads.filter((l) => l.status === "New Enquiry").length,
      pendingCount: leads.filter((l) => l.status === "Follow-Up Pending").length,
      contactedCount: leads.filter((l) => l.status === "Contacted").length,
      convertedCount: leads.filter((l) => l.status === "Converted").length,
    };
  }, [leads]);

  const handleStatusChange = (leadId: string, newStatus: LeadStatus) => {
    const target = leads.find((l) => l.id === leadId);
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l))
    );
    if (target) {
      setNotifications((prev) => [
        {
          id: `n-${Date.now()}`,
          type: "Lead status updated",
          message: `${target.name} updated from ${target.status} to ${newStatus} (Prototype UI state).`,
          time: "Just now",
          tone: newStatus === "Converted" ? "green" : "blue",
        },
        ...prev,
      ]);
    }
  };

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
      {/* SECTION 1: PROJECT OVERVIEW + HERO SAAS PREVIEW                       */}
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
                AI Automation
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
                  label="AI Automation"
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
                A practical AI lead management and follow-up system concept built
                for service businesses. It shows how incoming enquiries can be
                captured, analyzed for requirements, categorized cleanly, logged in
                a central dashboard, and paired with follow-up drafts and team
                alerts.
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1.8,
                }}
              >
                <Link href="#interactive-prototype" style={{ textDecoration: "none" }}>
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
                    Try Interactive Prototype
                  </Button>
                </Link>

                <Link href="#automation-workflow" style={{ textDecoration: "none" }}>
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
                    View Automation Workflow
                  </Button>
                </Link>
              </Box>
            </Box>
          </ProjectHeroEntrance>

          <FramedVisual
            src="/images/portfolio/ai-lead-automation/visual-1-main-dashboard.png"
            alt="AI Lead Management main SaaS dashboard preview showing sample pipeline KPIs, enquiry queue, and AI extracted requirement summary"
            width={1400}
            height={682}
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
            Self-Initiated Concept Project—no real client business, live AI
            API, WhatsApp gateway, or external email automation is connected.
          </Typography>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 2: WORKING INTERACTIVE SAAS PROTOTYPE                         */}
      {/* ===================================================================== */}
      <Box
        id="interactive-prototype"
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ maxWidth: 860, mb: 3.5 }}>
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
              Interactive Concept Prototype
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
              Explore the Lead Dashboard, AI Parser &amp; Follow-Up Drafts
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: "0.96rem", md: "1.04rem" },
                lineHeight: 1.65,
                color: "#52525B",
              }}
            >
              <strong>Functional vs. Simulated Scope:</strong> Tab switching,
              lead filtering, lead selection, status updates, and notification
              logging work live in browser state. AI analysis outputs, follow-up
              drafts, and customer profiles are predefined mockups—no messages
              are actually dispatched externally.
            </Typography>
          </Box>

          {/* SaaS Frame Container */}
          <Box
            sx={{
              bgcolor: "#F7F7F2",
              borderRadius: "20px",
              border: "1px solid rgba(24, 61, 53, 0.14)",
              overflow: "hidden",
              boxShadow: "0 18px 40px -18px rgba(24, 61, 53, 0.12)",
            }}
          >
            {/* SaaS Top Nav & Section Tabs */}
            <Box
              sx={{
                px: { xs: 2, sm: 3 },
                py: 1.75,
                bgcolor: "#FFFFFF",
                borderBottom: "1px solid rgba(24, 61, 53, 0.1)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1.5,
              }}
            >
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {[
                  {
                    id: "dashboard",
                    label: "Lead Dashboard",
                    icon: <TableChartOutlinedIcon sx={{ fontSize: 16 }} />,
                  },
                  {
                    id: "analyzer",
                    label: "AI Enquiry Analysis",
                    icon: <AutoAwesomeOutlinedIcon sx={{ fontSize: 16 }} />,
                  },
                  {
                    id: "followups",
                    label: "Follow-Up Drafts",
                    icon: <MarkEmailReadOutlinedIcon sx={{ fontSize: 16 }} />,
                  },
                  {
                    id: "notifications",
                    label: `Notifications (${notifications.length})`,
                    icon: <NotificationsNoneRoundedIcon sx={{ fontSize: 16 }} />,
                  },
                ].map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <Button
                      key={tab.id}
                      onClick={() =>
                        setActiveTab(
                          tab.id as
                            | "dashboard"
                            | "analyzer"
                            | "followups"
                            | "notifications"
                        )
                      }
                      startIcon={tab.icon}
                      sx={{
                        px: 2,
                        py: 0.85,
                        borderRadius: "9999px",
                        fontSize: "0.84rem",
                        fontWeight: 700,
                        textTransform: "none",
                        bgcolor: active ? "#183D35" : "#F7F7F2",
                        color: active ? "#FFFFFF" : "#183D35",
                        border: "1px solid rgba(24, 61, 53, 0.12)",
                        "&:hover": {
                          bgcolor: active ? "#183D35" : "#D8E5D5",
                        },
                      }}
                    >
                      {tab.label}
                    </Button>
                  );
                })}
              </Box>

              <Chip
                label="Fictional Demo Data · Simulated AI"
                size="small"
                sx={{
                  bgcolor: "#FEF5E4",
                  color: "#8A5300",
                  fontWeight: 700,
                  fontSize: "0.72rem",
                  borderRadius: "9999px",
                }}
              />
            </Box>

            <Box sx={{ p: { xs: 2, sm: 3 } }}>
              {/* ---------------- TAB 1: DASHBOARD & PIPELINE ---------------- */}
              {activeTab === "dashboard" && (
                <Box>
                  {/* 5 Pipeline Overview Cards */}
                  <Grid container spacing={1.5} sx={{ mb: 2.5 }}>
                    {[
                      { label: "Total Sample Leads", val: stats.total },
                      { label: "New Enquiries", val: stats.newCount },
                      { label: "Follow-Up Pending", val: stats.pendingCount },
                      { label: "Contacted Leads", val: stats.contactedCount },
                      { label: "Converted (Demo)", val: stats.convertedCount },
                    ].map((kpi) => (
                      <Grid
                        key={kpi.label}
                        size={{ xs: 6, sm: 4, md: 2.4 }}
                      >
                        <Box
                          sx={{
                            p: 2,
                            bgcolor: "#FFFFFF",
                            borderRadius: "14px",
                            border: "1px solid rgba(24, 61, 53, 0.1)",
                          }}
                        >
                          <Typography
                            sx={{
                              fontSize: "0.72rem",
                              fontWeight: 700,
                              color: "#52525B",
                              textTransform: "uppercase",
                            }}
                          >
                            {kpi.label}
                          </Typography>
                          <Typography
                            sx={{
                              fontFamily: '"DM Serif Display", serif',
                              fontSize: "1.9rem",
                              color: "#183D35",
                              lineHeight: 1.15,
                              mt: 0.4,
                            }}
                          >
                            {kpi.val}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>

                  {/* Filter Bar */}
                  <Box
                    sx={{
                      p: 2,
                      mb: 2,
                      bgcolor: "#FFFFFF",
                      borderRadius: "14px",
                      border: "1px solid rgba(24, 61, 53, 0.1)",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 2,
                      alignItems: "center",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Typography sx={{ fontSize: "0.8rem", fontWeight: 700 }}>
                        Status:
                      </Typography>
                      <select
                        aria-label="Filter by lead status"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        style={{
                          padding: "6px 10px",
                          borderRadius: 8,
                          border: "1px solid rgba(24,61,53,0.2)",
                          fontSize: "0.84rem",
                          color: "#183D35",
                          background: "#F7F7F2",
                        }}
                      >
                        <option value="All">All Statuses</option>
                        <option value="New Enquiry">New Enquiry</option>
                        <option value="Follow-Up Pending">Follow-Up Pending</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Converted">Converted</option>
                      </select>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Typography sx={{ fontSize: "0.8rem", fontWeight: 700 }}>
                        Priority:
                      </Typography>
                      <select
                        aria-label="Filter by lead priority"
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value)}
                        style={{
                          padding: "6px 10px",
                          borderRadius: 8,
                          border: "1px solid rgba(24,61,53,0.2)",
                          fontSize: "0.84rem",
                          color: "#183D35",
                          background: "#F7F7F2",
                        }}
                      >
                        <option value="All">All Priorities</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Typography sx={{ fontSize: "0.8rem", fontWeight: 700 }}>
                        Service:
                      </Typography>
                      <select
                        aria-label="Filter by service category"
                        value={serviceFilter}
                        onChange={(e) => setServiceFilter(e.target.value)}
                        style={{
                          padding: "6px 10px",
                          borderRadius: 8,
                          border: "1px solid rgba(24,61,53,0.2)",
                          fontSize: "0.84rem",
                          color: "#183D35",
                          background: "#F7F7F2",
                        }}
                      >
                        <option value="All">All Services</option>
                        <option value="Web Development">Web Development</option>
                        <option value="AI Automation">AI Automation</option>
                        <option value="SEO Services">SEO Services</option>
                        <option value="Paid Advertising">Paid Advertising</option>
                        <option value="Mobile Apps">Mobile Apps</option>
                      </select>
                    </Box>
                  </Box>

                  {/* Lead List + Selected Lead Details Split */}
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, lg: 7 }}>
                      <Box
                        sx={{
                          bgcolor: "#FFFFFF",
                          borderRadius: "16px",
                          border: "1px solid rgba(24, 61, 53, 0.1)",
                          overflowX: "auto",
                        }}
                      >
                        <table
                          style={{
                            width: "100%",
                            borderCollapse: "collapse",
                            fontSize: "0.84rem",
                            minWidth: 560,
                          }}
                        >
                          <thead>
                            <tr
                              style={{
                                background: "#F7F7F2",
                                borderBottom: "1px solid rgba(24,61,53,0.1)",
                                textAlign: "left",
                                fontSize: "0.72rem",
                                textTransform: "uppercase",
                                color: "#52525B",
                              }}
                            >
                              <th style={{ padding: "12px 14px" }}>Customer</th>
                              <th style={{ padding: "12px 10px" }}>Service</th>
                              <th style={{ padding: "12px 10px" }}>Priority</th>
                              <th style={{ padding: "12px 10px" }}>Status</th>
                              <th style={{ padding: "12px 14px" }}>Next Follow-Up</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredLeads.map((lead) => {
                              const isSelected = lead.id === selectedLead.id;
                              return (
                                <tr
                                  key={lead.id}
                                  onClick={() => setSelectedLeadId(lead.id)}
                                  style={{
                                    cursor: "pointer",
                                    background: isSelected
                                      ? "#EEF4EE"
                                      : "#FFFFFF",
                                    borderBottom:
                                      "1px solid rgba(24,61,53,0.07)",
                                  }}
                                >
                                  <td style={{ padding: "12px 14px" }}>
                                    <strong style={{ color: "#183D35" }}>
                                      {lead.name}
                                    </strong>
                                    <div
                                      style={{
                                        fontSize: "0.75rem",
                                        color: "#52525B",
                                      }}
                                    >
                                      {lead.channel} &middot; {lead.lastInteraction}
                                    </div>
                                  </td>
                                  <td style={{ padding: "12px 10px" }}>
                                    {lead.service}
                                  </td>
                                  <td style={{ padding: "12px 10px" }}>
                                    <span
                                      style={{
                                        fontSize: "0.72rem",
                                        fontWeight: 700,
                                        padding: "3px 9px",
                                        borderRadius: 999,
                                        background:
                                          lead.priority === "High"
                                            ? "#FDECE8"
                                            : lead.priority === "Medium"
                                              ? "#FEF5E4"
                                              : "#EEF2EE",
                                        color:
                                          lead.priority === "High"
                                            ? "#9F2D18"
                                            : lead.priority === "Medium"
                                              ? "#8A5300"
                                              : "#3D765D",
                                      }}
                                    >
                                      {lead.priority}
                                    </span>
                                  </td>
                                  <td style={{ padding: "12px 10px" }}>
                                    <span
                                      style={{
                                        fontSize: "0.72rem",
                                        fontWeight: 700,
                                        padding: "3px 9px",
                                        borderRadius: 999,
                                        background: "#D8E5D5",
                                        color: "#183D35",
                                      }}
                                    >
                                      {lead.status}
                                    </span>
                                  </td>
                                  <td
                                    style={{
                                      padding: "12px 14px",
                                      fontSize: "0.78rem",
                                      color: "#52525B",
                                    }}
                                  >
                                    {lead.nextFollowUp}
                                  </td>
                                </tr>
                              );
                            })}
                            {filteredLeads.length === 0 && (
                              <tr>
                                <td
                                  colSpan={5}
                                  style={{
                                    padding: "24px",
                                    textAlign: "center",
                                    color: "#52525B",
                                  }}
                                >
                                  No sample leads match these filters.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </Box>
                    </Grid>

                    {/* Lead Details Inspector */}
                    <Grid size={{ xs: 12, lg: 5 }}>
                      <Box
                        sx={{
                          p: 2.5,
                          bgcolor: "#FFFFFF",
                          borderRadius: "16px",
                          border: "1px solid rgba(61, 118, 93, 0.28)",
                          height: "100%",
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            gap: 1,
                            mb: 1.5,
                          }}
                        >
                          <Box>
                            <Typography
                              sx={{
                                fontSize: "1.1rem",
                                fontWeight: 700,
                                color: "#183D35",
                              }}
                            >
                              {selectedLead.name}
                            </Typography>
                            <Typography
                              sx={{ fontSize: "0.78rem", color: "#52525B" }}
                            >
                              {selectedLead.role} &middot; {selectedLead.email}
                            </Typography>
                          </Box>

                          <select
                            aria-label="Update lead status"
                            value={selectedLead.status}
                            onChange={(e) =>
                              handleStatusChange(
                                selectedLead.id,
                                e.target.value as LeadStatus
                              )
                            }
                            style={{
                              padding: "5px 9px",
                              borderRadius: 999,
                              border: "1px solid rgba(24,61,53,0.25)",
                              fontSize: "0.76rem",
                              fontWeight: 700,
                              color: "#183D35",
                              background: "#D8E5D5",
                            }}
                          >
                            <option value="New Enquiry">New Enquiry</option>
                            <option value="Follow-Up Pending">
                              Follow-Up Pending
                            </option>
                            <option value="Contacted">Contacted</option>
                            <option value="Converted">Converted</option>
                          </select>
                        </Box>

                        <Box
                          sx={{
                            p: 1.5,
                            mb: 1.5,
                            bgcolor: "#F7F7F2",
                            borderRadius: "10px",
                          }}
                        >
                          <Typography
                            sx={{
                              fontSize: "0.7rem",
                              fontWeight: 700,
                              color: "#3D765D",
                              textTransform: "uppercase",
                              mb: 0.4,
                            }}
                          >
                            Verified Customer Enquiry ({selectedLead.phone})
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "0.85rem",
                              color: "#183D35",
                              lineHeight: 1.5,
                            }}
                          >
                            &ldquo;{selectedLead.rawMessage}&rdquo;
                          </Typography>
                        </Box>

                        <Box
                          sx={{
                            p: 1.5,
                            mb: 1.5,
                            bgcolor: "#F4F8F4",
                            borderRadius: "10px",
                            border: "1px solid rgba(61, 118, 93, 0.2)",
                          }}
                        >
                          <Typography
                            sx={{
                              fontSize: "0.7rem",
                              fontWeight: 700,
                              color: "#8A5300",
                              textTransform: "uppercase",
                              mb: 0.4,
                            }}
                          >
                            AI-Generated Summary &amp; Suggestions (Simulated)
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "0.84rem",
                              color: "#52525B",
                              lineHeight: 1.5,
                              mb: 1,
                            }}
                          >
                            {selectedLead.aiSummary}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: "0.8rem",
                              fontWeight: 700,
                              color: "#183D35",
                              mb: 0.4,
                            }}
                          >
                            Identified Requirements:
                          </Typography>
                          {selectedLead.requirements.map((req) => (
                            <Typography
                              key={req}
                              sx={{ fontSize: "0.8rem", color: "#52525B" }}
                            >
                              &bull; {req}
                            </Typography>
                          ))}
                        </Box>

                        <Typography
                          sx={{ fontSize: "0.82rem", color: "#183D35", mb: 0.5 }}
                        >
                          <strong>Suggested Action:</strong>{" "}
                          {selectedLead.suggestedAction}
                        </Typography>
                        <Typography sx={{ fontSize: "0.8rem", color: "#3D765D" }}>
                          <strong>Follow-Up Status:</strong>{" "}
                          {selectedLead.followUpStatus}
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              )}

              {/* ---------------- TAB 2: AI ENQUIRY ANALYZER ----------------- */}
              {activeTab === "analyzer" && (
                <Grid container spacing={2.5}>
                  <Grid size={{ xs: 12, md: 5 }}>
                    <Box
                      sx={{
                        p: 2.5,
                        bgcolor: "#FFFFFF",
                        borderRadius: "16px",
                        border: "1px solid rgba(24, 61, 53, 0.1)",
                      }}
                    >
                      <Typography
                        sx={{ fontSize: "0.95rem", fontWeight: 700, mb: 1.5 }}
                      >
                        Select a Sample Customer Enquiry
                      </Typography>
                      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                        {aiEnquiryPresets.map((preset) => {
                          const selected = preset.id === activePreset.id;
                          return (
                            <Box
                              key={preset.id}
                              onClick={() => setActivePresetId(preset.id)}
                              sx={{
                                p: 1.75,
                                borderRadius: "12px",
                                cursor: "pointer",
                                bgcolor: selected ? "#EEF4EE" : "#F7F7F2",
                                border: selected
                                  ? "1px solid #3D765D"
                                  : "1px solid rgba(24, 61, 53, 0.08)",
                              }}
                            >
                              <Typography
                                sx={{
                                  fontSize: "0.78rem",
                                  fontWeight: 700,
                                  color: "#3D765D",
                                  mb: 0.4,
                                }}
                              >
                                {preset.label}
                              </Typography>
                              <Typography
                                sx={{
                                  fontSize: "0.84rem",
                                  color: "#52525B",
                                  lineHeight: 1.45,
                                }}
                              >
                                &ldquo;{preset.message}&rdquo;
                              </Typography>
                            </Box>
                          );
                        })}
                      </Box>
                    </Box>
                  </Grid>

                  <Grid size={{ xs: 12, md: 7 }}>
                    <Box
                      sx={{
                        p: 3,
                        bgcolor: "#FFFFFF",
                        borderRadius: "16px",
                        border: "1px solid rgba(24, 61, 53, 0.1)",
                        height: "100%",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mb: 2,
                          flexWrap: "wrap",
                          gap: 1,
                        }}
                      >
                        <Typography sx={{ fontSize: "1rem", fontWeight: 700 }}>
                          Simulated AI Classification Result
                        </Typography>
                        <Chip
                          label="Predefined Sample Output (No Live LLM)"
                          size="small"
                          sx={{
                            bgcolor: "#FEF5E4",
                            color: "#8A5300",
                            fontWeight: 700,
                            fontSize: "0.72rem",
                          }}
                        />
                      </Box>

                      <Box
                        sx={{
                          p: 2,
                          mb: 2,
                          bgcolor: "#F7F7F2",
                          borderRadius: "12px",
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            color: "#52525B",
                            textTransform: "uppercase",
                            mb: 0.5,
                          }}
                        >
                          Verified Input Enquiry Message
                        </Typography>
                        <Typography sx={{ fontSize: "0.94rem", color: "#183D35" }}>
                          &ldquo;{activePreset.message}&rdquo;
                        </Typography>
                      </Box>

                      <Grid container spacing={1.5}>
                        {[
                          { label: "Detected Intent (AI)", val: activePreset.intent },
                          { label: "Service Category (AI)", val: activePreset.service },
                          { label: "Assigned Priority (AI)", val: activePreset.priority },
                          { label: "Core Requirement (AI)", val: activePreset.requirement },
                        ].map((row) => (
                          <Grid key={row.label} size={{ xs: 12, sm: 6 }}>
                            <Box
                              sx={{
                                p: 1.75,
                                bgcolor: "#F4F8F4",
                                borderRadius: "12px",
                                border: "1px solid rgba(61, 118, 93, 0.2)",
                              }}
                            >
                              <Typography
                                sx={{
                                  fontSize: "0.72rem",
                                  fontWeight: 700,
                                  color: "#3D765D",
                                  textTransform: "uppercase",
                                  mb: 0.4,
                                }}
                              >
                                {row.label}
                              </Typography>
                              <Typography
                                sx={{
                                  fontSize: "0.9rem",
                                  fontWeight: 600,
                                  color: "#183D35",
                                }}
                              >
                                {row.val}
                              </Typography>
                            </Box>
                          </Grid>
                        ))}
                      </Grid>

                      <Box
                        sx={{
                          mt: 2,
                          p: 2,
                          bgcolor: "#EEF4EE",
                          borderRadius: "12px",
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "0.74rem",
                            fontWeight: 700,
                            color: "#183D35",
                            textTransform: "uppercase",
                            mb: 0.4,
                          }}
                        >
                          Suggested Next Action (Team Prompt)
                        </Typography>
                        <Typography sx={{ fontSize: "0.9rem", color: "#183D35" }}>
                          {activePreset.suggestedAction}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              )}

              {/* ---------------- TAB 3: AUTOMATED FOLLOW-UP DRAFTS ---------- */}
              {activeTab === "followups" && (
                <Grid container spacing={2.5}>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Box
                      sx={{
                        p: 2.5,
                        bgcolor: "#FFFFFF",
                        borderRadius: "16px",
                        border: "1px solid rgba(24, 61, 53, 0.1)",
                      }}
                    >
                      <Typography
                        sx={{ fontSize: "0.94rem", fontWeight: 700, mb: 1.5 }}
                      >
                        Follow-Up Sequence for {selectedLead.name}
                      </Typography>
                      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                        {[
                          {
                            id: "ack",
                            label: "1. Initial Acknowledgement",
                            timing: "Trigger: Immediately on intake (Draft)",
                          },
                          {
                            id: "noReply",
                            label: "2. No-Response Follow-Up",
                            timing: "Trigger: After 48h without reply (Draft)",
                          },
                          {
                            id: "details",
                            label: "3. Request Additional Details",
                            timing: "Trigger: Missing scope specs (Draft)",
                          },
                          {
                            id: "reminder",
                            label: "4. Consultation Reminder",
                            timing: "Trigger: 24h before booked slot (Draft)",
                          },
                        ].map((step) => {
                          const active = activeDraftStep === step.id;
                          return (
                            <Box
                              key={step.id}
                              onClick={() =>
                                setActiveDraftStep(
                                  step.id as
                                    | "ack"
                                    | "noReply"
                                    | "details"
                                    | "reminder"
                                )
                              }
                              sx={{
                                p: 1.6,
                                borderRadius: "12px",
                                cursor: "pointer",
                                bgcolor: active ? "#EEF4EE" : "#F7F7F2",
                                border: active
                                  ? "1px solid #3D765D"
                                  : "1px solid rgba(24, 61, 53, 0.08)",
                              }}
                            >
                              <Typography
                                sx={{
                                  fontSize: "0.86rem",
                                  fontWeight: 700,
                                  color: "#183D35",
                                }}
                              >
                                {step.label}
                              </Typography>
                              <Typography
                                sx={{ fontSize: "0.76rem", color: "#52525B" }}
                              >
                                {step.timing}
                              </Typography>
                            </Box>
                          );
                        })}
                      </Box>
                    </Box>
                  </Grid>

                  <Grid size={{ xs: 12, md: 8 }}>
                    <Box
                      sx={{
                        p: 3,
                        bgcolor: "#FFFFFF",
                        borderRadius: "16px",
                        border: "1px solid rgba(24, 61, 53, 0.1)",
                        height: "100%",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mb: 2,
                          flexWrap: "wrap",
                          gap: 1,
                        }}
                      >
                        <Typography sx={{ fontSize: "1rem", fontWeight: 700 }}>
                          Generated Follow-Up Draft &amp; Conversation Context
                        </Typography>
                        <Chip
                          label="Draft Simulation Only · Not Sent"
                          size="small"
                          sx={{
                            bgcolor: "#FEF5E4",
                            color: "#8A5300",
                            fontWeight: 700,
                            fontSize: "0.72rem",
                          }}
                        />
                      </Box>

                      <Box
                        sx={{
                          p: 2,
                          mb: 2,
                          bgcolor: "#F7F7F2",
                          borderRadius: "12px",
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            color: "#52525B",
                            textTransform: "uppercase",
                            mb: 0.5,
                          }}
                        >
                          Original Lead Enquiry ({selectedLead.service})
                        </Typography>
                        <Typography sx={{ fontSize: "0.88rem", color: "#183D35" }}>
                          &ldquo;{selectedLead.rawMessage}&rdquo;
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          p: 2.5,
                          bgcolor: "#F4F8F4",
                          border: "1px solid rgba(61, 118, 93, 0.25)",
                          borderRadius: "14px",
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            color: "#3D765D",
                            textTransform: "uppercase",
                            mb: 0.8,
                          }}
                        >
                          Prepared Follow-Up Draft Preview
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "0.96rem",
                            lineHeight: 1.65,
                            color: "#183D35",
                          }}
                        >
                          &ldquo;{selectedLead.drafts[activeDraftStep]}&rdquo;
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              )}

              {/* ---------------- TAB 4: NOTIFICATION CENTER ----------------- */}
              {activeTab === "notifications" && (
                <Box
                  sx={{
                    p: 2.5,
                    bgcolor: "#FFFFFF",
                    borderRadius: "16px",
                    border: "1px solid rgba(24, 61, 53, 0.1)",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 2,
                      flexWrap: "wrap",
                      gap: 1,
                    }}
                  >
                    <Typography sx={{ fontSize: "1rem", fontWeight: 700 }}>
                      System Alerts &amp; Activity Stream
                    </Typography>
                    <Typography sx={{ fontSize: "0.8rem", color: "#52525B" }}>
                      Tip: Change any lead status in the Dashboard tab to log a
                      live prototype alert here.
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1.2 }}>
                    {notifications.map((n) => {
                      const tone = getToneColors(n.tone);
                      return (
                        <Box
                          key={n.id}
                          sx={{
                            p: 1.75,
                            bgcolor: "#F7F7F2",
                            borderRadius: "12px",
                            border: "1px solid rgba(24, 61, 53, 0.08)",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            gap: 2,
                          }}
                        >
                          <Box>
                            <Box
                              component="span"
                              sx={{
                                display: "inline-block",
                                fontSize: "0.7rem",
                                fontWeight: 700,
                                px: 1.2,
                                py: 0.3,
                                borderRadius: "9999px",
                                bgcolor: tone.bg,
                                color: tone.color,
                                mb: 0.6,
                              }}
                            >
                              {n.type}
                            </Box>
                            <Typography sx={{ fontSize: "0.88rem", color: "#183D35" }}>
                              {n.message}
                            </Typography>
                          </Box>
                          <Typography
                            sx={{
                              fontSize: "0.76rem",
                              color: "#52525B",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {n.time}
                          </Typography>
                        </Box>
                      );
                    })}
                  </Box>
                </Box>
              )}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 3: 8-NODE AUTOMATION WORKFLOW VISUALIZATION                   */}
      {/* ===================================================================== */}
      <Box
        id="automation-workflow"
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#F7F7F2",
          borderBottom: "1px solid rgba(24, 61, 53, 0.08)",
        }}
      >
        <Container maxWidth="xl">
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
              Connected Automation Pipeline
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
              How Enquiries Move From Form Submission to Scheduled Follow-Up
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: "0.98rem", md: "1.06rem" },
                lineHeight: 1.68,
                color: "#52525B",
              }}
            >
              Eight connected stages designed for business owners—combining
              structured database logging, AI categorization, owner alerts, and
              draft preparation without manual spreadsheet copying.
            </Typography>
          </Box>

          <FramedVisual
            src="/images/portfolio/ai-lead-automation/visual-2-workflow-automation.png"
            alt="8-step AI Lead Management workflow diagram from Website Form to Reminder Scheduling"
            width={1400}
            height={529}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 4: FOLLOW-UP SEQUENCE & NOTIFICATION CENTER SCREENSHOT        */}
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
              Follow-Up Logic &amp; Alerts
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
              Contextual Draft Previews &amp; Real-Time Owner Alerts
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: "0.98rem", md: "1.06rem" },
                lineHeight: 1.68,
                color: "#52525B",
              }}
            >
              Rather than sending generic auto-responders, drafts pull the
              customer&apos;s exact service request while notifications surface
              urgent enquiries and pending callbacks inside the dashboard.
            </Typography>
          </Box>

          <FramedVisual
            src="/images/portfolio/ai-lead-automation/visual-3-ai-followup-screens.png"
            alt="Connected SaaS conversation drafts and dashboard notification center screen previews"
            width={1400}
            height={613}
          />
        </Container>
      </Box>

      {/* ===================================================================== */}
      {/* SECTION 5: BUSINESS BENEFITS + FINAL CTA                              */}
      {/* ===================================================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          bgcolor: "#F7F7F2",
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ maxWidth: 820, mb: { xs: 4, md: 5 } }}>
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
              Practical Impact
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
              What This Automation Helps Service Businesses Do
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: "0.98rem", md: "1.06rem" },
                lineHeight: 1.68,
                color: "#52525B",
              }}
            >
              Built to remove operational friction from lead handling—supporting
              your sales and service team cleanly without inflated revenue claims.
            </Typography>
          </Box>

          <Grid container spacing={2.5} sx={{ mb: { xs: 6, md: 8 } }}>
            {businessBenefits.map((item, idx) => (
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
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1,
                      }}
                    >
                      <CheckCircleOutlineRoundedIcon
                        sx={{ fontSize: 18, color: "#3D765D" }}
                      />
                      <Typography
                        sx={{
                          fontSize: "1.02rem",
                          fontWeight: 700,
                          color: "#183D35",
                        }}
                      >
                        {item.title}
                      </Typography>
                    </Box>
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
                Want Custom AI Lead &amp; Follow-Up Automation Built for Your Team?
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.96rem",
                  lineHeight: 1.65,
                  color: "#52525B",
                }}
              >
                Explore Aetibar&apos;s AI Automation services or connect your
                existing website forms, spreadsheets, and notifications into a
                tailored workflow.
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
                  View AI Automation Services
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
                  Discuss Workflow Automation
                </Button>
              </Link>
            </Box>
          </Box>
        </Container>
      </Box>
    </main>
  );
}
