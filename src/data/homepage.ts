import { profile } from "@/data/profile";
import type { HomepageConfiguration } from "@/types/homepage";

export const homepage: HomepageConfiguration = {
  hero: {
    eyebrow: "Analytics, automation, and internal systems for growing operations",
    headline: "Replace fragmented reporting and manual workflows with connected operational systems.",
    summary: "I help growing companies turn scattered data, repetitive work, and disconnected tools into reliable reporting, controlled automation, and internal software—so teams can see performance sooner, work more consistently, and make better decisions.",
    primaryCta: { label: "Explore relevant solutions", href: "#solutions" },
    secondaryCta: { label: "Discuss an operational challenge", href: "#contact" },
    metadata: [
      {
        id: "homepage-problem",
        label: "Problem",
        value: "Fragmented reporting, repetitive work, disconnected tools",
      },
      {
        id: "homepage-build",
        label: "Build",
        value: "Reporting systems, controlled automation, internal software",
      },
      {
        id: "homepage-value",
        label: "Value",
        value: "Clearer visibility, more consistent operations, better decisions",
      },
    ],
  },
  specializations: {
    section: {
      label: "Choose the problem",
      title: "Start with the operational constraint, not the technology.",
      description: "Each path focuses on a different kind of operating problem while drawing from the same analytics, automation, systems, and delivery experience.",
    },
    paths: [
      {
        id: "homepage-data-analytics-path",
        profileId: "data-analytics",
        problem: "Struggling to trust or access performance data?",
        response: "Reliable reporting foundations, data pipelines, KPI structures, dashboards, and performance visibility.",
        linkLabel: "Explore data analytics",
      },
      {
        id: "homepage-automation-ai-path",
        profileId: "automation-ai",
        problem: "Losing time to repetitive operational work?",
        response: "Controlled workflows, integrations, notifications, scheduled processes, and focused AI-assisted tools.",
        linkLabel: "Explore automation and AI",
      },
      {
        id: "homepage-software-systems-path",
        profileId: "software-systems",
        problem: "Forcing a unique workflow into generic tools?",
        response: "Internal applications, structured databases, role-aware workflows, and connected operational systems.",
        linkLabel: "Explore software and systems",
      },
      {
        id: "homepage-technical-consulting-path",
        profileId: "technical-consulting",
        problem: "Unclear what should be built or prioritized?",
        response: "Requirements, process mapping, architecture, implementation planning, documentation, and delivery support.",
        linkLabel: "Explore technical consulting",
      },
    ],
  },
  evidence: {
    section: {
      label: "Selected evidence",
      title: "Implementation across reporting, workflows, data, and internal tools.",
      description: "These statements are grounded in the canonical professional experience record.",
    },
    supportLabel: "Supported by",
    items: [
      {
        id: "reporting-kpi-evidence",
        order: 1,
        statement: "Built automated reporting and KPI systems for recurring operational and leadership use.",
        experienceIds: [
          "knewsales-data-automation-specialist",
          "martine-law-business-intelligence-analyst",
          "state-and-liberty-bi-special-projects",
        ],
      },
      {
        id: "connected-data-evidence",
        order: 2,
        statement: "Connected CRM, e-commerce, marketing, and operational data for centralized reporting.",
        experienceIds: ["martine-law-business-intelligence-analyst", "state-and-liberty-bi-special-projects"],
      },
      {
        id: "workflow-automation-evidence",
        order: 3,
        statement: "Designed workflow automations, reporting pipelines, and operational notification processes.",
        experienceIds: ["gt-luxury-automation-ai-developer", "martine-law-business-intelligence-analyst"],
      },
      {
        id: "internal-tools-evidence",
        order: 4,
        statement: "Developed internal tools and data foundations around real operating requirements.",
        experienceIds: ["gt-luxury-automation-ai-developer", "questronix-data-engineer"],
      },
      {
        id: "adoption-evidence",
        order: 5,
        statement: "Combined implementation with practical training and adoption support.",
        experienceIds: ["gt-luxury-automation-ai-developer"],
      },
    ],
  },
  work: {
    section: {
      label: "Featured work",
      title: "Selected implementations across operational systems.",
      description: "Project previews are shown as implementation evidence. Full case-study context is not yet available for every record.",
    },
    reducedMotionMessage: "Motion preview paused because reduced motion is enabled.",
    projects: [
      {
        id: "homepage-inventory-intelligence",
        projectId: "inventory-intelligence-dashboard",
        label: "Reporting system preview",
        mediaAlt: "Preview of the Inventory Intelligence Dashboard interface",
      },
      {
        id: "homepage-operational-metrics",
        projectId: "operational-metrics-dashboard",
        label: "Operational dashboard preview",
        mediaAlt: "Preview of the Operational Metrics Dashboard interface",
      },
      {
        id: "homepage-client-onboarding",
        projectId: "client-onboarding-automation",
        label: "Workflow example",
        mediaAlt: "Preview of the Client Onboarding Automation workflow",
      },
      {
        id: "homepage-low-stock-replenishment",
        projectId: "low-stock-replenishment-system-flow",
        label: "Systems-flow example",
        mediaAlt: "Preview of the Low-Stock and Replenishment System Flow",
      },
      {
        id: "homepage-driving-school-portal",
        projectId: "driving-school-student-portal",
        label: "Internal application preview",
        mediaAlt: "Preview of the Driving School Student Portal interface",
      },
      {
        id: "homepage-suit-consultations",
        projectId: "suit-consultations-process-flow",
        label: "Process-flow example",
        mediaAlt: "Preview of the Suit Consultations Process Flow",
      },
    ],
  },
  experience: {
    section: {
      label: "Selected experience",
      title: "Work spanning implementation, operations, and technical leadership.",
      description: "A focused selection from the complete professional history.",
    },
    records: [
      {
        id: "homepage-state-and-liberty-experience",
        experienceId: "state-and-liberty-bi-special-projects",
        highlightIndexes: [0, 7, 9],
      },
      {
        id: "homepage-martine-law-experience",
        experienceId: "martine-law-business-intelligence-analyst",
        highlightIndexes: [0, 2, 10],
      },
      {
        id: "homepage-gt-luxury-experience",
        experienceId: "gt-luxury-automation-ai-developer",
        highlightIndexes: [0, 1, 2],
      },
      {
        id: "homepage-questronix-experience",
        experienceId: "questronix-data-engineer",
        highlightIndexes: [0, 5, 7],
      },
    ],
    completeProfileCta: { label: "View complete professional history", href: "/cv/complete" },
  },
  approach: {
    section: {
      label: "Working approach",
      title: "Move from operational reality to a system teams can use.",
      description: "The emphasis changes by engagement, but the work remains grounded in requirements, implementation, and adoption.",
    },
    stepLabel: "Stage",
    steps: [
      {
        id: "understand-operation",
        order: 1,
        title: "Understand the operation",
        description: "Review how work currently moves, where information lives, and which handoffs create delays or uncertainty.",
      },
      {
        id: "define-problem-requirements",
        order: 2,
        title: "Define the problem and requirements",
        description: "Clarify users, decisions, data, constraints, and the practical result the system needs to support.",
      },
      {
        id: "build-integrate",
        order: 3,
        title: "Build and integrate",
        description: "Develop the reporting, workflow, integration, or internal tooling needed for the agreed operating problem.",
      },
      {
        id: "support-adoption",
        order: 4,
        title: "Support adoption and improvement",
        description: "Document the system, train users where needed, and refine the implementation as operating needs become clearer.",
      },
    ],
  },
  testimonials: {
    section: {
      label: "Selected testimonials",
      title: "Feedback on operational impact and reporting reliability.",
    },
    testimonialIds: ["kim-singh", "sebastian-de-luca"],
  },
  contact: {
    eyebrow: "Start with the problem",
    headline: "Describe the reporting, workflow, or internal-system problem you are trying to solve.",
    summary: "I can help clarify the problem, identify a practical approach, and determine whether analytics, automation, software, or a combination is the right fit.",
    primaryCta: { label: "Discuss the problem", href: `mailto:${profile.email}` },
    secondaryCta: { label: "View complete profile", href: "/cv/complete" },
  },
};
