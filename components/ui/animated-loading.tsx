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

const PHASE_3_MESSAGES = [
  'Revealing now…',
  'Here it comes…',
  'Just for you…',
];

const PHASE_1_DURATION = 10000; // 10 seconds
const PHASE_2_DURATION = 5000; // 5 seconds (10-15s)
const PHASE_3_START = 15000; // 15 seconds onwards
const MESSAGE_ROTATION_INTERVAL = 5000; // 5 seconds

interface AnimatedLoadingProps {
  elapsedTime: number;
}

export function AnimatedLoading({ elapsedTime }: AnimatedLoadingProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  
  let phase = 1;
  let messages = PHASE_1_MESSAGES;
  
  if (elapsedTime >= PHASE_3_START) {
    phase = 3;
    messages = PHASE_3_MESSAGES;
  } else if (elapsedTime >= PHASE_1_DURATION) {
    phase = 2;
    messages = PHASE_2_MESSAGES;
  }
  
  const currentMessage = messages[messageIndex % messages.length];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => prev + 1);
    }, MESSAGE_ROTATION_INTERVAL);
    
    return () => clearInterval(interval);
  }, []);

  const animationClass = 
    phase === 3 ? 'animate-phase-3' : 
    phase === 2 ? 'animate-phase-2' : 
    'animate-phase-1';

  return (
    <div className="flex items-center gap-4 py-6 px-4 bg-white rounded-2xl">
      {/* Animated loading indicator */}
      <div className="flex gap-2">
        <div className={`w-3 h-3 rounded-full bg-slate-300 ${animationClass}`} style={{ animationDelay: '0s' }} />
        <div className={`w-3 h-3 rounded-full bg-slate-300 ${animationClass}`} style={{ animationDelay: '0.15s' }} />
        <div className={`w-3 h-3 rounded-full bg-slate-300 ${animationClass}`} style={{ animationDelay: '0.3s' }} />
      </div>
      
      {/* Rotating message text */}
      <div className="text-sm text-slate-500 flex-1 min-h-5">
        <p className="animate-fade-in-out">{currentMessage}</p>
      </div>
    </div>
  );
}
