import React, { useState, useEffect } from 'react';
import { MobileScreen } from './components/MobileScreen';
import { ScreenSwitcher } from './components/ScreenSwitcher';
import { SplashScreen } from './components/screens/SplashScreen';
import { OnboardingScreens } from './components/screens/OnboardingScreens';
import { LoginScreen } from './components/screens/LoginScreen';
import { SignupScreen } from './components/screens/SignupScreen';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { LiveDrivingScreen } from './components/screens/LiveDrivingScreen';
import { AnalyticsScreen } from './components/screens/AnalyticsScreen';
import { AIAssistantScreen } from './components/screens/AIAssistantScreen';
import { TrainingScreen } from './components/screens/TrainingScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';

type Screen = 
  | 'splash' 
  | 'onboarding' 
  | 'login' 
  | 'signup' 
  | 'dashboard' 
  | 'live-driving'
  | 'analytics'
  | 'ai-assistant'
  | 'training'
  | 'profile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  
  // Simulate splash screen timeout
  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => {
        setCurrentScreen('onboarding');
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);
  
  const handleOnboardingComplete = () => {
    setCurrentScreen('login');
  };
  
  const handleLogin = () => {
    setCurrentScreen('dashboard');
  };
  
  const handleSignup = () => {
    setCurrentScreen('dashboard');
  };
  
  const handleLogout = () => {
    setCurrentScreen('login');
  };
  
  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };
  
  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      
      case 'onboarding':
        return <OnboardingScreens onComplete={handleOnboardingComplete} />;
      
      case 'login':
        return (
          <LoginScreen 
            onLogin={handleLogin}
            onNavigateToSignup={() => setCurrentScreen('signup')}
          />
        );
      
      case 'signup':
        return (
          <SignupScreen 
            onSignup={handleSignup}
            onNavigateToLogin={() => setCurrentScreen('login')}
          />
        );
      
      case 'dashboard':
        return <DashboardScreen onNavigate={handleNavigate} />;
      
      case 'live-driving':
        return <LiveDrivingScreen onEnd={() => setCurrentScreen('dashboard')} />;
      
      case 'analytics':
        return <AnalyticsScreen onBack={() => setCurrentScreen('dashboard')} />;
      
      case 'ai-assistant':
        return <AIAssistantScreen onBack={() => setCurrentScreen('dashboard')} />;
      
      case 'training':
        return <TrainingScreen onBack={() => setCurrentScreen('dashboard')} />;
      
      case 'profile':
        return (
          <ProfileScreen 
            onBack={() => setCurrentScreen('dashboard')}
            onLogout={handleLogout}
          />
        );
      
      default:
        return <SplashScreen />;
    }
  };
  
  return (
    <>
      <ScreenSwitcher 
        onScreenChange={(screen) => setCurrentScreen(screen as Screen)}
        currentScreen={currentScreen}
      />
      <MobileScreen statusBar={currentScreen !== 'splash'}>
        {renderScreen()}
      </MobileScreen>
    </>
  );
}