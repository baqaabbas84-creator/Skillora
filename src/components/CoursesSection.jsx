import React, { useState } from 'react';
import { ArrowUpRight, Clock, FolderKanban, Search } from 'lucide-react';
import { COURSES, COURSE_CATEGORIES } from '../data/skilloraData';
import { DynamicIcon } from './IconMap';

export default function CoursesSection({ onSelectCourse }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = COURSES.filter((course) => {
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="courses" className="py-20 sm:py-24 bg-slate-50/80 dark:bg-slate-900/70 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold uppercase tracking-wider">
            Our Courses
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Industry-Focused Courses Built for Mastery
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Learn through structured modules, guided projects, and practical assessments tailored to modern tech roles.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {COURSE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md shadow-indigo-500/20'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 hover:text-indigo-600'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses..."
              aria-label="Search courses"
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-200 placeholder:text-slate-400 outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Course Grid */}
        {filteredCourses.length === 0 ? (
          <div className="mt-12 text-center py-12 bg-white rounded-3xl border border-slate-200/80">
            <p className="text-slate-600 font-medium">No courses match your search. Try another keyword.</p>
          </div>
        ) : (
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredCourses.map((course) => (
              <article
                key={course.id}
                className="group relative overflow-hidden bg-white dark:bg-slate-800/90 rounded-3xl p-7 border border-slate-200/80 dark:border-slate-700/80 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/20 hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Top gradient accent bar */}
                <div className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${course.accent}`} />

                <div>
                  <div className="flex items-start justify-between gap-4 pt-1">
                    <div
                      className={`w-13 h-13 rounded-2xl bg-gradient-to-br ${course.accent} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}
                    >
                      <DynamicIcon name={course.iconName} className="w-6 h-6" />
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${course.badgeBg}`}
                    >
                      {course.level}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {course.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {course.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/70 flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-indigo-500" />
                      {course.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FolderKanban className="w-4 h-4 text-purple-500" />
                      {course.projects}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCourse(course)}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold text-indigo-600 dark:text-indigo-300 bg-indigo-50/80 dark:bg-indigo-500/15 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white transition-all cursor-pointer"
                >
                  Explore Course
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
