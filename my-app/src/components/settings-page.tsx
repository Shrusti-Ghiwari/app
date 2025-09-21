import { ArrowLeft, Volume2, Moon, Globe, Shield, Bell, Accessibility, HelpCircle, LogOut } from "lucide-react";
import { Card } from "./ui/card";
import { Switch } from "./ui/switch";
import { Button } from "./ui/button";
import type { Page } from "../App";

interface SettingsPageProps {
  onNavigate: (page: Page) => void;
  onLogout?: () => void;
}

export function SettingsPage({ onNavigate, onLogout }: SettingsPageProps) {
  const accessibilitySettings = [
    { id: "high-contrast", label: "High Contrast Mode", enabled: false },
    { id: "large-text", label: "Large Text", enabled: true },
    { id: "screen-reader", label: "Screen Reader Support", enabled: true },
    { id: "voice-navigation", label: "Voice Navigation", enabled: false }
  ];

  const generalSettings = [
    { id: "notifications", label: "Push Notifications", enabled: true },
    { id: "dark-mode", label: "Dark Mode", enabled: false },
    { id: "auto-sync", label: "Auto-sync Data", enabled: true }
  ];

  const menuItems = [
    { icon: Globe, label: "Language", value: "English", action: "language" },
    { icon: Shield, label: "Privacy Policy", action: "privacy" },
    { icon: HelpCircle, label: "Help & Support", action: "help" },
    { icon: LogOut, label: "Sign Out", action: "signout", destructive: true }
  ];

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-900 text-[#fff8e7] px-6">
      {/* Header */}
      <div className="flex items-center bg-gray-900 text-white py-4 px-4 mb-4 rounded-xl">
        <button onClick={() => onNavigate("dashboard")} className="mr-3">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold">Settings</h1>
      </div>

      {/* Accessibility */}
      <Card className="bg-gray-800 p-4 rounded-xl mb-6 shadow-sm border-0">
        <div className="flex items-center space-x-3 mb-4">
          <Accessibility className="w-5 h-5 text-yellow-50" />
          <h2 className="text-base font-semibold">Accessibility</h2>
        </div>
        <div className="space-y-3">
          {accessibilitySettings.map((s) => (
            <div key={s.id} className="flex items-center justify-between">
              <span className="text-sm">{s.label}</span>
              <Switch defaultChecked={s.enabled} />
            </div>
          ))}
        </div>
      </Card>

      {/* General */}
      <Card className="bg-gray-800 p-4 rounded-xl mb-6 shadow-sm border-0">
        <div className="flex items-center space-x-3 mb-4">
          <Volume2 className="w-5 h-5 text-yellow-50" />
          <h2 className="text-base font-semibold">General</h2>
        </div>
        <div className="space-y-3">
          {generalSettings.map((s) => (
            <div key={s.id} className="flex items-center justify-between">
              <span className="text-sm">{s.label}</span>
              <Switch defaultChecked={s.enabled} />
            </div>
          ))}
        </div>
      </Card>

      {/* Menu Items */}
      <Card className="bg-gray-800 p-0 rounded-xl mb-6 shadow-sm border-0 overflow-hidden">
        {menuItems.map((item, index) => (
          <button
            key={item.action}
            onClick={() => {
              if (item.action === "signout" && onLogout) onLogout();
              else alert(`${item.label} clicked`);
            }}
            className={`w-full flex items-center justify-between p-4 text-sm hover:bg-gray-700 transition ${
              index !== menuItems.length - 1 ? "border-b border-gray-700" : ""
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 flex items-center justify-center rounded-lg ${item.destructive ? "bg-red-700" : "bg-gray-700"}`}>
                <item.icon className={`w-4 h-4 ${item.destructive ? "text-red-500" : "text-yellow-50"}`} />
              </div>
              <span className={item.destructive ? "text-red-500" : "text-yellow-50"}>{item.label}</span>
            </div>
            <div className="flex items-center space-x-2">
              {item.value && <span className="text-gray-400 text-xs">{item.value}</span>}
              <span className="text-gray-400">›</span>
            </div>
          </button>
        ))}
      </Card>

      <div className="h-20"></div>
    </div>
  );
}
