import React from 'react';
import { Target, Compass, Layers } from 'lucide-react';
import { AboutIllustration } from './Illustrations';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Illustration */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <AboutIllustration />
          </div>

          {/* Content */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold uppercase tracking-wider">
              About Skillora
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Empowering Students for Tomorrow
            </h2>

            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
              Skillora was built with a clear mission: to bridge the gap between classroom theory and real-world industry expectations. We believe every college student and young professional deserves a structured, accessible path to master modern technology.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-500/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">Accessible Education</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                    Clear, jargon-free learning paths designed so anyone can start from scratch and build momentum.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-500/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">Practical Learning</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                    Hands-on projects and real-world problem solving that turn passive knowledge into demonstrable skill.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border border-slate-100 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-500/40 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">Career Development</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                    Role-aligned roadmaps, portfolio guidance, and interview preparation to help you launch with confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
