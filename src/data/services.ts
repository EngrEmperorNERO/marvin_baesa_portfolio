import {
  BarChart3,
  Database,
  FileSpreadsheet,
  GitBranch,
  Layers,
  LayoutDashboard,
  Plug,
  RefreshCw,
  Settings,
  TrendingUp,
  Workflow,
  Zap,
} from "lucide-react";
import type { Service } from "@/types/portfolio";

export const services: Service[] = [
  { id: "dashboard-development", order: 1, icon: LayoutDashboard, title: "Dashboard Development", description: "Interactive dashboards that surface key insights and enable faster, data-driven decisions across your organization." },
  { id: "data-modeling", order: 2, icon: Database, title: "Data Modeling", description: "Structured data models designed for clarity, consistency, and seamless integration with reporting and analytics tools." },
  { id: "data-cleaning-preparation", order: 3, icon: RefreshCw, title: "Data Cleaning & Preparation", description: "Thorough data hygiene to ensure accuracy, eliminate duplicates, and standardize formats for reliable analysis." },
  { id: "data-integration", order: 4, icon: Layers, title: "Data Integration", description: "Unified data from CRMs, e-commerce platforms, marketing tools, and operational systems into a single source of truth." },
  { id: "data-pipeline-development", order: 5, icon: GitBranch, title: "Data Pipeline Development", description: "Automated pipelines that extract, transform, and load data—ensuring your reports are always current." },
  { id: "data-engineering", order: 6, icon: Settings, title: "Data Engineering", description: "Scalable infrastructure for collecting, storing, and processing data to support analytics at any scale." },
  { id: "api-integrations", order: 7, icon: Plug, title: "API Integrations", description: "Seamless connections between platforms to automate data flow and eliminate manual imports and exports." },
  { id: "report-template-creation", order: 8, icon: FileSpreadsheet, title: "Report & Template Creation", description: "Structured reports in Excel, BI tools, and automated templates for consistent, presentation-ready outputs." },
  { id: "process-engineering", order: 9, icon: Workflow, title: "Process Engineering", description: "Mapping, analyzing, and redesigning workflows to remove bottlenecks and improve operational efficiency." },
  { id: "automation-workflows", order: 10, icon: Zap, title: "Automation & Workflows", description: "End-to-end automation for reporting, alerts, notifications, and recurring operational tasks." },
  { id: "marketing-analytics", order: 11, icon: TrendingUp, title: "Marketing Analytics", description: "Attribution modeling, campaign performance tracking, and ROI analysis to optimize marketing spend." },
  { id: "kpi-development", order: 12, icon: BarChart3, title: "KPI Development", description: "Custom performance frameworks tailored to your business goals, enabling clear measurement and accountability." },
];
