import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./components/AuthProvider.tsx";
import { ReportAccessGuard } from "./components/ReportAccessGuard.tsx";
import Home from "./pages/Home.tsx";
import Index from "./pages/Index.tsx";
import MobileCompatibility from "./pages/MobileCompatibility.tsx";
import MarriageCompatibility from "./pages/MarriageCompatibility.tsx";
import NameCompatibility from "./pages/NameCompatibility.tsx";
import LalKitab from "./pages/LalKitab.tsx";
import CrystalGem from "./pages/CrystalGem.tsx";
import Last4Analyzer from "./pages/Last4Analyzer.tsx";
import Login from "./pages/Login.tsx";
import Admin from "./pages/Admin.tsx";
import Pricing from "./pages/Pricing.tsx";
import Account from "./pages/Account.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/loshu-grid" element={<ReportAccessGuard><Index /></ReportAccessGuard>} />
            <Route path="/mobile-compatibility" element={<ReportAccessGuard><MobileCompatibility /></ReportAccessGuard>} />
            
            <Route path="/marriage-compatibility" element={<ReportAccessGuard><MarriageCompatibility /></ReportAccessGuard>} />
            <Route path="/name-compatibility" element={<ReportAccessGuard><NameCompatibility /></ReportAccessGuard>} />
            <Route path="/lal-kitab" element={<ReportAccessGuard><LalKitab /></ReportAccessGuard>} />
            <Route path="/crystal-gem" element={<ReportAccessGuard><CrystalGem /></ReportAccessGuard>} />
            <Route path="/last4-analyzer" element={<ReportAccessGuard><Last4Analyzer /></ReportAccessGuard>} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/account" element={<Account />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
