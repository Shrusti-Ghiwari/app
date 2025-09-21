import { useState } from "react";

// Pages
import { WelcomePage } from "./components/welcome-page";
import { AboutPage } from "./components/about-page";
import { LoginPage } from "./components/login-page";
import { SignupPage } from "./components/signup-page";
import { DashboardPage } from "./components/dashboard-home";
import { ProfilePage } from "./components/profile-page";
import { JobsPage } from "./components/find-jobs-page";
import { SkillTrainingPage } from "./components/skill-training-page";
import { CommunityPage } from "./components/community-page";
import { ResourcesPage } from "./components/resources-page";
import { SchemesPage } from "./components/schemes-page";
import { SettingsPage } from "./components/settings-page";
import { MyApplicationsPage } from "./components/my-applications-page";

export type Page =
  | "welcome"
  | "about"
  | "login"
  | "forgot-password"
  | "signup"
  | "dashboard"
  | "profile"
  | "find-jobs"
  | "skill-training"
  | "community"
  | "resources"
  | "schemes"
  | "settings"
  | "my-applications";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("welcome");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Login callback
  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage("dashboard");
  };

  // Logout callback
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage("login");
  };

  const renderPage = () => {
    // Unauthenticated flow
    if (!isAuthenticated) {
      switch (currentPage) {
        case "welcome":
          return <WelcomePage onNavigate={setCurrentPage} />;
        case "about":
          return <AboutPage onNavigate={setCurrentPage} />;
        case "login":
          return <LoginPage onNavigate={setCurrentPage} onLogin={handleLogin} />;
        case "signup":
          return <SignupPage onNavigate={setCurrentPage} />;
        default:
          return <WelcomePage onNavigate={setCurrentPage} />;
      }
    }

    // Authenticated flow
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage onNavigate={setCurrentPage} />;
      case "profile":
        return <ProfilePage onNavigate={setCurrentPage} onLogout={handleLogout} />;
      case "find-jobs":
        return <JobsPage onNavigate={setCurrentPage} />;
      case "skill-training":
        return <SkillTrainingPage onNavigate={setCurrentPage} />;
      case "community":
        return <CommunityPage onNavigate={setCurrentPage} />;
      case "resources":
        return <ResourcesPage onNavigate={setCurrentPage} />;
      case "schemes":
        return <SchemesPage onNavigate={setCurrentPage} />;
      case "settings":
        return <SettingsPage onNavigate={setCurrentPage} onLogout={handleLogout} />;
      case "my-applications":
        return <MyApplicationsPage onNavigate={setCurrentPage} />;
      default:
        return <DashboardPage onNavigate={setCurrentPage} />;
    }
  };

  return <div className="min-h-screen">{renderPage()}</div>;
}
