import { ArrowLeft, IndianRupee, Calendar, CheckCircle } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import type { Page } from "../App";

interface SchemesPageProps {
  onNavigate: (page: Page) => void;
}

export function SchemesPage({ onNavigate }: SchemesPageProps) {
  const schemes = [
    {
      title: "Pradhan Mantri Kaushal Vikas Yojana",
      description: "Skill development program for persons with disabilities",
      benefit: "₹8,000 monthly stipend",
      deadline: "Dec 31, 2025",
      category: "Skill Development",
      status: "Active",
      eligibility: "18-45 years, PWD certificate required"
    },
    {
      title: "Accessible India Campaign",
      description: "Infrastructure accessibility improvement scheme",
      benefit: "Up to ₹50,000 aid",
      deadline: "Jan 15, 2025",
      category: "Infrastructure",
      status: "Active",
      eligibility: "Valid PWD ID, Income below ₹3 lakhs"
    },
    {
      title: "Deen Dayal Disabled Rehabilitation Scheme",
      description: "Comprehensive rehabilitation and support services",
      benefit: "Free equipment & training",
      deadline: "Ongoing",
      category: "Rehabilitation",
      status: "Active",
      eligibility: "PWD certificate, Age 5-60 years"
    }
  ];

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-900 text-[#fff8e7] px-6">
      {/* Header */}
      <div className="flex items-center bg-gray-900 text-white py-4 px-4 mb-4 rounded-xl">
        <button onClick={() => onNavigate("dashboard")} className="mr-3">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold">Government Schemes</h1>
      </div>

      {/* Schemes List */}
      <div className="space-y-4 mb-6">
        {schemes.map((scheme, index) => (
          <Card key={index} className="bg-gray-800 p-4 rounded-xl border-0 shadow-sm text-[#fff8e7]">
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-base font-semibold">{scheme.title}</h3>
                  <p className="text-sm text-gray-300">{scheme.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="text-xs flex items-center space-x-1">
                  <IndianRupee className="w-3 h-3" />
                  <span>{scheme.benefit}</span>
                </Badge>
                <Badge variant="secondary" className="text-xs flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>{scheme.deadline}</span>
                </Badge>
                <Badge variant="outline" className="text-xs">{scheme.category}</Badge>
              </div>

              <div className="bg-gray-700 p-2 rounded-lg text-xs text-gray-300">
                <span className="font-semibold">Eligibility:</span> {scheme.eligibility}
              </div>

              <div className="flex space-x-2 mt-2">
                <Button
                  onClick={() => alert("Apply flow coming soon!")}
                  className="flex-1 bg-yellow-50 text-gray-900 hover:bg-yellow-100 py-2 rounded-xl"
                >
                  Apply Now
                </Button>
                <Button
                  onClick={() => alert("Learn more flow coming soon!")}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-[#fff8e7] py-2 rounded-xl"
                >
                  Learn More
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="h-20"></div>
    </div>
  );
}
