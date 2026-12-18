import React, { useState } from 'react';
import { X, CheckCircle2, Clock, FolderKanban, Sparkles } from 'lucide-react';
import { DynamicIcon } from './IconMap';

export function AuthModal({ mode, onClose, onSwitchMode, onAuthSuccess }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const isLogin = mode === 'login';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    const rawName = name.trim() || email.split('@')[0].replace(/[._-]+/g, ' ');
    const displayName = rawName
      .split(' ')
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
    onAuthSuccess({ name: displayName, email: email.trim() });
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-7 shadow-2xl border border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-lg font-extrabold text-slate-900 dark:text-white">
            {isLogin ? 'Welcome Back to Skillora' : 'Start Learning Free'}
          </span>
        </div>

        {submitted ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900">
              {isLogin ? 'Signed in!' : 'Account created!'}
            </h3>
            <p className="text-sm text-slate-600">
              You&rsquo;re ready to explore Skillora courses and career roadmaps.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 cursor-pointer"
            >
              Continue
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white text-sm outline-none focus:border-indigo-500"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-indigo-500"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-sm shadow-md hover:from-blue-700 hover:to-purple-700 transition-all cursor-pointer"
            >
              {isLogin ? 'Login' : 'Create Free Account'}
            </button>
            <p className="text-center text-xs text-slate-500 pt-1">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button
                type="button"
                onClick={() => onSwitchMode(isLogin ? 'signup' : 'login')}
                className="font-semibold text-indigo-600 hover:underline cursor-pointer"
              >
                {isLogin ? 'Get Started' : 'Login'}
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export function CourseModal({ course, onClose, onEnroll }) {
  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-7 shadow-2xl border border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          aria-label="Close course details"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-4">
          <div
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${course.accent} text-white flex items-center justify-center shadow-md`}
          >
            <DynamicIcon name={course.iconName} className="w-7 h-7" />
          </div>
          <div>
            <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${course.badgeBg}`}>
              {course.level}
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 mt-1">{course.title}</h3>
          </div>
        </div>

        <p className="mt-5 text-sm text-slate-600 leading-relaxed">{course.description}</p>

        <div className="mt-5 flex items-center gap-6 text-xs font-semibold text-slate-600 bg-slate-50 p-4 rounded-2xl border border-slate-100">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-indigo-600" />
            Duration: {course.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FolderKanban className="w-4 h-4 text-purple-600" />
            Includes: {course.projects}
          </span>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onEnroll();
            }}
            className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-md cursor-pointer"
          >
            Start Learning
          </button>
        </div>
      </div>
    </div>
  );
}
