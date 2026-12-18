import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/skilloraData';

export default function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-24 bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold uppercase tracking-wider">
            Student Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Built for Learners Like You
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Illustrative feedback showing how structured learning and practical projects help students grow.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.name}
              className="bg-slate-50/70 dark:bg-slate-900/90 rounded-3xl p-7 border border-slate-200/70 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <Quote className="w-8 h-8 text-indigo-400" />
                <p className="mt-4 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200/70 dark:border-slate-700/70 flex items-center gap-3.5">
                <div
                  className={`w-11 h-11 rounded-full bg-gradient-to-br ${item.gradient} text-white font-bold text-sm flex items-center justify-center shrink-0`}
                >
                  {item.initials}
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">{item.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
