import React, { useState } from 'react';
import { HOW_IT_WORKS_STEPS } from '../data/skilloraData';

export default function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how-it-works" className="py-20 sm:py-24 bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Four Simple Steps to Career Readiness
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Click any step below to explore how Skillora keeps you focused on what matters most.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS_STEPS.map((item, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`text-left relative rounded-3xl p-7 border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 animate-gradient-x text-white border-transparent shadow-xl shadow-indigo-500/25 -translate-y-1.5'
                    : 'bg-slate-50/70 dark:bg-slate-900/80 text-slate-900 dark:text-white border-slate-200/70 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 hover:shadow-lg hover:border-indigo-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-3xl font-extrabold ${
                      isActive
                        ? 'text-white/90'
                        : 'bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'
                    }`}
                  >
                    {item.step}
                  </span>
                  {idx < HOW_IT_WORKS_STEPS.length - 1 && (
                    <span
                      className={`hidden lg:block w-8 h-0.5 rounded-full ${
                        isActive ? 'bg-white/40' : 'bg-gradient-to-r from-blue-300 to-purple-300'
                      }`}
                    />
                  )}
                </div>
                <h3 className={`mt-5 text-lg font-bold ${isActive ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                  {item.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isActive ? 'text-blue-100' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
