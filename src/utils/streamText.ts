// Simulates streaming text output like real AI APIs
export function streamText(
  fullText: string,
  onUpdate: (partialText: string) => void,
  onComplete: () => void,
  options: {
    chunkSize?: { min: number; max: number };
    delayMs?: { min: number; max: number };
  } = {}
): () => void {
  const { 
    chunkSize = { min: 1, max: 4 },
    delayMs = { min: 20, max: 60 }
  } = options;

  const words = fullText.split(' ');
  let currentIndex = 0;
  let currentText = '';
  let timeoutId: ReturnType<typeof setTimeout>;
  let cancelled = false;

  const streamNextChunk = () => {
    if (cancelled || currentIndex >= words.length) {
      if (!cancelled) {
        onComplete();
      }
      return;
    }

    // Random chunk size (1-4 words at a time)
    const wordsToAdd = Math.min(
      Math.floor(Math.random() * (chunkSize.max - chunkSize.min + 1)) + chunkSize.min,
      words.length - currentIndex
    );

    const chunk = words.slice(currentIndex, currentIndex + wordsToAdd).join(' ');
    currentIndex += wordsToAdd;
    
    currentText += (currentText ? ' ' : '') + chunk;
    onUpdate(currentText);

    // Random delay between chunks for realistic feel
    const delay = Math.floor(Math.random() * (delayMs.max - delayMs.min + 1)) + delayMs.min;
    timeoutId = setTimeout(streamNextChunk, delay);
  };

  // Start streaming after initial delay
  timeoutId = setTimeout(streamNextChunk, 300);

  // Return cancel function
  return () => {
    cancelled = true;
    clearTimeout(timeoutId);
  };
}

export function generateMessageId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function formatTimestamp(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
}