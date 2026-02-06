import React from 'react';
import { SafetyCard } from '../SafetyCard';
import { TrendingUp, TrendingDown, Shield, AlertTriangle, ChevronLeft } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from 'recharts';

interface AnalyticsScreenProps {
  onBack: () => void;
}

const weeklyData = [
  { day: 'Mon', score: 82 },
  { day: 'Tue', score: 85 },
  { day: 'Wed', score: 79 },
  { day: 'Thu', score: 88 },
  { day: 'Fri', score: 87 },
  { day: 'Sat', score: 91 },
  { day: 'Sun', score: 87 }
];

const behaviorData = [
  { category: 'Speed', value: 92 },
  { category: 'Braking', value: 85 },
  { category: 'Turns', value: 88 },
  { category: 'Focus', value: 83 }
];

export function AnalyticsScreen({ onBack }: AnalyticsScreenProps) {
  return (
    <div className="h-full overflow-auto bg-white">
      <div className="px-6 pt-6 pb-24">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-dark-gray" />
          </button>
          <h2 className="font-title text-2xl text-black">Analytics</h2>
        </div>
        
        {/* Overall Score */}
        <SafetyCard padding="large" className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-dark-gray mb-1">Overall Score</p>
              <h3 className="font-title text-3xl text-black">87/100</h3>
            </div>
            <div className="flex items-center gap-2 bg-green-50 rounded-lg px-3 py-2">
              <TrendingUp className="w-4 h-4 text-accent-green" />
              <span className="text-sm text-accent-green font-medium">+5%</span>
            </div>
          </div>
          <p className="text-sm text-dark-gray">You're in the top 15% of drivers</p>
        </SafetyCard>
        
        {/* Risk Profile */}
        <SafetyCard padding="large" className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-title text-lg text-black">Risk Level</h3>
            <div className="flex items-center gap-2 bg-green-50 rounded-lg px-3 py-2">
              <Shield className="w-4 h-4 text-accent-green" />
              <span className="text-sm text-accent-green font-medium">Low Risk</span>
            </div>
          </div>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-dark-gray">Safe Driving</span>
                <span className="text-black font-medium">92%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-accent-green rounded-full" style={{ width: '92%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-dark-gray">Attention Level</span>
                <span className="text-black font-medium">88%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-accent-green rounded-full" style={{ width: '88%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-dark-gray">Speed Control</span>
                <span className="text-black font-medium">85%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-primary-orange rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>
        </SafetyCard>
        
        {/* Weekly Trend */}
        <SafetyCard padding="large" className="mb-6">
          <h3 className="font-title text-lg text-black mb-4">Weekly Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="day" 
                tick={{ fill: '#414345', fontSize: 12 }}
                axisLine={{ stroke: '#e0e0e0' }}
              />
              <YAxis 
                domain={[70, 100]}
                tick={{ fill: '#414345', fontSize: 12 }}
                axisLine={{ stroke: '#e0e0e0' }}
              />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#ee8424" 
                strokeWidth={3}
                dot={{ fill: '#ee8424', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </SafetyCard>
        
        {/* Behavior Analysis */}
        <SafetyCard padding="large" className="mb-6">
          <h3 className="font-title text-lg text-black mb-4">Behavior Analysis</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={behaviorData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="category" 
                tick={{ fill: '#414345', fontSize: 12 }}
                axisLine={{ stroke: '#e0e0e0' }}
              />
              <YAxis 
                domain={[0, 100]}
                tick={{ fill: '#414345', fontSize: 12 }}
                axisLine={{ stroke: '#e0e0e0' }}
              />
              <Bar dataKey="value" fill="#ee8424" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SafetyCard>
        
        {/* Recommendations */}
        <SafetyCard padding="large">
          <h3 className="font-title text-lg text-black mb-4">Recommendations</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-primary-orange mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-black mb-1">Reduce Speed Variations</p>
                <p className="text-xs text-dark-gray">Try maintaining consistent speed on highways</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
              <Shield className="w-5 h-5 text-accent-green mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-black mb-1">Great Focus!</p>
                <p className="text-xs text-dark-gray">Your attention level is excellent</p>
              </div>
            </div>
          </div>
        </SafetyCard>
      </div>
    </div>
  );
}
