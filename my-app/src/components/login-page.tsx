import { useState } from "react";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import type { Page } from "../App";

interface LoginPageProps {
  onNavigate: (page: Page) => void;
  onLogin: () => void;
}

export function LoginPage({ onNavigate, onLogin }: LoginPageProps) {
  const [udidNumber, setUdidNumber] = useState("123456789012345678");
  const [password, setPassword] = useState("password123");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 px-6 flex flex-col items-center">
      {/* Header */}
      <div className="flex items-center w-full max-w-md mt-6 mb-4 bg-black text-cream px-4 py-3 rounded-xl">
        <button onClick={() => onNavigate("welcome")} className="mr-3">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold">Login</h1>
      </div>

      {/* Login Card */}
      <Card className="bg-cream p-6 w-full max-w-md rounded-2xl shadow-lg border-0 text-black">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label className="text-sm text-black">UDID Number</Label>
            <Input
              value={udidNumber}
              onChange={(e) => setUdidNumber(e.target.value)}
              className="bg-white border-gray-200 rounded-xl"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm text-black">Password</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-white border-gray-200 rounded-xl"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-2"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-black text-cream py-3 rounded-xl hover:bg-gray-800 transition disabled:opacity-50"
          >
            {isLoading ? "Logging in..." : "Login"}
          </Button>
        </form>

        {/* Links */}
        <div className="flex justify-between mt-4 text-sm text-black">
          <button onClick={() => onNavigate("forgot-password")} className="underline">
            Forgot Password?
          </button>
          <button onClick={() => onNavigate("signup")} className="underline">
            Create Account
          </button>
        </div>
      </Card>

      <div className="h-20"></div>
    </div>
  );
}
