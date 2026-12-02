import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { AuthProvider } from "@/contexts/AuthContext";
import { DepthProvider } from "@/components/site/Depth";
import { Index } from "@/pages/Index";
import { Students, Faculty, Institutions, Practitioners, Teachers, Agents } from "@/pages/Roles";
import { Ideas, Framework, Pedagogy, Safety, Evidence, Leaderboard } from "@/pages/Info";
import { Learn } from "@/pages/Learn";
import { Quests, QuestDetail } from "@/pages/Quests";
import { Toolkit } from "@/pages/Toolkit";
import { AiHubRedirect } from "@/pages/AiHubRedirect";
import { Join } from "@/pages/Join";
import { AuthCallback } from "@/pages/AuthCallback";
import { MemberPortal } from "@/pages/MemberPortal";
import { NotFound } from "@/pages/NotFound";
import { ProdiGymStart } from "@/pages/ProdiGymStart";
import { TermsPage, PrivacyPage, RefundPolicyPage, ServiceDeliveryPage, ContactPage } from "@/pages/Legal";

export function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <DepthProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/students" element={<Students />} />
              <Route path="/faculty" element={<Faculty />} />
              <Route path="/institutions" element={<Institutions />} />
              <Route path="/practitioners" element={<Practitioners />} />
              <Route path="/teachers" element={<Teachers />} />
              <Route path="/agents" element={<Agents />} />
              <Route path="/learn" element={<Learn />} />
              <Route path="/toolkit" element={<Toolkit />} />
              <Route path="/aihub/*" element={<AiHubRedirect />} />
              <Route path="/quests" element={<Quests />} />
              <Route path="/quests/:id" element={<QuestDetail />} />
              <Route path="/ideas" element={<Ideas />} />
              <Route path="/framework" element={<Framework />} />
              <Route path="/cascading-theory" element={<Navigate to="/framework" replace />} />
              <Route path="/pedagogy" element={<Pedagogy />} />
              <Route path="/safety" element={<Safety />} />
              <Route path="/evidence" element={<Evidence />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/join" element={<Join />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
              <Route path="/portal" element={<MemberPortal />} />
              <Route path="/prodigym" element={<ProdiGymStart />} />
              <Route path="/prodigym/start" element={<ProdiGymStart />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/terms-and-conditions" element={<Navigate to="/terms" replace />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/privacy-policy" element={<Navigate to="/privacy" replace />} />
              <Route path="/refund-policy" element={<RefundPolicyPage />} />
              <Route path="/refund" element={<Navigate to="/refund-policy" replace />} />
              <Route path="/delivery-policy" element={<ServiceDeliveryPage />} />
              <Route path="/shipping-policy" element={<Navigate to="/delivery-policy" replace />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Toaster richColors position="top-right" />
          </BrowserRouter>
        </AuthProvider>
      </DepthProvider>
    </ThemeProvider>
  );
}

export default App;
