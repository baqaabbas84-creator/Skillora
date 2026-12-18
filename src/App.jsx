import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import CoursesSection from './components/CoursesSection';
import CareerPathsSection from './components/CareerPathsSection';
import WhyChooseSection from './components/WhyChooseSection';
import HowItWorksSection from './components/HowItWorksSection';
import ResourcesSection from './components/ResourcesSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqAndCtaSection from './components/FaqAndCtaSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { AuthModal, CourseModal } from './components/Modals';

export default function App() {
  const [authMode, setAuthMode] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [user, setUser] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('skillora-user');
      return saved ? JSON.parse(saved) : null;
    }
    return null;
  });

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('skillora-user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('skillora-user');
  };
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('skillora-theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('skillora-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    const sections = document.querySelectorAll('.reveal-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar
        onOpenAuthModal={(mode) => setAuthMode(mode)}
        theme={theme}
        onToggleTheme={toggleTheme}
        user={user}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        <Hero />
        <div className="reveal-section">
          <AboutSection />
        </div>
        <div className="reveal-section">
          <CoursesSection onSelectCourse={(course) => setSelectedCourse(course)} />
        </div>
        <div className="reveal-section">
          <CareerPathsSection />
        </div>
        <div className="reveal-section">
          <WhyChooseSection />
        </div>
        <div className="reveal-section">
          <HowItWorksSection />
        </div>
        <div className="reveal-section">
          <ResourcesSection />
        </div>
        <div className="reveal-section">
          <TestimonialsSection />
        </div>
        <div className="reveal-section">
          <FaqAndCtaSection onOpenAuthModal={(mode) => setAuthMode(mode)} />
        </div>
        <div className="reveal-section">
          <ContactSection />
        </div>
      </main>

      <Footer />

      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitchMode={(mode) => setAuthMode(mode)}
        onAuthSuccess={handleAuthSuccess}
      />

      <CourseModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onEnroll={() => setAuthMode('signup')}
      />
    </div>
  );
}