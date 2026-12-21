import { Navigate, Route, Routes } from "react-router-dom";
import DashboardPage from "@/features/dashboard/DashboardPage";
import HomePage from "@/features/marketing/HomePage";
import OnboardingPage from "@/features/onboarding/OnboardingPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/dashboard/*" element={<DashboardPage />} />
      <Route path="/onboarding/*" element={<OnboardingPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
