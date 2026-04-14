'use client';

import { ReactNode } from 'react';
import { MessageBubble } from './ui/message-bubble';
import { GradientPulseLoader } from './loaders/gradient-pulse';

interface ChatMessageProps {
  variant: 'user' | 'assistant';
  content?: ReactNode;
  isLoading?: boolean;
  elapsedTime?: number;
}

export function ChatMessage({
  variant,
  content,
  isLoading = false,
  elapsedTime = 0,
}: ChatMessageProps) {
  return (
    <div className="flex justify-start">
      {variant === 'assistant' && isLoading ? (
        <GradientPulseLoader elapsedTime={elapsedTime} />
      ) : (
        <MessageBubble variant={variant}>
          <p className="text-sm leading-relaxed">{content}</p>
        </MessageBubble>
      )}
    </div>
  );
}
