'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, User, Mail, Phone, MapPin, Calendar, Camera, Save, Edit } from 'lucide-react';

interface ProfilePageProps {
  onBack: () => void;
}

export default function ProfilePage({ onBack }: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'د. أحمد محمد علي',
    email: 'dr.ahmed@vertex.com',
    phone: '07901234567',
    specialization: 'طب الأسنان التجميلي',
    experience: '15 سنة',
    location: 'بغداد، العراق',
    bio: 'طبيب أسنان متخصص في التجميل والتركيبات الثابتة مع خبرة واسعة في استخدام أحدث التقنيات',
    clinicName: 'عيادة الابتسامة المشرقة',
    clinicAddress: 'شارع الكندي، منطقة الكرادة، بغداد',
    workingHours: '9:00 ص - 6:00 م',
    workingDays: 'السبت - الخميس'
  });

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to backend
    alert('تم حفظ البيانات بنجاح');
  };

  const handleImageUpload = () => {
    // Simulate image upload
    alert('سيتم إضافة رفع الصور قريباً');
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
              <h1 className="text-xl font-bold text-gray-900">الملف الشخصي</h1>
              <p className="text-sm text-gray-500">إدارة بياناتك الشخصية</p>
            </div>
          </div>
          
          <Button 
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className={isEditing ? "bg-green-600 hover:bg-green-700" : ""}
          >
            {isEditing ? (
              <>
                <Save className="w-4 h-4 ml-2" />
                حفظ
              </>
            ) : (
              <>
                <Edit className="w-4 h-4 ml-2" />
                تعديل
              </>
            )}
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="p-4">
        {/* Profile Picture */}
        <Card className="mb-6">
          <CardContent className="p-6 text-center">
            <div className="relative inline-block">
              <div className="w-32 h-32 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-16 h-16 text-indigo-600" />
              </div>
              {isEditing && (
                <Button
                  size="sm"
                  className="absolute bottom-0 right-0 rounded-full w-10 h-10 p-0"
                  onClick={handleImageUpload}
                >
                  <Camera className="w-4 h-4" />
                </Button>
              )}
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{profileData.name}</h2>
            <p className="text-gray-600">{profileData.specialization}</p>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>المعلومات الشخصية</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>الاسم الكامل</Label>
                <Input
                  value={profileData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  disabled={!isEditing}
                  className="text-right"
                />
              </div>
              
              <div className="space-y-2">
                <Label>التخصص</Label>
                <Input
                  value={profileData.specialization}
                  onChange={(e) => handleInputChange('specialization', e.target.value)}
                  disabled={!isEditing}
                  className="text-right"
                />
              </div>
              
              <div className="space-y-2">
                <Label>البريد الإلكتروني</Label>
                <Input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  disabled={!isEditing}
                  className="text-right"
                />
              </div>
              
              <div className="space-y-2">
                <Label>رقم الهاتف</Label>
                <Input
                  value={profileData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  disabled={!isEditing}
                  className="text-right"
                />
              </div>
              
              <div className="space-y-2">
                <Label>سنوات الخبرة</Label>
                <Input
                  value={profileData.experience}
                  onChange={(e) => handleInputChange('experience', e.target.value)}
                  disabled={!isEditing}
                  className="text-right"
                />
              </div>
              
              <div className="space-y-2">
                <Label>الموقع</Label>
                <Input
                  value={profileData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  disabled={!isEditing}
                  className="text-right"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>نبذة شخصية</Label>
              <Textarea
                value={profileData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                disabled={!isEditing}
                className="text-right"
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Clinic Information */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>معلومات العيادة</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>اسم العيادة</Label>
              <Input
                value={profileData.clinicName}
                onChange={(e) => handleInputChange('clinicName', e.target.value)}
                disabled={!isEditing}
                className="text-right"
              />
            </div>
            
            <div className="space-y-2">
              <Label>عنوان العيادة</Label>
              <Input
                value={profileData.clinicAddress}
                onChange={(e) => handleInputChange('clinicAddress', e.target.value)}
                disabled={!isEditing}
                className="text-right"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>ساعات العمل</Label>
                <Input
                  value={profileData.workingHours}
                  onChange={(e) => handleInputChange('workingHours', e.target.value)}
                  disabled={!isEditing}
                  className="text-right"
                />
              </div>
              
              <div className="space-y-2">
                <Label>أيام العمل</Label>
                <Input
                  value={profileData.workingDays}
                  onChange={(e) => handleInputChange('workingDays', e.target.value)}
                  disabled={!isEditing}
                  className="text-right"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>الإحصائيات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-600">156</div>
                <div className="text-sm text-gray-600">إجمالي الطلبات</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">142</div>
                <div className="text-sm text-gray-600">طلبات مكتملة</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">89</div>
                <div className="text-sm text-gray-600">المرضى</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">4.8</div>
                <div className="text-sm text-gray-600">التقييم</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}