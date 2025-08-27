'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight, Smartphone, Shield, Zap } from 'lucide-react';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const onboardingData = [
  {
    icon: Smartphone,
    title: 'مرحباً بك في Vertex',
    description: 'تطبيق متطور يوفر لك تجربة استثنائية ومميزة في عالم التكنولوجيا الحديثة'
  },
  {
    icon: Shield,
    title: 'أمان وحماية',
    description: 'نحن نضمن حماية بياناتك الشخصية بأعلى معايير الأمان والخصوصية المتاحة'
  },
  {
    icon: Zap,
    title: 'سرعة وكفاءة',
    description: 'استمتع بأداء سريع وموثوق يلبي جميع احتياجاتك اليومية بكل سهولة ويسر'
  }
];

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < onboardingData.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handleSlide = (direction: 'left' | 'right') => {
    if (direction === 'right' && currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else if (direction === 'left' && currentStep < onboardingData.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const current = onboardingData[currentStep];
  const IconComponent = current.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex flex-col">
      {/* Progress indicators */}
      <div className="flex justify-center pt-12 pb-8">
        <div className="flex space-x-2 space-x-reverse">
          {onboardingData.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentStep
                  ? 'bg-indigo-600 w-8'
                  : index < currentStep
                  ? 'bg-indigo-400'
                  : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div 
        className="flex-1 flex items-center justify-center px-8"
        onTouchStart={(e) => {
          const startX = e.touches[0].clientX;
          const handleTouchEnd = (endEvent: TouchEvent) => {
            const endX = endEvent.changedTouches[0].clientX;
            const diff = startX - endX;
            if (Math.abs(diff) > 50) {
              handleSlide(diff > 0 ? 'left' : 'right');
            }
            document.removeEventListener('touchend', handleTouchEnd);
          };
          document.addEventListener('touchend', handleTouchEnd);
        }}
      >
        <div className="text-center max-w-sm">
          <div className="mb-12">
            <div className="w-32 h-32 mx-auto bg-white rounded-3xl shadow-lg flex items-center justify-center mb-8">
              <IconComponent className="w-16 h-16 text-indigo-600" />
            </div>
            
            <h2 className="text-3xl font-bold text-gray-900 mb-6 leading-relaxed">
              {current.title}
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              {current.description}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="p-8">
        <Button
          onClick={handleNext}
          className="w-full h-14 text-lg font-semibold bg-indigo-600 hover:bg-indigo-700 rounded-2xl"
        >
          {currentStep === onboardingData.length - 1 ? 'ابدأ الآن' : 'التالي'}
          <ChevronRight className="w-5 h-5 mr-2" />
        </Button>
        
        {currentStep > 0 && (
          <Button
            variant="ghost"
            onClick={() => setCurrentStep(currentStep - 1)}
            className="w-full mt-4 text-gray-600"
          >
            السابق
          </Button>
        )}
      </div>
    </div>
  );
}