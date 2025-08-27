'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Clock, Hand } from 'lucide-react';

interface PunchInOutPageProps {
  onBack: () => void;
}

interface PunchRecord {
  date: string;
  punchIn: string | null;
  punchOut: string | null;
  totalHours: string;
}

export default function PunchInOutPage({ onBack }: PunchInOutPageProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isPunchedIn, setIsPunchedIn] = useState(false);
  const [punchInTime, setPunchInTime] = useState<string | null>(null);
  const [todayRecord, setTodayRecord] = useState<PunchRecord>({
    date: new Date().toLocaleDateString('en-GB'),
    punchIn: null,
    punchOut: null,
    totalHours: '00:00'
  });

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Check if already punched in today (simulate from localStorage)
  useEffect(() => {
    const today = new Date().toLocaleDateString('en-GB');
    const savedPunchIn = localStorage.getItem(`punchIn_${today}`);
    const savedPunchOut = localStorage.getItem(`punchOut_${today}`);
    
    if (savedPunchIn) {
      setIsPunchedIn(!savedPunchOut);
      setPunchInTime(savedPunchIn);
      setTodayRecord(prev => ({
        ...prev,
        punchIn: savedPunchIn,
        punchOut: savedPunchOut,
        totalHours: savedPunchOut ? calculateTotalHours(savedPunchIn, savedPunchOut) : '00:00'
      }));
    }
  }, []);

  const calculateTotalHours = (punchIn: string, punchOut: string) => {
    const inTime = new Date(`${new Date().toDateString()} ${punchIn}`);
    const outTime = new Date(`${new Date().toDateString()} ${punchOut}`);
    const diff = outTime.getTime() - inTime.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  const handlePunchIn = () => {
    const time = currentTime.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit' 
    });
    const today = new Date().toLocaleDateString('en-GB');
    
    setIsPunchedIn(true);
    setPunchInTime(time);
    localStorage.setItem(`punchIn_${today}`, time);
    
    setTodayRecord(prev => ({
      ...prev,
      punchIn: time
    }));
  };

  const handlePunchOut = () => {
    const time = currentTime.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit' 
    });
    const today = new Date().toLocaleDateString('en-GB');
    
    setIsPunchedIn(false);
    localStorage.setItem(`punchOut_${today}`, time);
    
    const totalHours = punchInTime ? calculateTotalHours(punchInTime, time) : '00:00';
    
    setTodayRecord(prev => ({
      ...prev,
      punchOut: time,
      totalHours
    }));
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: true, 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short',
      day: '2-digit',
      year: 'numeric',
      weekday: 'long'
    });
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
              <h1 className="text-xl font-bold text-gray-900">تسجيل الحضور</h1>
              <p className="text-sm text-gray-500">إدارة أوقات العمل</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="p-4">
        {/* Current Time Display */}
        <Card className="mb-6 bg-gradient-to-br from-gray-100 to-gray-200">
          <CardContent className="p-8 text-center">
            <div className="text-4xl font-light text-gray-800 mb-2">
              {formatTime(currentTime)}
            </div>
            <div className="text-gray-600">
              {formatDate(currentTime)}
            </div>
          </CardContent>
        </Card>

        {/* Punch In/Out Button */}
        <Card className="mb-6">
          <CardContent className="p-8 text-center">
            <div className="w-48 h-48 mx-auto mb-6 relative">
              {/* Outer Circle */}
              <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center shadow-inner">
                {/* Inner Circle */}
                <div className="w-40 h-40 rounded-full bg-white flex items-center justify-center shadow-lg">
                  <Button
                    onClick={isPunchedIn ? handlePunchOut : handlePunchIn}
                    className={`w-32 h-32 rounded-full text-lg font-semibold ${
                      isPunchedIn 
                        ? 'bg-red-500 hover:bg-red-600 text-white' 
                        : 'bg-white hover:bg-gray-50 text-red-500 border-2 border-red-500'
                    }`}
                  >
                    <div className="flex flex-col items-center">
                      <Hand className="w-8 h-8 mb-2" />
                      <span className="text-sm">
                        {isPunchedIn ? 'PUNCH OUT' : 'PUNCH IN'}
                      </span>
                    </div>
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Today's Record */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 space-x-reverse">
              <Clock className="w-5 h-5 text-indigo-600" />
              <span>سجل اليوم</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              {/* Punch In */}
              <div className="text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-6 h-6 text-red-600" />
                </div>
                <div className="text-lg font-bold text-gray-900">
                  {todayRecord.punchIn || '--:--'}
                </div>
                <div className="text-sm text-gray-500">Punch In</div>
              </div>

              {/* Punch Out */}
              <div className="text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-6 h-6 text-red-600" />
                </div>
                <div className="text-lg font-bold text-gray-900">
                  {todayRecord.punchOut || '--:--'}
                </div>
                <div className="text-sm text-gray-500">Punch Out</div>
              </div>

              {/* Total Hours */}
              <div className="text-center">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-6 h-6 text-red-600" />
                </div>
                <div className="text-lg font-bold text-gray-900">
                  {todayRecord.totalHours}
                </div>
                <div className="text-sm text-gray-500">Total Hours</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Status Message */}
        {isPunchedIn && (
          <Card className="mt-4 bg-green-50 border-green-200">
            <CardContent className="p-4 text-center">
              <p className="text-green-800 font-medium">
                أنت مسجل حضور منذ {punchInTime}
              </p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}