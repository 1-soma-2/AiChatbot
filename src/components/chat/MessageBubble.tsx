import { motion } from 'framer-motion';
import { User, Bot } from 'lucide-react';
import type { Message } from '@/types/chat';

interface MessageBubbleProps {
  message: Message;
  isStreaming?: boolean;
  isGrouped?: boolean;
  showAvatar?: boolean;
}

export function MessageBubble({ 
  message, 
  isStreaming = false, 
  isGrouped = false,
  showAvatar = true 
}: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`flex items-end gap-3 px-4 ${isGrouped ? 'py-0.5' : 'py-2'} ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar - hidden when grouped but takes space */}
      <div className={`flex-shrink-0 w-8 h-8 ${showAvatar ? '' : 'invisible'}`}>
        {showAvatar && (
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            isUser 
              ? 'bg-primary/20 text-primary' 
              : 'bg-secondary text-muted-foreground'
          }`}>
            {isUser ? <User size={16} /> : <Bot size={16} />}
          </div>
        )}
      </div>

      {/* Message content */}
      <div className={`flex flex-col gap-1 max-w-[75%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={isUser ? 'user-bubble' : 'ai-bubble'}>
          <p className="px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
            {isStreaming && <span className="streaming-cursor" />}
          </p>
        </div>
        {!isGrouped && (
          <span className="text-xs text-muted-foreground px-1">
            {message.timestamp}
          </span>
        )}
      </div>
    </motion.div>
  );
}