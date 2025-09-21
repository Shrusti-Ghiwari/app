import { ArrowLeft, User, Briefcase, BookOpen } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import type { Page } from "../App";

interface DashboardPageProps {
  onNavigate: (page: Page) => void;
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 px-6 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 bg-black text-cream px-4 py-3 rounded-xl">
        <h1 className="text-lg font-semibold">Dashboard</h1>
      </div>

      <div className="space-y-4">
        <Card
          onClick={() => onNavigate("profile")}
          className="bg-cream p-4 rounded-xl shadow cursor-pointer flex items-center space-x-3"
        >
          <User className="w-6 h-6 text-black" />
          <span className="text-black font-medium">Profile</span>
        </Card>

        <Card
          onClick={() => onNavigate("find-jobs")}
          className="bg-cream p-4 rounded-xl shadow cursor-pointer flex items-center space-x-3"
        >
          <Briefcase className="w-6 h-6 text-black" />
          <span className="text-black font-medium">Jobs</span>
        </Card>

        <Card
          onClick={() => onNavigate("skill-training")}
          className="bg-cream p-4 rounded-xl shadow cursor-pointer flex items-center space-x-3"
        >
          <BookOpen className="w-6 h-6 text-black" />
          <span className="text-black font-medium">Skill Training</span>
        </Card>
      </div>
    </div>
  );
}
