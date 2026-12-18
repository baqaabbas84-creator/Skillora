import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CAREER_PATHS } from '../data/skilloraData';
import { DynamicIcon } from './IconMap';

export default function CareerPathsSection() {
  return (
    <section id="career-paths" className="py-20 sm:py-24 bg-white dark:bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-purple-50 border border-purple-100 text-purple-700 text-xs font-semibold uppercase tracking-wider">
            Career Paths
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Clear Roadmaps to Your Target Role
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Follow structured, role-specific learning tracks that combine core skills, real projects, and interview readiness.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {CAREER_PATHS.map((path) => (
            <div
              key={path.id}
              className="group relative bg-white dark:bg-slate-900/90 rounded-3xl p-7 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:shadow-purple-500/15 hover:-translate-y-1.5 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-500/20 dark:to-purple-500/20 border border-indigo-100 dark:border-indigo-500/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <DynamicIcon name={path.iconName} className="w-6 h-6" />
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900 dark:text-white">{path.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{path.description}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {path.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <a
                href="#courses"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-purple-600 transition-colors"
              >
                View Roadmap
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
