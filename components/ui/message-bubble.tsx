'use client';

import { ReactNode } from 'react';

interface MessageBubbleProps {
  variant: 'user' | 'assistant';
  children: ReactNode;
}

export function MessageBubble({ variant, children }: MessageBubbleProps) {
  const isUser = variant === 'user';
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} max-w-2xl`}>
      <div
        className={`px-5 py-3 rounded-2xl shadow-lg transition-all ${
          isUser
            ? 'bg-slate-800 text-white rounded-br-sm'
            : 'bg-white text-slate-900 rounded-bl-sm border border-slate-200'
        }`}
      >
        {children}
      </div>
    </div>
  );
}
