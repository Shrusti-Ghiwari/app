import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import type { Page } from "../App";

interface ForgotPasswordProps {
  onNavigate: (page: Page) => void;
}

export function ForgotPasswordPage({ onNavigate }: ForgotPasswordProps) {
  const [udid, setUdid] = useState("123456789012345678");

  const handleReset = () => {
    alert(`Password reset link sent to UDID: ${udid}`);
    onNavigate("login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 px-6 flex flex-col items-center">
      {/* Header */}
      <div className="flex items-center w-full max-w-md mt-6 mb-4 bg-black text-cream px-4 py-3 rounded-xl">
        <button onClick={() => onNavigate("login")} className="mr-3">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold">Forgot Password</h1>
      </div>

      {/* Card */}
      <Card className="bg-cream p-6 rounded-2xl shadow-lg border-0 w-full max-w-md space-y-4">
        <Label className="text-black">Enter UDID Number</Label>
        <Input
          value={udid}
          onChange={(e) => setUdid(e.target.value)}
          className="bg-white rounded-xl"
        />
        <Button
          onClick={handleReset}
          className="w-full bg-black text-cream py-3 rounded-xl hover:bg-gray-800 transition"
        >
          Reset Password
        </Button>
      </Card>

      <div className="h-20"></div>
    </div>
  );
}
