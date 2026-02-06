import React from 'react';
import { Car } from 'lucide-react';

export function SplashScreen() {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-white via-white to-orange-50">
      <div className="relative">
        <div className="absolute inset-0 bg-primary-orange/10 rounded-full blur-3xl scale-150"></div>
        <div className="relative bg-primary-orange rounded-3xl p-8 shadow-lg">
          <Car className="w-20 h-20 text-white" strokeWidth={1.5} />
        </div>
      </div>
      <h1 className="font-title text-4xl mt-8 text-black tracking-tight">SurMaRoute</h1>
      <p className="text-dark-gray mt-2 text-sm">AI-Powered Driving Safety</p>
    </div>
  );
}
