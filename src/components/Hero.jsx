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
  Award,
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

const HERO_TRACKS = [
  {
    id: 'boards',
    label: 'School Boards',
    goalValue: 'Class 9–10 Boards',
    blurb: 'LKG to Class 12 mastery for CBSE, ICSE, IB & State Boards with weekly parent updates.',
  },
  {
    id: 'jee-neet',
    label: 'IIT-JEE & NEET',
    goalValue: 'IIT-JEE (Main & Advanced)',
    blurb: 'Rank-oriented problem labs, DPPs, and OMR/CBT mock tests with top subject mentors.',
  },
  {
    id: 'home',
    label: '1-on-1 Home Tutor',
    goalValue: 'Class 6 – 8 (CBSE / ICSE / IB)',
    blurb: 'Background-verified private tutors visiting your home at your preferred evening slot.',
  },
  {
    id: 'skills',
    label: 'Skills & Placement',
    goalValue: 'Spoken English & Placement Prep',
    blurb: 'Spoken English, coding bootcamps, group discussions, and mock campus interviews.',
  },
];

export default function Hero({ onOpenDemo }) {
  const [selectedTrack, setSelectedTrack] = useState(HERO_TRACKS[0]);
  const [mode, setMode] = useState('Home Tuition');
  const [goal, setGoal] = useState('Class 9–10 Boards');
  const [city, setCity] = useState(CITIES[0]);
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleTrackSwitch = (track) => {
    setSelectedTrack(track);
    setGoal(track.goalValue);
    if (track.id === 'home') setMode('Home Tuition');
  };

  const handleQuickSubmit = (e) => {
    e.preventDefault();
    if (!studentName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#090D16] text-white"
    >
      {/* Subtle Architectural Grid & Aurora Spotlights */}
      <div className="hero-grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-32 -left-20 h-[28rem] w-[28rem] rounded-full bg-[#E11D74]/25 blur-[110px] motion-float-slow" />
      <div className="pointer-events-none absolute top-10 right-1/4 h-80 w-80 rounded-full bg-[#0097A7]/25 blur-[100px] motion-float" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-[26rem] w-[26rem] rounded-full bg-indigo-500/20 blur-[110px] motion-float-slow" />

      <div className="relative mx-auto max-w-7xl px-4 pt-9 pb-10 sm:px-6 lg:px-8 lg:pt-12 lg:pb-12">
        <div className="grid items-center gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-pink-200 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-teal-300" />
                <span>{INSTITUTE.name} • Personalized Academic Excellence</span>
              </div>
              <div className="motion-float inline-flex items-center gap-1.5 rounded-full border border-teal-400/30 bg-[#0097A7]/20 px-3 py-1 text-[11px] font-bold text-teal-200 backdrop-blur">
                <Star className="h-3 w-3 fill-amber-300 text-amber-300" /> 4.9/5 Parent Rated
              </div>
            </div>

            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.45rem] lg:leading-[1.08]">
              Where Every Learner Gets a{' '}
              <span className="bg-gradient-to-r from-[#F472B6] via-[#E11D74] to-[#2DD4BF] bg-clip-text text-transparent">
                Dedicated Mentor
              </span>
            </h1>

            {/* Interactive Track Switcher */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap gap-2">
                {HERO_TRACKS.map((track) => {
                  const active = selectedTrack.id === track.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => handleTrackSwitch(track)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? 'bg-gradient-to-r from-[#E11D74] to-[#0097A7] text-white shadow-md shadow-pink-500/20'
                          : 'border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {track.label}
                    </button>
                  );
                })}
              </div>
              <p className="max-w-xl text-sm sm:text-base text-slate-300 leading-relaxed min-h-[2.75rem]">
                {selectedTrack.blurb}
              </p>
            </div>

            {/* Learning Modes Mini Strip */}
            <div className="flex flex-wrap gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 backdrop-blur">
                <Home className="h-3.5 w-3.5 text-teal-300" /> 1-on-1 Home Tuition
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 backdrop-blur">
                <Laptop className="h-3.5 w-3.5 text-pink-400" /> Live Online Classes
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200 backdrop-blur">
                <Building2 className="h-3.5 w-3.5 text-sky-300" /> In-Center Classroom
              </div>
            </div>

            {/* Flagship CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenDemo({ mode, goal, city })}
                className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#E11D74] to-[#DB2777] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-600/30 hover:brightness-110 transition cursor-pointer"
              >
                Book Free Demo Class <ArrowRight className="h-4 w-4" />
              </motion.button>
              <motion.a
                whileHover={{ scale: 1.03 }}
                href="#courses"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur hover:border-teal-300/60 hover:bg-white/10 transition"
              >
                Explore Courses &amp; Syllabi
              </motion.a>
            </div>

            {/* Trust Micro-Row */}
            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-medium text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-teal-400" /> Verified Faculty Only
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarCheck className="h-4 w-4 text-pink-400" /> Weekly Parent Reports
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="h-4 w-4 text-amber-300" /> Free Trial Before Fees
              </span>
            </div>
          </motion.div>

          {/* Right Gradient-Bordered Concierge Card */}
          <div className="lg:col-span-5 relative">
            <div className="motion-float hidden sm:inline-flex items-center gap-1.5 absolute -top-3.5 right-6 z-20 rounded-full bg-gradient-to-r from-[#0097A7] to-[#E11D74] px-3.5 py-1 text-[11px] font-bold text-white shadow-lg">
              <Zap className="h-3 w-3 text-amber-200" /> Tutor Matched in 24 hrs
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#E11D74]/60 via-white/25 to-[#0097A7]/60 p-[1.5px] shadow-2xl shadow-pink-950/40">
              <TiltMotionCard className="rounded-[22px] bg-white p-5 text-slate-900 sm:p-6">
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
                                ? 'border-[#0097A7] bg-teal-50 text-[#007A88]'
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
                      className="btn-shimmer w-full rounded-xl bg-gradient-to-r from-[#E11D74] to-[#DB2777] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-500/20 hover:brightness-110 transition cursor-pointer"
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
                      for your <span className="font-semibold text-[#E11D74]">{mode}</span> ({goal})
                      in <span className="font-semibold">{city}</span>.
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
        </div>

        {/* Glassmorphism Animated Stats Bar */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <TiltMotionCard
              key={stat.label}
              delay={idx * 80}
              className="rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 backdrop-blur-md hover:border-pink-400/40"
            >
              <div className="font-heading text-2xl font-extrabold bg-gradient-to-r from-teal-300 to-pink-300 bg-clip-text text-transparent sm:text-3xl">
                <AnimatedCounter value={stat.value} />
              </div>
              <div className="text-sm font-bold text-white">{stat.label}</div>
              <div className="text-xs text-slate-400">{stat.detail}</div>
            </TiltMotionCard>
          ))}
        </div>
      </div>

      {/* Smooth Infinite Marquee Ticker */}
      <div className="relative overflow-hidden border-t border-white/10 bg-white/[0.04] py-3 backdrop-blur">
        <div className="animate-marquee items-center gap-6">
          {[...MARQUEE_TOPICS, ...MARQUEE_TOPICS].map((topic, idx) => (
            <div
              key={`${topic}-${idx}`}
              className="inline-flex items-center gap-2.5 whitespace-nowrap px-2 text-xs font-semibold text-slate-200"
            >
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#E11D74] to-[#0097A7]" />
              <span>{topic}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
