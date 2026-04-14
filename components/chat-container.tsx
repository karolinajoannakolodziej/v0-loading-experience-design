'use client';

import { useState, useEffect, useRef } from 'react';
import { ChatMessage } from './chat-message';
import { Button } from './ui/button';

const LOADING_DURATION = 20000; // 20 seconds

interface Message {
  id: string;
  variant: 'user' | 'assistant';
  content: string;
  isLoading?: boolean;
}

export function ChatContainer() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      variant: 'user',
      content: 'check me some info on the about page',
    },
  ]);
  
  const [isLoading, setIsLoading] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const loadingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    if (!isLoading) return;

    loadingIntervalRef.current = setInterval(() => {
      setElapsedTime((prev) => {
        const newTime = prev + 100;
        if (newTime >= LOADING_DURATION) {
          // Add final message first, then stop loading
          setMessages((prev) => [
            ...prev,
            {
              id: Date.now().toString(),
              variant: 'assistant',
              content:
                'The about page would typically contain information about the organization, its mission, values, team members, and history. For this chat interface, I&apos;m showcasing a sophisticated loading experience with a two-phase animation system that keeps users engaged while waiting for AI responses.',
            },
          ]);
          
          setIsLoading(false);
          setElapsedTime(0);
          return 0;
        }
        return newTime;
      });
    }, 100);

    return () => {
      if (loadingIntervalRef.current) {
        clearInterval(loadingIntervalRef.current);
      }
    };
  }, [isLoading]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      variant: 'user',
      content: inputValue,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col">
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            variant={message.variant}
            content={message.content}
          />
        ))}

        {isLoading && (
          <ChatMessage
            variant="assistant"
            isLoading={true}
            elapsedTime={elapsedTime}
          />
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-slate-200 bg-white p-4 rounded-t-2xl">
        <div className="flex gap-3 max-w-4xl mx-auto">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Write a message..."
            className="flex-1 px-4 py-3 rounded-2xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent bg-white text-slate-900 placeholder-slate-400"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            size="sm"
            className="rounded-full px-6 bg-slate-800 hover:bg-slate-700 text-white"
          >
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}
