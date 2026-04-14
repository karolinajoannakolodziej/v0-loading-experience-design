'use client';

import { useEffect, useState } from 'react';

const PHASE_1_MESSAGES = [
  'Working on your answer…',
  'Just a moment…',
  'Putting this together…',
];

const PHASE_2_MESSAGES = [
  'Almost there…',
  'Finishing up…',
  'Ready in a moment…',
];

const PHASE_1_DURATION = 15000; // 15 seconds
const MESSAGE_ROTATION_INTERVAL = 5000; // 5 seconds
const PHASE_TRANSITION_TIME = 15000; // when phase 2 starts

interface AnimatedLoadingProps {
  elapsedTime: number;
}

export function AnimatedLoading({ elapsedTime }: AnimatedLoadingProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  
  const isPhase2 = elapsedTime >= PHASE_TRANSITION_TIME;
  const messages = isPhase2 ? PHASE_2_MESSAGES : PHASE_1_MESSAGES;
  const currentMessage = messages[messageIndex % messages.length];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => prev + 1);
    }, MESSAGE_ROTATION_INTERVAL);
    
    return () => clearInterval(interval);
  }, []);

  const animationClass = isPhase2 ? 'animate-phase-2' : 'animate-phase-1';

  return (
    <div className="flex items-center gap-4 py-6 px-4 bg-white rounded-2xl">
      {/* Animated loading indicator */}
      <div className="flex gap-2">
        <div className={`w-3 h-3 rounded-full bg-slate-300 ${animationClass}`} style={{ animationDelay: '0s' }} />
        <div className={`w-3 h-3 rounded-full bg-slate-300 ${animationClass}`} style={{ animationDelay: '0.2s' }} />
        <div className={`w-3 h-3 rounded-full bg-slate-300 ${animationClass}`} style={{ animationDelay: '0.4s' }} />
      </div>
      
      {/* Rotating message text */}
      <div className="text-sm text-slate-500 flex-1 min-h-5">
        <p className="animate-fade-in-out">{currentMessage}</p>
      </div>
    </div>
  );
}
