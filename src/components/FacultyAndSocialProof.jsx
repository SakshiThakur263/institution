import React, { useState } from 'react';
import {
  Star,
  Award,
  MapPin,
  ChevronDown,
  Quote,
  ArrowRight,
  Calendar,
} from 'lucide-react';
import { CITIES, FACULTY, FAQS, TESTIMONIALS } from '../data/instituteData';
import { AdmissionsStudentsArt } from './EditorialArtwork';
import { TiltMotionCard, motion } from './Motion';

export default function FacultyAndSocialProof({ onOpenDemo }) {
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);

  const subjects = ['All', 'Physics', 'Mathematics', 'Biology', 'English & Communication'];
  const visibleFaculty =
    selectedSubject === 'All'
      ? FACULTY
      : FACULTY.filter((f) => f.subject === selectedSubject);

  return (
    <>
      {/* Featured Faculty */}
      <section id="faculty" className="bg-slate-50 py-16 sm:py-20 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4942A]">
                Sample Faculty Profiles
              </span>
              <h2 className="font-serif-display mt-2 text-3xl font-extrabold text-[#0B2241] sm:text-4xl">
                Learn from Dedicated Mentors
              </h2>
              <p className="mt-2 max-w-xl text-sm sm:text-base text-slate-600">
                Every educator is vetted for subject mastery, clarity, and student care.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {subjects.map((subj) => (
                <button
                  key={subj}
                  onClick={() => setSelectedSubject(subj)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                    selectedSubject === subj
                      ? 'bg-[#0B2241] text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-[#D4942A]'
                  }`}
                >
                  {subj}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleFaculty.map((tutor, idx) => (
              <TiltMotionCard
                key={tutor.id}
                delay={idx * 70}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-[#D4942A]/50 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2241] font-serif-display text-base font-bold text-[#E7AE48]">
                      {tutor.initials}
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-[#BA7D1A]">
                      <Star className="h-3.5 w-3.5 fill-[#D4942A] text-[#D4942A]" /> {tutor.rating}
                    </span>
                  </div>

                  <h3 className="font-serif-display mt-4 text-lg font-bold text-[#0B2241]">
                    {tutor.name}
                  </h3>
                  <div className="text-xs font-bold text-[#D4942A]">
                    {tutor.subject} • {tutor.track}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{tutor.qualification}</p>

                  <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {tutor.bio}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <Award className="h-3.5 w-3.5 text-[#D4942A]" /> {tutor.experience}
                    </span>
                    <span>{tutor.students}</span>
                  </div>
                  <button
                    onClick={() => onOpenDemo({ goal: tutor.track, mentor: tutor.name })}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-[#0B2241]/20 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0B2241] hover:bg-[#0B2241] hover:text-white transition cursor-pointer"
                  >
                    Request Demo <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </TiltMotionCard>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials & Cities */}
      <section id="results" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4942A]">
              Student &amp; Parent Stories
            </span>
            <h2 className="font-serif-display mt-2 text-3xl font-extrabold text-[#0B2241] sm:text-4xl">
              Results Built on Consistent Guidance
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <TiltMotionCard
                key={t.name}
                delay={idx * 80}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-7 shadow-sm hover:shadow-lg"
              >
                <div>
                  <Quote className="h-7 w-7 text-[#D4942A]/50" />
                  <p className="mt-4 text-sm text-slate-700 leading-relaxed">“{t.quote}”</p>
                </div>

                <div className="mt-6 border-t border-slate-200/70 pt-4">
                  <span className="inline-block rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-[#BA7D1A] mb-2">
                    {t.highlight}
                  </span>
                  <div className="font-serif-display text-sm font-bold text-[#0B2241]">
                    {t.name}
                  </div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </TiltMotionCard>
            ))}
          </div>

          {/* Cities Bar */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="font-serif-display text-xl font-bold text-[#0B2241]">
                  Home Tuition Cities &amp; Nationwide Live Online
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Select your city to check home tutor availability or join live online from
                  anywhere.
                </p>
              </div>
              <button
                onClick={() => onOpenDemo()}
                className="shrink-0 rounded-md bg-[#0B2241] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#13325C] transition cursor-pointer"
              >
                Check Availability
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {CITIES.map((city) => (
                <motion.button
                  key={city}
                  whileHover={{ scale: 1.04 }}
                  onClick={() => onOpenDemo({ city })}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#D4942A] hover:text-[#0B2241] transition cursor-pointer"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#D4942A]" />
                  {city}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="bg-slate-50 py-14 sm:py-16 border-t border-slate-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4942A]">
              Frequently Asked Questions
            </span>
            <h2 className="font-serif-display mt-2 text-3xl font-extrabold text-[#0B2241]">
              Everything Parents &amp; Students Ask
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#0B2241] hover:bg-slate-50 cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#D4942A] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Begin Your Journey Toward a Bright Future — Split Editorial Admissions CTA */}
      <section id="contact" className="relative overflow-hidden bg-white py-14 sm:py-16 border-t border-slate-100">
        {/* Subtle Line-Art Academic Sketch Watermark on Right */}
        <svg
          viewBox="0 0 220 220"
          className="pointer-events-none hidden lg:block absolute right-8 bottom-2 h-44 w-44 text-slate-200"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="64" y="62" width="92" height="114" rx="22" />
          <path d="M88,62 V46 C88,34 132,34 132,46 V62" />
          <rect x="78" y="114" width="64" height="44" rx="10" />
          <path d="M64,102 H156" />
          <rect x="28" y="128" width="24" height="48" rx="4" />
          <path d="M174,116 L196,94 L204,102 L182,124 Z" />
        </svg>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Cheerful Students Visual */}
            <div className="lg:col-span-5">
              <TiltMotionCard className="rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
                <div className="h-60 sm:h-68">
                  <AdmissionsStudentsArt />
                </div>
              </TiltMotionCard>
            </div>

            {/* Right Admissions Callout */}
            <div className="lg:col-span-7 space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4942A]">
                Admissions
              </span>
              <h2 className="font-serif-display text-3xl font-extrabold text-[#0B2241] sm:text-4xl leading-tight">
                Begin Your Journey
                <span className="block">Toward a Bright Future</span>
              </h2>
              <p className="max-w-lg text-sm sm:text-base text-slate-600 leading-relaxed">
                Join a supportive coaching community where every learner is guided, challenged, and
                empowered to achieve top board and competitive exam results.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={() => onOpenDemo()}
                  className="btn-shimmer inline-flex items-center gap-2 rounded-md bg-[#D4942A] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#BA7D1A] transition cursor-pointer"
                >
                  Apply Now / Free Demo <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onOpenDemo({ goal: 'Academic Counseling & Tour' })}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0B2241] hover:border-[#0B2241] transition cursor-pointer"
                >
                  <Calendar className="h-4 w-4 text-[#D4942A]" /> Schedule Counseling
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
