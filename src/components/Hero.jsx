import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  CalendarCheck,
  Sparkles,
  Home,
  Laptop,
  Building2,
  Star,
  Zap,
} from 'lucide-react';
import { CITIES, INSTITUTE, STATS } from '../data/instituteData';
import { AnimatedCounter, TiltMotionCard, motion } from './Motion';

const MARQUEE_TOPICS = [
  'CBSE • ICSE • IB Boards',
  'IIT-JEE Main & Advanced',
  'NEET-UG Medical',
  '1-on-1 Home Tuition',
  'Live Interactive Online',
  'Olympiads & NTSE',
  'Sainik & Navodaya Prep',
  'Spoken English & French',
  'Python & Java Coding',
  'Campus Placement GD/PI',
];

export default function Hero({ onOpenDemo }) {
  const [mode, setMode] = useState('Home Tuition');
  const [goal, setGoal] = useState('Class 9–10 Boards');
  const [city, setCity] = useState(CITIES[0]);
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    if (!studentName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-[#FDEBF3] via-[#FFF8FB] to-[#E6F7F9] text-slate-900 border-b border-pink-100"
    >
      {/* Ambient Moving Pastel Mesh Orbs */}
      <div className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-pink-300/30 blur-3xl motion-float-slow" />
      <div className="pointer-events-none absolute top-16 right-1/3 h-72 w-72 rounded-full bg-teal-200/35 blur-3xl motion-float" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-pink-200/35 blur-3xl motion-float-slow" />

      {/* Subtle Modern Dot Pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage: 'radial-gradient(#0097A7 0.75px, transparent 0.75px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 lg:px-8 lg:pt-11 lg:pb-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#E11D74] shadow-sm backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-[#0097A7]" />
                <span>{INSTITUTE.name} • LKG–12, JEE, NEET &amp; Skills</span>
              </div>
              <div className="motion-float inline-flex items-center gap-1.5 rounded-full bg-[#0097A7] px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                <Star className="h-3 w-3 fill-amber-300 text-amber-300" /> 4.9/5 Parent Rated
              </div>
            </div>

            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.09]">
              Personalized Coaching &amp;{' '}
              <span className="bg-gradient-to-r from-[#E11D74] via-[#DB2777] to-[#0097A7] bg-clip-text text-transparent">
                Verified Mentors
              </span>{' '}
              for Every Learner
            </h1>

            <p className="max-w-xl text-base text-slate-600 sm:text-[17px] leading-relaxed">
              Learn your way — at home with 1-on-1 private tutors, in small-batch coaching centers,
              or through live interactive online classes. Try a free demo session before you enroll.
            </p>

            {/* Quick Mode Sticker Pills */}
            <div className="flex flex-wrap gap-2.5">
              <motion.div
                whileHover={{ y: -3, scale: 1.03 }}
                className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#007A88] shadow-sm"
              >
                <Home className="h-3.5 w-3.5 text-[#0097A7]" /> 1-on-1 Home Tuition
              </motion.div>
              <motion.div
                whileHover={{ y: -3, scale: 1.03 }}
                className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#E11D74] shadow-sm"
              >
                <Laptop className="h-3.5 w-3.5 text-[#E11D74]" /> Live Online Classes
              </motion.div>
              <motion.div
                whileHover={{ y: -3, scale: 1.03 }}
                className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/95 px-3.5 py-1.5 text-xs font-bold text-sky-700 shadow-sm"
              >
                <Building2 className="h-3.5 w-3.5 text-sky-600" /> In-Center Classroom
              </motion.div>
            </div>

            {/* Primary CTAs — Visible Above the Fold */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenDemo({ mode, goal, city })}
                className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-[#E11D74] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-500/25 hover:bg-[#BE185D] transition cursor-pointer"
              >
                Book Free Demo Class <ArrowRight className="h-4 w-4" />
              </motion.button>
              <motion.a
                whileHover={{ scale: 1.03 }}
                href="#courses"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0097A7] bg-white/90 px-5 py-3 text-sm font-bold text-[#007A88] hover:bg-teal-50 transition"
              >
                Explore Courses &amp; Syllabi
              </motion.a>
            </div>

            {/* Trust Micro-Row */}
            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#0097A7]" /> Background-Verified Tutors
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarCheck className="h-4 w-4 text-[#E11D74]" /> Weekly Parent Reports
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Free Mentor Replacement
              </span>
            </div>
          </motion.div>

          {/* Right Interactive 3D-Tilt Motion Finder Card */}
          <div className="lg:col-span-5 relative">
            {/* Floating Sticker Tag */}
            <div className="motion-float hidden sm:inline-flex items-center gap-1.5 absolute -top-3.5 right-6 z-20 rounded-full bg-gradient-to-r from-[#0097A7] to-[#007A88] px-3.5 py-1 text-[11px] font-bold text-white shadow-md">
              <Zap className="h-3 w-3 text-amber-300" /> Matched in 24 hrs
            </div>

            <TiltMotionCard className="rounded-3xl border border-pink-100 bg-white/95 p-5 text-slate-900 shadow-2xl shadow-pink-900/10 backdrop-blur sm:p-6">
              {!submitted ? (
                <form onSubmit={handleQuickSubmit} className="space-y-3.5">
                  <div>
                    <span className="inline-block rounded-full bg-teal-50 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#008391]">
                      Quick Tutor &amp; Batch Finder
                    </span>
                    <h2 className="font-heading mt-1.5 text-xl font-bold text-slate-900">
                      Request a Free Demo Session
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Evaluate teaching clarity before enrolling.
                    </p>
                  </div>

                  {/* Mode Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Preferred Learning Mode
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Home Tuition', 'Live Online', 'In-Center'].map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setMode(item)}
                          className={`rounded-lg border px-2 py-1.5 text-xs font-semibold transition cursor-pointer ${
                            mode === item
                              ? 'border-[#0097A7] bg-teal-50 text-[#007A88] shadow-xs'
                              : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Class / Exam & City */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="hero-goal"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Class / Exam Track
                      </label>
                      <select
                        id="hero-goal"
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-800 focus:border-[#E11D74] focus:bg-white focus:outline-none"
                      >
                        <option>LKG – Class 5 Foundation</option>
                        <option>Class 6 – 8 (CBSE / ICSE / IB)</option>
                        <option>Class 9–10 Boards</option>
                        <option>Class 11–12 Science / Commerce</option>
                        <option>IIT-JEE (Main &amp; Advanced)</option>
                        <option>NEET-UG Medical</option>
                        <option>Olympiads / Sainik / Navodaya</option>
                        <option>Spoken English &amp; Placement Prep</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="hero-city"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        City / Center
                      </label>
                      <select
                        id="hero-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-800 focus:border-[#E11D74] focus:bg-white focus:outline-none"
                      >
                        {CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="hero-name"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Student / Parent Name
                      </label>
                      <input
                        id="hero-name"
                        type="text"
                        required
                        placeholder="e.g., Aarav Sharma"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#E11D74] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="hero-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="hero-phone"
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#E11D74] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-shimmer w-full rounded-xl bg-[#E11D74] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-500/20 hover:bg-[#BE185D] transition cursor-pointer"
                  >
                    Schedule My Free Demo
                  </button>
                  <p className="text-center text-[11px] text-slate-400">
                    100% free counseling &amp; trial class • Zero spam
                  </p>
                </form>
              ) : (
                <div className="py-6 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-100 text-[#008391]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-slate-900">
                    Demo Request Received!
                  </h3>
                  <p className="text-sm text-slate-600">
                    Thank you, <span className="font-semibold text-slate-900">{studentName}</span>.
                    Our counselor will reach out at <span className="font-semibold">{phone}</span>{' '}
                    for your <span className="font-semibold text-[#E11D74]">{mode}</span> ({goal}) in{' '}
                    <span className="font-semibold">{city}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setStudentName('');
                      setPhone('');
                    }}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              )}
            </TiltMotionCard>
          </div>
        </div>

        {/* Animated Counter Stats Cards */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <TiltMotionCard
              key={stat.label}
              delay={idx * 80}
              className="rounded-2xl border border-pink-100 bg-white/90 px-5 py-4 shadow-sm backdrop-blur hover:border-teal-200 hover:shadow-md"
            >
              <div className="font-heading text-2xl font-extrabold text-[#0097A7] sm:text-3xl">
                <AnimatedCounter value={stat.value} />
              </div>
              <div className="text-sm font-bold text-slate-900">{stat.label}</div>
              <div className="text-xs text-slate-500">{stat.detail}</div>
            </TiltMotionCard>
          ))}
        </div>
      </div>

      {/* Smooth Infinite Marquee Ticker */}
      <div className="relative overflow-hidden border-t border-pink-100 bg-white/80 py-3 backdrop-blur">
        <div className="animate-marquee items-center gap-6">
          {[...MARQUEE_TOPICS, ...MARQUEE_TOPICS].map((topic, idx) => (
            <div
              key={`${topic}-${idx}`}
              className="inline-flex items-center gap-2.5 whitespace-nowrap px-2 text-xs font-bold text-slate-700"
            >
              <span className="h-2 w-2 rounded-full bg-[#E11D74]" />
              <span>{topic}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
