import Link from 'next/link';
import type { SubStatus } from '@/types/subscription';

interface TrialBannerProps {
  daysLeft: number;
  status: SubStatus;
}

export function TrialBanner({ daysLeft, status }: TrialBannerProps) {
  const isFull = status === 'trialing_full';

  return (
    <div className={`rounded-2xl p-6 mb-6 ${isFull ? 'bg-green-50 border border-green-200' : 'bg-amber-50 border border-amber-200'}`}>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">
        {isFull ? 'Enjoying Full Access?' : 'Your Trial is Ending'}
      </h1>
      <p className={`text-lg mb-4 ${isFull ? 'text-green-700' : 'text-amber-700'}`}>
        {isFull
          ? `You have ${daysLeft} day${daysLeft !== 1 ? 's' : ''} of full-access trial remaining. Subscribe to keep all features.`
          : `Your premium features have expired. Subscribe now to continue creating proposals.`
        }
      </p>
      <p className="text-gray-600">Choose a plan below to continue without interruption.</p>
    </div>
  );
}
