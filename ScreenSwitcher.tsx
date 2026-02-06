import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface ScreenSwitcherProps {
  onScreenChange: (screen: string) => void;
  currentScreen: string;
}

const screens = [
  { id: 'splash', name: '🚀 Splash' },
  { id: 'onboarding', name: '📱 Onboarding' },
  { id: 'login', name: '🔑 Login' },
  { id: 'signup', name: '✍️ Sign Up' },
  { id: 'dashboard', name: '🏠 Dashboard' },
  { id: 'live-driving', name: '🚗 Live Driving' },
  { id: 'analytics', name: '📊 Analytics' },
  { id: 'ai-assistant', name: '🤖 AI Assistant' },
  { id: 'training', name: '🎓 Training' },
  { id: 'profile', name: '👤 Profile' }
];

export function ScreenSwitcher({ onScreenChange, currentScreen }: ScreenSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-4 z-50 w-12 h-12 bg-primary-orange text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center"
        title="Screen Navigator"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>
      
      {/* Screen Menu */}
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsOpen(false)}
          ></div>
          <div className="fixed top-20 right-4 bg-white rounded-2xl shadow-2xl z-50 p-4 w-64 max-h-[70vh] overflow-auto">
            <h3 className="font-title text-lg text-black mb-3 pb-3 border-b border-gray-200">
              Navigate Screens
            </h3>
            <div className="space-y-1">
              {screens.map(screen => (
                <button
                  key={screen.id}
                  onClick={() => {
                    onScreenChange(screen.id);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    currentScreen === screen.id
                      ? 'bg-primary-orange text-white'
                      : 'text-dark-gray hover:bg-gray-100'
                  }`}
                >
                  {screen.name}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </>
  );
}
