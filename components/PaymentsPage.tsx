'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Search, Download, Calendar, CreditCard, FileText, Plus } from 'lucide-react';

interface Payment {
  id: string;
  date: string;
  amount: number;
  description: string;
  patientName: string;
  orderId: string;
  status: 'completed' | 'pending' | 'failed';
}

interface PaymentsPageProps {
  onBack: () => void;
  onAddPayment?: () => void;
  userRole?: 'doctor' | 'employee';
}

export default function PaymentsPage({ onBack, onAddPayment, userRole }: PaymentsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Mock payments data
  const payments: Payment[] = [
    {
      id: 'PAY-001',
      date: '2024-01-15',
      amount: 450,
      description: 'تاج زيركون كامل',
      patientName: 'أحمد محمد علي',
      orderId: 'VTX-123456',
      status: 'completed'
    },
    {
      id: 'PAY-002',
      date: '2024-01-14',
      amount: 850,
      description: 'جسر PFM ثلاثي',
      patientName: 'فاطمة أحمد',
      orderId: 'VTX-123457',
      status: 'completed'
    },
    {
      id: 'PAY-003',
      date: '2024-01-13',
      amount: 1250,
      description: 'طلب تسوق متنوع',
      patientName: 'محمد سالم',
      orderId: 'SHOP-789012',
      status: 'pending'
    },
    {
      id: 'PAY-004',
      date: '2024-01-12',
      amount: 380,
      description: 'قشرة E-Max',
      patientName: 'سارة خالد',
      orderId: 'VTX-123458',
      status: 'completed'
    },
    {
      id: 'PAY-005',
      date: '2024-01-11',
      amount: 650,
      description: 'حشوة Inlay ذهبية',
      patientName: 'عبدالله أحمد',
      orderId: 'SHOP-789013',
      status: 'completed'
    },
    {
      id: 'PAY-006',
      date: '2024-01-10',
      amount: 180,
      description: 'واقي ليلي مخصص',
      patientName: 'نور الهدى',
      orderId: 'VTX-123459',
      status: 'failed'
    }
  ];

  const monthOptions = [
    { value: 'all', label: 'جميع الأشهر' },
    { value: '2024-01', label: 'يناير 2024' },
    { value: '2023-12', label: 'ديسمبر 2023' },
    { value: '2023-11', label: 'نوفمبر 2023' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'مكتمل';
      case 'pending':
        return 'قيد الانتظار';
      case 'failed':
        return 'فشل';
      default:
        return status;
    }
  };

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         payment.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         payment.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMonth = selectedMonth === 'all' || payment.date.startsWith(selectedMonth);
    return matchesSearch && matchesMonth;
  });

  const getMonthCount = (month: string) => {
    if (month === 'all') return payments.length;
    return payments.filter(payment => payment.date.startsWith(month)).length;
  };
  const totalAmount = filteredPayments
    .filter(p => p.status === 'completed')
    .reduce((sum, payment) => sum + payment.amount, 0);

  const handleDownloadPDF = (payment: Payment) => {
    // Simulate PDF download
    alert(`تم تحميل فاتورة الدفع ${payment.id}`);
  };

  const handleDownloadAllPDF = () => {
    // Simulate downloading all payments as PDF
    alert('تم تحميل تقرير جميع المدفوعات');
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
              <h1 className="text-xl font-bold text-gray-900">عرض المدفوعات</h1>
              <p className="text-sm text-gray-500">{filteredPayments.length} دفعة</p>
            </div>
          </div>
          
          {userRole === 'employee' && onAddPayment && (
            <Button 
              onClick={onAddPayment}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              <Plus className="w-4 h-4 ml-2" />
              قيد دفع جديد
            </Button>
          )}
          
          <Button onClick={handleDownloadAllPDF} variant="outline" size="sm">
            <Download className="w-4 h-4 ml-2" />
            تحميل التقرير
          </Button>
        </div>
      </header>

      {/* Content */}
      <main className="p-4">
        {/* Summary Card */}
        <Card className="mb-6 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    إجمالي المدفوعات المكتملة
                  </h3>
                  <p className="text-sm text-gray-600">
                    للفترة المحددة
                  </p>
                </div>
              </div>
              <div className="text-left">
                <p className="text-2xl font-bold text-green-600">
                  {totalAmount.toLocaleString()} د.ع
                </p>
                <p className="text-sm text-gray-500">
                  {filteredPayments.filter(p => p.status === 'completed').length} دفعة
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filter */}
        <div className="mb-6 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="البحث في المدفوعات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10 text-right"
            />
          </div>

          {/* Month Filter */}
          <div className="flex overflow-x-auto gap-2 pb-2">
            {monthOptions.map(option => (
              <Button
                key={option.value}
                variant={selectedMonth === option.value ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedMonth(option.value)}
                className="whitespace-nowrap"
              >
                <span>{option.label}</span>
                <Badge variant="secondary" className="ml-2 bg-white/20">
                  {getMonthCount(option.value)}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Payments List */}
        <div className="space-y-4">
          {filteredPayments.map(payment => (
            <Card key={payment.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 space-x-reverse mb-2">
                      <CreditCard className="w-5 h-5 text-indigo-600" />
                      <span className="font-bold text-lg">{payment.id}</span>
                      <Badge className={getStatusColor(payment.status)}>
                        {getStatusText(payment.status)}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-700">
                          {new Date(payment.date).toLocaleDateString('en-GB')}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <FileText className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-700">{payment.description}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-left">
                    <p className="text-xl font-bold text-indigo-600 mb-2">
                      {payment.amount.toLocaleString()} د.ع
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDownloadPDF(payment)}
                      disabled={payment.status !== 'completed'}
                    >
                      <Download className="w-4 h-4 ml-1" />
                      تحميل
                    </Button>
                  </div>
                </div>

                {/* Payment Details */}
                <div className="border-t pt-3 mt-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">اسم المريض: </span>
                      <span className="text-gray-600">{payment.patientName}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">رقم الطلب: </span>
                      <span className="text-gray-600">{payment.orderId}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPayments.length === 0 && (
          <div className="text-center py-12">
            <CreditCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              لا توجد مدفوعات
            </h3>
            <p className="text-gray-500">
              لم نجد مدفوعات تطابق بحثك
            </p>
          </div>
        )}
      </main>
    </div>
  );
}