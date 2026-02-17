'use client';

import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/client';
import { track, Events } from '@/lib/analytics';

export function useOnboarding() {
  const { user } = useAuth();
  const [showTutorial, setShowTutorial] = useState(false);
  const [step, setStep] = useState(0);
  const startTime = useState(() => Date.now())[0];

  useEffect(() => {
    // Will be triggered by parent component based on onboardingCompleted flag
  }, []);

  function startTutorial() {
    setShowTutorial(true);
    setStep(0);
  }

  function nextStep() {
    setStep(s => s + 1);
  }

  function prevStep() {
    setStep(s => Math.max(0, s - 1));
  }

  async function completeTutorial() {
    if (!user) return;
    const duration = Math.round((Date.now() - startTime) / 1000);
    try {
      await updateDoc(doc(db, 'users', user.uid), { onboardingCompleted: true });
      track(Events.ONBOARDING_COMPLETED, { duration_seconds: duration });
    } catch (e) {
      console.error('Failed to mark onboarding complete:', e);
    }
    setShowTutorial(false);
  }

  function dismissTutorial() {
    setShowTutorial(false);
  }

  return {
    showTutorial,
    step,
    startTutorial,
    nextStep,
    prevStep,
    completeTutorial,
    dismissTutorial,
  };
}
