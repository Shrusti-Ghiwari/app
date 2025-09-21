import { ArrowLeft, User } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import type { Page } from "../App";

interface ProfilePageProps {
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

export function ProfilePage({ onNavigate, onLogout }: ProfilePageProps) {
  const [name, setName] = useState("Random User");
  const [udid] = useState("123456789012345678");
  const [email, setEmail] = useState("user@example.com");

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 px-6 py-6">
      <div className="flex items-center mb-4 bg-black text-cream px-4 py-3 rounded-xl">
        <button onClick={() => onNavigate("dashboard")} className="mr-3">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold flex-1">Profile</h1>
        <Button onClick={onLogout} className="bg-red-600 hover:bg-red-700 text-cream py-1 px-3 rounded-xl">
          Logout
        </Button>
      </div>

      <Card className="bg-cream p-4 rounded-xl shadow space-y-3">
        <Label>Name</Label>
        <Input value={name} onChange={(e) => setName(e.target.value)} className="bg-white rounded-xl" />

        <Label>UDID</Label>
        <Input value={udid} disabled className="bg-white rounded-xl" />

        <Label>Email</Label>
        <Input value={email} onChange={(e) => setEmail(e.target.value)} className="bg-white rounded-xl" />
      </Card>
    </div>
  );
}
