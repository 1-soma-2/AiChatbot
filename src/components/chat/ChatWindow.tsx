import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatHeader } from './ChatHeader';
import { ChatInput } from './ChatInput';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { getContextualResponse } from '@/utils/mockAI';
import { streamText, generateMessageId, formatTimestamp } from '@/utils/streamText';
import type { Message } from '@/types/chat';

export function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const cancelStreamRef = useRef<(() => void) | null>(null);

  // Simulate connection on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsConnected(true);
      
      const welcomeMessage: Message = {
        id: generateMessageId(),
        role: 'ai',
        content: "Hello! I'm your AI assistant simulation. This is a frontend-only demo showcasing modern React patterns and beautiful UI design. Ask me anything about AI, programming, or frontend development!",
        timestamp: formatTimestamp(new Date())
      };
      setMessages([welcomeMessage]);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Smooth auto-scroll
  const scrollToBottom = useCallback(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  const handleReconnect = useCallback(() => {
    setIsConnected(false);
    setTimeout(() => setIsConnected(true), 1500);
  }, []);

  const handleSend = useCallback((content: string) => {
    if (!isConnected) return;

    const userMessage: Message = {
      id: generateMessageId(),
      role: 'user',
      content,
      timestamp: formatTimestamp(new Date())
    };
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    const thinkingTime = 500 + Math.random() * 1000;
    
    setTimeout(() => {
      setIsTyping(false);
      
      const aiResponse = getContextualResponse(content);
      const aiMessageId = generateMessageId();
      
      const aiMessage: Message = {
        id: aiMessageId,
        role: 'ai',
        content: '',
        timestamp: formatTimestamp(new Date())
      };
      
      setMessages(prev => [...prev, aiMessage]);
      setStreamingMessageId(aiMessageId);

      cancelStreamRef.current = streamText(
        aiResponse,
        (partialText) => {
          setMessages(prev => 
            prev.map(msg => 
              msg.id === aiMessageId 
                ? { ...msg, content: partialText }
                : msg
            )
          );
        },
        () => {
          setStreamingMessageId(null);
        }
      );
    }, thinkingTime);
  }, [isConnected]);

  useEffect(() => {
    return () => {
      if (cancelStreamRef.current) {
        cancelStreamRef.current();
      }
    };
  }, []);

  // Message grouping logic
  const getMessageProps = (index: number) => {
    const current = messages[index];
    const prev = messages[index - 1];
    const next = messages[index + 1];
    
    const isGroupedWithPrev = prev?.role === current.role;
    const isGroupedWithNext = next?.role === current.role;
    const showAvatar = !isGroupedWithNext;
    
    return { isGrouped: isGroupedWithPrev, showAvatar };
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="glass-container w-full max-w-2xl h-[85vh] max-h-[700px] flex flex-col overflow-hidden"
    >
      <ChatHeader isConnected={isConnected} onReconnect={handleReconnect} />
      
      <div 
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto overflow-x-hidden py-4"
      >
        <AnimatePresence mode="popLayout">
          {messages.map((message, index) => {
            const { isGrouped, showAvatar } = getMessageProps(index);
            return (
              <MessageBubble
                key={message.id}
                message={message}
                isStreaming={message.id === streamingMessageId}
                isGrouped={isGrouped}
                showAvatar={showAvatar}
              />
            );
          })}
        </AnimatePresence>
        
        <AnimatePresence>
          {isTyping && <TypingIndicator />}
        </AnimatePresence>
        
        <div ref={messagesEndRef} />
      </div>

      <ChatInput 
        onSend={handleSend} 
        disabled={isTyping || streamingMessageId !== null || !isConnected} 
      />
    </motion.div>
  );
}