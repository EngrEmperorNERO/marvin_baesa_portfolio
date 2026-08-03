import { Briefcase, Clock, Lightbulb } from "lucide-react";
import type { EngagementModel } from "@/types/portfolio";

export const engagementModels: EngagementModel[] = [
  { id: "project-based-consulting", order: 1, icon: Briefcase, title: "Project-Based Consulting", description: "Defined scope, timeline, and deliverables. Ideal for dashboard builds, data migrations, or automation projects with clear outcomes." },
  { id: "retainer-ongoing-support", order: 2, icon: Clock, title: "Retainer / Ongoing Support", description: "Continuous access for maintenance, ad-hoc analysis, and iterative improvements. Best for organizations needing steady analytics support." },
  { id: "advisory-systems-design", order: 3, icon: Lightbulb, title: "Advisory & Systems Design", description: "Strategic guidance on data infrastructure, tool selection, and process optimization. For leaders who need a trusted advisor, not just a builder." },
];
