import React, { useState } from 'react';
import { motion, AnimatePresence } from './Motion';
import { Home, Laptop, Building2, Check, ArrowRight, BookOpen } from 'lucide-react';
import { COURSE_CATEGORIES, COURSES, LEARNING_MODES } from '../data/instituteData';

const modeIcons = {
  home: Home,
  online: Laptop,
  center: Building2,
};

export default function LearningAndCourses({ onOpenDemo }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCourses =
    activeCategory === 'All'
      ? COURSES
      : COURSES.filter((course) => course.category === activeCategory);

  return (
    <>
      {/* Learning Modes (Motion Cards) */}
      <section id="modes" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E11D74]">
              Flexible Learning Modes
            </span>
            <h2 className="font-heading mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Learn at Home, Online, or In-Center
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Choose the classroom format that fits your family’s routine — or combine modes
              seamlessly as exams approach.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {LEARNING_MODES.map((mode, idx) => {
              const Icon = modeIcons[mode.id];
              return (
                <motion.div
                  key={mode.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.1, type: 'spring', stiffness: 110, damping: 16 }}
                  whileHover={{ y: -8, scale: 1.015 }}
                  className="flex flex-col justify-between rounded-3xl border border-pink-100 bg-[#FFF9FC] p-7 shadow-sm transition-shadow hover:border-pink-300 hover:bg-white hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0097A7] text-white shadow-sm">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-bold text-[#E11D74]">
                        {mode.badge}
                      </span>
                    </div>

                    <h3 className="font-heading mt-5 text-xl font-bold text-slate-900">
                      {mode.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{mode.summary}</p>

                    <ul className="mt-5 space-y-2.5">
                      {mode.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0097A7]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-pink-100 pt-4">
                    <div className="text-xs font-medium text-slate-500">
                      Best for: <span className="text-slate-900 font-semibold">{mode.idealFor}</span>
                    </div>
                    <button
                      onClick={() => onOpenDemo({ mode: mode.title })}
                      className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E11D74] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#BE185D] transition cursor-pointer"
                    >
                      Book Free {mode.title.split(' ')[0]} Demo <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Courses & Curriculum Matrix (Animated Motion Cards) */}
      <section id="courses" className="bg-[#FDEBF3]/60 py-16 sm:py-20 border-t border-pink-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#008391]">
                Comprehensive Curriculum
              </span>
              <h2 className="font-heading mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Programs &amp; Subjects We Teach
              </h2>
              <p className="mt-2 text-base text-slate-600">
                From LKG foundations and Board exams to IIT-JEE, NEET-UG, Olympiads, and Spoken
                English.
              </p>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2">
              {COURSE_CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                    activeCategory === category
                      ? 'bg-[#E11D74] text-white shadow-sm shadow-pink-500/20'
                      : 'bg-white text-slate-700 border border-pink-100 hover:border-[#0097A7] hover:text-[#007A88]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredCourses.map((course) => (
                <motion.div
                  layout
                  key={course.id}
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 140, damping: 18 }}
                  whileHover={{ y: -6 }}
                  className="flex flex-col justify-between rounded-3xl border border-pink-100 bg-white p-6 shadow-sm transition-shadow hover:border-teal-300 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-bold text-[#008391]">
                        <BookOpen className="h-3.5 w-3.5" /> {course.category}
                      </span>
                      <span className="text-xs font-medium text-slate-500">{course.duration}</span>
                    </div>

                    <h3 className="font-heading mt-4 text-lg font-bold text-slate-900">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-xs font-bold text-[#E11D74]">{course.boards}</p>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {course.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {course.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-xs text-slate-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0097A7]" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {course.modes.map((m) => (
                        <span
                          key={m}
                          className="rounded-md bg-pink-50 px-2 py-0.5 text-[11px] font-semibold text-[#BE185D]"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => onOpenDemo({ goal: course.title })}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50/60 px-4 py-2 text-xs font-bold text-[#007A88] hover:bg-[#0097A7] hover:text-white transition cursor-pointer"
                    >
                      Request Free Demo for This Course <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}
