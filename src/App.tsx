import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import NgoDetail from "./pages/NgoDetail";
import NotFound from "./pages/NotFound";
import DonationHistory from "./pages/DonationHistory";
import HowToDonate from "./pages/HowToDonate";
import VolunteerGuide from "./pages/VolunteerGuide";
import ForNgos from "./pages/ForNgos";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/ngo/:id" element={<NgoDetail />} />
                        <Route path="/donations" element={<DonationHistory />} />
            <Route path="/how-to-donate" element={<HowToDonate />} />
            <Route path="/volunteer-guide" element={<VolunteerGuide />} />
            <Route path="/for-ngos" element={<ForNgos />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
