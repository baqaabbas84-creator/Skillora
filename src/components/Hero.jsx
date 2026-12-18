import React from 'react';
import { ArrowRight, PlayCircle, Sparkles, TrendingUp, Code2, CheckCircle2, Bot } from 'lucide-react';
import { HeroIllustration } from './Illustrations';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 pb-18 sm:pt-34 sm:pb-26 overflow-hidden bg-gradient-to-b from-indigo-50/60 via-white to-white dark:from-slate-900 dark:via-slate-950 dark:to-slate-950 transition-colors"
    >
      {/* Subtle dot-grid & animated aurora blobs */}
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-60" />
      <div className="pointer-events-none absolute -top-28 -left-24 w-[28rem] h-[28rem] rounded-full bg-blue-200/50 blur-3xl animate-pulse-glow" />
      <div className="pointer-events-none absolute top-16 -right-24 w-[28rem] h-[28rem] rounded-full bg-purple-200/50 blur-3xl animate-pulse-glow" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-indigo-200/80 shadow-xs text-indigo-700 text-xs sm:text-sm font-semibold">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>AI-Powered Learning &amp; Career Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
              Unlock Your Potential.{' '}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 animate-gradient-x bg-clip-text text-transparent">
                Build Your Future.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Learn in-demand skills, explore career opportunities, and become industry-ready with Skillora.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-1">
              <a
                href="#courses"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                Explore Courses
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#how-it-works"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-sm sm:text-base font-semibold text-slate-700 bg-white/90 backdrop-blur-sm border border-slate-200 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/50 shadow-sm transition-all"
              >
                <PlayCircle className="w-5 h-5 text-indigo-600" />
                Start Learning
              </a>
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                Project-Based Curriculum
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                Guided Career Roadmaps
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-purple-600" />
                Beginner-Friendly
              </span>
            </div>
          </div>

          {/* Right Illustration + Floating UI Elements */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none p-2 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-indigo-500/15 to-purple-500/20 shadow-2xl shadow-indigo-500/10">
              <div className="rounded-[1.6rem] bg-white/90 backdrop-blur-sm p-2">
                <HeroIllustration />
              </div>

              {/* Floating Card 1: Course Progress */}
              <div className="hidden sm:flex items-center gap-3 absolute -top-4 -left-3 sm:left-0 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl shadow-indigo-500/15 border border-indigo-100 animate-float-slow">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-sm">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Full Stack Track</p>
                  <p className="text-[11px] text-slate-500">React &amp; System Design</p>
                </div>
              </div>

              {/* Floating Card 2: AI Mentor */}
              <div className="hidden sm:flex items-center gap-2.5 absolute top-8 -right-3 bg-slate-900 text-white px-3.5 py-2.5 rounded-2xl shadow-xl border border-slate-700/80 animate-float-delayed">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <Bot className="w-4 h-4 text-indigo-300" />
                <span className="text-xs font-semibold">AI Skill Coach</span>
              </div>

              {/* Floating Card 3: Career Progress */}
              <div className="hidden sm:flex items-center gap-3 absolute -bottom-4 right-2 sm:right-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl shadow-purple-500/15 border border-purple-100 animate-float-delayed">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-sm">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">Career Readiness</p>
                  <div className="w-24 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                    <div className="w-4/5 h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
