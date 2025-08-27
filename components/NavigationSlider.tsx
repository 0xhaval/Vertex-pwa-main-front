'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { 
  X, 
  User, 
  Settings, 
  HelpCircle, 
  Shield, 
  Bell,
  LogOut,
  ChevronLeft,
  Home,
  Search,
  Calendar,
  MessageCircle
} from 'lucide-react';

interface NavigationSliderProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

export default function NavigationSlider({ isOpen, onClose, onLogout }: NavigationSliderProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleLogout = () => {
    if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
      onLogout();
    }
  };

  const menuItems = [
    { icon: Home, label: 'الرئيسية', color: 'text-indigo-600' },
    { icon: Search, label: 'البحث', color: 'text-blue-600' },
    { icon: Calendar, label: 'المواعيد', color: 'text-green-600' },
    { icon: MessageCircle, label: 'الرسائل', color: 'text-purple-600' },
    { icon: Bell, label: 'الإشعارات', color: 'text-orange-600' },
    { icon: User, label: 'الملف الشخصي', color: 'text-gray-600' },
    { icon: Settings, label: 'الإعدادات', color: 'text-gray-600' },
    { icon: Shield, label: 'الخصوصية', color: 'text-red-600' },
    { icon: HelpCircle, label: 'المساعدة', color: 'text-yellow-600' },
  ];

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      
      {/* Slider */}
      <div 
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">القائمة الرئيسية</h2>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onClose}
              className="text-white hover:bg-white/20"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold">المستخدم</p>
              <p className="text-sm text-indigo-100">user@example.com</p>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="flex-1 py-4">
          {menuItems.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <Button
                key={index}
                variant="ghost"
                className="w-full justify-start px-6 py-4 h-auto hover:bg-gray-50"
                onClick={() => {
                  // Handle navigation here
                  onClose();
                }}
              >
                <IconComponent className={`w-5 h-5 ml-3 ${item.color}`} />
                <span className="text-gray-700">{item.label}</span>
                <ChevronLeft className="w-4 h-4 mr-auto text-gray-400" />
              </Button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="border-t p-4">
          <Button
            variant="ghost"
            className="w-full justify-start px-2 py-3 text-red-600 hover:bg-red-50"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5 ml-3" />
            تسجيل الخروج
          </Button>
        </div>
      </div>
    </>
  );
}