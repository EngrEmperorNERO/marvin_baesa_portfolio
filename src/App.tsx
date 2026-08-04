import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const CompleteProfile = lazy(() => import("./pages/CompleteProfile"));
const ProfileRoute = lazy(() => import("./pages/ProfileRoute"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground" role="status">Loading page...</div>}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/data-analytics" element={<ProfileRoute profileSlug="data-analytics" />} />
            <Route path="/automation-ai" element={<ProfileRoute profileSlug="automation-ai" />} />
            <Route path="/software-systems" element={<ProfileRoute profileSlug="software-systems" />} />
            <Route path="/technical-consulting" element={<ProfileRoute profileSlug="technical-consulting" />} />
            <Route path="/cv/complete" element={<CompleteProfile />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
