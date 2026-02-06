import React, { useState } from 'react';
import { OrangeButton } from '../OrangeButton';
import { Brain, Mic, Glasses } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const onboardingData = [
  {
    icon: Brain,
    title: 'AI Monitoring',
    description: 'Advanced AI technology constantly monitors your driving behavior to detect fatigue, distraction, and risky patterns in real-time.',
    image: 'https://images.unsplash.com/photo-1643686978040-beac9782e58b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMHRlY2hub2xvZ3klMjBkcml2aW5nJTIwY2FyJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MDM5NzUyNHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Mic,
    title: 'Voice Assistant',
    description: 'Interact naturally with our AI voice assistant. Get real-time guidance, safety alerts, and hands-free control while driving.',
    image: 'https://images.unsplash.com/photo-1638734254932-657721b67e38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2ljZSUyMGFzc2lzdGFudCUyMG1pY3JvcGhvbmUlMjB3YXZlc3xlbnwxfHx8fDE3NzAzOTc1MjR8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    icon: Glasses,
    title: 'VR Training',
    description: 'Improve your skills with immersive VR simulations. Practice handling dangerous scenarios safely and boost your driving score.',
    image: 'https://images.unsplash.com/photo-1683821291789-c374b55e0cd2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxWUiUyMHZpcnR1YWwlMjByZWFsaXR5JTIwdHJhaW5pbmclMjBoZWxtZXR8ZW58MXx8fHwxNzcwMzk3NTI1fDA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

interface OnboardingScreensProps {
  onComplete: () => void;
}

export function OnboardingScreens({ onComplete }: OnboardingScreensProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const handleNext = () => {
    if (currentSlide < onboardingData.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onComplete();
    }
  };
  
  const handleSkip = () => {
    onComplete();
  };
  
  const current = onboardingData[currentSlide];
  const Icon = current.icon;
  
  return (
    <div className="h-full flex flex-col bg-white">
      <div className="flex justify-end p-6">
        <button onClick={handleSkip} className="text-dark-gray text-sm hover:text-primary-orange transition-colors">
          Skip
        </button>
      </div>
      
      <div className="flex-1 flex flex-col items-center justify-center px-8 pb-8">
        <div className="relative w-full aspect-square max-w-[280px] mb-8 rounded-2xl overflow-hidden">
          <ImageWithFallback 
            src={current.image} 
            alt={current.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-primary-orange rounded-full p-4">
            <Icon className="w-8 h-8 text-white" strokeWidth={2} />
          </div>
        </div>
        
        <h2 className="font-title text-3xl text-black text-center mb-4">
          {current.title}
        </h2>
        <p className="text-dark-gray text-center leading-relaxed mb-12 max-w-[300px]">
          {current.description}
        </p>
        
        <div className="flex gap-2 mb-8">
          {onboardingData.map((_, index) => (
            <div 
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'w-8 bg-primary-orange' 
                  : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>
        
        <OrangeButton size="large" onClick={handleNext} className="w-full max-w-[300px]">
          {currentSlide === onboardingData.length - 1 ? 'Get Started' : 'Next'}
        </OrangeButton>
      </div>
    </div>
  );
}
