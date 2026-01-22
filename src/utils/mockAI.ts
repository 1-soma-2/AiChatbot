// Predefined AI responses for offline mock chatbot
export const mockResponses = [
  // Greetings
  "Hello! I'm your AI assistant. I'm here to help you with anything you need. How can I assist you today?",
  "Hey there! Great to see you. I'm a simulated AI, but I'll do my best to be helpful. What's on your mind?",
  "Welcome! I'm an AI simulation designed to showcase frontend development skills. Feel free to ask me anything!",
  
  // AI explanations
  "Artificial Intelligence is a fascinating field that combines computer science, mathematics, and cognitive psychology. Modern AI systems like me use neural networks trained on vast amounts of data to understand and generate human-like text.",
  "Large Language Models work by predicting the most likely next word in a sequence. They're trained on billions of text examples to understand context, grammar, and even nuance in human communication.",
  "The future of AI is incredibly exciting! We're seeing advancements in reasoning, creativity, and multimodal understanding. AI assistants are becoming more helpful and accessible every day.",
  
  // Programming tips
  "Here's a pro tip: Always write clean, readable code. Future you (and your teammates) will thank you. Use meaningful variable names, add comments where logic gets complex, and break large functions into smaller, reusable pieces.",
  "When debugging, remember the rubber duck method! Explain your code line by line to an imaginary duck (or a real one). You'll often find the bug just by articulating what each part should do.",
  "TypeScript is a game-changer for large projects. The type safety catches bugs at compile time, and the autocomplete makes development so much faster. Highly recommend it!",
  
  // Motivation
  "Remember: every expert was once a beginner. The key is consistency. Even 30 minutes of focused practice every day adds up to over 180 hours per year. Keep going! 💪",
  "Imposter syndrome is real, but here's the truth: if you're worried about not being good enough, it means you care about quality. That's a great trait! Just keep learning and building.",
  "The best time to start was yesterday. The second best time is now. Whatever project you've been putting off, take the first small step today.",
  
  // Frontend development advice
  "For modern frontend development, I recommend focusing on these core skills: React/Vue fundamentals, TypeScript, CSS (especially Flexbox and Grid), and understanding state management patterns.",
  "Performance matters! Use React.memo wisely, implement lazy loading for routes and heavy components, and always optimize images. Users notice when your app feels snappy.",
  "Accessibility isn't optional—it's essential. Use semantic HTML, ensure keyboard navigation works, add proper ARIA labels, and test with screen readers. Building inclusive apps makes you a better developer.",
  "Component architecture is key: keep components small and focused, lift state up when needed, and use custom hooks to share logic. Your codebase will be much easier to maintain.",
  
  // Technical concepts
  "React's virtual DOM is like a blueprint. Instead of directly manipulating the expensive real DOM, React first updates a lightweight copy, calculates the minimal changes needed, then applies only those changes. Efficient!",
  "CSS Grid and Flexbox serve different purposes. Use Flexbox for one-dimensional layouts (rows OR columns) and Grid for two-dimensional layouts (rows AND columns). Together, they're incredibly powerful!",
  "State management in React has evolved beautifully. For simple apps, useState and useContext work great. For complex state, consider Zustand or Jotai—they're simpler than Redux but just as powerful."
];

export function getRandomResponse(): string {
  const randomIndex = Math.floor(Math.random() * mockResponses.length);
  return mockResponses[randomIndex];
}

export function getContextualResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();
  
  // Simple keyword matching for more contextual responses
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
    return mockResponses[Math.floor(Math.random() * 3)]; // First 3 are greetings
  }
  
  if (lowerMessage.includes('ai') || lowerMessage.includes('artificial intelligence') || lowerMessage.includes('llm')) {
    return mockResponses[3 + Math.floor(Math.random() * 3)]; // AI explanations
  }
  
  if (lowerMessage.includes('code') || lowerMessage.includes('programming') || lowerMessage.includes('debug')) {
    return mockResponses[6 + Math.floor(Math.random() * 3)]; // Programming tips
  }
  
  if (lowerMessage.includes('motivat') || lowerMessage.includes('help') || lowerMessage.includes('stuck')) {
    return mockResponses[9 + Math.floor(Math.random() * 3)]; // Motivation
  }
  
  if (lowerMessage.includes('react') || lowerMessage.includes('frontend') || lowerMessage.includes('css') || lowerMessage.includes('component')) {
    return mockResponses[12 + Math.floor(Math.random() * 4)]; // Frontend advice
  }
  
  // Default to random response
  return getRandomResponse();
}