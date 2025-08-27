'use client';

import { Zap } from 'lucide-react';

export default function SplashScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 flex items-center justify-center">
      <div className="text-center">
        <div className="mb-8 relative">
          <div className="w-32 h-32 mx-auto bg-white/20 rounded-3xl backdrop-blur-sm flex items-center justify-center mb-6 animate-pulse">
            <Zap className="w-16 h-16 text-white" />
          </div>
          <div className="absolute inset-0 w-32 h-32 mx-auto bg-white/10 rounded-3xl animate-ping"></div>
        </div>
        
        <h1 className="text-4xl font-bold text-white mb-4 tracking-wider">
          Vertex
        </h1>
        
        <div className="flex justify-center">
          <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
        </div>
      </div>
    </div>
  );
}