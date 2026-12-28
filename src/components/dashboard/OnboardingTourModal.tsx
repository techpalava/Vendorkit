import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TOUR_STEPS } from './dashboardConstants';

interface OnboardingTourModalProps {
  isOpen: boolean;
  tourStep: number;
  onSkip: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function OnboardingTourModal({
  isOpen,
  tourStep,
  onSkip,
  onPrev,
  onNext
}: OnboardingTourModalProps) {
  if (!isOpen) return null;

  const step = TOUR_STEPS[tourStep];

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white border-2 border-slate-900 rounded-3xl max-w-md w-full shadow-2xl relative overflow-hidden flex flex-col justify-between p-6">
        {/* Top decorative design line */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-500 via-indigo-500 to-purple-500" />

        {/* Step status and header section */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
              ⚡ Guide Tour | Step {tourStep + 1} of {TOUR_STEPS.length}
            </span>
            <span className="text-[10px] uppercase font-mono tracking-widest font-black text-emerald-500 block">
              {step.badge}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm md:text-base font-black text-slate-900 tracking-tight leading-snug">
              {step.title}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">{step.description}</p>
          </div>

          {/* Explanatory Live Visual Aid Box */}
          <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl space-y-1.5">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              Live Navigation Insight
            </p>
            <p className="text-[10.5px] text-slate-600 leading-snug font-sans">
              Behind this guide, the dashboard has automatically transitioned to the{' '}
              <span className="font-bold underline text-slate-800 font-sans">"{step.badge}"</span> system tab so you can visualize the workspace in action.
            </p>
          </div>
        </div>

        {/* Stepper control footer bars */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={onSkip}
            className="text-slate-400 hover:text-slate-600 font-bold text-[11px] uppercase tracking-wider cursor-pointer"
          >
            Skip Tour
          </button>

          <div className="flex items-center gap-2">
            {tourStep > 0 && (
              <button
                onClick={onPrev}
                className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3 py-1.5 rounded-xl text-[11px] uppercase tracking-wider cursor-pointer transition-all border border-slate-200/50"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
            )}

            <button
              onClick={onNext}
              className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-1.5 rounded-xl text-[11px] uppercase tracking-wider cursor-pointer transition-all shadow-xs"
            >
              <span>{tourStep === TOUR_STEPS.length - 1 ? 'Finish' : 'Next'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
