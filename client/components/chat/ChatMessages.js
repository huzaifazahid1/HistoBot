"use client";

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { LoadingBubble } from './LoadingBubble';

export const ChatMessages = ({ messages, user, isTyping }) => {
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const getUserInitial = () => {
    if (!user) return "?";
    if (user.displayName) return user.displayName[0].toUpperCase();
    if (user.email) return user.email[0].toUpperCase();
    return "?";
  };

  return (
    <div className="flex-1 overflow-y-auto py-4 px-4 md:px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex items-start space-x-4 ${
              message.role === 'user' ? 'justify-end' : ''
            }`}
          >
            {message.role === 'assistant' && (
              <div className="flex-shrink-0 w-8 h-8 relative">
                <Image
                  src="/bot1.png"
                  alt="Bot"
                  layout="fill"
                  className="rounded-full"
                />
              </div>
            )}
            <div
              className={`flex-1 max-w-[80%] ${
                message.role === 'user' ? 'ml-auto' : ''
              }`}
            >
              <div
                className={`rounded-2xl p-4 ${
                  message.role === 'user'
                    ? 'bg-blue-600/20 text-white'
                    : 'bg-gray-800/60 backdrop-blur-sm'
                }`}
              >
                <div
                  className="prose prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: message.content }}
                />
              </div>
              <div
                className={`text-xs text-gray-500 mt-1 ${
                  message.role === 'user' ? 'text-right' : 'text-left'
                }`}
              >
                {new Date(message.timestamp).toLocaleTimeString()}
              </div>
            </div>
            {message.role === 'user' && (
              <div className="flex-shrink-0 w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                <span className="text-blue-400 text-sm font-medium">
                  {getUserInitial()}
                </span>
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-8 h-8 relative">
              <Image
                src="/bot1.png"
                alt="Bot"
                layout="fill"
                className="rounded-full"
              />
            </div>
            <LoadingBubble />
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}; 