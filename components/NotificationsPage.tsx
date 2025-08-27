'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  ArrowRight, 
  Bell, 
  MessageCircle, 
  Calendar, 
  User, 
  Settings,
  CheckCircle,
  AlertCircle,
  Info,
  Gift
} from 'lucide-react';

interface NotificationsPageProps {
  onBack: () => void;
}

interface Notification {
  id: string;
  type: 'message' | 'appointment' | 'system' | 'promotion';
  title: string;
  description: string;
  time: string;
  isRead: boolean;
  icon: any;
  color: string;
}

export default function NotificationsPage({ onBack }: NotificationsPageProps) {
  const notifications: Notification[] = [
    {
      id: '1',
      type: 'message',
      title: 'رسالة جديدة',
      description: 'لديك رسالة جديدة من أحمد محمد',
      time: 'منذ 5 دقائق',
      isRead: false,
      icon: MessageCircle,
      color: 'text-blue-600'
    },
    {
      id: '2',
      type: 'appointment',
      title: 'تذكير بموعد',
      description: 'لديك موعد غداً في الساعة 2:00 مساءً',
      time: 'منذ ساعة',
      isRead: false,
      icon: Calendar,
      color: 'text-green-600'
    },
    {
      id: '3',
      type: 'system',
      title: 'تحديث التطبيق',
      description: 'تم تحديث التطبيق إلى الإصدار الجديد بنجاح',
      time: 'منذ 3 ساعات',
      isRead: true,
      icon: CheckCircle,
      color: 'text-green-500'
    },
    {
      id: '4',
      type: 'promotion',
      title: 'عرض خاص',
      description: 'احصل على خصم 20% على جميع الخدمات',
      time: 'منذ 5 ساعات',
      isRead: true,
      icon: Gift,
      color: 'text-purple-600'
    },
    {
      id: '5',
      type: 'system',
      title: 'تحديث الأمان',
      description: 'تم تحديث إعدادات الأمان الخاصة بك',
      time: 'أمس',
      isRead: true,
      icon: AlertCircle,
      color: 'text-orange-600'
    },
    {
      id: '6',
      type: 'message',
      title: 'رسالة من الدعم الفني',
      description: 'شكراً لتواصلك معنا، تم حل مشكلتك',
      time: 'أمس',
      isRead: true,
      icon: Info,
      color: 'text-indigo-600'
    }
  ];

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3 space-x-reverse">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowRight className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-xl font-bold text-gray-900">الإشعارات</h1>
              {unreadCount > 0 && (
                <p className="text-sm text-gray-500">
                  {unreadCount} إشعار غير مقروء
                </p>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-2 space-x-reverse">
            <Button variant="ghost" size="sm">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="p-4">
        {/* Summary Card */}
        <Card className="mb-6 bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3 space-x-reverse">
              <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center">
                <Bell className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">
                  مركز الإشعارات
                </h3>
                <p className="text-sm text-gray-600">
                  ابق على اطلاع بآخر التحديثات والرسائل
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.map((notification) => {
            const IconComponent = notification.icon;
            return (
              <Card 
                key={notification.id} 
                className={`transition-all hover:shadow-md ${
                  !notification.isRead ? 'bg-blue-50 border-blue-200' : 'bg-white'
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3 space-x-reverse">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      !notification.isRead ? 'bg-blue-100' : 'bg-gray-100'
                    }`}>
                      <IconComponent className={`w-5 h-5 ${notification.color}`} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className={`font-medium ${
                          !notification.isRead ? 'text-gray-900' : 'text-gray-700'
                        }`}>
                          {notification.title}
                        </h4>
                        {!notification.isRead && (
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        )}
                      </div>
                      
                      <p className={`text-sm mb-2 ${
                        !notification.isRead ? 'text-gray-700' : 'text-gray-500'
                      }`}>
                        {notification.description}
                      </p>
                      
                      <p className="text-xs text-gray-400">
                        {notification.time}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Empty State (if no notifications) */}
        {notifications.length === 0 && (
          <div className="text-center py-12">
            <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              لا توجد إشعارات
            </h3>
            <p className="text-gray-500">
              ستظهر الإشعارات الجديدة هنا عند وصولها
            </p>
          </div>
        )}
      </main>
    </div>
  );
}