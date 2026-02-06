import React from 'react';
import { SafetyCard } from '../SafetyCard';
import { OrangeButton } from '../OrangeButton';
import { ChevronLeft, Glasses, Trophy, BookOpen, Play, Lock, CheckCircle } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface TrainingScreenProps {
  onBack: () => void;
}

const courses = [
  {
    id: 1,
    title: 'Defensive Driving Basics',
    progress: 100,
    status: 'completed',
    lessons: 8,
    duration: '45 min'
  },
  {
    id: 2,
    title: 'Highway Safety & Merging',
    progress: 60,
    status: 'in-progress',
    lessons: 12,
    duration: '1h 20min'
  },
  {
    id: 3,
    title: 'Night Driving Mastery',
    progress: 0,
    status: 'locked',
    lessons: 10,
    duration: '55 min'
  }
];

const badges = [
  { name: 'Safety Pioneer', earned: true, icon: '🛡️' },
  { name: 'Focus Master', earned: true, icon: '🎯' },
  { name: 'Road Warrior', earned: false, icon: '⚔️' },
  { name: 'Night Driver', earned: false, icon: '🌙' }
];

export function TrainingScreen({ onBack }: TrainingScreenProps) {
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
          <h2 className="font-title text-2xl text-black">Training & VR</h2>
        </div>
        
        {/* VR Simulation Card */}
        <SafetyCard padding="large" className="mb-6 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Glasses className="w-5 h-5 text-primary-orange" />
                  <span className="text-sm font-medium text-primary-orange">VR Available</span>
                </div>
                <h3 className="font-title text-xl text-black mb-2">
                  Immersive Safety Training
                </h3>
                <p className="text-sm text-dark-gray">
                  Practice real-world scenarios in virtual reality
                </p>
              </div>
            </div>
            <OrangeButton className="w-full flex items-center justify-center gap-2">
              <Play className="w-4 h-4" fill="white" />
              <span>Start VR Session</span>
            </OrangeButton>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary-orange/20 to-transparent rounded-full blur-2xl"></div>
        </SafetyCard>
        
        {/* Courses */}
        <div className="mb-6">
          <h3 className="font-title text-xl text-black mb-4">Training Courses</h3>
          <div className="space-y-3">
            {courses.map(course => (
              <SafetyCard key={course.id} padding="default">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    course.status === 'completed' 
                      ? 'bg-green-50' 
                      : course.status === 'in-progress' 
                      ? 'bg-orange-50' 
                      : 'bg-gray-100'
                  }`}>
                    {course.status === 'completed' ? (
                      <CheckCircle className="w-6 h-6 text-accent-green" />
                    ) : course.status === 'in-progress' ? (
                      <BookOpen className="w-6 h-6 text-primary-orange" />
                    ) : (
                      <Lock className="w-6 h-6 text-dark-gray" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-medium text-black mb-1">{course.title}</h4>
                    <div className="flex items-center gap-3 text-xs text-dark-gray">
                      <span>{course.lessons} lessons</span>
                      <span>•</span>
                      <span>{course.duration}</span>
                    </div>
                    
                    {course.status !== 'locked' && (
                      <div className="mt-2">
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              course.status === 'completed' ? 'bg-accent-green' : 'bg-primary-orange'
                            }`}
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    course.status === 'locked'
                      ? 'bg-gray-100 text-dark-gray cursor-not-allowed'
                      : 'bg-primary-orange text-white hover:opacity-90'
                  }`}>
                    {course.status === 'completed' ? 'Review' : course.status === 'in-progress' ? 'Continue' : 'Locked'}
                  </button>
                </div>
              </SafetyCard>
            ))}
          </div>
        </div>
        
        {/* Quiz Section */}
        <SafetyCard padding="large" className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-title text-lg text-black mb-1">Daily Quiz</h3>
              <p className="text-sm text-dark-gray">Test your knowledge</p>
            </div>
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-primary-orange" />
            </div>
          </div>
          <OrangeButton variant="outline" className="w-full">
            Start Quiz
          </OrangeButton>
        </SafetyCard>
        
        {/* Achievements */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-title text-xl text-black">Achievements</h3>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary-orange" />
              <span className="text-sm font-medium text-dark-gray">2/4 earned</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            {badges.map((badge, index) => (
              <SafetyCard key={index} padding="default">
                <div className={`text-center ${badge.earned ? '' : 'opacity-40'}`}>
                  <div className="text-4xl mb-2">{badge.icon}</div>
                  <p className="text-sm font-medium text-black">{badge.name}</p>
                  {badge.earned && (
                    <p className="text-xs text-accent-green mt-1">Earned</p>
                  )}
                </div>
              </SafetyCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
