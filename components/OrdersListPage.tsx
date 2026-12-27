'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ArrowRight, Search, FileText, Calendar, User, Filter, Plus, Loader2 } from 'lucide-react';
import { apiService } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';

interface VertexOrder {
  name: string;
  patient_name: string;
  creation: string;
  order_status: string;
  dentist_name: string;
  total_amount?: number;
  is_paid?: boolean;
  orderType: 'vertex';
}

interface SalesInvoice {
  name: string;
  customer: string;
  posting_date: string;
  status: string;
  grand_total: number;
  outstanding_amount: number;
  orderType: 'shopping';
}

type Order = VertexOrder | SalesInvoice;

interface OrdersListPageProps {
  onBack: () => void;
  onViewOrder: (order: Order) => void;
  onAddOrder?: () => void;
  userRole?: 'doctor' | 'employee';
}

export default function OrdersListPage({ onBack, onViewOrder, onAddOrder, userRole }: OrdersListPageProps) {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    if (!user) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Fetch Vertex Orders
      const vertexOrdersResponse = await apiService.getVertexOrders();
      console.log('Vertex Orders Response:', vertexOrdersResponse);
      // Handle Frappe response format: {message: {orders: [...]}}
      const vertexOrders = vertexOrdersResponse.message?.orders || vertexOrdersResponse.orders || vertexOrdersResponse || [];
      console.log('Vertex Orders:', vertexOrders);
      console.log('Vertex Orders type:', typeof vertexOrders);
      console.log('Vertex Orders isArray:', Array.isArray(vertexOrders));
      
      // Ensure we have an array to work with
      let vertexOrdersWithType: any[] = [];
      if (Array.isArray(vertexOrders)) {
        vertexOrdersWithType = vertexOrders.map((order: any) => ({
          ...order,
          orderType: 'vertex' as const
        }));
      } else {
        console.warn('Vertex Orders is not an array:', vertexOrders);
        // Try to extract from message if it exists
        if (vertexOrdersResponse.message && typeof vertexOrdersResponse.message === 'object') {
          console.log('Trying to extract from message:', vertexOrdersResponse.message);
        }
      }

      // Fetch Sales Invoices (shopping orders)
      const salesInvoicesResponse = await apiService.getSalesInvoices();
      console.log('Sales Invoices Response:', salesInvoicesResponse);
      // Handle Frappe response format: {message: {invoices: [...]}}
      const salesInvoices = salesInvoicesResponse.message?.invoices || salesInvoicesResponse.invoices || salesInvoicesResponse || [];
      console.log('Sales Invoices:', salesInvoices);
      
      // Ensure we have an array to work with
      let salesInvoicesWithType: any[] = [];
      if (Array.isArray(salesInvoices)) {
        salesInvoicesWithType = salesInvoices.map((invoice: any) => ({
          name: invoice.name,
          customer: invoice.customer,
          posting_date: invoice.posting_date,
          status: invoice.status,
          grand_total: invoice.grand_total,
          outstanding_amount: invoice.outstanding_amount,
          orderType: 'shopping' as const
        }));
      } else {
        console.warn('Sales Invoices is not an array:', salesInvoices);
      }

      // Combine and sort by date
      const allOrders = [...vertexOrdersWithType, ...salesInvoicesWithType]
        .sort((a, b) => {
          const dateA = new Date(a.orderType === 'vertex' ? a.creation : a.posting_date);
          const dateB = new Date(b.orderType === 'vertex' ? b.creation : b.posting_date);
          return dateB.getTime() - dateA.getTime();
        });

      setOrders(allOrders);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError('فشل في تحميل الطلبات');
    } finally {
      setLoading(false);
    }
  };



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
    const searchText = order.orderType === 'vertex' 
      ? `${order.patient_name} ${order.name}`.toLowerCase()
      : `${order.customer} ${order.name}`.toLowerCase();
    
    const matchesSearch = searchText.includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || 
      (order.orderType === 'vertex' ? order.order_status : order.status) === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusCount = (status: string) => {
    if (status === 'all') return orders.length;
    return orders.filter(order => 
      (order.orderType === 'vertex' ? order.order_status : order.status) === status
    ).length;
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
          
          <div className="flex items-center space-x-2 space-x-reverse">
            <Button 
              onClick={fetchOrders}
              variant="outline"
              size="sm"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin ml-2" />
              ) : (
                <span>تحديث</span>
              )}
            </Button>
            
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
          {loading ? (
            <div className="text-center py-12">
              <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-indigo-600" />
              <p className="text-gray-600">جاري تحميل الطلبات...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-red-600 mb-4">{error}</p>
              <Button onClick={fetchOrders} variant="outline">
                إعادة المحاولة
              </Button>
            </div>
          ) : (
            filteredOrders.map(order => (
              <Card 
                key={order.name} 
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => onViewOrder(order)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 space-x-reverse mb-2">
                        <FileText className="w-5 h-5 text-indigo-600" />
                        <span className="font-bold text-lg">{order.name}</span>
                        <Badge className={getStatusColor(order.orderType === 'vertex' ? order.order_status : order.status)}>
                          {getStatusText(order.orderType === 'vertex' ? order.order_status : order.status)}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <User className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-700">
                            {order.orderType === 'vertex' ? order.patient_name : order.customer}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-700">
                            {new Date(order.orderType === 'vertex' ? order.creation : order.posting_date).toLocaleDateString('ar-SA')}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Order Details */}
                  <div className="border-t pt-3 mt-3">
                    {order.orderType === 'vertex' ? (
                      <div className="space-y-2">
                        <div>
                          <span className="text-sm font-medium text-gray-700">نوع الطلب: </span>
                          <span className="text-sm text-gray-600">طلب Vertex</span>
                        </div>
                        
                        {order.total_amount && (
                          <div>
                            <span className="text-sm font-medium text-gray-700">المبلغ: </span>
                            <span className="text-sm font-bold text-indigo-600">
                              {order.total_amount} د.ع
                            </span>
                            {order.is_paid && (
                              <span className="text-green-600 mr-2 text-sm">✓ مدفوع</span>
                            )}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div>
                        <span className="text-sm font-medium text-gray-700">طلب تسوق - المبلغ: </span>
                        <span className="text-sm font-bold text-indigo-600">
                          {order.grand_total} د.ع
                        </span>
                        {order.outstanding_amount > 0 && (
                          <span className="text-red-600 mr-2 text-sm">
                            متبقي: {order.outstanding_amount} د.ع
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {!loading && !error && filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              لا توجد طلبات
            </h3>
            <p className="text-gray-500">
              {searchQuery || statusFilter !== 'all' 
                ? 'لم نجد طلبات تطابق بحثك' 
                : 'لا توجد طلبات حالياً'
              }
            </p>
            {!searchQuery && statusFilter === 'all' && (
              <Button onClick={fetchOrders} variant="outline" className="mt-4">
                تحديث
              </Button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}