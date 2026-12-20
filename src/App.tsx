import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Suspense, lazy, useEffect } from "react";
import PageLoader from "./components/PageLoader";

import Index from "./pages/Index";
const PoliticaPrivacidade = lazy(() => import("./pages/PoliticaPrivacidade"));
const WhatsAppButton = lazy(() => import("./components/WhatsAppButton"));
const NursingAbout = lazy(() => import("./pages/NursingInstitutional").then(m => ({ default: m.NursingAbout })));
const NursingDifferences = lazy(() => import("./pages/NursingInstitutional").then(m => ({ default: m.NursingDifferences })));
const NursingFaqPage = lazy(() => import("./pages/NursingInstitutional").then(m => ({ default: m.NursingFaqPage })));
const NursingBlog = lazy(() => import("./pages/NursingBlog"));
const NursingArticle = lazy(() => import("./pages/NursingBlog").then(m => ({ default: m.NursingArticle })));
const NursingContact = lazy(() => import("./pages/NursingContact"));

function PageScroll() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
    else {
      let frame = 0;
      const scrollToTarget = () => {
        const target = document.getElementById(hash.slice(1));
        if (!target) return;
        observer.disconnect();
        frame = window.requestAnimationFrame(() => target.scrollIntoView({ behavior: "auto", block: "start" }));
      };
      const observer = new MutationObserver(scrollToTarget);
      observer.observe(document.body, { childList: true, subtree: true });
      scrollToTarget();
      return () => { observer.disconnect(); window.cancelAnimationFrame(frame); };
    }
  }, [pathname, hash]);
  return null;
}

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <PageScroll />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/quem-somos" element={<NursingAbout />} />
              <Route path="/diferenciais" element={<NursingDifferences />} />
              <Route path="/blog" element={<NursingBlog />} />
              <Route path="/blog/:slug" element={<NursingArticle />} />
              <Route path="/faq" element={<NursingFaqPage />} />
              <Route path="/contato" element={<NursingContact />} />
              <Route path="/fundador" element={<Navigate to="/quem-somos#fundador" replace />} />
              <Route path="/politica-privacidade" element={<PoliticaPrivacidade />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
          <Suspense fallback={null}>
            <WhatsAppButton />
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
