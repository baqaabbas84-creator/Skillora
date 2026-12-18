import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, Linkedin, Twitter, Github, Instagram } from 'lucide-react';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      return;
    }
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">Skillora</span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Skillora – Learn Skills. Build Futures. Empowering college students and young professionals with practical, AI-assisted career development.
            </p>

            {/* Newsletter Subscription UI */}
            <div className="pt-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                Subscribe to Career Tips
              </p>
              {subscribed ? (
                <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-950/50 border border-emerald-800/60 px-3.5 py-2.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Subscribed! Welcome to Skillora updates.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Newsletter email"
                    className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder:text-slate-500 outline-none focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold hover:from-blue-500 hover:to-purple-500 transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">Courses</a></li>
              <li><a href="#career-paths" className="hover:text-white transition-colors">Career Paths</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Popular Courses */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Popular Courses</h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#courses" className="hover:text-white transition-colors">Web Development</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">Java Programming</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">Data Structures &amp; Algorithms</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">Artificial Intelligence</a></li>
              <li><a href="#courses" className="hover:text-white transition-colors">UI/UX Design &amp; Data Analytics</a></li>
            </ul>
          </div>

          {/* Career Resources */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Career Resources</h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#resources" className="hover:text-white transition-colors">Free Coding Resources</a></li>
              <li><a href="#resources" className="hover:text-white transition-colors">Interview Preparation</a></li>
              <li><a href="#resources" className="hover:text-white transition-colors">Resume Building Tips</a></li>
              <li><a href="#resources" className="hover:text-white transition-colors">Technical Interview Questions</a></li>
              <li><a href="#resources" className="hover:text-white transition-colors">Career Guidance Blogs</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>Copyright &copy; 2026 Skillora. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {[
              { Icon: Linkedin, label: 'LinkedIn' },
              { Icon: Twitter, label: 'Twitter' },
              { Icon: Github, label: 'GitHub' },
              { Icon: Instagram, label: 'Instagram' },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#home"
                aria-label={label}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
