'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ArrowRight, Search, FileText, Calendar, User, Filter, Plus } from 'lucide-react';

interface Order {
  id: string;
  patientName: string;
  orderDate: string;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  selectedTeeth: number[];
  visaType: string;
  totalAmount?: number;
  orderType: 'vertex' | 'shopping';
}

interface OrdersListPageProps {
  onBack: () => void;
  onViewOrder: (order: Order) => void;
  onAddOrder?: () => void;
  userRole?: 'doctor' | 'employee';
}

export default function OrdersListPage({ onBack, onViewOrder, onAddOrder, userRole }: OrdersListPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Mock orders data
  const orders: Order[] = [
    {
      id: 'VTX-123456',
      patientName: 'أحمد محمد علي',
      orderDate: '2024-01-15',
      status: 'in_progress',
      selectedTeeth: [11, 12, 21, 22],
      visaType: 'Visa 3D Master: 2m1',
      orderType: 'vertex'
    },
    {
      id: 'VTX-123457',
      patientName: 'فاطمة أحمد',
      orderDate: '2024-01-14',
      status: 'completed',
      selectedTeeth: [16, 17],
      visaType: 'Visa Classical: A2',
      orderType: 'vertex'
    },
    {
      id: 'SHOP-789012',
      patientName: 'محمد سالم',
      orderDate: '2024-01-13',
      status: 'pending',
      selectedTeeth: [],
      visaType: '',
      totalAmount: 1250,
      orderType: 'shopping'
    },
    {
      id: 'VTX-123458',
      patientName: 'سارة خالد',
      orderDate: '2024-01-12',
      status: 'cancelled',
      selectedTeeth: [31, 32, 41, 42],
      visaType: 'Visa 3D Master: 1m2',
      orderType: 'vertex'
    },
    {
      id: 'SHOP-789013',
      patientName: 'عبدالله أحمد',
      orderDate: '2024-01-11',
      status: 'completed',
      selectedTeeth: [],
      visaType: '',
      totalAmount: 850,
      orderType: 'shopping'
    }
  ];

  const statusOptions = [
    { value: 'all', label: 'جميع الطلبات' },
    { value: 'pending', label: 'قيد الانتظار' },
    { value: 'in_progress', label: 'قيد التنفيذ' },
    { value: 'completed', label: 'مكتمل' },
    { value: 'cancelled', label: 'ملغي' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'قيد الانتظار';
      case 'in_progress':
        return 'قيد التنفيذ';
      case 'completed':
        return 'مكتمل';
      case 'cancelled':
        return 'ملغي';
      default:
        return status;
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusCount = (status: string) => {
    if (status === 'all') return orders.length;
    return orders.filter(order => order.status === status).length;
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
            <h1 className="text-xl font-bold text-gray-900">عرض الطلبات</h1>
            <p className="text-sm text-gray-500">{filteredOrders.length} طلب</p>
          </div>
          
          {userRole === 'employee' && onAddOrder && (
            <Button 
              onClick={onAddOrder}
              className="bg-indigo-600 hover:bg-indigo-700"
            >
              <Plus className="w-4 h-4 ml-2" />
              طلب Vertex جديد
            </Button>
          )}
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
              placeholder="البحث في الطلبات..."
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
                variant={statusFilter === option.value ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter(option.value)}
                className="whitespace-nowrap"
              >
                <span>{option.label}</span>
                <Badge variant="secondary" className="ml-2 bg-white/20">
                  {getStatusCount(option.value)}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.map(order => (
            <Card 
              key={order.id} 
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => onViewOrder(order)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 space-x-reverse mb-2">
                      <FileText className="w-5 h-5 text-indigo-600" />
                      <span className="font-bold text-lg">{order.id}</span>
                      <Badge className={getStatusColor(order.status)}>
                        {getStatusText(order.status)}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <User className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-700">{order.patientName}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-700">
                          {new Date(order.orderDate).toLocaleDateString('ar-SA')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Details */}
                <div className="border-t pt-3 mt-3">
                  {order.orderType === 'vertex' ? (
                    <div className="space-y-2">
                      {order.selectedTeeth.length > 0 && (
                        <div>
                          <span className="text-sm font-medium text-gray-700">الأسنان المختارة: </span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {order.selectedTeeth.slice(0, 4).map(tooth => (
                              <Badge key={tooth} variant="secondary" className="text-xs">
                                {tooth}
                              </Badge>
                            ))}
                            {order.selectedTeeth.length > 4 && (
                              <Badge variant="secondary" className="text-xs">
                                +{order.selectedTeeth.length - 4}
                              </Badge>
                            )}
                          </div>
                        </div>
                      )}
                      
                      {order.visaType && (
                        <div>
                          <span className="text-sm font-medium text-gray-700">نوع Visa: </span>
                          <span className="text-sm text-gray-600">{order.visaType}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div>
                      <span className="text-sm font-medium text-gray-700">طلب تسوق - المبلغ: </span>
                      <span className="text-sm font-bold text-indigo-600">
                        {order.totalAmount} د.ع
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              لا توجد طلبات
            </h3>
            <p className="text-gray-500">
              لم نجد طلبات تطابق بحثك
            </p>
          </div>
        )}
      </main>
    </div>
  );
}