import React from 'react';
import { SafetyCard } from '../SafetyCard';
import { OrangeButton } from '../OrangeButton';
import { ChevronLeft, ChevronRight, User, Phone, Bell, Shield, LogOut, Settings } from 'lucide-react';

interface ProfileScreenProps {
  onBack: () => void;
  onLogout: () => void;
}

const menuItems = [
  {
    icon: User,
    title: 'Personal Information',
    subtitle: 'Update your profile details'
  },
  {
    icon: Phone,
    title: 'Emergency Contacts',
    subtitle: '3 contacts added'
  },
  {
    icon: Bell,
    title: 'Notifications',
    subtitle: 'Manage alerts and sounds'
  },
  {
    icon: Shield,
    title: 'Privacy & Security',
    subtitle: 'Control your data'
  },
  {
    icon: Settings,
    title: 'App Settings',
    subtitle: 'Preferences and more'
  }
];

export function ProfileScreen({ onBack, onLogout }: ProfileScreenProps) {
  return (
    <div className="h-full overflow-auto bg-white">
      <div className="px-6 pt-6 pb-24">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button 
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-dark-gray" />
          </button>
          <h2 className="font-title text-2xl text-black">Profile</h2>
        </div>
        
        {/* Profile Card */}
        <SafetyCard padding="large" className="mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-orange to-orange-400 rounded-full flex items-center justify-center text-white text-2xl font-title">
              AD
            </div>
            <div className="flex-1">
              <h3 className="font-title text-xl text-black mb-1">Alex Doe</h3>
              <p className="text-sm text-dark-gray mb-2">alex.doe@email.com</p>
              <div className="flex items-center gap-2 bg-green-50 rounded-lg px-3 py-1 inline-flex">
                <Shield className="w-3 h-3 text-accent-green" />
                <span className="text-xs text-accent-green font-medium">Verified Driver</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
            <div className="text-center">
              <p className="text-xl font-medium text-black">87</p>
              <p className="text-xs text-dark-gray mt-1">Score</p>
            </div>
            <div className="text-center border-x border-gray-100">
              <p className="text-xl font-medium text-black">342</p>
              <p className="text-xs text-dark-gray mt-1">Trips</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-medium text-black">2.5k</p>
              <p className="text-xs text-dark-gray mt-1">Miles</p>
            </div>
          </div>
        </SafetyCard>
        
        {/* Menu Items */}
        <div className="space-y-3 mb-6">
          {menuItems.map((item, index) => (
            <SafetyCard key={index} padding="default">
              <button className="w-full flex items-center gap-4">
                <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-dark-gray" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-medium text-black">{item.title}</p>
                  <p className="text-sm text-dark-gray mt-0.5">{item.subtitle}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-dark-gray flex-shrink-0" />
              </button>
            </SafetyCard>
          ))}
        </div>
        
        {/* Emergency Contacts Quick Access */}
        <SafetyCard padding="large" className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-title text-lg text-black">Emergency Contacts</h3>
            <button className="text-sm text-primary-orange font-medium">Edit</button>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5 text-accent-green" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-black">John Doe</p>
                <p className="text-xs text-dark-gray">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5 text-primary-orange" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-black">Emergency Services</p>
                <p className="text-xs text-dark-gray">911</p>
              </div>
            </div>
          </div>
        </SafetyCard>
        
        {/* Logout Button */}
        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-4 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Log Out</span>
        </button>
      </div>
    </div>
  );
}
