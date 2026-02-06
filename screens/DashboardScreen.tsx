import React from 'react';
import { SafetyCard } from '../SafetyCard';
import { OrangeButton } from '../OrangeButton';
import { Play, AlertTriangle, TrendingUp, Shield, ChevronRight } from 'lucide-react';

interface DashboardScreenProps {
  onNavigate: (screen: string) => void;
}

export function DashboardScreen({ onNavigate }: DashboardScreenProps) {
  return (
    <div className="h-full overflow-auto bg-white">
      <div className="px-6 pt-6 pb-24">
        <div className="mb-8">
          <h2 className="font-title text-3xl text-black mb-1">Hello, Alex</h2>
          <p className="text-dark-gray">Ready for a safe drive today?</p>
        </div>
        
        {/* Driving Score Card */}
        <SafetyCard padding="large" className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-dark-gray mb-1">Your Driving Score</p>
              <h3 className="font-title text-2xl text-black">Excellent Driver</h3>
            </div>
            <div className="relative w-20 h-20">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke="#f5f5f5"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke="#3fac05"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 32}`}
                  strokeDashoffset={`${2 * Math.PI * 32 * (1 - 0.87)}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-title text-xl text-black">87</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 bg-green-50 rounded-lg px-3 py-2">
            <Shield className="w-4 h-4 text-accent-green" />
            <span className="text-sm text-accent-green font-medium">Low Risk Profile</span>
          </div>
        </SafetyCard>
        
        {/* Quick Start Trip */}
        <OrangeButton 
          size="large" 
          className="w-full mb-6 flex items-center justify-center gap-2"
          onClick={() => onNavigate('live-driving')}
        >
          <Play className="w-5 h-5" fill="white" />
          <span>Start Trip</span>
        </OrangeButton>
        
        {/* Recent Alerts */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-title text-xl text-black">Recent Alerts</h3>
            <button className="text-primary-orange text-sm font-medium">View All</button>
          </div>
          
          <div className="space-y-3">
            <SafetyCard padding="default">
              <div className="flex items-start gap-3">
                <div className="bg-orange-100 rounded-lg p-2 mt-1">
                  <AlertTriangle className="w-4 h-4 text-primary-orange" />
                </div>
                <div className="flex-1">
                  <p className="text-black font-medium mb-1">Fatigue Detected</p>
                  <p className="text-sm text-dark-gray">Yesterday at 10:34 PM</p>
                </div>
                <ChevronRight className="w-5 h-5 text-dark-gray" />
              </div>
            </SafetyCard>
            
            <SafetyCard padding="default">
              <div className="flex items-start gap-3">
                <div className="bg-green-100 rounded-lg p-2 mt-1">
                  <TrendingUp className="w-4 h-4 text-accent-green" />
                </div>
                <div className="flex-1">
                  <p className="text-black font-medium mb-1">Score Improved</p>
                  <p className="text-sm text-dark-gray">2 days ago</p>
                </div>
                <ChevronRight className="w-5 h-5 text-dark-gray" />
              </div>
            </SafetyCard>
          </div>
        </div>
        
        {/* Quick Stats */}
        <SafetyCard padding="large">
          <h3 className="font-title text-lg text-black mb-4">This Week</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-medium text-black mb-1">24</p>
              <p className="text-xs text-dark-gray">Trips</p>
            </div>
            <div className="text-center border-x border-gray-200">
              <p className="text-2xl font-medium text-black mb-1">186</p>
              <p className="text-xs text-dark-gray">Miles</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-medium text-black mb-1">8.2</p>
              <p className="text-xs text-dark-gray">Avg Hours</p>
            </div>
          </div>
        </SafetyCard>
      </div>
      
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4">
        <div className="max-w-[390px] mx-auto flex justify-around">
          <button className="flex flex-col items-center gap-1 text-primary-orange">
            <div className="w-6 h-6 flex items-center justify-center">
              <div className="w-2 h-2 bg-primary-orange rounded-full"></div>
            </div>
            <span className="text-xs">Home</span>
          </button>
          <button 
            onClick={() => onNavigate('analytics')}
            className="flex flex-col items-center gap-1 text-dark-gray hover:text-primary-orange transition-colors"
          >
            <TrendingUp className="w-6 h-6" />
            <span className="text-xs">Stats</span>
          </button>
          <button 
            onClick={() => onNavigate('ai-assistant')}
            className="flex flex-col items-center gap-1 text-dark-gray hover:text-primary-orange transition-colors"
          >
            <div className="w-6 h-6 flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-dark-gray rounded-full"></div>
            </div>
            <span className="text-xs">AI</span>
          </button>
          <button 
            onClick={() => onNavigate('training')}
            className="flex flex-col items-center gap-1 text-dark-gray hover:text-primary-orange transition-colors"
          >
            <Shield className="w-6 h-6" />
            <span className="text-xs">Training</span>
          </button>
          <button 
            onClick={() => onNavigate('profile')}
            className="flex flex-col items-center gap-1 text-dark-gray hover:text-primary-orange transition-colors"
          >
            <div className="w-6 h-6 rounded-full bg-gray-200"></div>
            <span className="text-xs">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
