import { ArrowLeft, Briefcase, Calendar, CheckCircle } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import type { Page } from "../App";

interface MyApplicationsPageProps {
  onNavigate: (page: Page) => void;
}

export function MyApplicationsPage({ onNavigate }: MyApplicationsPageProps) {
  const applications = [
    {
      title: "Customer Support Executive",
      company: "Digital India Services",
      appliedDate: "Sep 15, 2025",
      status: "Under Review"
    },
    {
      title: "Data Entry Operator",
      company: "Skill Development Board",
      appliedDate: "Sep 10, 2025",
      status: "Interview Scheduled"
    },
    {
      title: "Financial Assistant",
      company: "Ministry of Finance",
      appliedDate: "Sep 08, 2025",
      status: "Rejected"
    }
  ];

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-900 text-[#fff8e7] px-6">
      {/* Header */}
      <div className="flex items-center bg-gray-900 text-white py-4 px-4 mb-4 rounded-xl">
        <button onClick={() => onNavigate("dashboard")} className="mr-3">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold">My Applications</h1>
      </div>

      {/* Applications List */}
      <div className="space-y-4 mb-6">
        {applications.map((app, index) => (
          <Card key={index} className="bg-gray-800 p-4 rounded-xl border-0 shadow-sm text-[#fff8e7]">
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-base font-semibold">{app.title}</h3>
                  <p className="text-sm text-gray-300">{app.company}</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-400">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>{app.appliedDate}</span>
                </div>
                <Badge variant={app.status === "Rejected" ? "destructive" : "secondary"} className="text-xs flex items-center space-x-1">
                  <CheckCircle className="w-3 h-3" />
                  <span>{app.status}</span>
                </Badge>
              </div>

              <Button
                onClick={() => alert("Application details coming soon!")}
                className="w-full bg-yellow-50 text-gray-900 hover:bg-yellow-100 py-2 rounded-xl mt-2"
              >
                View Details
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="h-20"></div>
    </div>
  );
}
