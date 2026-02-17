'use client';

import { X, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';

interface OnboardingTutorialProps {
  onComplete: () => void;
  onDismiss?: () => void;
  step?: number;
  onNext?: () => void;
  onPrev?: () => void;
}

const STEPS = [
  {
    title: 'Welcome to ProposalAI! 🎉',
    description: 'You\'re about to save hours every week. ProposalAI uses Google Gemini AI to generate professional proposals and email campaigns in under 2 minutes.',
    cta: 'Let\'s get started',
  },
  {
    title: 'Create Your First AI Proposal',
    description: 'Go to AI Assistant → Generate Proposal. Describe your client and project in plain English. ProposalAI handles the rest — executive summary, pricing, timeline, and more.',
    cta: 'Got it!',
  },
  {
    title: 'Generate Email Campaigns',
    description: 'Use the Email Campaign tool to generate high-converting promotional emails with subject line variations, body copy, and A/B testing recommendations.',
    cta: 'Awesome!',
  },
  {
    title: 'Analyze Documents with AI',
    description: 'Paste any RFP, contract, or client brief into the Analyze Document tool. AI extracts key points, action items, risks, and opportunities instantly.',
    cta: 'Nice!',
  },
  {
    title: 'You\'re Ready to Win! 🏆',
    description: 'You have everything you need to create winning proposals faster than ever. Start with your most important client opportunity now.',
    cta: 'Start Creating',
  },
];

export function OnboardingTutorial({
  onComplete,
  onDismiss,
  step = 0,
  onNext,
  onPrev,
}: OnboardingTutorialProps) {
  const currentStep = STEPS[step] || STEPS[0];
  const isLast = step === STEPS.length - 1;
  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative">
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        )}

        {/* Progress */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-sm text-gray-500 whitespace-nowrap">{step + 1} / {STEPS.length}</span>
        </div>

        {/* Step dots */}
        <div className="flex justify-center gap-2 mb-6">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all ${i === step ? 'w-6 bg-blue-600' : i < step ? 'w-2 bg-green-400' : 'w-2 bg-gray-200'}`}
            />
          ))}
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-3">{currentStep.title}</h2>
        <p className="text-gray-600 leading-relaxed mb-8">{currentStep.description}</p>

        <div className="flex items-center gap-3">
          {step > 0 && onPrev && (
            <button onClick={onPrev} className="btn-ghost flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          )}
          <button
            onClick={isLast ? onComplete : onNext}
            className="btn-primary flex-1 flex items-center justify-center gap-2"
          >
            {isLast ? (
              <><CheckCircle className="h-5 w-5" />{currentStep.cta}</>
            ) : (
              <>{currentStep.cta}<ArrowRight className="h-5 w-5" /></>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
