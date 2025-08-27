'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Search, ShoppingCart, Plus, Minus, Filter } from 'lucide-react';

interface ShoppingPageProps {
  onBack: () => void;
  onViewCart: (cartItems: CartItem[]) => void;
}

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  inStock: boolean;
}

interface CartItem extends Product {
  quantity: number;
}

export default function ShoppingPage({ onBack, onViewCart }: ShoppingPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const products: Product[] = [
    {
      id: '1',
      name: 'تاج زيركون كامل',
      description: 'تاج زيركون عالي الجودة مع تشطيب ممتاز',
      price: 450,
      image: 'https://images.pexels.com/photos/6812540/pexels-photo-6812540.jpeg?auto=compress&cs=tinysrgb&w=300',
      category: 'crowns',
      inStock: true
    },
    {
      id: '2',
      name: 'جسر PFM ثلاثي',
      description: 'جسر معدني خزفي لثلاث وحدات',
      price: 850,
      image: 'https://images.pexels.com/photos/6812542/pexels-photo-6812542.jpeg?auto=compress&cs=tinysrgb&w=300',
      category: 'bridges',
      inStock: true
    },
    {
      id: '3',
      name: 'قشرة E-Max',
      description: 'قشرة خزفية عالية الشفافية',
      price: 380,
      image: 'https://images.pexels.com/photos/6812544/pexels-photo-6812544.jpeg?auto=compress&cs=tinysrgb&w=300',
      category: 'veneers',
      inStock: true
    },
    {
      id: '4',
      name: 'حشوة Inlay ذهبية',
      description: 'حشوة داخلية من الذهب الخالص',
      price: 650,
      image: 'https://images.pexels.com/photos/6812546/pexels-photo-6812546.jpeg?auto=compress&cs=tinysrgb&w=300',
      category: 'fillings',
      inStock: false
    },
    {
      id: '5',
      name: 'واقي ليلي مخصص',
      description: 'واقي أسنان ليلي مصنوع خصيصاً',
      price: 180,
      image: 'https://images.pexels.com/photos/6812548/pexels-photo-6812548.jpeg?auto=compress&cs=tinysrgb&w=300',
      category: 'appliances',
      inStock: true
    },
    {
      id: '6',
      name: 'تقويم شفاف',
      description: 'جهاز تقويم شفاف قابل للإزالة',
      price: 1200,
      image: 'https://images.pexels.com/photos/6812550/pexels-photo-6812550.jpeg?auto=compress&cs=tinysrgb&w=300',
      category: 'orthodontics',
      inStock: true
    }
  ];

  const categories = [
    { id: 'all', name: 'جميع المنتجات' },
    { id: 'crowns', name: 'التيجان' },
    { id: 'bridges', name: 'الجسور' },
    { id: 'veneers', name: 'القشور' },
    { id: 'fillings', name: 'الحشوات' },
    { id: 'appliances', name: 'الأجهزة' },
    { id: 'orthodontics', name: 'التقويم' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === productId);
      if (existingItem && existingItem.quantity > 1) {
        return prev.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
      return prev.filter(item => item.id !== productId);
    });
  };

  const getItemQuantity = (productId: string) => {
    const item = cartItems.find(item => item.id === productId);
    return item ? item.quantity : 0;
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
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
              <h1 className="text-xl font-bold text-gray-900">التسوق من المتجر</h1>
              <p className="text-sm text-gray-500">منتجات طبية عالية الجودة</p>
            </div>
          </div>
          
          <Button 
            variant="outline" 
            size="sm" 
            className="relative"
            onClick={() => onViewCart(cartItems)}
          >
            <ShoppingCart className="w-5 h-5" />
            {getTotalItems() > 0 && (
              <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs min-w-[20px] h-5 flex items-center justify-center rounded-full">
                {getTotalItems()}
              </Badge>
            )}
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
              placeholder="البحث في المنتجات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10 text-right"
            />
          </div>

          {/* Categories */}
          <div className="flex overflow-x-auto gap-2 pb-2">
            {categories.map(category => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="whitespace-nowrap"
              >
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map(product => (
            <Card key={product.id} className="overflow-hidden">
              <div className="aspect-square bg-gray-100 relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <Badge variant="destructive">غير متوفر</Badge>
                  </div>
                )}
              </div>
              
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{product.description}</p>
                
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-bold text-indigo-600">
                    {product.price} د.ع
                  </span>
                  {product.inStock && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      متوفر
                    </Badge>
                  )}
                </div>

                {product.inStock && (
                  <div className="flex items-center justify-between">
                    {getItemQuantity(product.id) > 0 ? (
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => removeFromCart(product.id)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="font-semibold min-w-[2rem] text-center">
                          {getItemQuantity(product.id)}
                        </span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => addToCart(product)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => addToCart(product)}
                        className="w-full"
                      >
                        <Plus className="w-4 h-4 ml-2" />
                        إضافة للسلة
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              لا توجد منتجات
            </h3>
            <p className="text-gray-500">
              لم نجد منتجات تطابق بحثك
            </p>
          </div>
        )}
      </main>
    </div>
  );
}