'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Clock, X } from 'lucide-react';

export function DemoTimer() {
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState<number>(25 * 60);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const expiresAt = sessionStorage.getItem('demoExpiresAt');
    if (expiresAt) {
      const remaining = Math.max(0, Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000));
      setTimeLeft(remaining);
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push('/register');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [router]);

  if (dismissed || timeLeft === 0) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const percentage = (timeLeft / (25 * 60)) * 100;
  const isUrgent = timeLeft < 5 * 60;

  return (
    <div className={`w-full py-2 px-4 text-sm font-medium flex items-center justify-between ${isUrgent ? 'bg-red-600 text-white' : 'bg-amber-500 text-white'}`}>
      <div className="flex items-center gap-3">
        <Clock className="h-4 w-4 flex-shrink-0" />
        <span>
          Demo session: {minutes}:{seconds.toString().padStart(2, '0')} remaining
          {isUrgent && ' — sign up to save your work!'}
        </span>
        <div className="hidden md:flex items-center gap-1 bg-white/20 rounded-full px-2 py-0.5">
          <div
            className="h-2 rounded-full bg-white transition-all duration-1000"
            style={{ width: `${percentage}%`, minWidth: '4px', maxWidth: '80px' }}
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <a href="/register" className="underline font-semibold hidden sm:inline">
          Start Free Trial →
        </a>
        <button onClick={() => setDismissed(true)} className="opacity-70 hover:opacity-100">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
