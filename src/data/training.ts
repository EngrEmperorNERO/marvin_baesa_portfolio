import { Building2, User, Users } from "lucide-react";
import type { TrainingOffering } from "@/types/portfolio";

export const trainingOfferings: TrainingOffering[] = [
  { id: "corporate-training", order: 1, icon: Building2, title: "Corporate Training", description: "Comprehensive analytics and data literacy training programs tailored for enterprise teams. Build organizational data capability from the ground up." },
  { id: "team-training", order: 2, icon: Users, title: "Team Training", description: "Focused workshops for departments and project teams. Learn to leverage data tools, build dashboards, and implement automated workflows together." },
  { id: "individual-training", order: 3, icon: User, title: "Individual Training", description: "One-on-one coaching for analysts, managers, and professionals looking to upskill in BI tools, SQL, Python, and data visualization." },
];
