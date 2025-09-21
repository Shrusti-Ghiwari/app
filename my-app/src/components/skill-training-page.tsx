import { ArrowLeft, Play, Clock, Users, Star } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import type { Page } from "../App";

interface SkillTrainingPageProps {
  onNavigate: (page: Page) => void;
}

export function SkillTrainingPage({ onNavigate }: SkillTrainingPageProps) {
  const courses = [
    {
      title: "Basic Computer Skills",
      instructor: "Digital India Initiative",
      duration: "4 weeks",
      students: 1250,
      rating: 4.6,
      level: "Beginner",
      accessibility: "Screen reader compatible"
    },
    {
      title: "Communication Skills",
      instructor: "Skill Development Board",
      duration: "3 weeks",
      students: 890,
      rating: 4.4,
      level: "Intermediate",
      accessibility: "Sign language support"
    },
    {
      title: "Financial Literacy",
      instructor: "Ministry of Finance",
      duration: "2 weeks",
      students: 2100,
      rating: 4.7,
      level: "Beginner",
      accessibility: "Audio descriptions"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 px-6 py-6">
      {/* Header */}
      <div className="flex items-center mb-4 bg-black text-cream px-4 py-3 rounded-xl">
        <button onClick={() => onNavigate("dashboard")} className="mr-3">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold flex-1">Skill Training</h1>
      </div>

      {/* Featured Course */}
      <Card className="bg-black text-cream p-4 rounded-xl mb-6">
        <h3 className="text-base font-semibold">Digital Skills for Employment</h3>
        <p className="text-sm opacity-90">
          Government certified program with job placement assistance
        </p>
        <Button className="w-full bg-cream text-black mt-3 py-2 rounded-xl hover:bg-gray-200 transition">
          Enroll Now - Free
        </Button>
      </Card>

      {/* Available Courses */}
      <div className="space-y-4">
        {courses.map((course, index) => (
          <Card key={index} className="bg-cream p-4 rounded-xl shadow space-y-2">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-black font-medium">{course.title}</h3>
                <p className="text-black text-sm">{course.instructor}</p>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400" />
                <span className="text-black text-sm">{course.rating}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="text-xs">{course.level}</Badge>
              <Badge variant="outline" className="text-xs">{course.accessibility}</Badge>
            </div>

            <div className="flex items-center space-x-4 text-xs text-black">
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="w-3 h-3" />
                <span>{course.students} enrolled</span>
              </div>
            </div>

            <Button className="w-full bg-black text-cream flex items-center justify-center space-x-2 py-2 rounded-xl hover:bg-gray-800 transition">
              <Play className="w-4 h-4" />
              <span>Start Learning</span>
            </Button>
          </Card>
        ))}
      </div>

      <div className="h-20"></div>
    </div>
  );
}
