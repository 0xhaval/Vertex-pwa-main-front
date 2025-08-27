'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Download, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export default function PWAInstallButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallButton, setShowInstallButton] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showFloating, setShowFloating] = useState(true);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  useEffect(() => {
    // Check if app is already installed
    if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
      return;
    }

    // Check if running as PWA
    if (window.navigator && 'standalone' in window.navigator && (window.navigator as any).standalone) {
      setIsInstalled(true);
      return;
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowInstallButton(true);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setShowInstallButton(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      // Hide button if no install prompt is available
      setShowFloating(false);
      return;
    }

    try {
      await deferredPrompt.prompt();
      const choiceResult = await deferredPrompt.userChoice;
      
      if (choiceResult.outcome === 'accepted') {
        setShowInstallButton(false);
        setDeferredPrompt(null);
        setShowFloating(false);
      }
    } catch (error) {
      console.error('خطأ أثناء تثبيت التطبيق:', error);
      // Hide button on error
      setShowFloating(false);
    }
  };

  const handleDismiss = () => {
    setShowFloating(false);
  };

  // Don't show if app is already installed or user dismissed
  if (isInstalled || !showFloating) {
    return null;
  }

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <div className="relative">
        {/* Floating Install Button */}
        <Button
          onClick={handleInstallClick}
          className="h-14 w-14 rounded-full bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-xl transition-all duration-300 group"
          size="icon"
        >
          <Download className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </Button>
        
        {/* Dismiss Button */}
        <Button
          onClick={handleDismiss}
          variant="secondary"
          size="sm"
          className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 bg-gray-600 hover:bg-gray-700 shadow-md"
        >
          <X className="w-3 h-3 text-white" />
        </Button>
        
        {/* Install Prompt Tooltip */}
        {showInstallButton && (
          <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap shadow-lg">
            تثبيت التطبيق
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
          </div>
        )}
      </div>
    </div>
  );
}