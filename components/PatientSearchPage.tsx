'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Search, User, Phone, Calendar, Plus, Filter } from 'lucide-react';

interface Patient {
  id: string;
  name: string;
  phone: string;
  age: number;
  gender: 'male' | 'female';
  lastVisit: string;
  totalOrders: number;
  status: 'active' | 'inactive';
}

interface PatientSearchPageProps {
  onBack: () => void;
}

export default function PatientSearchPage({ onBack }: PatientSearchPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Mock patients data
  const patients: Patient[] = [
    {
      id: 'P001',
      name: 'أحمد محمد علي',
      phone: '07901234567',
      age: 35,
      gender: 'male',
      lastVisit: '2024-01-15',
      totalOrders: 8,
      status: 'active'
    },
    {
      id: 'P002',
      name: 'فاطمة أحمد',
      phone: '07801234567',
      age: 28,
      gender: 'female',
      lastVisit: '2024-01-14',
      totalOrders: 5,
      status: 'active'
    },
    {
      id: 'P003',
      name: 'محمد سالم',
      phone: '07701234567',
      age: 42,
      gender: 'male',
      lastVisit: '2024-01-10',
      totalOrders: 12,
      status: 'active'
    },
    {
      id: 'P004',
      name: 'سارة خالد',
      phone: '07601234567',
      age: 31,
      gender: 'female',
      lastVisit: '2023-12-20',
      totalOrders: 3,
      status: 'inactive'
    },
    {
      id: 'P005',
      name: 'عبدالله أحمد',
      phone: '07501234567',
      age: 45,
      gender: 'male',
      lastVisit: '2024-01-08',
      totalOrders: 15,
      status: 'active'
    },
    {
      id: 'P006',
      name: 'نور الهدى',
      phone: '07401234567',
      age: 26,
      gender: 'female',
      lastVisit: '2023-11-15',
      totalOrders: 2,
      status: 'inactive'
    }
  ];

  const statusOptions = [
    { value: 'all', label: 'جميع المرضى' },
    { value: 'active', label: 'نشط' },
    { value: 'inactive', label: 'غير نشط' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'نشط';
      case 'inactive':
        return 'غير نشط';
      default:
        return status;
    }
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.phone.includes(searchQuery) ||
                         patient.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || patient.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleAddNewPatient = () => {
    alert('سيتم إضافة صفحة إضافة مريض جديد قريباً');
  };

  const handlePatientClick = (patient: Patient) => {
    alert(`عرض تفاصيل المريض: ${patient.name}`);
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
              <h1 className="text-xl font-bold text-gray-900">البحث في المرضى</h1>
              <p className="text-sm text-gray-500">{filteredPatients.length} مريض</p>
            </div>
          </div>
          
          <Button onClick={handleAddNewPatient} className="bg-indigo-600 hover:bg-indigo-700">
            <Plus className="w-4 h-4 ml-2" />
            مريض جديد
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="p-4">
        {/* Search and Filter */}
        <div className="mb-6 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="البحث بالاسم، رقم الهاتف، أو رقم المريض..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10 text-right"
            />
          </div>

          {/* Status Filter */}
          <div className="flex overflow-x-auto gap-2 pb-2">
            {statusOptions.map(option => (
              <Button
                key={option.value}
                variant={filterStatus === option.value ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus(option.value)}
                className="whitespace-nowrap"
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Patients List */}
        <div className="space-y-4">
          {filteredPatients.map(patient => (
            <Card 
              key={patient.id} 
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => handlePatientClick(patient)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 space-x-reverse mb-2">
                      <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                        <User className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">{patient.name}</h3>
                        <p className="text-sm text-gray-500">رقم المريض: {patient.id}</p>
                      </div>
                    </div>
                  </div>
                  
                  <Badge className={getStatusColor(patient.status)}>
                    {getStatusText(patient.status)}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">{patient.phone}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <User className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">
                      {patient.age} سنة - {patient.gender === 'male' ? 'ذكر' : 'أنثى'}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-700">
                      آخر زيارة: {new Date(patient.lastVisit).toLocaleDateString('en-GB')}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <Badge variant="secondary">
                      {patient.totalOrders} طلب
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPatients.length === 0 && (
          <div className="text-center py-12">
            <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              لا توجد نتائج
            </h3>
            <p className="text-gray-500">
              لم نجد مرضى يطابقون بحثك
            </p>
          </div>
        )}
      </main>
    </div>
  );
}