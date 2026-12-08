import React, { useState } from 'react';
import { motion } from './Motion';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Calendar,
  FolderOpen,
  CreditCard,
} from 'lucide-react';
import { HOW_IT_WORKS, PLATFORM_FEATURES, WHOM_WE_SERVE } from '../data/instituteData';
import {
  PlacementBlobSticker,
  SchoolBlobSticker,
  StudentBlobSticker,
  TutorBlobSticker,
} from './Stickers';

const serveStickers = {
  'students-parents': StudentBlobSticker,
  schools: SchoolBlobSticker,
  educators: TutorBlobSticker,
  placement: PlacementBlobSticker,
};

const platformIcons = {
  matching: Sparkles,
  attendance: Calendar,
  materials: FolderOpen,
  fees: CreditCard,
};

export default function EcosystemAndPlatform({ onOpenDemo, onOpenFaculty }) {
  const [activeFeatureId, setActiveFeatureId] = useState(PLATFORM_FEATURES[0].id);
  const activeFeature =
    PLATFORM_FEATURES.find((f) => f.id === activeFeatureId) || PLATFORM_FEATURES[0];

  const handleServeClick = (actionType) => {
    if (actionType === 'faculty') {
      onOpenFaculty();
    } else if (actionType === 'contact') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      onOpenDemo();
    }
  };

  // Order matching the visual flow: Students/Parents -> Schools -> Tutors -> College Placement
  const orderedGroups = [
    WHOM_WE_SERVE[0],
    WHOM_WE_SERVE[2],
    WHOM_WE_SERVE[1],
    WHOM_WE_SERVE[3],
  ];

  return (
    <>
      {/* Whom We Serve — Zig-Zag Organic Blob Sticker Sections */}
      <section id="serve" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E11D74]">
              Whom We Serve
            </span>
            <h2 className="font-heading mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Built for Students, Schools &amp; Educators
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Every learner and mentor gets personalized support with verified connections across
              online and offline formats.
            </p>
          </div>

          <div className="mt-14 space-y-16">
            {orderedGroups.map((group, idx) => {
              const Sticker = serveStickers[group.id];
              const isReversed = idx % 2 === 1;

              return (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5 }}
                  className="grid items-center gap-8 md:grid-cols-12"
                >
                  {/* Sticker Column */}
                  <div
                    className={`md:col-span-5 ${
                      isReversed ? 'md:order-2' : 'md:order-1'
                    }`}
                  >
                    <Sticker />
                  </div>

                  {/* Motion Text Card Column */}
                  <motion.div
                    whileHover={{ y: -4 }}
                    className={`md:col-span-7 rounded-3xl border border-slate-100 bg-slate-50/60 p-7 sm:p-8 shadow-sm transition-shadow hover:shadow-md ${
                      isReversed ? 'md:order-1' : 'md:order-2'
                    }`}
                  >
                    <span className="inline-block rounded-full bg-pink-100 px-3 py-1 text-xs font-bold text-[#E11D74]">
                      {group.subtitle}
                    </span>
                    <h3 className="font-heading mt-3 text-2xl font-extrabold text-slate-900">
                      {group.title}:
                    </h3>
                    <p className="mt-3 text-base text-slate-700 leading-relaxed">
                      {group.description}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {group.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0097A7]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => handleServeClick(group.actionType)}
                      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E11D74] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#BE185D] transition cursor-pointer"
                    >
                      {group.cta} <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works — Motion Cards in Brand Teal */}
      <section className="bg-[#008391] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-pink-200">
              How It Works
            </span>
            <h2 className="font-heading mt-2 text-3xl font-extrabold sm:text-4xl">
              From First Inquiry to Top Ranks in 4 Steps
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, type: 'spring', stiffness: 120 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur shadow-lg"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E11D74] font-heading text-base font-extrabold text-white shadow">
                  {item.step}
                </span>
                <h3 className="font-heading mt-4 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-teal-50 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Platform & Portal Features */}
      <section id="platform" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E11D74]">
                Smart Student &amp; Parent Portal
              </span>
              <h2 className="font-heading text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Organized Learning Beyond the Classroom
              </h2>
              <p className="text-base text-slate-600">
                Whether you take home tuition or classroom batches, every student gets digital
                progress tracking, curated study packs, and transparent schedules.
              </p>

              <div className="space-y-2.5 pt-2">
                {PLATFORM_FEATURES.map((feat) => {
                  const Icon = platformIcons[feat.id];
                  const isActive = feat.id === activeFeature.id;
                  return (
                    <motion.button
                      key={feat.id}
                      whileHover={{ x: 4 }}
                      onClick={() => setActiveFeatureId(feat.id)}
                      className={`flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                        isActive
                          ? 'border-[#E11D74] bg-[#FDEBF3] shadow-sm'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          isActive ? 'bg-[#E11D74] text-white' : 'bg-teal-50 text-[#0097A7]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-bold text-slate-800">{feat.title}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Motion Portal Preview Card */}
            <motion.div
              key={activeFeature.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-7"
            >
              <div className="rounded-3xl border border-pink-100 bg-white p-6 shadow-xl shadow-pink-900/5 sm:p-8">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0097A7]">
                      Portal Preview
                    </span>
                    <h3 className="font-heading mt-1 text-2xl font-bold text-slate-900">
                      {activeFeature.headline}
                    </h3>
                  </div>
                  <span className="hidden sm:inline-flex rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-[#008391]">
                    Live Sync Enabled
                  </span>
                </div>

                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  {activeFeature.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  {activeFeature.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl bg-[#FDEBF3]/70 p-4 border border-pink-100"
                    >
                      <div className="text-xs text-slate-600">{m.label}</div>
                      <div className="font-heading mt-1 text-xl font-extrabold text-[#E11D74]">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-[#007A88] p-5 text-white">
                  <div className="text-xs font-bold uppercase tracking-wider text-pink-200 mb-3">
                    Sample Student Feed
                  </div>
                  <div className="space-y-2.5">
                    {activeFeature.previewItems.map((line) => (
                      <div
                        key={line}
                        className="flex items-center gap-2.5 rounded-xl bg-white/15 px-3.5 py-2.5 text-xs sm:text-sm"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-pink-200" />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
