import React, { useState } from 'react';
import { motion } from './Motion';
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  CalendarCheck,
  Sparkles,
  Home,
  Laptop,
  Building2,
} from 'lucide-react';
import { CITIES, INSTITUTE, STATS } from '../data/instituteData';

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
      className="relative overflow-hidden bg-gradient-to-br from-[#FDEBF3] via-[#FFF6FA] to-[#E6F7F9] text-slate-900 border-b border-pink-100"
    >
      {/* Decorative Pastel Organic Shapes */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-pink-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-teal-200/45 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#E11D74] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#0097A7]" />
              <span>{INSTITUTE.name} • LKG–12, IIT-JEE, NEET &amp; Skill Tracks</span>
            </div>

            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Personalized Coaching &amp;{' '}
              <span className="text-[#E11D74]">Verified Mentors</span> for Every Learner
            </h1>

            <p className="max-w-2xl text-base text-slate-600 sm:text-lg leading-relaxed">
              Learn your way — at home with 1-on-1 private tutors, in our small-batch coaching
              centers, or through live interactive online classes. Book a free trial session before
              you commit.
            </p>

            {/* Quick Mode Sticker Pills */}
            <div className="flex flex-wrap gap-3 pt-1">
              <motion.div
                whileHover={{ y: -2, scale: 1.03 }}
                className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white px-4 py-2 text-xs font-bold text-[#007A88] shadow-sm"
              >
                <Home className="h-4 w-4 text-[#0097A7]" /> 1-on-1 Home Tuition
              </motion.div>
              <motion.div
                whileHover={{ y: -2, scale: 1.03 }}
                className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-4 py-2 text-xs font-bold text-[#E11D74] shadow-sm"
              >
                <Laptop className="h-4 w-4 text-[#E11D74]" /> Live Online Classes
              </motion.div>
              <motion.div
                whileHover={{ y: -2, scale: 1.03 }}
                className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2 text-xs font-bold text-sky-700 shadow-sm"
              >
                <Building2 className="h-4 w-4 text-sky-600" /> In-Center Classroom
              </motion.div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenDemo({ mode, goal, city })}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E11D74] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-500/25 hover:bg-[#BE185D] transition cursor-pointer"
              >
                Book Free Demo Class <ArrowRight className="h-4 w-4" />
              </motion.button>
              <motion.a
                whileHover={{ scale: 1.03 }}
                href="#courses"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0097A7] bg-white px-6 py-3 text-sm font-bold text-[#007A88] hover:bg-teal-50 transition"
              >
                Explore Courses &amp; Syllabi
              </motion.a>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-medium text-slate-600">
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

          {/* Right Interactive Motion Finder Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-pink-100 bg-white p-6 text-slate-900 shadow-xl shadow-pink-900/5 sm:p-7">
              {!submitted ? (
                <form onSubmit={handleQuickSubmit} className="space-y-4">
                  <div>
                    <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#008391]">
                      Quick Tutor &amp; Batch Finder
                    </span>
                    <h2 className="font-heading mt-2 text-xl font-bold text-slate-900">
                      Request a Free Demo Session
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Get matched with a subject expert within 24 hours.
                    </p>
                  </div>

                  {/* Mode Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Preferred Learning Mode
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Home Tuition', 'Live Online', 'In-Center'].map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setMode(item)}
                          className={`rounded-lg border px-2 py-2 text-xs font-semibold transition cursor-pointer ${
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

                  {/* Class / Exam */}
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
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#E11D74] focus:bg-white focus:outline-none"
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

                  {/* City */}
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
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#E11D74] focus:bg-white focus:outline-none"
                    >
                      {CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Name & Phone */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#E11D74] focus:bg-white focus:outline-none"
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
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#E11D74] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#E11D74] px-5 py-3 text-sm font-bold text-white shadow-md shadow-pink-500/20 hover:bg-[#BE185D] transition cursor-pointer"
                  >
                    Schedule My Free Demo
                  </button>
                  <p className="text-center text-[11px] text-slate-400">
                    No spam. 100% free counseling &amp; trial class (demo form preview).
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
                    An academic counselor from <span className="font-semibold">{INSTITUTE.shortName}</span>{' '}
                    will reach out at <span className="font-semibold">{phone}</span> for your{' '}
                    <span className="font-semibold text-[#E11D74]">{mode}</span> ({goal}) in{' '}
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
            </div>
          </motion.div>
        </div>

        {/* Bottom Motion Stats Cards */}
        <div className="mt-14 grid grid-cols-2 gap-4 pt-4 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, type: 'spring', stiffness: 120 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="rounded-2xl border border-pink-100 bg-white/90 px-5 py-4 shadow-sm"
            >
              <div className="font-heading text-2xl font-extrabold text-[#0097A7] sm:text-3xl">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-slate-900">{stat.label}</div>
              <div className="text-xs text-slate-500">{stat.detail}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
