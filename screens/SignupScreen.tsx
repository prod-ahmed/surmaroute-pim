import React, { useState } from 'react';
import { OrangeButton } from '../OrangeButton';
import { Mail, Lock, User, Phone, Car } from 'lucide-react';

interface SignupScreenProps {
  onSignup: () => void;
  onNavigateToLogin: () => void;
}

export function SignupScreen({ onSignup, onNavigateToLogin }: SignupScreenProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  
  return (
    <div className="h-full flex flex-col bg-white px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-primary-orange rounded-2xl p-3">
          <Car className="w-8 h-8 text-white" strokeWidth={1.5} />
        </div>
        <h1 className="font-title text-2xl text-black">SurMaRoute</h1>
      </div>
      
      <div className="flex-1 overflow-auto">
        <h2 className="font-title text-3xl text-black mb-2">Create Account</h2>
        <p className="text-dark-gray mb-6">Join us for safer driving experience</p>
        
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm text-dark-gray mb-2 font-normal">Full Name</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-gray" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3.5 pl-12 pr-4 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent transition-all"
              />
            </div>
          </div>
          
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
            <label className="block text-sm text-dark-gray mb-2 font-normal">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-gray" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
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
        
        <p className="text-xs text-dark-gray mb-6 leading-relaxed">
          By signing up, you agree to our Terms of Service and Privacy Policy
        </p>
        
        <OrangeButton size="large" onClick={onSignup} className="w-full mb-4">
          Create Account
        </OrangeButton>
        
        <button 
          onClick={onNavigateToLogin}
          className="w-full text-center text-dark-gray"
        >
          Already have an account? <span className="text-primary-orange font-medium">Sign In</span>
        </button>
      </div>
    </div>
  );
}
