import React, { useState } from 'react';
import { OrangeButton } from '../OrangeButton';
import { Mail, Lock, Car } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
  onNavigateToSignup: () => void;
}

export function LoginScreen({ onLogin, onNavigateToSignup }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  return (
    <div className="h-full flex flex-col bg-white px-6 py-8">
      <div className="flex items-center gap-3 mb-12">
        <div className="bg-primary-orange rounded-2xl p-3">
          <Car className="w-8 h-8 text-white" strokeWidth={1.5} />
        </div>
        <h1 className="font-title text-2xl text-black">SurMaRoute</h1>
      </div>
      
      <div className="flex-1">
        <h2 className="font-title text-3xl text-black mb-2">Welcome Back</h2>
        <p className="text-dark-gray mb-8">Sign in to continue your safe journey</p>
        
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm text-dark-gray mb-2 font-normal">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-gray" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent transition-all"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm text-dark-gray mb-2 font-normal">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-gray" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent transition-all"
              />
            </div>
          </div>
        </div>
        
        <button className="text-primary-orange text-sm mb-8 hover:underline">
          Forgot Password?
        </button>
        
        <OrangeButton size="large" onClick={onLogin} className="w-full mb-4">
          Sign In
        </OrangeButton>
        
        <button 
          onClick={onNavigateToSignup}
          className="w-full text-center text-dark-gray"
        >
          Don't have an account? <span className="text-primary-orange font-medium">Sign Up</span>
        </button>
      </div>
    </div>
  );
}
