import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import type { Page } from "../App";

interface SignupPageProps {
  onNavigate: (page: Page) => void;
}

export function SignupPage({ onNavigate }: SignupPageProps) {
  const [name, setName] = useState("Random User");
  const [udid, setUdid] = useState("123456789012345678");
  const [password, setPassword] = useState("password123");

  const handleSignup = () => {
    alert(`Signup Success!\nName: ${name}\nUDID: ${udid}`);
    onNavigate("login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 px-6 flex flex-col items-center">
      <h1 className="text-xl font-semibold text-black text-center mb-4">Sign Up</h1>

      <Card className="bg-cream p-6 rounded-2xl shadow-lg border-0 space-y-4 w-full max-w-md">
        <Label className="text-black">Name</Label>
        <Input value={name} onChange={(e) => setName(e.target.value)} className="bg-white rounded-xl" />

        <Label className="text-black">UDID</Label>
        <Input value={udid} onChange={(e) => setUdid(e.target.value)} className="bg-white rounded-xl" />

        <Label className="text-black">Password</Label>
        <Input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="bg-white rounded-xl"
        />

        <Button onClick={handleSignup} className="w-full bg-black text-cream py-3 rounded-xl hover:bg-gray-800 transition">
          Sign Up
        </Button>

        <div className="text-center text-sm text-black mt-2">
          <span>Already have an account? </span>
          <button onClick={() => onNavigate("login")} className="underline">Login</button>
        </div>
      </Card>

      <div className="h-20"></div>
    </div>
  );
}
