'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Eye, EyeOff, Mail, Phone, Lock, Zap } from 'lucide-react';
import { apiService } from '@/lib/api';
import { useAuth } from '@/lib/auth-context';
import ApiTest from './ApiTest';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const { login } = useAuth();
  const [loginType, setLoginType] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [apiError, setApiError] = useState<string>('');

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    // Must start with 07 if 11 digits or 7 if 10 digits
    const phone11Regex = /^07\d{9}$/;
    const phone10Regex = /^7\d{9}$/;
    return phone11Regex.test(phone) || phone10Regex.test(phone);
  };

  const handleLogin = async () => {
    const newErrors: { [key: string]: string } = {};
    setApiError('');

    if (loginType === 'email') {
      if (!email) {
        newErrors.email = 'البريد الإلكتروني مطلوب';
      } else if (!validateEmail(email)) {
        newErrors.email = 'البريد الإلكتروني غير صحيح';
      }
    } else {
      if (!phone) {
        newErrors.phone = 'رقم الهاتف مطلوب';
      } else if (!validatePhone(phone)) {
        newErrors.phone = 'رقم الهاتف يجب أن يبدأ بـ 07 (11 رقم) أو 7 (10 أرقام)';
      }
    }

    if (!password) {
      newErrors.password = 'كلمة المرور مطلوبة';
    } else if (password.length < 6) {
      newErrors.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      try {
        const credentials = {
          usr: loginType === 'email' ? email : phone,
          pwd: password
        };

        const response = await apiService.login(credentials);
        console.log('Login response:', response);
        console.log('Login response type:', typeof response);
        console.log('Login response keys:', response ? Object.keys(response) : 'null');
        
        // Ensure response is properly structured
        if (response && typeof response === 'object' && response.success_key === 1) {
          console.log('Login successful, calling login function');
          login(response);
          onLoginSuccess();
        } else {
          console.log('Login failed, setting error message');
          const errorMessage = response && typeof response === 'object' && response.message 
            ? response.message 
            : 'فشل تسجيل الدخول';
          console.log('Setting error message:', errorMessage);
          setApiError(errorMessage);
        }
      } catch (error) {
        console.error('Login error:', error);
        let errorMessage = 'حدث خطأ في الاتصال بالخادم';
        
        if (error instanceof Error) {
          errorMessage = error.message;
        } else if (typeof error === 'string') {
          errorMessage = error;
        }
        
        setApiError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleForgotPassword = () => {
    setShowForgotPassword(true);
    // Here you would typically show a modal or navigate to forgot password screen
    setTimeout(() => {
      setShowForgotPassword(false);
      alert('تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center pb-8">
          <div className="w-20 h-20 mx-auto bg-indigo-600 rounded-2xl flex items-center justify-center mb-4">
            <Zap className="w-10 h-10 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">
            تسجيل الدخول
          </CardTitle>
          <p className="text-gray-600 mt-2">
            مرحباً بك مرة أخرى في Vertex
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Login Type Toggle */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <Button
              variant={loginType === 'email' ? 'default' : 'ghost'}
              onClick={() => setLoginType('email')}
              className="flex-1 h-10"
            >
              <Mail className="w-4 h-4 ml-2" />
              البريد الإلكتروني
            </Button>
            <Button
              variant={loginType === 'phone' ? 'default' : 'ghost'}
              onClick={() => setLoginType('phone')}
              className="flex-1 h-10"
            >
              <Phone className="w-4 h-4 ml-2" />
              رقم الهاتف
            </Button>
          </div>

          {/* Email/Phone Input */}
          <div className="space-y-2">
            <Label htmlFor={loginType}>
              {loginType === 'email' ? 'البريد الإلكتروني' : 'رقم الهاتف'}
            </Label>
            {loginType === 'email' ? (
              <Input
                id="email"
                type="email"
                placeholder="example@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`h-12 ${errors.email ? 'border-red-500' : ''}`}
              />
            ) : (
              <Input
                id="phone"
                type="tel"
                placeholder="07xxxxxxxx أو 7xxxxxxxx"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`h-12 ${errors.phone ? 'border-red-500' : ''}`}
              />
            )}
            {errors[loginType] && (
              <p className="text-red-500 text-sm">{errors[loginType]}</p>
            )}
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <Label htmlFor="password">كلمة المرور</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="أدخل كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`h-12 pl-12 ${errors.password ? 'border-red-500' : ''}`}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute left-0 top-0 h-12 px-3 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4 text-gray-500" />
                ) : (
                  <Eye className="w-4 h-4 text-gray-500" />
                )}
              </Button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password}</p>
            )}
          </div>

          {/* API Error Display */}
          {apiError && (
            <Alert className="border-red-500 bg-red-50">
              <AlertDescription className="text-red-700">
                {typeof apiError === 'string' ? apiError : JSON.stringify(apiError)}
              </AlertDescription>
            </Alert>
          )}

          {/* Forgot Password */}
          <div className="text-left">
            <Button
              variant="link"
              onClick={handleForgotPassword}
              className="p-0 h-auto text-indigo-600 hover:text-indigo-700"
              disabled={showForgotPassword}
            >
              {showForgotPassword ? 'جاري الإرسال...' : 'نسيت كلمة المرور؟'}
            </Button>
          </div>

          {/* Login Button */}
          <Button
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full h-12 text-lg font-semibold bg-indigo-600 hover:bg-indigo-700 rounded-lg"
          >
            {isLoading ? (
              <div className="flex items-center">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin ml-2"></div>
                جاري تسجيل الدخول...
              </div>
            ) : (
              <>
                <Lock className="w-5 h-5 ml-2" />
                تسجيل الدخول
              </>
            )}
          </Button>

          {showForgotPassword && (
            <Alert>
              <AlertDescription>
                جاري إرسال رابط إعادة تعيين كلمة المرور...
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
      
      {/* Temporary API Test Component */}
      <div className="mt-8">
        <ApiTest />
      </div>
    </div>
  );
}