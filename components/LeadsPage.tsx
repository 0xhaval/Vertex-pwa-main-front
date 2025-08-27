'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, Search, Plus, MapPin, Phone, User, Calendar, Star } from 'lucide-react';
import FollowUpFormModal from './FollowUpFormModal';

interface Lead {
  id: string;
  doctorName: string;
  address: string;
  phone: string;
  nearestPoint: string;
  governorate: string;
  doctorClassification: string;
  latitude?: number;
  longitude?: number;
  createdAt: string;
  followUps: FollowUp[];
}

interface FollowUp {
  id: string;
  doctorName: string;
  rating: number;
  status: string;
  date: string;
}

interface LeadsPageProps {
  onBack: () => void;
}

export default function LeadsPage({ onBack }: LeadsPageProps) {
  const [currentView, setCurrentView] = useState<'list' | 'add' | 'details'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [showFollowUpForm, setShowFollowUpForm] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([
    {
      id: 'L001',
      doctorName: 'د. أحمد محمد علي',
      address: 'شارع الكندي، منطقة الكرادة، بغداد',
      phone: '07901234567',
      nearestPoint: 'مستشفى الكندي',
      governorate: 'بغداد',
      doctorClassification: 'طبيب أسنان',
      latitude: 33.3152,
      longitude: 44.3661,
      createdAt: '2024-01-15',
      followUps: [
        {
          id: 'F001',
          doctorName: 'Ali Ahmed',
          rating: 4.5,
          status: 'Meeting status',
          date: 'Today'
        },
        {
          id: 'F002',
          doctorName: 'Ali Ahmed',
          rating: 4.5,
          status: 'Meeting status',
          date: 'Yesterday'
        },
        {
          id: 'F003',
          doctorName: 'Mustafa Mohammed',
          rating: 4.5,
          status: 'Meeting status',
          date: '1 Weeks ago'
        }
      ]
    },
    {
      id: 'L002',
      doctorName: 'د. فاطمة أحمد',
      address: 'شارع الرشيد، الباب الشرقي، بغداد',
      phone: '07801234567',
      nearestPoint: 'مجمع الرشيد الطبي',
      governorate: 'بغداد',
      doctorClassification: 'طبيب عام',
      latitude: 33.3406,
      longitude: 44.4009,
      createdAt: '2024-01-14',
      followUps: []
    }
  ]);

  const [formData, setFormData] = useState({
    doctorName: '',
    address: '',
    phone: '',
    nearestPoint: '',
    governorate: '',
    doctorClassification: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          console.log('Location:', position.coords.latitude, position.coords.longitude);
          alert(`تم الحصول على الموقع: ${position.coords.latitude}, ${position.coords.longitude}`);
        },
        (error) => {
          alert('لا يمكن الحصول على الموقع الحالي');
        }
      );
    } else {
      alert('المتصفح لا يدعم تحديد الموقع');
    }
  };

  const handleSubmit = () => {
    if (!formData.doctorName || !formData.address || !formData.phone) {
      alert('يرجى ملء الحقول المطلوبة');
      return;
    }

    // Get current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLead: Lead = {
            id: `L${String(leads.length + 1).padStart(3, '0')}`,
            ...formData,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            createdAt: new Date().toISOString().split('T')[0],
            followUps: []
          };

          setLeads(prev => [...prev, newLead]);
          setFormData({
            doctorName: '',
            address: '',
            phone: '',
            nearestPoint: '',
            governorate: '',
            doctorClassification: ''
          });
          setCurrentView('list');
          alert('تم إضافة العميل المحتمل بنجاح');
        },
        (error) => {
          // Add without location if permission denied
          const newLead: Lead = {
            id: `L${String(leads.length + 1).padStart(3, '0')}`,
            ...formData,
            createdAt: new Date().toISOString().split('T')[0],
            followUps: []
          };

          setLeads(prev => [...prev, newLead]);
          setFormData({
            doctorName: '',
            address: '',
            phone: '',
            nearestPoint: '',
            governorate: '',
            doctorClassification: ''
          });
          setCurrentView('list');
          alert('تم إضافة العميل المحتمل بنجاح (بدون موقع)');
        }
      );
    }
  };

  const handleLeadClick = (lead: Lead) => {
    setSelectedLead(lead);
    setCurrentView('details');
  };

  const handleAddFollowUp = () => {
    setShowFollowUpForm(true);
  };

  const handleFollowUpSubmit = (followUpData: any) => {
    if (selectedLead) {
      const newFollowUp = {
        id: `F${Date.now()}`,
        doctorName: selectedLead.doctorName,
        rating: 4.5,
        status: followUpData.meetingStatus,
        date: followUpData.date === new Date().toISOString().split('T')[0] ? 'Today' : followUpData.date
      };
      
      setLeads(prev => prev.map(lead => 
        lead.id === selectedLead.id 
          ? { ...lead, followUps: [...lead.followUps, newFollowUp] }
          : lead
      ));
      
      setSelectedLead(prev => prev ? { ...prev, followUps: [...prev.followUps, newFollowUp] } : null);
    }
    
    alert('تم حفظ المتابعة بنجاح');
  };

  const filteredLeads = leads.filter(lead =>
    lead.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    lead.phone.includes(searchQuery) ||
    lead.governorate.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-orange-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  // Add New Lead Form
  if (currentView === 'add') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b sticky top-0 z-10">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-3 space-x-reverse">
              <Button variant="ghost" size="sm" onClick={() => setCurrentView('list')}>
                <ArrowRight className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">إضافة عميل محتمل جديد</h1>
                <p className="text-sm text-gray-500">إدخال بيانات العميل</p>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4">
          <Card>
            <CardContent className="p-6 space-y-6">
              {/* Doctor Name */}
              <div className="space-y-2">
                <Label className="text-right text-red-500">اسم الطبيب الثلاثي *</Label>
                <Input
                  placeholder="أدخل اسم الطبيب الثلاثي"
                  value={formData.doctorName}
                  onChange={(e) => handleInputChange('doctorName', e.target.value)}
                  className="text-right border-red-300"
                />
              </div>

              {/* Address */}
              <div className="space-y-2">
                <Label className="text-right text-red-500">العنوان *</Label>
                <Input
                  placeholder="أدخل العنوان"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className="text-right border-red-300"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label className="text-right">رقم الهاتف</Label>
                <Input
                  placeholder="أدخل رقم الهاتف"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="text-right"
                />
              </div>

              {/* Nearest Point */}
              <div className="space-y-2">
                <Label className="text-right text-red-500">أقرب نقطة دالة *</Label>
                <Input
                  placeholder="أدخل أقرب نقطة دالة"
                  value={formData.nearestPoint}
                  onChange={(e) => handleInputChange('nearestPoint', e.target.value)}
                  className="text-right border-red-300"
                />
              </div>

              {/* Governorate */}
              <div className="space-y-2">
                <Label className="text-right">المحافظة</Label>
                <Select value={formData.governorate} onValueChange={(value) => handleInputChange('governorate', value)}>
                  <SelectTrigger className="text-right">
                    <SelectValue placeholder="اختر المحافظة" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="بغداد">بغداد</SelectItem>
                    <SelectItem value="البصرة">البصرة</SelectItem>
                    <SelectItem value="نينوى">نينوى</SelectItem>
                    <SelectItem value="أربيل">أربيل</SelectItem>
                    <SelectItem value="النجف">النجف</SelectItem>
                    <SelectItem value="كربلاء">كربلاء</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Doctor Classification */}
              <div className="space-y-2">
                <Label className="text-right text-red-500">تصنيف الطبيب *</Label>
                <Input
                  placeholder="أدخل تصنيف الطبيب"
                  value={formData.doctorClassification}
                  onChange={(e) => handleInputChange('doctorClassification', e.target.value)}
                  className="text-right border-red-300"
                />
              </div>

              {/* Location Button */}
              <Button 
                onClick={getCurrentLocation}
                variant="outline" 
                className="w-full"
              >
                <MapPin className="w-4 h-4 ml-2" />
                الحصول على الموقع الحالي
              </Button>

              {/* Submit Button */}
              <Button 
                onClick={handleSubmit}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
              >
                حفظ العميل المحتمل
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  // Lead Details View
  if (currentView === 'details' && selectedLead) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b sticky top-0 z-10">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-3 space-x-reverse">
              <Button variant="ghost" size="sm" onClick={() => setCurrentView('list')}>
                <ArrowRight className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">تفاصيل العميل المحتمل</h1>
                <p className="text-sm text-gray-500">{selectedLead.id}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4">
          {/* Lead Details */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>معلومات العميل</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3 space-x-reverse">
                <User className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-semibold">اسم الطبيب</p>
                  <p className="text-gray-600">{selectedLead.doctorName}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 space-x-reverse">
                <MapPin className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-semibold">العنوان</p>
                  <p className="text-gray-600">{selectedLead.address}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 space-x-reverse">
                <Phone className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="font-semibold">رقم الهاتف</p>
                  <p className="text-gray-600">{selectedLead.phone}</p>
                </div>
              </div>

              <div>
                <p className="font-semibold">المحافظة</p>
                <p className="text-gray-600">{selectedLead.governorate}</p>
              </div>

              <div>
                <p className="font-semibold">تصنيف الطبيب</p>
                <p className="text-gray-600">{selectedLead.doctorClassification}</p>
              </div>
            </CardContent>
          </Card>

          {/* Follow Up Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center space-x-2 space-x-reverse">
                  <span>Follow Up ({selectedLead.followUps.length})</span>
                  <Star className="w-5 h-5 text-orange-400" />
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {selectedLead.followUps.map((followUp) => (
                  <div key={followUp.id} className="flex items-center space-x-3 space-x-reverse p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-gray-500" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-gray-900">{followUp.doctorName}</h4>
                        <span className="text-sm text-gray-500">{followUp.date}</span>
                      </div>
                      <div className="flex items-center space-x-1 space-x-reverse mb-1">
                        {renderStars(followUp.rating)}
                        <span className="text-sm text-gray-600 mr-2">{followUp.rating}</span>
                      </div>
                      <p className="text-sm text-gray-600">{followUp.status}</p>
                    </div>
                  </div>
                ))}

                {selectedLead.followUps.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    لا توجد متابعات حتى الآن
                  </div>
                )}

                <Button 
                  onClick={handleAddFollowUp}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Add Follow Up
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>

        {/* Follow Up Form Modal */}
        <FollowUpFormModal
          isOpen={showFollowUpForm}
          onClose={() => setShowFollowUpForm(false)}
          onSubmit={handleFollowUpSubmit}
          leadName={selectedLead?.doctorName || ''}
        />
      </div>
    );
  }

  // Leads List View
  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b sticky top-0 z-10">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-3 space-x-reverse">
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowRight className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">إدارة العملاء المحتملين</h1>
                <p className="text-sm text-gray-500">{filteredLeads.length} عميل محتمل</p>
              </div>
            </div>
            
            <Button 
              onClick={() => setCurrentView('add')}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              <Plus className="w-4 h-4 ml-2" />
              إضافة عميل محتمل
            </Button>
          </div>
        </header>

        <main className="p-4">
          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="البحث في العملاء المحتملين..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10 text-right"
              />
            </div>
          </div>

          {/* Leads List */}
          <div className="space-y-4">
            {filteredLeads.map(lead => (
              <Card 
                key={lead.id} 
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleLeadClick(lead)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 space-x-reverse mb-2">
                        <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{lead.doctorName}</h3>
                          <p className="text-sm text-gray-500">رقم العميل: {lead.id}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-left">
                      <p className="text-sm text-gray-500">
                        {new Date(lead.createdAt).toLocaleDateString('en-GB')}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Phone className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-700">{lead.phone}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-700">{lead.governorate}</span>
                    </div>
                    
                    <div className="col-span-2">
                      <span className="text-gray-700">{lead.doctorClassification}</span>
                    </div>
                  </div>

                  {lead.followUps.length > 0 && (
                    <div className="mt-3 pt-3 border-t">
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        <span className="text-sm text-blue-600">
                          {lead.followUps.length} متابعة
                        </span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredLeads.length === 0 && (
            <div className="text-center py-12">
              <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                لا توجد عملاء محتملين
              </h3>
              <p className="text-gray-500">
                {searchQuery ? 'لم نجد عملاء يطابقون بحثك' : 'ابدأ بإضافة عميل محتمل جديد'}
              </p>
            </div>
          )}
        </main>
      </div>
      
      {/* Follow Up Form Modal */}
      <FollowUpFormModal
        isOpen={showFollowUpForm}
        onClose={() => setShowFollowUpForm(false)}
        onSubmit={handleFollowUpSubmit}
        leadName={selectedLead?.doctorName || ''}
      />
    </>
  );
}