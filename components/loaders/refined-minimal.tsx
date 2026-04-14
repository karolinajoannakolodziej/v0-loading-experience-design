'use client';

import { useState, useEffect } from 'react';

const MESSAGES_PHASE_1 = ['Processing…', 'Analyzing…', 'Preparing…', 'One moment…'];
const MESSAGES_PHASE_2 = ['Almost ready…', 'Finalizing…', 'Coming up…'];

interface RefinedMinimalLoaderProps {
  elapsedTime: number;
}

export function RefinedMinimalLoader({ elapsedTime }: RefinedMinimalLoaderProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  const isPhase2 = elapsedTime >= 15000;
  
  const messages = isPhase2 ? MESSAGES_PHASE_2 : MESSAGES_PHASE_1;
  const currentMessage = messages[messageIndex % messages.length];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => prev + 1);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const fillPercentage = isPhase2 ? 100 : ((elapsedTime / 15000) * 60);

  return (
    <div className="w-full max-w-sm">
      {/* Animated progress line */}
      <div className="mb-4">
        <div className="h-0.5 bg-slate-200 rounded-full overflow-hidden">
          <div 
            className={`h-full transition-all ${isPhase2 ? 'bg-emerald-500' : 'bg-slate-400'}`}
            style={{ width: `${fillPercentage}%` }}
          />
        </div>
      </div>
      
      {/* Message text with fade animation */}
      <div className="h-6 flex items-center justify-center">
        <p className={`text-sm transition-all duration-300 ${
          isPhase2 
            ? 'text-emerald-600 font-medium' 
            : 'text-slate-600'
        }`}>
          {currentMessage}
        </p>
      </div>

      {/* Phase 2 indicator */}
      {isPhase2 && (
        <div className="mt-4 flex items-center gap-2 justify-center animate-pulse">
          <div className="w-2 h-2 bg-emerald-500 rounded-full" />
          <p className="text-xs text-emerald-600 font-medium">Message arriving</p>
          <div className="w-2 h-2 bg-emerald-500 rounded-full" />
        </div>
      )}
    </div>
  );
}
