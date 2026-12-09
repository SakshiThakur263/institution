import React, { useState } from 'react';
import {
  Home,
  Laptop,
  Building2,
  Check,
  ArrowRight,
  Award,
  Users,
  Trophy,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { LEARNING_MODES } from '../data/instituteData';
import { ProgramCardArt } from './EditorialArtwork';
import { AnimatedCounter, TiltMotionCard } from './Motion';

const SIGNATURE_PROGRAMS = [
  {
    id: 'early',
    category: 'School Boards',
    variant: 'early',
    title: 'Foundation Years',
    desc: 'Building strong reading, math fluency & joyful study habits.',
    tag: 'LKG – Class 5',
    goal: 'LKG – Class 5 Foundation',
  },
  {
    id: 'primary',
    category: 'School Boards',
    variant: 'primary',
    title: 'Middle School',
    desc: 'Conceptual clarity across Maths, Science, English & Reasoning.',
    tag: 'Classes 6 – 8',
    goal: 'Class 6 – 8 (CBSE / ICSE / IB)',
  },
  {
    id: 'middle',
    category: 'School Boards',
    variant: 'middle',
    title: 'Board Excellence',
    desc: 'NCERT + sample paper mastery for CBSE, ICSE & State Boards.',
    tag: 'Classes 9 – 12',
    goal: 'Class 9–10 Boards',
  },
  {
    id: 'high',
    category: 'Competitive Exams',
    variant: 'high',
    title: 'IIT-JEE & NEET-UG',
    desc: 'Rank-oriented problem labs, DPPs & All-India mock tests.',
    tag: 'Engineering & Medical',
    goal: 'IIT-JEE (Main & Advanced)',
  },
  {
    id: 'skills',
    category: 'Skills & Olympiads',
    variant: 'skills',
    title: 'Skills & Placement',
    desc: 'Olympiads, Spoken English, Python coding & GD/PI coaching.',
    tag: 'All Age Groups',
    goal: 'Spoken English & Placement Prep',
  },
];

const NAVY_STATS = [
  { icon: Building2, value: '14+', label: 'Years of Excellence' },
  { icon: Users, value: '14,500+', label: 'Students Mentored' },
  { icon: GraduationCap, value: '480+', label: 'Qualified Mentors' },
  { icon: Trophy, value: '97.4%', label: 'Parent Satisfaction' },
  { icon: ShieldCheck, value: '98%', label: 'Board & Rank Success' },
];

const modeIcons = {
  home: Home,
  online: Laptop,
  center: Building2,
};

export default function LearningAndCourses({ onOpenDemo }) {
  const [filter, setFilter] = useState('All');

  const visiblePrograms =
    filter === 'All'
      ? SIGNATURE_PROGRAMS
      : SIGNATURE_PROGRAMS.filter((p) => p.category === filter);

  return (
    <>
      {/* Discover Our Programs — 5-Card Editorial Grid */}
      <section id="programs" className="bg-slate-50 py-16 sm:py-20 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4942A]">
              Academics
            </span>
            <h2 className="font-serif-display mt-2 text-3xl font-extrabold text-[#0B2241] sm:text-4xl">
              Discover Our Programs
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              A comprehensive coaching curriculum designed to inspire confidence and top scores at
              every stage.
            </p>

            {/* Filter Pills */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {['All', 'School Boards', 'Competitive Exams', 'Skills & Olympiads'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                    filter === tab
                      ? 'bg-[#0B2241] text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-[#D4942A] hover:text-[#0B2241]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`mt-10 grid gap-5 sm:grid-cols-2 ${
              visiblePrograms.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-3'
            }`}
          >
            {visiblePrograms.map((prog, idx) => (
              <TiltMotionCard
                key={prog.id}
                delay={idx * 70}
                className="group rounded-xl border border-slate-200 bg-white shadow-sm hover:border-[#D4942A]/60 hover:shadow-xl"
              >
                <div>
                  <div className="h-36 overflow-hidden border-b border-slate-100">
                    <ProgramCardArt variant={prog.variant} />
                  </div>
                  <div className="p-4">
                    <h3 className="font-serif-display text-base font-bold text-[#0B2241] group-hover:text-[#D4942A] transition-colors">
                      {prog.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{prog.desc}</p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-1 flex items-center justify-between border-t border-slate-50">
                  <span className="text-[11px] font-bold text-[#D4942A]">{prog.tag}</span>
                  <button
                    onClick={() => onOpenDemo({ goal: prog.goal })}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0B2241] hover:text-[#D4942A] cursor-pointer"
                  >
                    Demo <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </TiltMotionCard>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              onClick={() => onOpenDemo()}
              className="btn-shimmer inline-flex items-center gap-2 rounded-md bg-[#0B2241] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#13325C] transition cursor-pointer"
            >
              Book a Free Program Demo <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Full-Width Navy Stats Banner */}
      <section className="bg-[#0B2241] py-10 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {NAVY_STATS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3.5">
                  <Icon className="h-8 w-8 shrink-0 text-[#D4942A]" strokeWidth={1.5} />
                  <div>
                    <div className="font-serif-display text-2xl font-extrabold text-white">
                      <AnimatedCounter value={item.value} />
                    </div>
                    <div className="text-xs text-slate-300">{item.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Modes — 3 Clean Prestige Cards */}
      <section id="modes" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4942A]">
              Flexible Study Formats
            </span>
            <h2 className="font-serif-display mt-2 text-3xl font-extrabold text-[#0B2241] sm:text-4xl">
              Learn at Home, Online, or In-Center
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Every student learns differently — pick the mode that fits your schedule best.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {LEARNING_MODES.map((mode, idx) => {
              const Icon = modeIcons[mode.id];
              const isFeatured = idx === 0;
              return (
                <TiltMotionCard
                  key={mode.id}
                  delay={idx * 90}
                  className={`rounded-2xl p-7 transition-shadow ${
                    isFeatured
                      ? 'border-2 border-[#D4942A]/50 bg-amber-50/30 shadow-md hover:shadow-xl'
                      : 'border border-slate-200 bg-white shadow-sm hover:border-[#0B2241]/30 hover:shadow-xl'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${
                          isFeatured ? 'bg-[#D4942A]' : 'bg-[#0B2241]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-[#0B2241]">
                        {mode.badge}
                      </span>
                    </div>

                    <h3 className="font-serif-display mt-5 text-xl font-bold text-[#0B2241]">
                      {mode.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{mode.summary}</p>

                    <ul className="mt-5 space-y-2.5">
                      {mode.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4942A]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <div className="text-xs text-slate-500">
                      Ideal for: <span className="font-semibold text-[#0B2241]">{mode.idealFor}</span>
                    </div>
                    <button
                      onClick={() => onOpenDemo({ mode: mode.title })}
                      className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition cursor-pointer ${
                        isFeatured
                          ? 'bg-[#D4942A] hover:bg-[#BA7D1A]'
                          : 'bg-[#0B2241] hover:bg-[#13325C]'
                      }`}
                    >
                      Book Free Demo <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </TiltMotionCard>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
