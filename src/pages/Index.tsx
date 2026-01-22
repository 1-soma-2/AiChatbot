import { motion } from 'framer-motion';
import { ChatWindow } from '@/components/chat/ChatWindow';
import { Sparkles } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/20 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.08, 0.12, 0.08],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-primary/15 blur-3xl"
        />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-6 relative z-10"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className="text-primary" size={24} />
          <h1 className="text-2xl font-bold text-foreground">AI Simulation</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          A frontend-only AI chatbot demo • No backend required
        </p>
      </motion.div>

      {/* Chat Window */}
      <ChatWindow />

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 text-xs text-muted-foreground/60 text-center"
      >
        Built with React, TypeScript, Tailwind CSS & Framer Motion
      </motion.p>
    </div>
  );
};

export default Index;