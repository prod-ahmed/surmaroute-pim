import React, { useState, useEffect } from 'react';
import { SafetyCard } from '../SafetyCard';
import { Shield, Mic, Phone, X, AlertCircle } from 'lucide-react';

interface LiveDrivingScreenProps {
  onEnd: () => void;
}

export function LiveDrivingScreen({ onEnd }: LiveDrivingScreenProps) {
  const [status, setStatus] = useState<'safe' | 'warning'>('safe');
  const [duration, setDuration] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setDuration(prev => prev + 1);
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  return (
    <div className="h-full bg-gradient-to-b from-white to-gray-50 flex flex-col">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 flex items-center justify-between">
        <button onClick={onEnd} className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm">
          <X className="w-5 h-5 text-dark-gray" />
        </button>
        <div className="text-center">
          <p className="text-sm text-dark-gray">Trip Duration</p>
          <p className="text-xl font-medium text-black">{formatTime(duration)}</p>
        </div>
        <div className="w-10"></div>
      </div>
      
      {/* Main Status Card */}
      <div className="flex-1 px-6 flex flex-col items-center justify-center">
        <SafetyCard padding="large" className="w-full mb-6">
          <div className="text-center">
            <div className={`w-32 h-32 mx-auto mb-6 rounded-full flex items-center justify-center relative ${
              status === 'safe' ? 'bg-green-50' : 'bg-orange-50'
            }`}>
              <div className={`absolute inset-0 rounded-full ${
                status === 'safe' ? 'bg-accent-green' : 'bg-primary-orange'
              } opacity-20 animate-ping`}></div>
              {status === 'safe' ? (
                <Shield className="w-16 h-16 text-accent-green relative z-10" />
              ) : (
                <AlertCircle className="w-16 h-16 text-primary-orange relative z-10" />
              )}
            </div>
            
            <h2 className={`font-title text-2xl mb-2 ${
              status === 'safe' ? 'text-accent-green' : 'text-primary-orange'
            }`}>
              {status === 'safe' ? 'Driving Safely' : 'Stay Alert'}
            </h2>
            <p className="text-dark-gray">
              {status === 'safe' 
                ? 'All systems monitoring your drive' 
                : 'Please focus on the road ahead'
              }
            </p>
          </div>
        </SafetyCard>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 w-full mb-6">
          <SafetyCard padding="small" className="text-center">
            <p className="text-2xl font-medium text-black">45</p>
            <p className="text-xs text-dark-gray mt-1">mph</p>
          </SafetyCard>
          <SafetyCard padding="small" className="text-center">
            <p className="text-2xl font-medium text-black">8.2</p>
            <p className="text-xs text-dark-gray mt-1">miles</p>
          </SafetyCard>
          <SafetyCard padding="small" className="text-center">
            <p className="text-2xl font-medium text-accent-green">92</p>
            <p className="text-xs text-dark-gray mt-1">score</p>
          </SafetyCard>
        </div>
        
        {/* Voice Assistant Hint */}
        <div className="bg-orange-50 rounded-xl px-4 py-3 w-full">
          <p className="text-sm text-center text-dark-gray">
            <span className="font-medium text-primary-orange">Tap the mic</span> to interact with AI assistant
          </p>
        </div>
      </div>
      
      {/* Bottom Controls */}
      <div className="px-6 pb-8">
        <div className="flex items-center justify-center gap-6">
          <button className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow">
            <Phone className="w-6 h-6 text-accent-green" />
          </button>
          
          <button className="w-20 h-20 bg-primary-orange rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow active:scale-95">
            <Mic className="w-8 h-8 text-white" />
          </button>
          
          <button 
            onClick={onEnd}
            className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow"
          >
            <div className="w-6 h-6 bg-red-500 rounded-sm"></div>
          </button>
        </div>
      </div>
    </div>
  );
}
