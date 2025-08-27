'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { X, Calendar, FileText } from 'lucide-react';

interface FollowUpFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (followUpData: any) => void;
  leadName: string;
}

export default function FollowUpFormModal({ isOpen, onClose, onSubmit, leadName }: FollowUpFormModalProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    visitDescription: '',
    meetingStatus: '',
    natureOfCustomer: '',
    locationAccurate: '',
    requestAnotherVisit: '',
    dentistWantsContact: '',
    informationAccurate: '',
    zirconia: '',
    eMax: '',
    pfm: '',
    otherService: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    if (!formData.date || !formData.visitDescription || !formData.meetingStatus) {
      alert('يرجى ملء الحقول المطلوبة');
      return;
    }

    onSubmit(formData);
    
    // Reset form
    setFormData({
      date: new Date().toISOString().split('T')[0],
      visitDescription: '',
      meetingStatus: '',
      natureOfCustomer: '',
      locationAccurate: '',
      requestAnotherVisit: '',
      dentistWantsContact: '',
      informationAccurate: '',
      zirconia: '',
      eMax: '',
      pfm: '',
      otherService: ''
    });
    
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-lg">
            إضافة متابعة جديدة - {leadName}
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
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

          {/* Visit Description */}
          <div className="space-y-2">
            <Label className="text-right flex items-center space-x-2 space-x-reverse">
              <FileText className="w-4 h-4" />
              <span>وصف الزيارة</span>
            </Label>
            <Textarea
              placeholder="اكتب وصف الزيارة..."
              value={formData.visitDescription}
              onChange={(e) => handleInputChange('visitDescription', e.target.value)}
              className="text-right"
              rows={3}
            />
          </div>

          {/* Meeting Status */}
          <div className="space-y-2">
            <Label className="text-right">حالة الاجتماع</Label>
            <Select 
              value={formData.meetingStatus} 
              onValueChange={(value) => handleInputChange('meetingStatus', value)}
            >
              <SelectTrigger className="text-right">
                <SelectValue placeholder="اختر حالة الاجتماع" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="need_second_visit">Need Second Visit</SelectItem>
                <SelectItem value="fair">Fair</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Nature of Customer */}
          <div className="space-y-2">
            <Label className="text-right">طبيعة العميل</Label>
            <Select 
              value={formData.natureOfCustomer} 
              onValueChange={(value) => handleInputChange('natureOfCustomer', value)}
            >
              <SelectTrigger className="text-right">
                <SelectValue placeholder="اختر طبيعة العميل" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cost_effected">Cost Effected</SelectItem>
                <SelectItem value="quality_effected">Quality Effected</SelectItem>
                <SelectItem value="loyal_to_other_brand">Loyal to other brand</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Location Accurate */}
          <div className="space-y-2">
            <Label className="text-right">الموقع المقدم دقيق</Label>
            <Select 
              value={formData.locationAccurate} 
              onValueChange={(value) => handleInputChange('locationAccurate', value)}
            >
              <SelectTrigger className="text-right">
                <SelectValue placeholder="اختر الإجابة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Request Another Visit */}
          <div className="space-y-2">
            <Label className="text-right">طلب زيارة أخرى</Label>
            <Select 
              value={formData.requestAnotherVisit} 
              onValueChange={(value) => handleInputChange('requestAnotherVisit', value)}
            >
              <SelectTrigger className="text-right">
                <SelectValue placeholder="اختر الإجابة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Dentist Wants Contact */}
          <div className="space-y-2">
            <Label className="text-right">هل يريد طبيب الأسنان سماع أخبارنا</Label>
            <Select 
              value={formData.dentistWantsContact} 
              onValueChange={(value) => handleInputChange('dentistWantsContact', value)}
            >
              <SelectTrigger className="text-right">
                <SelectValue placeholder="اختر الإجابة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Information Accurate */}
          <div className="space-y-2">
            <Label className="text-right">المعلومات المقدمة دقيقة</Label>
            <Select 
              value={formData.informationAccurate} 
              onValueChange={(value) => handleInputChange('informationAccurate', value)}
            >
              <SelectTrigger className="text-right">
                <SelectValue placeholder="اختر الإجابة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="yes">Yes</SelectItem>
                <SelectItem value="no">No</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Service Ratings */}
          <div className="grid grid-cols-2 gap-4">
            {/* Zirconia */}
            <div className="space-y-2">
              <Label className="text-right">Zirconia</Label>
              <Select 
                value={formData.zirconia} 
                onValueChange={(value) => handleInputChange('zirconia', value)}
              >
                <SelectTrigger className="text-right">
                  <SelectValue placeholder="اختر التقييم" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="good">Good</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="fair">Fair</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* E Max */}
            <div className="space-y-2">
              <Label className="text-right">E Max</Label>
              <Select 
                value={formData.eMax} 
                onValueChange={(value) => handleInputChange('eMax', value)}
              >
                <SelectTrigger className="text-right">
                  <SelectValue placeholder="اختر التقييم" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="good">Good</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="fair">Fair</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* PFM */}
            <div className="space-y-2">
              <Label className="text-right">PFM</Label>
              <Select 
                value={formData.pfm} 
                onValueChange={(value) => handleInputChange('pfm', value)}
              >
                <SelectTrigger className="text-right">
                  <SelectValue placeholder="اختر التقييم" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="good">Good</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="fair">Fair</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Other Service */}
            <div className="space-y-2">
              <Label className="text-right">Other Service</Label>
              <Select 
                value={formData.otherService} 
                onValueChange={(value) => handleInputChange('otherService', value)}
              >
                <SelectTrigger className="text-right">
                  <SelectValue placeholder="اختر التقييم" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="good">Good</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="fair">Fair</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Submit Button */}
          <Button 
            onClick={handleSubmit}
            className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold"
          >
            حفظ المتابعة
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}