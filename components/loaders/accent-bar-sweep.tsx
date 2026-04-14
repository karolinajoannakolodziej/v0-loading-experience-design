'use client';

import { useState, useEffect } from 'react';

const MESSAGES_PHASE_1 = ['Working…', 'Assembling…', 'Gathering…', 'Organizing…'];
const MESSAGES_PHASE_2 = ['Last moment…', 'Final touches…', 'Just now…'];

interface AccentBarSweepLoaderProps {
  elapsedTime: number;
}

export function AccentBarSweepLoader({ elapsedTime }: AccentBarSweepLoaderProps) {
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

  const barHeight = isPhase2 ? 80 : 0;

  return (
    <div className="w-full max-w-sm">
      <div className="relative">
        {/* Accent bar - grows upward in phase 2 */}
        <div className="absolute -left-4 -right-4 bottom-0 flex">
          <div 
            className={`flex-1 transition-all duration-500 ${
              isPhase2 ? 'bg-gradient-to-t from-amber-400 to-transparent' : 'bg-transparent'
            }`}
            style={{ height: `${barHeight}px` }}
          />
        </div>

        {/* Main content */}
        <div className={`relative p-6 rounded-lg transition-all duration-500 ${
          isPhase2
            ? 'bg-gradient-to-b from-amber-50 to-transparent border-b-2 border-amber-400'
            : 'bg-white border border-slate-200'
        }`}>
          {/* Animated dots */}
          <div className="flex justify-center gap-2 mb-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className={`rounded-full transition-all ${
                  isPhase2
                    ? 'w-2.5 h-2.5 bg-amber-500'
                    : 'w-2 h-2 bg-slate-400'
                }`}
                style={{
                  animation: isPhase2 
                    ? `pulse-intense 1.2s ease-in-out infinite` 
                    : `pulse-slow 2.5s ease-in-out infinite`,
                  animationDelay: `${i * 0.15}s`
                }}
              />
            ))}
          </div>

          {/* Message text */}
          <p className={`text-center transition-all duration-300 ${
            isPhase2
              ? 'text-amber-700 font-bold text-sm'
              : 'text-slate-600 text-xs font-medium'
          }`}>
            {currentMessage}
          </p>
        </div>

        {/* Phase 2 label appears above the bar */}
        {isPhase2 && (
          <div className="mt-4 text-center">
            <p className="text-xs font-bold text-amber-600 tracking-widest">
              ⚡ UNVEILING
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
