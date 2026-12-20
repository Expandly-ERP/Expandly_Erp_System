import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./features/expandly_core/HomePage";
import OnboardingPage from "./features/expandly_core/OnboardingPage";
import DashboardPage from "./features/consolidation/DashboardPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard/*" element={<DashboardPage />} />
        <Route path="/onboarding/*" element={<OnboardingPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
