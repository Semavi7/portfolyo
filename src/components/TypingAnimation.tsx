'use client';

import { useState, useEffect, useCallback } from 'react';

interface TypingAnimationProps {
  texts: string[];
  className?: string;
}

export function TypingAnimation({ texts, className = '' }: TypingAnimationProps) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const animate = useCallback(() => {
    if (!texts.length) return;
    
    const currentText = texts[currentTextIndex];
    
    if (!isDeleting) {
      // Typing
      if (displayedText.length < currentText.length) {
        setDisplayedText(prev => currentText.slice(0, prev.length + 1));
      } else if (!isPaused) {
        // Pause before deleting
        setIsPaused(true);
        return;
      }
    } else {
      // Deleting
      if (displayedText.length > 0) {
        setDisplayedText(prev => prev.slice(0, -1));
      } else {
        // Move to next text
        setIsDeleting(false);
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      }
    }
  }, [displayedText.length, isDeleting, currentTextIndex, texts, isPaused]);

  useEffect(() => {
    if (!texts.length) return;
    
    if (isPaused) {
      const pauseTimer = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, 2000);
      return () => clearTimeout(pauseTimer);
    }
    
    const timer = setTimeout(animate, isDeleting ? 50 : 100);
    return () => clearTimeout(timer);
  }, [animate, isDeleting, isPaused, texts.length]);

  return (
    <span className={className}>
      {displayedText}
      <span className="inline-block w-0.5 h-6 bg-blue-500 ml-1 animate-pulse" />
    </span>
  );
}