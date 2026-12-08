import React, { useState } from 'react';
import { motion } from './Motion';
import {
  Star,
  Award,
  MapPin,
  ChevronDown,
  Quote,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { CITIES, FACULTY, FAQS, TESTIMONIALS } from '../data/instituteData';
import { AskCartoonStickers } from './Stickers';

export default function FacultyAndSocialProof({ onOpenDemo }) {
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [openFaq, setOpenFaq] = useState(0);
  const [askSubmitted, setAskSubmitted] = useState(false);

  const subjects = ['All', 'Physics', 'Mathematics', 'Biology', 'English & Communication'];
  const visibleFaculty =
    selectedSubject === 'All'
      ? FACULTY
      : FACULTY.filter((f) => f.subject === selectedSubject);

  return (
    <>
      {/* Featured Faculty (Motion Cards) */}
      <section id="faculty" className="bg-slate-50/70 py-16 sm:py-20 border-t border-pink-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#E11D74]">
                Sample Faculty Profiles
              </span>
              <h2 className="font-heading mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Learn from Experienced Mentors
              </h2>
              <p className="mt-2 max-w-xl text-base text-slate-600">
                Every educator is vetted for subject depth, clarity, and student friendliness.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {subjects.map((subj) => (
                <button
                  key={subj}
                  onClick={() => setSelectedSubject(subj)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                    selectedSubject === subj
                      ? 'bg-[#0097A7] text-white shadow-sm'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-[#E11D74] hover:text-[#E11D74]'
                  }`}
                >
                  {subj}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleFaculty.map((tutor, idx) => (
              <motion.div
                key={tutor.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, type: 'spring', stiffness: 120 }}
                whileHover={{ y: -7, scale: 1.015 }}
                className="flex flex-col justify-between rounded-3xl border border-pink-100 bg-white p-6 shadow-sm transition-shadow hover:border-teal-300 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0097A7] to-[#007A88] font-heading text-base font-bold text-white">
                      {tutor.initials}
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FDEBF3] px-2.5 py-1 text-xs font-bold text-[#E11D74]">
                      <Star className="h-3.5 w-3.5 fill-[#E11D74] text-[#E11D74]" /> {tutor.rating}
                    </span>
                  </div>

                  <h3 className="font-heading mt-4 text-lg font-bold text-slate-900">
                    {tutor.name}
                  </h3>
                  <div className="text-xs font-bold text-[#008391]">
                    {tutor.subject} • {tutor.track}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{tutor.qualification}</p>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{tutor.bio}</p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <Award className="h-3.5 w-3.5 text-[#E11D74]" /> {tutor.experience}
                    </span>
                    <span>{tutor.students}</span>
                  </div>
                  <button
                    onClick={() => onOpenDemo({ goal: tutor.track, mentor: tutor.name })}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-pink-50 border border-pink-200 px-3.5 py-2 text-xs font-bold text-[#E11D74] hover:bg-[#E11D74] hover:text-white transition cursor-pointer"
                  >
                    Request Demo With Mentor <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials & Cities */}
      <section id="results" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E11D74]">
              Student &amp; Parent Stories
            </span>
            <h2 className="font-heading mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Results Built on Consistent Guidance
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="flex flex-col justify-between rounded-3xl border border-pink-100 bg-[#FFF9FC] p-7 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div>
                  <Quote className="h-8 w-8 text-[#0097A7]/40" />
                  <p className="mt-4 text-sm text-slate-700 leading-relaxed">“{t.quote}”</p>
                </div>

                <div className="mt-6 border-t border-pink-100 pt-4">
                  <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-[#008391] mb-2">
                    {t.highlight}
                  </span>
                  <div className="font-heading text-sm font-bold text-slate-900">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Cities & Reach */}
          <div className="mt-14 rounded-3xl border border-teal-100 bg-teal-50/60 p-6 sm:p-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="font-heading text-xl font-bold text-slate-900">
                  Home Tuition Cities &amp; Nationwide Live Online
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Select your city to check home tutor availability or join live online from
                  anywhere.
                </p>
              </div>
              <button
                onClick={() => onOpenDemo()}
                className="shrink-0 rounded-xl bg-[#0097A7] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#007A88] transition cursor-pointer"
              >
                Check Tutor Availability
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {CITIES.map((city) => (
                <motion.button
                  key={city}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => onOpenDemo({ city })}
                  className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#E11D74] hover:text-[#E11D74] transition cursor-pointer"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#E11D74]" />
                  {city}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="bg-white py-12 sm:py-16 border-t border-slate-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#008391]">
              Frequently Asked Questions
            </span>
            <h2 className="font-heading mt-2 text-3xl font-extrabold text-slate-900">
              Everything Parents &amp; Students Ask
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-pink-100 bg-[#FFF9FC] overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-sm font-bold text-slate-900 hover:bg-pink-50/50 cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#E11D74] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-pink-100 bg-white px-5 py-4 text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ask Anything! Blush-Pink Section with Teal Circular Cartoon Stickers */}
      <section id="contact" className="bg-[#FDEBF3] py-16 sm:py-20 border-t border-pink-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Side: Heading + Copy + 3 Teal Cartoon Stickers */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <h2 className="font-heading text-3xl font-extrabold text-slate-900 sm:text-4xl text-center">
                Ask Anything!
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-center text-base text-slate-700 leading-relaxed">
                We provide excellent and dedicated online tutors across India for various subjects
                and offline tutors for extra-curricular activities too.
              </p>

              <div className="mt-6">
                <AskCartoonStickers />
              </div>
            </div>

            {/* Right Side: Clean Form matching Screenshot 1 */}
            <div className="lg:col-span-6">
              {!askSubmitted ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setAskSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-slate-200 bg-white/95 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#E11D74] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Enter your email"
                      className="w-full rounded-xl border border-slate-200 bg-white/95 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#E11D74] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Contact Number
                    </label>
                    <div className="flex gap-2.5">
                      <select
                        aria-label="Country code"
                        defaultValue="+91"
                        className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-700 focus:border-[#E11D74] focus:outline-none"
                      >
                        <option value="+91">+91</option>
                        <option value="+1">+1</option>
                        <option value="+44">+44</option>
                        <option value="+971">+971</option>
                      </select>
                      <input
                        type="tel"
                        required
                        placeholder="Enter your contact number"
                        className="w-full rounded-xl border border-slate-200 bg-white/95 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#E11D74] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter subject"
                      className="w-full rounded-xl border border-slate-200 bg-white/95 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#E11D74] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Enter message...."
                      className="w-full rounded-xl border border-slate-200 bg-white/95 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#E11D74] focus:outline-none"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="rounded-xl bg-[#E11D74] px-7 py-3 text-sm font-bold text-white shadow-md shadow-pink-500/25 hover:bg-[#BE185D] transition cursor-pointer"
                  >
                    Submit
                  </motion.button>
                </form>
              ) : (
                <div className="rounded-3xl border border-pink-200 bg-white p-8 text-center shadow-sm space-y-3">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-[#008391]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-slate-900">
                    Question Sent Successfully!
                  </h3>
                  <p className="text-sm text-slate-600">
                    Our academic support team will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setAskSubmitted(false)}
                    className="rounded-xl bg-[#E11D74] px-5 py-2 text-xs font-bold text-white cursor-pointer"
                  >
                    Ask Another Question
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
