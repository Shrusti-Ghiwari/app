import { ArrowLeft, Users, MessageCircle, Heart } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import type { Page } from "../App";

interface CommunityPageProps {
  onNavigate: (page: Page) => void;
}

export function CommunityPage({ onNavigate }: CommunityPageProps) {
  const posts = [
    {
      title: "Tips for Job Interviews",
      author: "Ramesh K.",
      likes: 45,
      comments: 12,
      category: "Employment"
    },
    {
      title: "Accessible Technology Updates",
      author: "Sneha P.",
      likes: 32,
      comments: 8,
      category: "Technology"
    },
    {
      title: "Skill Training Feedback",
      author: "Anita R.",
      likes: 28,
      comments: 5,
      category: "Education"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 px-6 py-6">
      {/* Header */}
      <div className="flex items-center mb-4 bg-black text-cream px-4 py-3 rounded-xl">
        <button onClick={() => onNavigate("dashboard")} className="mr-3">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold flex-1">Community</h1>
      </div>

      {/* Community Stats */}
      <Card className="bg-black text-cream p-4 rounded-xl mb-6">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold">{posts.length}</p>
            <p className="text-sm">Posts</p>
          </div>
          <div>
            <p className="text-2xl font-bold">150+</p>
            <p className="text-sm">Members</p>
          </div>
        </div>
      </Card>

      {/* Posts List */}
      <div className="space-y-4">
        {posts.map((post, index) => (
          <Card key={index} className="bg-cream p-4 rounded-xl shadow space-y-2">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-black font-medium">{post.title}</h3>
                <p className="text-black text-sm">by {post.author}</p>
                <Badge variant="secondary" className="text-xs mt-1">{post.category}</Badge>
              </div>
              <div className="flex space-x-2 text-black text-sm items-center">
                <div className="flex items-center space-x-1">
                  <Heart className="w-4 h-4 text-red-500" />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MessageCircle className="w-4 h-4 text-blue-500" />
                  <span>{post.comments}</span>
                </div>
              </div>
            </div>

            <Button
              className="w-full bg-black text-cream py-2 rounded-xl hover:bg-gray-800 transition"
            >
              View Details
            </Button>
          </Card>
        ))}
      </div>

      <div className="h-20"></div>
    </div>
  );
}
