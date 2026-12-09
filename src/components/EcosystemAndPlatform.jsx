import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Calendar,
  FolderOpen,
  CreditCard,
  Users,
  UserCheck,
  School,
  Briefcase,
} from 'lucide-react';
import { PLATFORM_FEATURES, WHOM_WE_SERVE } from '../data/instituteData';
import { TiltMotionCard, motion } from './Motion';

const serveIcons = {
  'students-parents': Users,
  educators: UserCheck,
  schools: School,
  placement: Briefcase,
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

  return (
    <>
      {/* Whom We Serve — Clean 4-Card Prestige Grid */}
      <section id="serve" className="bg-slate-50 py-16 sm:py-20 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4942A]">
              Whom We Serve
            </span>
            <h2 className="font-serif-display mt-2 text-3xl font-extrabold text-[#0B2241] sm:text-4xl">
              An Integrated Academic Ecosystem
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Connecting families, educators, partner schools, and college learners under one
              trusted standard.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WHOM_WE_SERVE.map((group, idx) => {
              const Icon = serveIcons[group.id];
              return (
                <TiltMotionCard
                  key={group.id}
                  delay={idx * 80}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-[#D4942A]/50 hover:shadow-lg"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B2241] text-[#E7AE48]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-serif-display mt-4 text-lg font-bold text-[#0B2241]">
                      {group.title}
                    </h3>
                    <div className="text-xs font-bold text-[#D4942A] mt-0.5">{group.subtitle}</div>
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {group.description}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {group.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4942A]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handleServeClick(group.actionType)}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B2241] hover:text-[#D4942A] cursor-pointer"
                  >
                    {group.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </TiltMotionCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Parent & Student Portal Preview */}
      <section id="portal" className="bg-white py-16 sm:py-20 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4942A]">
                Parent &amp; Student Portal
              </span>
              <h2 className="font-serif-display text-3xl font-extrabold text-[#0B2241] sm:text-4xl">
                Transparent Progress Tracking
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Whether enrolled in home tuition or classroom batches, parents and students stay
                synced with live attendance logs, notes, and weekly test insights.
              </p>

              <div className="space-y-2.5 pt-2">
                {PLATFORM_FEATURES.map((feat) => {
                  const Icon = platformIcons[feat.id];
                  const isActive = feat.id === activeFeature.id;
                  return (
                    <button
                      key={feat.id}
                      onClick={() => setActiveFeatureId(feat.id)}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition cursor-pointer ${
                        isActive
                          ? 'border-[#0B2241] bg-[#0B2241] text-white shadow-md'
                          : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          isActive ? 'bg-[#D4942A] text-white' : 'bg-white text-[#0B2241] border border-slate-200'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-bold">{feat.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div
              key={activeFeature.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:col-span-7"
            >
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4942A]">
                      Portal Dashboard Preview
                    </span>
                    <h3 className="font-serif-display mt-1 text-2xl font-bold text-[#0B2241]">
                      {activeFeature.headline}
                    </h3>
                  </div>
                  <span className="hidden sm:inline-flex rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-[#BA7D1A]">
                    Live Sync
                  </span>
                </div>

                <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                  {activeFeature.description}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  {activeFeature.metrics.map((m) => (
                    <div key={m.label} className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                      <div className="text-xs text-slate-500">{m.label}</div>
                      <div className="font-serif-display mt-1 text-xl font-extrabold text-[#0B2241]">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-xl bg-[#0B2241] p-5 text-white">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#E7AE48] mb-3">
                    Sample Activity Log
                  </div>
                  <div className="space-y-2.5">
                    {activeFeature.previewItems.map((line) => (
                      <div
                        key={line}
                        className="flex items-center gap-2.5 rounded-lg bg-white/10 px-3.5 py-2.5 text-xs sm:text-sm"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E7AE48]" />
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
