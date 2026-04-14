'use client';

import { useState, useEffect } from 'react';

const MESSAGES_PHASE_1 = ['Generating…', 'Building…', 'Processing…', 'Handling…'];
const MESSAGES_PHASE_2 = ['Unveiling…', 'Ready to show…', 'Displaying…'];

interface ExpandableContainerLoaderProps {
  elapsedTime: number;
}

export function ExpandableContainerLoader({ elapsedTime }: ExpandableContainerLoaderProps) {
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

  const scale = isPhase2 ? 1.15 : 1;
  const shadowIntensity = isPhase2 ? '0 20px 60px -15px rgba(59, 130, 246, 0.5)' : '0 10px 25px -5px rgba(15, 23, 42, 0.1)';

  return (
    <div className="w-full max-w-sm flex justify-center">
      {/* Container with expandable effect */}
      <div 
        className={`px-8 py-6 rounded-2xl transition-all duration-500 ${
          isPhase2
            ? 'bg-blue-50 border-2 border-blue-400'
            : 'bg-slate-50 border border-slate-200'
        }`}
        style={{
          transform: `scale(${scale})`,
          boxShadow: shadowIntensity
        }}
      >
        {/* Loader dots with enhanced animation in phase 2 */}
        <div className="flex justify-center gap-3 mb-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`rounded-full transition-all ${
                isPhase2
                  ? 'w-3 h-3 bg-blue-500'
                  : 'w-2 h-2 bg-slate-400'
              }`}
              style={{
                animation: isPhase2 
                  ? `bounce 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite` 
                  : `pulse-slow 2.5s ease-in-out infinite`,
                animationDelay: `${i * 0.1}s`
              }}
            />
          ))}
        </div>

        {/* Message text */}
        <p className={`text-center transition-all duration-300 ${
          isPhase2
            ? 'text-blue-700 font-semibold text-sm'
            : 'text-slate-600 font-medium text-xs'
        }`}>
          {currentMessage}
        </p>

        {/* Phase 2 accent glow */}
        {isPhase2 && (
          <div className="mt-4 text-center">
            <div className="inline-block">
              <p className="text-xs text-blue-600 font-bold tracking-wide">
                INCOMING MESSAGE
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
