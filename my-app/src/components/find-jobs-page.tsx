import { ArrowLeft, Briefcase, Calendar, IndianRupee, MapPin } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import type { Page } from "../App";

interface JobsPageProps {
  onNavigate: (page: Page) => void;
}

export function JobsPage({ onNavigate }: JobsPageProps) {
  const jobs = [
    {
      title: "Customer Support Executive",
      company: "Digital India Services",
      location: "Bengaluru, Karnataka",
      salary: "₹15,000 - ₹20,000",
      posted: "2 days ago",
      type: "Full-time",
      accessibility: "Screen reader compatible",
      link: "#"
    },
    {
      title: "Data Entry Operator",
      company: "Skill Development Board",
      location: "Hyderabad, Telangana",
      salary: "₹12,000 - ₹18,000",
      posted: "5 days ago",
      type: "Part-time",
      accessibility: "High contrast available",
      link: "#"
    },
    {
      title: "Financial Assistant",
      company: "Ministry of Finance",
      location: "New Delhi",
      salary: "₹20,000 - ₹25,000",
      posted: "1 week ago",
      type: "Full-time",
      accessibility: "Audio description supported",
      link: "#"
    }
  ];

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-900 text-[#fff8e7] px-6">
      {/* Header */}
      <div className="flex items-center bg-gray-900 text-white py-4 px-4 mb-4 rounded-xl">
        <button onClick={() => onNavigate("dashboard")} className="mr-3">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold">Find Jobs</h1>
      </div>

      {/* Job Listings */}
      <div className="space-y-4 mb-6">
        {jobs.map((job, index) => (
          <Card key={index} className="bg-gray-800 p-4 rounded-xl border-0 shadow-sm text-[#fff8e7]">
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-base font-semibold">{job.title}</h3>
                  <p className="text-sm text-gray-300">{job.company}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="text-xs flex items-center space-x-1">
                  <MapPin className="w-3 h-3" />
                  <span>{job.location}</span>
                </Badge>
                <Badge variant="secondary" className="text-xs flex items-center space-x-1">
                  <IndianRupee className="w-3 h-3" />
                  <span>{job.salary}</span>
                </Badge>
                <Badge variant="outline" className="text-xs">{job.type}</Badge>
              </div>

              <div className="text-xs text-gray-400">{job.posted}</div>

              <div className="flex space-x-2 mt-2">
                <a
                  href={job.link}
                  className="flex-1 inline-flex items-center justify-center bg-yellow-50 text-gray-900 hover:bg-yellow-100 py-2 rounded-xl"
                >
                  Apply Now
                </a>
                <Button
                  onClick={() => alert("Job details coming soon!")}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-[#fff8e7] py-2 rounded-xl"
                >
                  View Details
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
