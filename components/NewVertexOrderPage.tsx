'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, Calendar, User, FileText } from 'lucide-react';

interface NewVertexOrderPageProps {
  onBack: () => void;
  onNext: (formData: any) => void;
  userRole?: 'doctor' | 'employee';
}

export default function NewVertexOrderPage({ onBack, onNext, userRole }: NewVertexOrderPageProps) {
  const [formData, setFormData] = useState({
    patientName: '',
    gender: '',
    age: '',
    attachedFile: null as File | null,
    visaMaster: '',
    visaClassical: '',
    isDigitalFile: false,
    sendDSD: false,
    selectedDoctor: ''
  });

  // Mock doctors data for employee role
  const doctors = [
    { id: 'D001', name: 'د. أحمد محمد علي' },
    { id: 'D002', name: 'د. فاطمة أحمد' },
    { id: 'D003', name: 'د. محمد سالم' },
    { id: 'D004', name: 'د. سارة خالد' },
    { id: 'D005', name: 'د. عبدالله أحمد' }
  ];

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileInputChange = (field: string, value: File | null) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = () => {
    // Basic validation
    if (!formData.patientName) {
      alert('يرجى ملء الحقول المطلوبة');
      return;
    }
    onNext(formData);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    handleFileInputChange('attachedFile', file);
  };

  const handleVisaChange = (type: 'master' | 'classical', value: string) => {
    if (type === 'master') {
      setFormData(prev => ({
        ...prev,
        visaMaster: value,
        visaClassical: '' // Clear classical when master is selected
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        visaClassical: value,
        visaMaster: '' // Clear master when classical is selected
      }));
    }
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
              <h1 className="text-xl font-bold text-gray-900">إنشاء طلب جديد</h1>
              <p className="text-sm text-gray-500">الخطوة 1 من 3</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="p-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 space-x-reverse text-red-500">
              <FileText className="w-5 h-5" />
              <span>إنشاء طلب جديد</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Doctor Selection (Employee Only) */}
            {userRole === 'employee' && (
              <div className="space-y-2">
                <Label className="text-right">اختيار الطبيب</Label>
                <Select value={formData.selectedDoctor} onValueChange={(value) => handleInputChange('selectedDoctor', value)}>
                  <SelectTrigger className="text-right">
                    <SelectValue placeholder="اختر الطبيب" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.map(doctor => (
                      <SelectItem key={doctor.id} value={doctor.id}>
                        {doctor.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Patient Name */}
            <div className="space-y-2">
              <Label htmlFor="patientName" className="text-right">اسم المريض</Label>
              <Input
                id="patientName"
                placeholder="أدخل اسم المريض"
                value={formData.patientName}
                onChange={(e) => handleInputChange('patientName', e.target.value)}
                className="text-right"
              />
            </div>

            {/* Gender */}
            <div className="space-y-2">
              <Label className="text-right">الجنس</Label>
              <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                <SelectTrigger className="text-right">
                  <SelectValue placeholder="اختر الجنس" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">ذكر</SelectItem>
                  <SelectItem value="female">أنثى</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Age */}
            <div className="space-y-2">
              <Label htmlFor="age" className="text-right">العمر</Label>
              <Input
                id="age"
                placeholder="العمر"
                value={formData.age}
                onChange={(e) => handleInputChange('age', e.target.value)}
                className="text-right"
              />
            </div>

            {/* Attached File */}
            <div className="space-y-2">
              <Label htmlFor="attachedFile" className="text-right">إرفاق ملف</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                <input
                  id="attachedFile"
                  type="file"
                  onChange={handleFileChange}
                  className="w-full text-right"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                />
                {formData.attachedFile && (
                  <p className="text-sm text-gray-600 mt-2 text-right">
                    الملف المحدد: {formData.attachedFile.name}
                  </p>
                )}
              </div>
            </div>

            {/* Visa 3D Master */}
            <div className="space-y-2">
              <Label className="text-right">Visa 3D Master</Label>
              <Select value={formData.visaMaster} onValueChange={(value) => handleVisaChange('master', value)}>
                <SelectTrigger className="text-right">
                  <SelectValue placeholder="اختر الخيار" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0m1">0m1</SelectItem>
                  <SelectItem value="0m2">0m2</SelectItem>
                  <SelectItem value="0m3">0m3</SelectItem>
                  <SelectItem value="1m1">1m1</SelectItem>
                  <SelectItem value="1m2">1m2</SelectItem>
                  <SelectItem value="1m3">1m3</SelectItem>
                  <SelectItem value="2l1.5">2l1.5</SelectItem>
                  <SelectItem value="2l2.5">2l2.5</SelectItem>
                  <SelectItem value="2m1">2m1</SelectItem>
                  <SelectItem value="2m2">2m2</SelectItem>
                  <SelectItem value="2m3">2m3</SelectItem>
                  <SelectItem value="2r1.5">2r1.5</SelectItem>
                  <SelectItem value="2r2.5">2r2.5</SelectItem>
                  <SelectItem value="3l1.5">3l1.5</SelectItem>
                  <SelectItem value="3l2.5">3l2.5</SelectItem>
                  <SelectItem value="3m1">3m1</SelectItem>
                  <SelectItem value="3m2">3m2</SelectItem>
                  <SelectItem value="3m3">3m3</SelectItem>
                  <SelectItem value="3r1.5">3r1.5</SelectItem>
                  <SelectItem value="3r2.5">3r2.5</SelectItem>
                  <SelectItem value="4l1.5">4l1.5</SelectItem>
                  <SelectItem value="4l2.5">4l2.5</SelectItem>
                  <SelectItem value="4m1">4m1</SelectItem>
                  <SelectItem value="4m2">4m2</SelectItem>
                  <SelectItem value="4m3">4m3</SelectItem>
                  <SelectItem value="4r1.5">4r1.5</SelectItem>
                  <SelectItem value="4r2.5">4r2.5</SelectItem>
                  <SelectItem value="5m1">5m1</SelectItem>
                  <SelectItem value="5m2">5m2</SelectItem>
                  <SelectItem value="5m3">5m3</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Visa Classical */}
            <div className="space-y-2">
              <Label className="text-right">Visa Classical</Label>
              <Select value={formData.visaClassical} onValueChange={(value) => handleVisaChange('classical', value)}>
                <SelectTrigger className="text-right">
                  <SelectValue placeholder="اختر الخيار" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A1">A1</SelectItem>
                  <SelectItem value="A2">A2</SelectItem>
                  <SelectItem value="A3">A3</SelectItem>
                  <SelectItem value="A3.5">A3.5</SelectItem>
                  <SelectItem value="A4">A4</SelectItem>
                  <SelectItem value="B1">B1</SelectItem>
                  <SelectItem value="B2">B2</SelectItem>
                  <SelectItem value="B3">B3</SelectItem>
                  <SelectItem value="B4">B4</SelectItem>
                  <SelectItem value="C1">C1</SelectItem>
                  <SelectItem value="C2">C2</SelectItem>
                  <SelectItem value="C3">C3</SelectItem>
                  <SelectItem value="C4">C4</SelectItem>
                  <SelectItem value="D2">D2</SelectItem>
                  <SelectItem value="D3">D3</SelectItem>
                  <SelectItem value="D4">D4</SelectItem>
                  <SelectItem value="Bl0">Bl0</SelectItem>
                  <SelectItem value="Bl1">Bl1</SelectItem>
                  <SelectItem value="Bl2">Bl2</SelectItem>
                  <SelectItem value="Bl3">Bl3</SelectItem>
                  <SelectItem value="Bl4">Bl4</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Digital File Check */}
            <div className="space-y-2">
              <Label className="flex items-center space-x-2 space-x-reverse">
                <input
                  type="checkbox"
                  checked={formData.isDigitalFile}
                  onChange={(e) => handleInputChange('isDigitalFile', e.target.checked)}
                />
                <span>هل الملف ديجيتال؟</span>
              </Label>
            </div>

            {/* Send DSD */}
            <div className="space-y-2">
              <Label className="flex items-center space-x-2 space-x-reverse">
                <input
                  type="checkbox"
                  checked={formData.sendDSD}
                  onChange={(e) => handleInputChange('sendDSD', e.target.checked)}
                />
                <span>ارسال DSD</span>
              </Label>
            </div>

            {/* Next Button */}
            <Button 
              onClick={handleNext}
              className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
            >
              التالي
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}