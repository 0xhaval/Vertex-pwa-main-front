'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { X, Camera, CheckCircle } from 'lucide-react';

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScanSuccess: (result: string) => void;
  orderId: string;
}

export default function QRScannerModal({ isOpen, onClose, onScanSuccess, orderId }: QRScannerModalProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isOpen && !stream) {
      startCamera();
    }
    
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isOpen]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: 'environment', // Use back camera
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });
      
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setIsScanning(true);
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('لا يمكن الوصول إلى الكاميرا. يرجى التأكد من الأذونات.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsScanning(false);
  };

  const handleClose = () => {
    stopCamera();
    setScanResult(null);
    onClose();
  };

  const simulateScan = () => {
    // Simulate QR code scanning
    const mockQRResult = `ORDER_${orderId}_DELIVERED`;
    setScanResult(mockQRResult);
    setIsScanning(false);
    
    setTimeout(() => {
      onScanSuccess(mockQRResult);
      handleClose();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-lg">مسح رمز QR</CardTitle>
          <Button variant="ghost" size="sm" onClick={handleClose}>
            <X className="w-4 h-4" />
          </Button>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {scanResult ? (
            // Success State
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-green-800 mb-2">
                تم المسح بنجاح!
              </h3>
              <p className="text-gray-600 mb-4">
                سيتم تحديث حالة الطلب إلى "تم التسليم"
              </p>
              <div className="bg-gray-100 p-3 rounded-lg">
                <p className="text-sm font-mono text-gray-700">{scanResult}</p>
              </div>
            </div>
          ) : (
            // Camera View
            <div className="space-y-4">
              <div className="relative bg-black rounded-lg overflow-hidden" style={{ aspectRatio: '4/3' }}>
                {isScanning ? (
                  <>
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Scanning Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-48 h-48 border-2 border-white rounded-lg relative">
                        <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-indigo-500 rounded-tl-lg"></div>
                        <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-indigo-500 rounded-tr-lg"></div>
                        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-indigo-500 rounded-bl-lg"></div>
                        <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-indigo-500 rounded-br-lg"></div>
                        
                        {/* Scanning Line Animation */}
                        <div className="absolute inset-x-0 top-0 h-0.5 bg-indigo-500 animate-pulse"></div>
                      </div>
                    </div>
                    
                    {/* Instructions */}
                    <div className="absolute bottom-4 left-4 right-4 text-center">
                      <p className="text-white text-sm bg-black/50 px-3 py-2 rounded-lg">
                        وجه الكاميرا نحو رمز QR
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center text-white">
                      <Camera className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>جاري تشغيل الكاميرا...</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="text-center space-y-2">
                <p className="text-gray-600 text-sm">
                  طلب رقم: <span className="font-semibold">{orderId}</span>
                </p>
                <p className="text-gray-500 text-xs">
                  امسح رمز QR لتحديث حالة الطلب إلى "تم التسليم"
                </p>
              </div>

              {/* Demo Button - Remove in production */}
              <Button 
                onClick={simulateScan}
                className="w-full bg-indigo-600 hover:bg-indigo-700"
                disabled={!isScanning}
              >
                محاكاة المسح (للتجربة)
              </Button>

              <div className="flex space-x-2 space-x-reverse">
                <Button 
                  onClick={handleClose}
                  variant="outline" 
                  className="flex-1"
                >
                  إلغاء
                </Button>
                <Button 
                  onClick={startCamera}
                  className="flex-1"
                  disabled={isScanning}
                >
                  <Camera className="w-4 h-4 ml-2" />
                  {isScanning ? 'جاري المسح...' : 'إعادة تشغيل'}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}