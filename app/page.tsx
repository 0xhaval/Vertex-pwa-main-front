'use client';

import { useEffect, useState } from 'react';
import SplashScreen from '@/components/SplashScreen';
import OnboardingScreen from '@/components/OnboardingScreen';
import LoginScreen from '@/components/LoginScreen';
import HomeScreen from '@/components/HomeScreen';
import { AuthProvider, useAuth } from '@/lib/auth-context';

function AppContent() {
  const { isAuthenticated, loading } = useAuth();
  const [currentScreen, setCurrentScreen] = useState<'splash' | 'onboarding' | 'login' | 'home'>('splash');

  useEffect(() => {
    // Check if user has completed onboarding
    const hasCompletedOnboarding = localStorage.getItem('hasCompletedOnboarding');
    
    if (loading) return;
    
    if (isAuthenticated) {
      setCurrentScreen('home');
    } else {
      // Show splash screen for 2 seconds
      const timer = setTimeout(() => {
        if (hasCompletedOnboarding) {
          setCurrentScreen('login');
        } else {
          setCurrentScreen('onboarding');
        }
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, loading]);

  const handleOnboardingComplete = () => {
    localStorage.setItem('hasCompletedOnboarding', 'true');
    setCurrentScreen('login');
  };

  const handleLoginSuccess = () => {
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setCurrentScreen('login');
  };

  return (
    <div className="min-h-screen bg-background">
      {currentScreen === 'splash' && <SplashScreen />}
      {currentScreen === 'onboarding' && (
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      )}
      {currentScreen === 'login' && (
        <LoginScreen onLoginSuccess={handleLoginSuccess} />
      )}
      {currentScreen === 'home' && (
        <HomeScreen onLogout={handleLogout} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}