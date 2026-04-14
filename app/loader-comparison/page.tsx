'use client';

import { useState, useEffect } from 'react';
import { RefinedMinimalLoader } from '@/components/loaders/refined-minimal';
import { GradientPulseLoader } from '@/components/loaders/gradient-pulse';
import { ExpandableContainerLoader } from '@/components/loaders/expandable-container';
import { AccentBarSweepLoader } from '@/components/loaders/accent-bar-sweep';

export default function LoaderComparison() {
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedTime((prev) => {
        if (prev >= 20000) return 0;
        return prev + 100;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const progress = ((elapsedTime % 20000) / 20000) * 100;
  const phaseLabel = elapsedTime % 20000 < 15000 ? 'Phase 1 (0-15s)' : 'Phase 2 (15-20s)';

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Loading Experience Concepts</h1>
          <div className="flex items-center gap-4">
            <p className="text-slate-300">Progress: {(progress).toFixed(0)}% | {phaseLabel}</p>
            <div className="flex-1 bg-slate-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Concept 1: Refined Minimal */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">1. Refined Minimal</h2>
            <p className="text-sm text-slate-600 mb-6">Thin line animates → fills progressively</p>
            <div className="min-h-32 flex items-center justify-center">
              <RefinedMinimalLoader elapsedTime={elapsedTime % 20000} />
            </div>
          </div>

          {/* Concept 2: Gradient Pulse & Reveal */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">2. Gradient Pulse & Reveal</h2>
            <p className="text-sm text-slate-600 mb-6">Gradient pulse → intensifies with zoom</p>
            <div className="min-h-32 flex items-center justify-center">
              <GradientPulseLoader elapsedTime={elapsedTime % 20000} />
            </div>
          </div>

          {/* Concept 3: Expandable Container */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">3. Expandable Container</h2>
            <p className="text-sm text-slate-600 mb-6">Container expands with glow effect</p>
            <div className="min-h-32 flex items-center justify-center">
              <ExpandableContainerLoader elapsedTime={elapsedTime % 20000} />
            </div>
          </div>

          {/* Concept 4: Accent Bar Sweep */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">4. Accent Bar Sweep</h2>
            <p className="text-sm text-slate-600 mb-6">Accent bar grows upward framing</p>
            <div className="min-h-32 flex items-center justify-center">
              <AccentBarSweepLoader elapsedTime={elapsedTime % 20000} />
            </div>
          </div>
        </div>

        <div className="mt-12 bg-slate-800 rounded-xl p-6 text-slate-300">
          <h3 className="font-semibold text-white mb-2">How to evaluate:</h3>
          <ul className="space-y-2 text-sm">
            <li>• Watch each loader transition from Phase 1 → Phase 2 at 15 seconds</li>
            <li>• Does the visual change clearly signal "something different is happening"?</li>
            <li>• Would you want to stay on tab, or is there sufficient urgency/anticipation?</li>
            <li>• Does the loader feel refined and not over-the-top?</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
