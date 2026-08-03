import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import CompleteProfile from "./pages/CompleteProfile";
import ProfileRoute from "./pages/ProfileRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/data-analytics" element={<ProfileRoute profileSlug="data-analytics" />} />
          <Route path="/automation-ai" element={<ProfileRoute profileSlug="automation-ai" />} />
          <Route path="/software-systems" element={<ProfileRoute profileSlug="software-systems" />} />
          <Route path="/technical-consulting" element={<ProfileRoute profileSlug="technical-consulting" />} />
          <Route path="/cv/complete" element={<CompleteProfile />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
