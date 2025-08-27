'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ArrowRight, ShoppingCart, Plus, Minus, Trash2, CreditCard } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  quantity: number;
}

interface CartPageProps {
  onBack: () => void;
  cartItems: CartItem[];
  onUpdateCart: (items: CartItem[]) => void;
}

export default function CartPage({ onBack, cartItems, onUpdateCart }: CartPageProps) {
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(productId);
      return;
    }
    
    const updatedItems = cartItems.map(item =>
      item.id === productId ? { ...item, quantity: newQuantity } : item
    );
    onUpdateCart(updatedItems);
  };

  const removeItem = (productId: string) => {
    const updatedItems = cartItems.filter(item => item.id !== productId);
    onUpdateCart(updatedItems);
  };

  const applyPromoCode = () => {
    if (promoCode.toLowerCase() === 'vertex10') {
      setDiscount(0.1); // 10% discount
      alert('تم تطبيق كود الخصم بنجاح! خصم 10%');
    } else if (promoCode.toLowerCase() === 'welcome20') {
      setDiscount(0.2); // 20% discount
      alert('تم تطبيق كود الخصم بنجاح! خصم 20%');
    } else {
      alert('كود الخصم غير صحيح');
    }
  };

  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const discountAmount = subtotal * discount;
  const tax = (subtotal - discountAmount) * 0.15; // 15% VAT
  const total = subtotal - discountAmount + tax;

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('السلة فارغة');
      return;
    }
    
    // Generate order ID
    const orderId = `SHOP-${Date.now().toString().slice(-6)}`;
    
    alert(`تم إنشاء الطلب بنجاح!\nرقم الطلب: ${orderId}\nالمجموع: ${total.toFixed(2)} ر.س`);
    alert(`تم إنشاء الطلب بنجاح!\nرقم الطلب: ${orderId}\nالمجموع: ${total.toFixed(2)} د.ع`);
    
    // Clear cart
    onUpdateCart([]);
    onBack();
  };

  if (cartItems.length === 0) {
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
                <h1 className="text-xl font-bold text-gray-900">سلة التسوق</h1>
                <p className="text-sm text-gray-500">مراجعة طلبك</p>
              </div>
            </div>
          </div>
        </header>

        {/* Empty Cart */}
        <main className="p-4 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              السلة فارغة
            </h3>
            <p className="text-gray-500 mb-6">
              لم تقم بإضافة أي منتجات للسلة بعد
            </p>
            <Button onClick={onBack} className="bg-indigo-600 hover:bg-indigo-700">
              العودة للتسوق
            </Button>
          </div>
        </main>
      </div>
    );
  }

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
              <h1 className="text-xl font-bold text-gray-900">سلة التسوق</h1>
              <p className="text-sm text-gray-500">{cartItems.length} منتج</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="p-4">
        {/* Cart Items */}
        <div className="space-y-4 mb-6">
          {cartItems.map(item => (
            <Card key={item.id}>
              <CardContent className="p-4">
                <div className="flex items-center space-x-4 space-x-reverse">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                    <p className="text-lg font-bold text-indigo-600 mt-1">
                      {item.price} د.ع
                    </p>
                  </div>

                  <div className="flex flex-col items-center space-y-2">
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="font-semibold min-w-[2rem] text-center">
                        {item.quantity}
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => removeItem(item.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Promo Code */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">كود الخصم</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-2 space-x-reverse">
              <Input
                placeholder="أدخل كود الخصم"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="text-right"
              />
              <Button onClick={applyPromoCode} variant="outline">
                تطبيق
              </Button>
            </div>
            {discount > 0 && (
              <p className="text-green-600 text-sm mt-2">
                تم تطبيق خصم {(discount * 100).toFixed(0)}%
              </p>
            )}
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg">ملخص الطلب</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span>المجموع الفرعي:</span>
              <span>{subtotal.toFixed(2)} د.ع</span>
            </div>
            
            {discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>الخصم ({(discount * 100).toFixed(0)}%):</span>
                <span>-{discountAmount.toFixed(2)} د.ع</span>
              </div>
            )}
            
            <div className="flex justify-between">
              <span>ضريبة القيمة المضافة (15%):</span>
              <span>{tax.toFixed(2)} د.ع</span>
            </div>
            
            <div className="border-t pt-3">
              <div className="flex justify-between text-lg font-bold">
                <span>المجموع الكلي:</span>
                <span className="text-indigo-600">{total.toFixed(2)} د.ع</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Checkout Button */}
        <Button 
          onClick={handleCheckout}
          className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
        >
          <CreditCard className="w-5 h-5 ml-2" />
          إتمام الطلب
        </Button>
      </main>
    </div>
  );
}