import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import type { Page } from '../App';

interface WelcomePageProps {
  onNavigate: (page: Page) => void;
}

export function WelcomePage({ onNavigate }: WelcomePageProps) {
  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center px-6"
      style={{ 
        backgroundImage: 'url("/assets/backgrounds/welcome-bg.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Logo */}
      <div className="w-20 h-20 flex items-center justify-center mb-6">
        <div className="w-20 h-20 rounded-full bg-black/40 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
            <div className="w-5 h-5 rounded-full bg-black"></div>
          </div>
        </div>
      </div>

      {/* Title and Subtitle */}
      <h1 className="text-3xl font-semibold text-white mb-1">Udyog Saarthi</h1>
      <p className="text-white mb-1">Government of India</p>
      <p className="text-white mb-4">PWD Assistance Portal</p>

      {/* Tagline */}
      <h2 className="text-xl font-medium text-white mb-2 text-center">
        Enabling Ability, Empowering Lives
      </h2>
      <p className="text-white mb-6 text-center">
        Your digital companion for employment, skills, and sustainable livelihoods
      </p>

      {/* Get Started Button */}
      <Button
        onClick={() => onNavigate('about')}
        className="flex items-center justify-center space-x-2 bg-black text-cream py-3 px-6 rounded-full hover:bg-gray-800 transition"
      >
        <span className="font-medium">Let's Get Started</span>
        <ArrowRight className="w-5 h-5 text-cream" />
      </Button>

      {/* Footer */}
      <div className="mt-12 text-center text-white text-sm space-y-1">
        <p>Ministry of Social Justice & Empowerment</p>
        <p>Department of Empowerment of Persons with Disabilities</p>
      </div>
    </div>
  );
}
