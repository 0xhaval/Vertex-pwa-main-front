'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import NavigationSlider from '@/components/NavigationSlider';
import NotificationsPage from '@/components/NotificationsPage';
import NewVertexOrderPage from '@/components/NewVertexOrderPage';
import TeethSelectionPage from '@/components/TeethSelectionPage';
import OrderCreatedPage from '@/components/OrderCreatedPage';
import ShoppingPage from '@/components/ShoppingPage';
import CartPage from '@/components/CartPage';
import OrdersListPage from '@/components/OrdersListPage';
import OrderDetailsPage from '@/components/OrderDetailsPage';
import PaymentsPage from '@/components/PaymentsPage';
import ProfilePage from '@/components/ProfilePage';
import PatientSearchPage from '@/components/PatientSearchPage';
import SignOutConfirmDialog from '@/components/SignOutConfirmDialog';
import PunchInOutPage from '@/components/PunchInOutPage';
import LeadsPage from '@/components/LeadsPage';
import PaymentEntryPage from '@/components/PaymentEntryPage';
import { 
  Home, 
  User, 
  Settings, 
  Bell, 
  Search, 
  Menu,
  LogOut,
  Zap,
  Plus,
  ShoppingCart,
  FileText,
  CreditCard,
  ChevronLeft,
  ChevronRight,
  Users,
  Clock,
  UserPlus
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { apiService } from '@/lib/api';

interface HomeScreenProps {
  onLogout: () => void;
}

const formatIQD = (value: number | string) => {
  const amount = Number(value) || 0;
  try {
    return new Intl.NumberFormat('ar-IQ', {
      style: 'currency',
      currency: 'IQD',
      maximumFractionDigits: 0,
      minimumFractionDigits: 0
    }).format(amount);
  } catch {
    return `IQD ${Math.round(amount).toLocaleString('ar-IQ')}`;
  }
};

export default function HomeScreen({ onLogout }: HomeScreenProps) {
  const { logout, user, loading } = useAuth();
  
  // Debug: Log user data
  useEffect(() => {
    console.log('HomeScreen - User data:', user);
  }, [user]);
  
  const [isSliderOpen, setIsSliderOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [orderFormData, setOrderFormData] = useState<any>(null);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [showSignOutDialog, setShowSignOutDialog] = useState(false);
  const [userRole, setUserRole] = useState<'doctor' | 'employee'>('doctor'); // Role switcher for testing
  const [currentView, setCurrentView] = useState<'home' | 'notifications' | 'newOrder' | 'teethSelection' | 'orderCreated' | 'shopping' | 'cart' | 'ordersList' | 'orderDetails' | 'payments' | 'profile' | 'patientSearch' | 'punchInOut' | 'leads' | 'paymentEntry'>('home');
  
  // State for user orders
  const [userOrders, setUserOrders] = useState<any[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // Banner slides data
  const bannerSlides = [
    {
      id: 1,
      title: loading ? 'مرحباً بك في Vertex' : (user?.full_name ? `مرحباً بك ${user.full_name} في Vertex` : 'مرحباً بك في Vertex'),
      subtitle: 'نظام إدارة طبي متطور',
      bgColor: 'from-indigo-600 to-purple-600',
      image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 2,
      title: 'إدارة المرضى بسهولة',
      subtitle: 'تتبع جميع بيانات المرضى في مكان واحد',
      bgColor: 'from-blue-600 to-cyan-600',
      image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 3,
      title: 'طلبات سريعة وآمنة',
      subtitle: 'اطلب ما تحتاجه بضغطة زر',
      bgColor: 'from-green-600 to-teal-600',
      image: 'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [bannerSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);
  };
  const handleLogout = () => {
    setShowSignOutDialog(true);
  };

  const handleConfirmLogout = () => {
    setShowSignOutDialog(false);
    logout();
    onLogout();
  };

  const handleCancelLogout = () => {
    setShowSignOutDialog(false);
  };

  const handleNotificationClick = () => {
    setCurrentView('notifications');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setOrderFormData(null);
  };

  const handleNewOrderClick = () => {
    setCurrentView('newOrder');
  };

  const handleOrderFormNext = (formData: any) => {
    setOrderFormData(formData);
    setCurrentView('teethSelection');
  };

  const handleTeethSelectionNext = (teethData: any) => {
    const completeOrderData = { ...orderFormData, ...teethData };
    setOrderFormData(completeOrderData);
    setCurrentView('orderCreated');
  };

  const handleShoppingClick = () => {
    setCurrentView('shopping');
  };

  const handleViewCart = (items: any[]) => {
    setCartItems(items);
    setCurrentView('cart');
  };

  const handleOrdersClick = () => {
    setCurrentView('ordersList');
  };

  const handleViewOrder = (order: any) => {
    setSelectedOrder(order);
    setCurrentView('orderDetails');
  };

  const handlePaymentsClick = () => {
    setCurrentView('payments');
  };

  const handleProfileClick = () => {
    setCurrentView('profile');
  };

  const handlePatientSearchClick = () => {
    setCurrentView('patientSearch');
  };

  const handlePunchInOutClick = () => {
    setCurrentView('punchInOut');
  };

  const handleLeadsClick = () => {
    setCurrentView('leads');
  };

  const handlePaymentEntryClick = () => {
    setCurrentView('paymentEntry');
  };

  const handleRoleSwitch = () => {
    setUserRole(prev => prev === 'doctor' ? 'employee' : 'doctor');
  };

  // Fetch user orders
  const fetchUserOrders = async () => {
    if (!user) {
      console.log('No user, skipping fetchUserOrders');
      return;
    }
    
    console.log('Fetching user orders for user:', user);
    setOrdersLoading(true);
    
    try {
      // First test if we can access the API at all
      console.log('Testing API connectivity...');
      const testResponse = await apiService.testVertexOrders();
      console.log('Test response:', testResponse);
      
      if (!testResponse || !testResponse.message || !testResponse.message.success) {
        console.error('API connectivity test failed:', testResponse);
        setUserOrders([]);
        return;
      }
      
      // Check if test response already has orders data
      let response;
      if (testResponse.message.orders && Array.isArray(testResponse.message.orders) && testResponse.message.orders.length > 0) {
        console.log('Using orders from test response:', testResponse.message.orders);
        response = testResponse.message.orders;
      } else {
        // If test passes, proceed with orders
        response = await apiService.getVertexOrders();
        console.log('Orders API response:', response);
      }
      
      console.log('Response orders:', response);
      console.log('Orders length:', response?.length);
      
      if (response && Array.isArray(response)) {
        // Format the orders for display
        const formattedOrders = response.map((order: any) => {
          // Calculate time since creation
          const creationDate = new Date(order.creation);
          const now = new Date();
          const timeDiff = now.getTime() - creationDate.getTime();
          const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          
          let timeAgo = "الآن";
          if (days > 0) {
            timeAgo = `منذ ${days} يوم`;
          } else if (hours > 0) {
            timeAgo = `منذ ${hours} ساعة`;
          }
          
          // Map status to Arabic and colors
          const statusMap: { [key: string]: { text: string; color: string } } = {
            "Draft": { text: "مسودة", color: "gray" },
            "Submitted": { text: "مقدم", color: "blue" },
            "In Progress": { text: "قيد التنفيذ", color: "blue" },
            "Pending": { text: "قيد الانتظار", color: "yellow" },
            "Pending approval": { text: "قيد الانتظار", color: "yellow" },
            "Registered and Approved": { text: "مسجل ومعتمد", color: "blue" },
            "In Production": { text: "قيد الإنتاج", color: "blue" },
            "Ready for Packaging": { text: "جاهز للتعبئة", color: "green" },
            "Finished Delivered": { text: "مكتمل", color: "green" },
            "Cancelled": { text: "ملغي", color: "red" },
            "Postponed": { text: "مؤجل", color: "orange" },
            "Remake Case": { text: "إعادة صنع", color: "purple" },
            "Case Rejected": { text: "مرفوض", color: "red" }
          };
          
          const statusInfo = statusMap[order.order_status] || { text: order.order_status, color: "gray" };
          
          return {
            name: order.name,
            patient_name: order.patient_name,
            order_status: order.order_status,
            status_text: statusInfo.text,
            status_color: statusInfo.color,
            creation: order.creation,
            time_ago: timeAgo,
            total_amount: order.total_amount,
            is_paid: order.is_paid
          };
        });
        
        setUserOrders(formattedOrders);
        console.log('Orders formatted and set successfully:', formattedOrders);
      } else {
        console.error('Orders API error:', response);
        // Temporary fallback - show sample data for testing
        console.log('Using fallback sample data for testing');
        const sampleOrders = [
          {
            name: "VO-001",
            patient_name: "أحمد محمد",
            order_status: "Pending approval",
            status_text: "قيد الانتظار",
            status_color: "yellow",
            creation: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
            time_ago: "منذ يومين",
            total_amount: 1500,
            is_paid: false
          },
          {
            name: "VO-002", 
            patient_name: "فاطمة علي",
            order_status: "In Production",
            status_text: "قيد الإنتاج",
            status_color: "blue",
            creation: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
            time_ago: "منذ يوم",
            total_amount: 2200,
            is_paid: true
          }
        ];
        setUserOrders(sampleOrders);
      }
    } catch (error) {
      console.error('Error fetching user orders:', error);
      setUserOrders([]);
    } finally {
      setOrdersLoading(false);
    }
  };

  // Fetch orders when user is authenticated
  useEffect(() => {
    if (user && !loading) {
      fetchUserOrders();
    }
  }, [user, loading]);

  const handleOrderCreated = (orderData?: any) => {
    if (orderData) {
      console.log('Order created successfully:', orderData);
      // Refresh the orders list to show the new order
      fetchUserOrders();
    }
    setOrderFormData(null);
    setCurrentView('home');
  };

  // Show notifications page
  if (currentView === 'notifications') {
    return <NotificationsPage onBack={handleBackToHome} />;
  }

  // Show new order page
  if (currentView === 'newOrder') {
    return <NewVertexOrderPage onBack={handleBackToHome} onNext={handleOrderFormNext} userRole={userRole} />;
  }

  // Show teeth selection page
  if (currentView === 'teethSelection') {
    return (
      <TeethSelectionPage 
        onBack={() => setCurrentView('newOrder')} 
        onNext={handleTeethSelectionNext}
        onOrderCreated={handleOrderCreated}
        formData={orderFormData}
      />
    );
  }

  // Show order created page
  if (currentView === 'orderCreated') {
    return (
      <OrderCreatedPage 
        onBack={handleOrderCreated}
        orderData={orderFormData}
      />
    );
  }

  // Show shopping page
  if (currentView === 'shopping') {
    return (
      <ShoppingPage 
        onBack={handleBackToHome}
        onViewCart={handleViewCart}
      />
    );
  }

  // Show cart page
  if (currentView === 'cart') {
    return (
      <CartPage 
        onBack={() => setCurrentView('shopping')}
        cartItems={cartItems}
        onUpdateCart={setCartItems}
      />
    );
  }

  // Show orders list page
  if (currentView === 'ordersList') {
    return (
      <OrdersListPage 
        onBack={handleBackToHome}
        onViewOrder={handleViewOrder}
        onAddOrder={userRole === 'employee' ? handleNewOrderClick : undefined}
        userRole={userRole}
      />
    );
  }

  // Show order details page
  if (currentView === 'orderDetails') {
    return (
      <OrderDetailsPage 
        onBack={() => setCurrentView('ordersList')}
        order={selectedOrder}
      />
    );
  }

  // Show payments page
  if (currentView === 'payments') {
    return (
      <PaymentsPage 
        onBack={handleBackToHome} 
        onAddPayment={userRole === 'employee' ? handlePaymentEntryClick : undefined}
        userRole={userRole}
      />
    );
  }

  // Show profile page
  if (currentView === 'profile') {
    return <ProfilePage onBack={handleBackToHome} />;
  }

  // Show patient search page
  if (currentView === 'patientSearch') {
    return <PatientSearchPage onBack={handleBackToHome} />;
  }

  // Show punch in/out page
  if (currentView === 'punchInOut') {
    return <PunchInOutPage onBack={handleBackToHome} />;
  }

  // Show leads page
  if (currentView === 'leads') {
    return <LeadsPage onBack={handleBackToHome} />;
  }

  // Show payment entry page
  if (currentView === 'paymentEntry') {
    return <PaymentEntryPage onBack={handleBackToHome} />;
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Vertex</h1>
              <p className="text-sm text-gray-500">
                {loading ? 'جاري التحميل...' : `مرحباً بك ${user?.full_name || user?.username || 'زائر'}`}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 space-x-reverse">
            {/* User Info Display */}
            {user && !loading && (
              <div className="text-right mr-3">
                <p className="text-xs text-gray-600">{user.email}</p>
                <p className="text-xs text-gray-500">{user.role?.[0]?.role || 'User'}</p>
              </div>
            )}
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleRoleSwitch}
              className={`${userRole === 'employee' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-green-50 text-green-700 border-green-200'}`}
            >
              {userRole === 'doctor' ? '👨‍⚕️ طبيب' : '👨‍💼 موظف'}
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="relative"
              onClick={handleNotificationClick}
            >
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </Button>
            <Button variant="ghost" size="sm">
              <Search className="w-5 h-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsSliderOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-4 pb-20">
        {/* Banner Slider */}
        <div className="relative mb-6 overflow-hidden rounded-2xl">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(${currentSlide * 100}%)` }}
          >
            {bannerSlides.map((slide, index) => (
              <div
                key={slide.id}
                className={`w-full flex-shrink-0 bg-gradient-to-r ${slide.bgColor} text-white relative overflow-hidden`}
                style={{ minHeight: '200px' }}
              >
                <div className="absolute inset-0 bg-black/20"></div>
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-30"
                  style={{ backgroundImage: `url(${slide.image})` }}
                ></div>
                <div className="relative z-10 p-6 flex flex-col justify-center h-full">
                  <h2 className="text-2xl font-bold mb-2">{slide.title}</h2>
                  <p className="text-white/90 mb-4">{slide.subtitle}</p>
                  <Button variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30 w-fit">
                    اكتشف المزيد
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          {/* Navigation Arrows */}
          <Button
            variant="ghost"
            size="sm"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 text-white hover:bg-white/30"
            onClick={prevSlide}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 text-white hover:bg-white/30"
            onClick={nextSlide}
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
          
          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 space-x-reverse">
            {bannerSlides.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide ? 'bg-white w-6' : 'bg-white/50'
                }`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>



        {/* Patient Search */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3 space-x-reverse">
              <Users className="w-5 h-5 text-gray-500" />
              <div className="flex-1">
                <Input
                  placeholder="البحث في المرضى..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (e.target.value.length > 0) {
                      handlePatientSearchClick();
                    }
                  }}
                  className="border-0 bg-gray-50 focus:bg-white"
                />
              </div>
              <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Current Orders Box */}
        <Card className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center space-x-2 space-x-reverse text-blue-700">
                <FileText className="w-5 h-5" />
                <span>الطلبات الحالية</span>
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={fetchUserOrders}
                disabled={ordersLoading}
                className="text-blue-600 hover:text-blue-700"
              >
                {ordersLoading ? (
                  <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <span>تحديث</span>
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {ordersLoading ? (
              <div className="space-y-3">
                <div className="flex items-center justify-center py-8">
                  <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="mr-3 text-gray-600">جاري تحميل الطلبات...</span>
                </div>
              </div>
            ) : userOrders.length > 0 ? (
              <div className="space-y-3">
                {([...userOrders]
                  .sort((a: any, b: any) => new Date(b.creation).getTime() - new Date(a.creation).getTime())
                  .slice(0, 3)
                ).map((order: any, index: number) => (
                  <div key={order.name} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className={`w-3 h-3 rounded-full ${
                        order.status_color === 'blue' ? 'bg-blue-500 animate-pulse' :
                        order.status_color === 'yellow' ? 'bg-yellow-500' :
                        order.status_color === 'green' ? 'bg-green-500' :
                        order.status_color === 'red' ? 'bg-red-500' :
                        order.status_color === 'orange' ? 'bg-orange-500' :
                        order.status_color === 'purple' ? 'bg-purple-500' :
                        'bg-gray-500'
                      }`}></div>
                      <div>
                        <p className="font-semibold text-gray-900">{order.name}</p>
                        <p className="text-sm text-gray-600">{order.patient_name}</p>
                        {order.total_amount && (
                          <p className="text-xs text-gray-500">
                            المبلغ: {formatIQD(order.total_amount)}
                            {order.is_paid && <span className="text-green-600 mr-1">✓ مدفوع</span>}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-left">
                      <p className={`text-sm font-medium ${
                        order.status_color === 'blue' ? 'text-blue-600' :
                        order.status_color === 'yellow' ? 'text-yellow-600' :
                        order.status_color === 'green' ? 'text-green-600' :
                        order.status_color === 'red' ? 'text-red-600' :
                        order.status_color === 'orange' ? 'text-orange-600' :
                        order.status_color === 'purple' ? 'text-purple-600' :
                        'text-gray-600'
                      }`}>
                        {order.status_text}
                      </p>
                      <p className="text-xs text-gray-500">{order.time_ago}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">لا توجد طلبات حالية</p>
                <p className="text-xs text-gray-400 mt-1">اضغط على تحديث لتحميل الطلبات</p>
              </div>
            )}
            
            <Button 
              onClick={handleOrdersClick}
              variant="outline" 
              className="w-full mt-4 border-blue-200 text-blue-700 hover:bg-blue-50"
            >
              عرض جميع الطلبات
            </Button>
          </CardContent>
        </Card>

        {/* Main Action Buttons */}
        <div className="grid grid-cols-1 gap-4 mb-6">
          {/* Punch In/Out for Employees */}
          {userRole === 'employee' && (
            <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={handlePunchInOutClick}>
              <CardContent className="p-4">
                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">تسجيل الحضور والانصراف</h3>
                    <p className="text-sm text-gray-500">إدارة أوقات العمل</p>
                  </div>
                  <ChevronLeft className="w-5 h-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>
          )}

          {userRole === 'doctor' && (
            <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={handleNewOrderClick}>
              <CardContent className="p-4">
                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                    <Plus className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">إنشاء طلب Vertex جديد</h3>
                    <p className="text-sm text-gray-500">اطلب خدمات طبية جديدة</p>
                  </div>
                  <ChevronLeft className="w-5 h-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>
          )}
          
          {userRole === 'doctor' && (
            <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={handleShoppingClick}>
              <CardContent className="p-4">
                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <ShoppingCart className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">التسوق من المتجر</h3>
                    <p className="text-sm text-gray-500">تصفح المنتجات الطبية</p>
                  </div>
                  <ChevronLeft className="w-5 h-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Common actions for both roles */}
          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={handleOrdersClick}>
            <CardContent className="p-4">
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">عرض الطلبات</h3>
                  <p className="text-sm text-gray-500">تتبع حالة طلباتك</p>
                </div>
                <ChevronLeft className="w-5 h-5 text-gray-400" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={handlePaymentsClick}>
            <CardContent className="p-4">
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">عرض المدفوعات</h3>
                  <p className="text-sm text-gray-500">تتبع المعاملات المالية</p>
                </div>
                <ChevronLeft className="w-5 h-5 text-gray-400" />
              </div>
            </CardContent>
          </Card>

          {/* Employee-specific actions */}
          {userRole === 'employee' && (
            <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={handleLeadsClick}>
              <CardContent className="p-4">
                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <UserPlus className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">إضافة عميل محتمل</h3>
                    <p className="text-sm text-gray-500">إدارة العملاء المحتملين والمتابعة</p>
                  </div>
                  <ChevronLeft className="w-5 h-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>
          )}
          
          {userRole === 'employee' && (
            <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={handlePatientSearchClick}>
              <CardContent className="p-4">
                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">إدارة المرضى</h3>
                    <p className="text-sm text-gray-500">البحث وإدارة بيانات المرضى</p>
                  </div>
                  <ChevronLeft className="w-5 h-5 text-gray-400" />
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Role-specific Recent Activity */}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="flex items-center justify-around py-2">
          <Button variant="ghost" className="flex-1 flex flex-col items-center py-2 text-indigo-600">
            <Home className="w-6 h-6 mb-1" />
            <span className="text-xs">الرئيسية</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="flex-1 flex flex-col items-center py-2 text-gray-500"
            onClick={handlePatientSearchClick}
          >
            <Search className="w-6 h-6 mb-1" />
            <span className="text-xs">البحث</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="flex-1 flex flex-col items-center py-2 text-gray-500"
            onClick={handleNotificationClick}
          >
            <Bell className="w-6 h-6 mb-1" />
            <span className="text-xs">الإشعارات</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="flex-1 flex flex-col items-center py-2 text-gray-500"
            onClick={handleProfileClick}
          >
            <User className="w-6 h-6 mb-1" />
            <span className="text-xs">الملف الشخصي</span>
          </Button>
          
          <Button 
            variant="ghost" 
            className="flex-1 flex flex-col items-center py-2 text-red-500"
            onClick={handleLogout}
          >
            <LogOut className="w-6 h-6 mb-1" />
            <span className="text-xs">خروج</span>
          </Button>
        </div>
      </nav>
      </div>

      {/* Navigation Slider */}
      <NavigationSlider 
        isOpen={isSliderOpen}
        onClose={() => setIsSliderOpen(false)}
        onLogout={onLogout}
      />

      {/* Sign Out Confirmation Dialog */}
      <SignOutConfirmDialog
        isOpen={showSignOutDialog}
        onConfirm={handleConfirmLogout}
        onCancel={handleCancelLogout}
      />
    </>
  );
}