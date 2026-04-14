'use client';

import { useState, useEffect } from 'react';

const MESSAGES_PHASE_1 = ['Thinking…', 'Composing…', 'Crafting…', 'Working…'];
const MESSAGES_PHASE_2 = ['Revealing now…', 'Here it comes…', 'Incoming…'];

// Phase 2 starts at 75% of total loading time (25% reserved for reveal)
const PHASE_2_THRESHOLD = 0.75;

interface GradientPulseLoaderProps {
  elapsedTime: number;
  totalTime?: number;
}

export function GradientPulseLoader({ elapsedTime, totalTime = 20000 }: GradientPulseLoaderProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  const phase2StartTime = totalTime * PHASE_2_THRESHOLD;
  const isPhase2 = elapsedTime >= phase2StartTime;
  
  const messages = isPhase2 ? MESSAGES_PHASE_2 : MESSAGES_PHASE_1;
  const currentMessage = messages[messageIndex % messages.length];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => prev + 1);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`rounded-2xl shadow-sm transition-all max-w-2xl ${
      isPhase2 
        ? 'scale-105 shadow-2xl shadow-blue-300 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500'
        : 'scale-100 shadow-lg bg-gradient-to-r from-slate-100 to-slate-50'
    }`}
    style={{
      animation: isPhase2 ? 'gradient-shift 2s ease-in-out infinite' : 'none'
    }}
    >
      <div className="px-5 py-3 flex items-center gap-3">
        {/* Animated dots */}
        <div className="flex gap-2 flex-shrink-0">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`rounded-full transition-all ${
                isPhase2
                  ? 'w-3 h-3 bg-white'
                  : 'w-2 h-2 bg-slate-400'
              }`}
              style={{
                animation: isPhase2 ? `bounce 0.8s ease-in-out infinite` : `pulse-slow 2s ease-in-out infinite`,
                animationDelay: `${i * 0.15}s`
              }}
            />
          ))}
        </div>

        {/* Message text */}
        <p className={`transition-all duration-300 font-medium whitespace-nowrap ${
          isPhase2
            ? 'text-white text-sm'
            : 'text-slate-600 text-sm'
        }`}>
          {currentMessage}
        </p>
      </div>
    </div>
  );
}
