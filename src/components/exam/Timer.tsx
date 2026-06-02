"use client";

import React, { useEffect, useState } from 'react';
import { Timer as TimerIcon, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TimerProps {
  startTime: number;
  durationSeconds: number;
  onTimeUp: () => void;
  isPaused?: boolean;
}

export function Timer({ startTime, durationSeconds, onTimeUp, isPaused }: TimerProps) {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const remaining = Math.max(0, durationSeconds - elapsed);
      return remaining;
    };

    setTimeLeft(calculateTimeLeft());

    if (isPaused) return;

    const timer = setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);
      if (remaining <= 0) {
        clearInterval(timer);
        onTimeUp();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [startTime, durationSeconds, onTimeUp, isPaused]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isUrgent = timeLeft < 600; // 10 minutes

  return (
    <div className={cn(
      "flex items-center gap-2 px-4 py-2 rounded-full font-mono text-lg font-bold transition-colors",
      isUrgent ? "bg-destructive text-destructive-foreground animate-pulse" : "bg-primary/10 text-primary"
    )}>
      {isUrgent ? <AlertCircle className="w-5 h-5" /> : <TimerIcon className="w-5 h-5" />}
      <span>
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </span>
    </div>
  );
}
