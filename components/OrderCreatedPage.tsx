'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, ArrowRight, FileText, Calendar, User } from 'lucide-react';

interface OrderCreatedPageProps {
  onBack: () => void;
  orderData: any;
}

export default function OrderCreatedPage({ onBack, orderData }: OrderCreatedPageProps) {
  const [orderId] = useState(`VTX-${Date.now().toString().slice(-6)}`);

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
              <h1 className="text-xl font-bold text-gray-900">تم إنشاء الطلب</h1>
              <p className="text-sm text-gray-500">طلب Vertex جديد</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="p-4">
        {/* Success Message */}
        <Card className="mb-6 bg-green-50 border-green-200">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-green-800 mb-2">
              تم إنشاء الطلب بنجاح!
            </h2>
            <p className="text-green-700 mb-4">
              رقم الطلب: <span className="font-bold">{orderId}</span>
            </p>
            <p className="text-gray-600">
              سيتم مراجعة طلبك وسنتواصل معك قريباً
            </p>
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 space-x-reverse">
              <FileText className="w-5 h-5 text-indigo-600" />
              <span>ملخص الطلب</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Patient Info */}
            <div className="flex items-center space-x-3 space-x-reverse">
              <User className="w-5 h-5 text-gray-500" />
              <div>
                <p className="font-semibold">اسم المريض</p>
                <p className="text-gray-600">{orderData?.patientName || 'غير محدد'}</p>
              </div>
            </div>

            {/* Order Date */}
            <div className="flex items-center space-x-3 space-x-reverse">
              <Calendar className="w-5 h-5 text-gray-500" />
              <div>
                <p className="font-semibold">تاريخ الطلب</p>
                <p className="text-gray-600">{new Date().toLocaleDateString('ar-SA')}</p>
              </div>
            </div>

            {/* Selected Teeth */}
            {orderData?.selectedTeeth && (
              <div>
                <p className="font-semibold mb-2">الأسنان المختارة:</p>
                <div className="flex flex-wrap gap-2">
                  {orderData.selectedTeeth.map((tooth: number) => (
                    <span
                      key={tooth}
                      className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm"
                    >
                      {tooth}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Visa Selection */}
            {(orderData?.visaMaster || orderData?.visaClassical) && (
              <div>
                <p className="font-semibold mb-2">نوع Visa:</p>
                <p className="text-gray-600">
                  {orderData.visaMaster ? `Visa 3D Master: ${orderData.visaMaster}` : 
                   orderData.visaClassical ? `Visa Classical: ${orderData.visaClassical}` : ''}
                </p>
              </div>
            )}

            {/* Additional Options */}
            <div className="space-y-2">
              {orderData?.isDigitalFile && (
                <div className="flex items-center space-x-2 space-x-reverse">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm">ملف ديجيتال</span>
                </div>
              )}
              {orderData?.sendDSD && (
                <div className="flex items-center space-x-2 space-x-reverse">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm">إرسال DSD</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card>
          <CardHeader>
            <CardTitle>الخطوات التالية</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start space-x-3 space-x-reverse">
              <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold text-indigo-600">1</span>
              </div>
              <div>
                <p className="font-semibold">مراجعة الطلب</p>
                <p className="text-sm text-gray-600">سيقوم فريقنا بمراجعة تفاصيل طلبك</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 space-x-reverse">
              <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold text-gray-600">2</span>
              </div>
              <div>
                <p className="font-semibold">التواصل معك</p>
                <p className="text-sm text-gray-600">سنتواصل معك لتأكيد التفاصيل</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3 space-x-reverse">
              <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs font-bold text-gray-600">3</span>
              </div>
              <div>
                <p className="font-semibold">بدء التنفيذ</p>
                <p className="text-sm text-gray-600">بدء العمل على طلبك</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Button */}
        <div className="mt-6">
          <Button 
            onClick={onBack}
            className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
          >
            العودة للرئيسية
          </Button>
        </div>
      </main>
    </div>
  );
}