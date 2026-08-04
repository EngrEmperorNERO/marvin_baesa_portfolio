export type CompleteProfileSectionId =
  | "summary"
  | "domains"
  | "experience"
  | "projects"
  | "skills"
  | "education"
  | "certifications"
  | "training"
  | "contact";

export const completeProfilePage = {
  eyebrow: "Complete professional profile",
  positioning: "Marvin helps growing companies replace fragmented reporting, repetitive workflows, and disconnected operational tools with reliable reporting systems, controlled automation, and internal software that teams can actually operate.",
  location: "Cavite, Philippines",
  navigation: [
    { id: "summary", label: "Summary" },
    { id: "domains", label: "Domains" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "certifications", label: "Certifications" },
    { id: "training", label: "Training" },
    { id: "contact", label: "Contact" },
  ] satisfies Array<{ id: CompleteProfileSectionId; label: string }>,
  summary: {
    label: "Professional summary",
    title: "A professional record spanning analytics, automation, systems, consulting, and instruction.",
  },
  domains: {
    label: "Professional domains",
    title: "Four ways Marvin supports operational and technical teams.",
    description: "Each path starts with a different operating problem and connects to a focused professional profile.",
  },
  experience: {
    label: "Career history",
    title: "Professional experience in canonical chronological order.",
    description: "Concurrent and overlapping engagements remain presented exactly as recorded.",
  },
  projects: {
    label: "Selected projects",
    title: "Selected proof of work across reporting, automation, software, and process design.",
    description: "These records remain preview-level unless their factual implementation evidence has been documented and reviewed.",
    libraryLabel: "View the complete project library",
    selectedProjectIds: [
      "inventory-intelligence-dashboard",
      "operational-metrics-dashboard",
      "client-onboarding-automation",
      "low-stock-replenishment-system-flow",
      "driving-school-student-portal",
      "documentation-chatbot-app",
      "suit-consultations-process-flow",
      "asset-maintenance-dashboard",
    ],
  },
  skills: {
    label: "Skills and tools",
    title: "Technical capabilities organized by working discipline.",
    description: "The complete canonical inventory is shown once, grouped for scanning rather than ranked by unsupported proficiency measures.",
    additionalGroupLabel: "Additional systems capabilities",
  },
  education: { label: "Education", title: "Formal education." },
  certifications: { label: "Certifications", title: "Professional learning and certifications." },
  training: {
    label: "Teaching and training",
    title: "Teaching experience and documented training formats.",
    description: "Teaching roles remain part of the experience history; this section provides a compact cross-reference and preserves the existing training-offering descriptions.",
    teachingExperienceIds: ["excel-helpline-data-analytics-python-instructor", "ncst-engineering-college-instructor"],
    rolesLabel: "Teaching records",
    offeringsLabel: "Documented training formats",
  },
  contact: {
    label: "Contact",
    title: "Discuss a role, project, or operational challenge.",
    description: "For employment, consulting, or technical-delivery conversations, use the contact links below or explore the most relevant specialization.",
    emailLabel: "Send an email",
    scheduleLabel: "Schedule a conversation",
    projectsLabel: "Explore projects",
  },
  socialLabels: { github: "GitHub profile", facebook: "Facebook profile" },
  seoTitle: "Complete Professional Profile | Marvin Baesa",
  seoDescription: "Complete professional profile for Marvin Baesa covering analytics, automation, internal systems, technical consulting, career experience, skills, education, and certifications.",
} as const;
