import acuitySync from "@/assets/acuity-sync.gif";
import brightpearlShipToCustomer from "@/assets/brightpearl-ship-to-customer.gif";
import brightpearlShipToStore from "@/assets/brightpearl-ship-to-store.gif";
import documentationChatbotApp from "@/assets/documentation-chatbot-app.gif";
import drivingAdminSchedule from "@/assets/driving-school/Admin_Schedule_Requests.png";
import drivingLanding2 from "@/assets/driving-school/Langing_Page_2.png";
import drivingLanding1 from "@/assets/driving-school/Landing_Page_1.png";
import drivingLogin from "@/assets/driving-school/Login_Page.png";
import drivingAnnouncements from "@/assets/driving-school/Student_Announcements.png";
import drivingCourse from "@/assets/driving-school/Student_Course.png";
import drivingEnrollment from "@/assets/driving-school/Student_Enrollment.png";
import drivingRegistration from "@/assets/driving-school/Student_Registration_Page.png";
import aircallMetrics from "@/assets/dashboards/aircall-metrics.png";
import assetMaintenanceDashboard from "@/assets/dashboards/asset-maintenance-dashboard.png";
import constructionHvacKpi from "@/assets/dashboards/construction-hvac-kpi.png";
import constructionHvacRevenue from "@/assets/dashboards/construction-hvac-revenue.png";
import constructionRiskAnalytics from "@/assets/dashboards/construction-risk-analytics.png";
import customerLifetimeValue from "@/assets/dashboards/customer-lifetime-value.png";
import freightCategory from "@/assets/dashboards/freight-category.png";
import freightDashboard from "@/assets/dashboards/freight-dashboard.png";
import geospatialAnalysis from "@/assets/dashboards/geospatial-analysis.png";
import inventoryIntelligence from "@/assets/dashboards/inventory-intelligence.png";
import operationalMetrics from "@/assets/dashboards/operational-metrics.png";
import operationsRanking from "@/assets/dashboards/operations-ranking.png";
import pnlDashboard from "@/assets/dashboards/pnl-dashboard.png";
import refundsBar from "@/assets/dashboards/refunds-bar.png";
import refundsTreemap from "@/assets/dashboards/refunds-treemap.png";
import salesDashboard from "@/assets/dashboards/sales-dashboard.png";
import supplyChainDashboard from "@/assets/dashboards/supply-chain-dashboard.png";
import technicianOperationalMetrics from "@/assets/dashboards/technician-operational-metrics.png";
import hiringPipelineDashboard from "@/assets/hiring-pipeline-dashboard.gif";
import hrisLanding from "@/assets/hris/01-landing.png";
import hrisDashboard from "@/assets/hris/02-dashboard.png";
import hrisJobRequests from "@/assets/hris/03-job-requests.png";
import hrisInitialInterview from "@/assets/hris/04-initial-interview.png";
import itemUpdateAutomation from "@/assets/item-update-automation.gif";
import listflexAutomation from "@/assets/listflex-automation.gif";
import lowStockReplenishmentFlow from "@/assets/low-stock-replenishment-flow.gif";
import madeToOrderCustomSizingReport from "@/assets/made-to-order-custom-sizing-report.gif";
import mecklenburgForeclosureAutomation from "@/assets/mecklenburg-foreclosure-automation.gif";
import onboardingAutomation from "@/assets/onboarding-automation.gif";
import openAiNlpProject from "@/assets/open-ai-nlp-project.gif";
import parcelAutomation from "@/assets/parcel-automation.gif";
import photoDashboard from "@/assets/photo-dashboard.gif";
import redspotSetTransfer from "@/assets/redspot-set-transfer.gif";
import repairWorkflow from "@/assets/repair-workflow.gif";
import replenishmentReport from "@/assets/replenishment-report.gif";
import shopifyOrdersByStaff from "@/assets/shopify-orders-by-staff.gif";
import storesDataAutomation from "@/assets/stores-data-automation.gif";
import suitConsultations from "@/assets/suit-consultations.gif";
import tableauAutomations from "@/assets/tableau-automations.gif";
import warehouseCleanupWorkflow from "@/assets/warehouse-cleanup-workflow.gif";
import warewolfDeliveriesAutomation from "@/assets/warewolf-deliveries-automation.gif";
import worksmithReport from "@/assets/worksmith-report.gif";
import type { Project, ProjectGroup } from "@/types/portfolio";

export const projects: Project[] = [
  { id: "inventory-intelligence-dashboard", order: 1, title: "Inventory Intelligence Dashboard", primaryMedia: inventoryIntelligence, type: "dashboard" },
  { id: "technician-operational-metrics-dashboard", order: 2, title: "Technician Operational Metrics Dashboard", primaryMedia: technicianOperationalMetrics, type: "dashboard" },
  { id: "supply-chain-dashboard", order: 3, title: "Supply Chain Dashboard", primaryMedia: supplyChainDashboard, type: "dashboard" },
  { id: "asset-maintenance-dashboard", order: 4, title: "Asset & Maintenance Dashboard", primaryMedia: assetMaintenanceDashboard, type: "dashboard" },
  { id: "construction-risk-analytics-dashboard", order: 5, title: "Construction Risk Analytics Dashboard", primaryMedia: constructionRiskAnalytics, type: "dashboard" },
  { id: "geospatial-analysis-dashboard", order: 6, title: "Geospatial Analysis Dashboard", primaryMedia: geospatialAnalysis, type: "dashboard" },
  { id: "customer-lifetime-value-dashboard", order: 7, title: "Customer Lifetime Value Dashboard", primaryMedia: customerLifetimeValue, type: "dashboard" },
  { id: "freight-dashboard-category-summary", order: 8, title: "Freight Dashboard - Category Summary", primaryMedia: freightCategory, type: "dashboard" },
  { id: "p-and-l-dashboard", order: 9, title: "P&L Dashboard", primaryMedia: pnlDashboard, type: "dashboard" },
  { id: "construction-hvac-kpi-dashboard", order: 10, title: "Construction & HVAC KPI Dashboard", primaryMedia: constructionHvacKpi, type: "dashboard" },
  { id: "construction-hvac-revenue-analysis", order: 11, title: "Construction & HVAC Revenue Analysis", primaryMedia: constructionHvacRevenue, type: "dashboard" },
  { id: "refunds-analysis-bar-chart", order: 12, title: "Refunds Analysis - Bar Chart", primaryMedia: refundsBar, type: "dashboard" },
  { id: "refunds-analysis-treemap", order: 13, title: "Refunds Analysis - Treemap", primaryMedia: refundsTreemap, type: "dashboard" },
  { id: "operational-metrics-dashboard", order: 14, title: "Operational Metrics Dashboard", primaryMedia: operationalMetrics, type: "dashboard" },
  { id: "sales-dashboard", order: 15, title: "Sales Dashboard", primaryMedia: salesDashboard, type: "dashboard" },
  { id: "aircall-metrics-dashboard", order: 16, title: "Aircall Metrics Dashboard", primaryMedia: aircallMetrics, type: "dashboard" },
  { id: "operations-power-ranking", order: 17, title: "Operations Power Ranking", primaryMedia: operationsRanking, type: "dashboard" },
  { id: "freight-dashboard", order: 18, title: "Freight Dashboard", primaryMedia: freightDashboard, type: "dashboard" },
  { id: "acuity-appointments-sync-live-updates", order: 19, title: "Acuity Appointments Sync & Live Updates", primaryMedia: acuitySync, type: "automation" },
  { id: "brightpearl-ship-to-customer", order: 20, title: "Brightpearl Automation - Ship to Customer", primaryMedia: brightpearlShipToCustomer, type: "automation" },
  { id: "brightpearl-ship-to-store", order: 21, title: "Brightpearl Automation - Ship to Store", primaryMedia: brightpearlShipToStore, type: "automation" },
  { id: "photo-dashboard-master-script", order: 22, title: "Photo Dashboard - Master Script", primaryMedia: photoDashboard, type: "automation" },
  { id: "suit-consultations-process-flow", order: 23, title: "Suit Consultations Process Flow", primaryMedia: suitConsultations, type: "automation" },
  { id: "item-update-automation", order: 24, title: "Item Update Automation", primaryMedia: itemUpdateAutomation, type: "automation" },
  { id: "replenishment-report", order: 25, title: "Replenishment Report", primaryMedia: replenishmentReport, type: "automation" },
  { id: "made-to-order-custom-sizing-report", order: 26, title: "Made to Order Custom Sizing Report", primaryMedia: madeToOrderCustomSizingReport, type: "automation" },
  { id: "worksmith-report", order: 27, title: "Worksmith Report", primaryMedia: worksmithReport, type: "automation" },
  { id: "open-ai-nlp-project", order: 28, title: "Open AI NLP Project", primaryMedia: openAiNlpProject, type: "automation" },
  { id: "warewolf-deliveries-automation", order: 29, title: "Warewolf Deliveries Automation", primaryMedia: warewolfDeliveriesAutomation, type: "automation" },
  { id: "stores-data-automation", order: 30, title: "Stores Data Automation", primaryMedia: storesDataAutomation, type: "automation" },
  { id: "hiring-pipeline-dashboard", order: 31, title: "Hiring Pipeline to Dashboard", primaryMedia: hiringPipelineDashboard, type: "automation" },
  { id: "property-repair-workflow", order: 32, title: "Property Repair Workflow", primaryMedia: repairWorkflow, type: "automation" },
  { id: "client-onboarding-automation", order: 33, title: "Client Onboarding Automation", primaryMedia: onboardingAutomation, type: "automation" },
  { id: "listflex-lead-pipeline", order: 34, title: "ListFlex Lead Pipeline", primaryMedia: listflexAutomation, type: "automation" },
  { id: "mecklenburg-foreclosure-pipeline", order: 35, title: "Mecklenburg Foreclosure Pipeline", primaryMedia: mecklenburgForeclosureAutomation, type: "automation" },
  { id: "parcel-automation-lightbox-road-frontage", order: 36, title: "Parcel Automation — LightBox + Road Frontage", primaryMedia: parcelAutomation, type: "automation" },
  { id: "salesforce-redspot-set-transfer", order: 37, title: "Salesforce to Redspot Set Transfer", primaryMedia: redspotSetTransfer, type: "automation" },
  { id: "shopify-orders-by-staff", order: 38, title: "Shopify Orders by Staff", primaryMedia: shopifyOrdersByStaff, type: "automation" },
  { id: "tableau-automation-reporting-pipeline", order: 39, title: "Tableau Automation — Reporting Pipeline", primaryMedia: tableauAutomations, type: "automation" },
  { id: "custom-order-warehouse-cleanup", order: 40, title: "Custom Order — Warehouse Cleanup", primaryMedia: warehouseCleanupWorkflow, type: "automation" },
  { id: "low-stock-replenishment-system-flow", order: 41, title: "Low-Stock & Replenishment System Flow", primaryMedia: lowStockReplenishmentFlow, type: "automation" },
  { id: "documentation-chatbot-app", order: 42, title: "Documentation Chatbot App", primaryMedia: documentationChatbotApp, type: "webapp" },
  {
    id: "driving-school-student-portal",
    order: 43,
    title: "Driving School Student Portal",
    primaryMedia: drivingLanding1,
    type: "webapp",
    screenshots: [
      drivingLanding1,
      drivingLanding2,
      drivingLogin,
      drivingRegistration,
      drivingCourse,
      drivingEnrollment,
      drivingAnnouncements,
      drivingAdminSchedule,
    ],
  },
  {
    id: "hiretrack-recruitment-tracking-platform",
    order: 44,
    title: "HireTrack — Recruitment Tracking Platform",
    primaryMedia: hrisLanding,
    type: "webapp",
    screenshots: [hrisLanding, hrisDashboard, hrisJobRequests, hrisInitialInterview],
  },
];

export const projectGroups: ProjectGroup[] = [
  { id: "dashboard", order: 1, key: "dashboard", heading: "Dashboards", subtitle: "Interactive BI dashboards & data visualizations" },
  { id: "automation", order: 2, key: "automation", heading: "Automations", subtitle: "Workflow automations, reports & process flows" },
  { id: "webapp", order: 3, key: "webapp", heading: "Web Applications", subtitle: "Internal tools and productized web experiences" },
];
