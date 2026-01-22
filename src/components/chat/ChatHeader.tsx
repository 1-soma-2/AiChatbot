import { motion } from 'framer-motion';
import { Bot, RefreshCw } from 'lucide-react';

interface ChatHeaderProps {
  isConnected: boolean;
  onReconnect: () => void;
}

export function ChatHeader({ isConnected, onReconnect }: ChatHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between p-4 border-b border-glass-border"
    >
      <div className="flex items-center gap-3">
        <motion.div
          whileHover={{ rotate: 15 }}
          className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"
        >
          <Bot className="text-primary" size={22} />
        </motion.div>
        
        <div>
          <h1 className="font-semibold text-foreground">AI Assistant</h1>
          <div className="flex items-center gap-2">
            <span className={`status-dot ${isConnected ? 'status-dot-connected' : 'status-dot-disconnected'}`} />
            <span className="text-xs text-muted-foreground">
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>
      </div>

      {!isConnected && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onReconnect}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm hover:bg-secondary/80 transition-colors"
        >
          <RefreshCw size={14} />
          Reconnect
        </motion.button>
      )}
    </motion.div>
  );
}