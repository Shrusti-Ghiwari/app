import { ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import type { Page } from '../App';

interface AboutPageProps {
  onNavigate: (page: Page) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 px-6 flex flex-col">
      {/* Header */}
      <div className="bg-gray-900 text-white px-6 py-4 flex items-center space-x-4 rounded-b-xl">
        <button onClick={() => onNavigate('welcome')}>
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold">About Udyog Saarthi</h1>
      </div>

      {/* Content */}
      <div className="flex-1 mt-6 text-[#1a1a1a] space-y-6">
        <h2 className="text-2xl font-semibold">Empowering Persons with Disabilities</h2>
        <p className="text-sm leading-relaxed">
          Udyog Saarthi is a digital portal launched by the Government of India to assist persons with disabilities in accessing employment, skill development, and government schemes. Our mission is to enable ability and empower lives.
        </p>

        <p className="text-sm leading-relaxed">
          Through this platform, users can explore skill training courses, apply for schemes, access resources, and manage their profiles efficiently. We strive to ensure accessibility and inclusivity in all our services.
        </p>

        {/* Navigation Buttons */}
        <div className="space-y-4">
          <Button
            onClick={() => onNavigate('login')}
            className="w-full bg-gray-900 text-white py-3 rounded-xl hover:bg-gray-800 transition"
          >
            Login
          </Button>
          <Button
            onClick={() => onNavigate('signup')}
            className="w-full bg-white text-gray-900 border border-gray-300 py-3 rounded-xl hover:bg-gray-100 transition"
          >
            Sign Up
          </Button>
        </div>
      </div>

      {/* Bottom Padding */}
      <div className="h-20"></div>
    </div>
  );
}
