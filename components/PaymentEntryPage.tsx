'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowRight, CreditCard, User, Calendar, DollarSign } from 'lucide-react';

interface PaymentEntryPageProps {
  onBack: () => void;
}

interface Doctor {
  id: string;
  name: string;
  balance: number;
}

export default function PaymentEntryPage({ onBack }: PaymentEntryPageProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    doctorId: '',
    amount: ''
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [selectedDoctorBalance, setSelectedDoctorBalance] = useState<number | null>(null);

  // Mock doctors data with balances
  const doctors: Doctor[] = [
    { id: 'D001', name: 'د. أحمد محمد علي', balance: 2500 },
    { id: 'D002', name: 'د. فاطمة أحمد', balance: 1800 },
    { id: 'D003', name: 'د. محمد سالم', balance: 3200 },
    { id: 'D004', name: 'د. سارة خالد', balance: 950 },
    { id: 'D005', name: 'د. عبدالله أحمد', balance: 4100 }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    if (field === 'doctorId') {
      const doctor = doctors.find(d => d.id === value);
      setSelectedDoctorBalance(doctor ? doctor.balance : null);
    }
  };

  const handleSubmit = () => {
    if (!formData.date || !formData.doctorId || !formData.amount) {
      alert('يرجى ملء جميع الحقول المطلوبة');
      return;
    }

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      alert('يرجى إدخال مبلغ صحيح');
      return;
    }

    if (selectedDoctorBalance !== null && amount > selectedDoctorBalance) {
      alert('المبلغ المدخل أكبر من الرصيد المتاح');
      return;
    }

    // Generate payment ID
    const paymentId = `PAY-${Date.now().toString().slice(-6)}`;
    const doctorName = doctors.find(d => d.id === formData.doctorId)?.name || '';

    alert(`تم إنشاء قيد الدفع بنجاح!\nرقم القيد: ${paymentId}\nالطبيب: ${doctorName}\nالمبلغ: ${amount} د.ع`);
    
    // Reset form
    setFormData({
      date: new Date().toISOString().split('T')[0],
      doctorId: '',
      amount: ''
    });
    setSelectedDoctorBalance(null);
    onBack();
  };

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
              <h1 className="text-xl font-bold text-gray-900">إنشاء قيد دفع جديد</h1>
              <p className="text-sm text-gray-500">إدخال بيانات الدفع</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="p-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 space-x-reverse">
              <CreditCard className="w-5 h-5 text-indigo-600" />
              <span>بيانات قيد الدفع</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Date */}
            <div className="space-y-2">
              <Label className="text-right flex items-center space-x-2 space-x-reverse">
                <Calendar className="w-4 h-4" />
                <span>التاريخ</span>
              </Label>
              <Input
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
                className="text-right"
              />
            </div>

            {/* Doctor Selection */}
            <div className="space-y-2">
              <Label className="text-right flex items-center space-x-2 space-x-reverse">
                <User className="w-4 h-4" />
                <span>اسم الطبيب</span>
              </Label>
              <Select 
                value={formData.doctorId} 
                onValueChange={(value) => handleInputChange('doctorId', value)}
              >
                <SelectTrigger className="text-right">
                  <SelectValue placeholder="اختر الطبيب" />
                </SelectTrigger>
                <SelectContent>
                  {doctors.map(doctor => (
                    <SelectItem key={doctor.id} value={doctor.id}>
                      <div className="flex items-center justify-between w-full">
                        <span>{doctor.name}</span>
                        <span className="text-sm text-gray-500 mr-4">
                          رصيد: {doctor.balance} د.ع
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Doctor Balance Display */}
            {selectedDoctorBalance !== null && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <DollarSign className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-blue-800">
                    الرصيد المتاح: {selectedDoctorBalance.toLocaleString()} د.ع
                  </span>
                </div>
              </div>
            )}

            {/* Amount */}
            <div className="space-y-2">
              <Label className="text-right flex items-center space-x-2 space-x-reverse">
                <DollarSign className="w-4 h-4" />
                <span>المبلغ</span>
              </Label>
              <Input
                type="number"
                placeholder="أدخل المبلغ"
                value={formData.amount}
                onChange={(e) => handleInputChange('amount', e.target.value)}
                className="text-right"
                min="0"
                step="0.01"
              />
              {selectedDoctorBalance !== null && formData.amount && (
                <div className="text-sm text-gray-600">
                  الرصيد المتبقي: {(selectedDoctorBalance - parseFloat(formData.amount || '0')).toLocaleString()} د.ع
                </div>
              )}
            </div>

            {/* Submit Button */}
            <Button 
              onClick={handleSubmit}
              className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
            >
              <CreditCard className="w-5 h-5 ml-2" />
              إنشاء قيد الدفع
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}