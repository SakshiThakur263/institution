import React from 'react';
import {
  ArrowRight,
  CalendarCheck,
  Award,
  GraduationCap,
  Users,
  Laptop,
  Target,
  ShieldCheck,
  Heart,
  Globe,
  Building2,
  Trophy,
} from 'lucide-react';
import { INSTITUTE } from '../data/instituteData';
import { CampusArchitectureArt, HeroEditorialScene } from './EditorialArtwork';
import { AnimatedCounter, TiltMotionCard, motion } from './Motion';

const PILLARS = [
  {
    icon: GraduationCap,
    title: 'Personalized Mentoring',
    desc: 'Individual learning pace, doubt labs & custom study plans.',
  },
  {
    icon: Users,
    title: 'Expert Educators',
    desc: '480+ vetted subject specialists for boards & competitive exams.',
  },
  {
    icon: Laptop,
    title: 'Hybrid Learning Modes',
    desc: 'Choose 1-on-1 home tuition, live online, or small center batches.',
  },
  {
    icon: Target,
    title: 'Exam & Rank Mastery',
    desc: 'Structured DPPs, mock tests & weekly parent progress digests.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Supportive',
    desc: 'Verified faculty & caring academic counseling at every step.',
  },
];

export default function Hero({ onOpenDemo }) {
  return (
    <>
      {/* Prestige Split Hero — Clean Editorial Layout */}
      <section id="top" className="relative bg-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative grid items-center lg:grid-cols-12 min-h-[430px] lg:min-h-[490px]">
            {/* Left Editorial Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative z-10 py-10 sm:py-14 lg:col-span-5 lg:py-16"
            >
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4942A] mb-3">
                {INSTITUTE.name}
              </span>

              <h1 className="font-serif-display text-4xl font-extrabold leading-[1.1] text-[#0B2241] sm:text-5xl lg:text-[3.35rem]">
                Inspiring Minds.
                <span className="block text-[#D4942A] mt-1">Shaping Futures.</span>
              </h1>

              <p className="mt-5 max-w-md text-base text-slate-600 leading-relaxed">
                A nurturing academic environment where learners master school boards, IIT-JEE,
                NEET-UG, and career skills with dedicated mentors at home, online, or in-center.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#programs"
                  className="btn-shimmer inline-flex items-center gap-2 rounded-md bg-[#0B2241] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#13325C] transition"
                >
                  Discover Our Programs <ArrowRight className="h-4 w-4" />
                </a>
                <button
                  onClick={() => onOpenDemo()}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0B2241] hover:border-[#D4942A] hover:text-[#BA7D1A] transition cursor-pointer"
                >
                  <CalendarCheck className="h-4 w-4 text-[#D4942A]" /> Book Free Demo
                </button>
              </div>
            </motion.div>

            {/* Right Full-Bleed Editorial Classroom Scene */}
            <div className="relative h-72 sm:h-96 lg:col-span-7 lg:h-[490px] lg:-mr-16">
              <HeroEditorialScene />

              {/* Floating Legacy Badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="motion-float absolute bottom-12 right-4 sm:right-12 z-20 flex items-center gap-3 rounded-xl border border-slate-200 bg-white/95 px-4 py-3 shadow-xl backdrop-blur"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-[#D4942A] border border-amber-200">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-serif-display text-sm font-bold text-[#0B2241] leading-tight">
                    A Legacy of
                    <span className="block">Excellence</span>
                  </div>
                  <div className="text-[11px] font-semibold text-[#D4942A] mt-0.5">
                    Trusted Since 2012
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Overlapping Deep Navy 5-Pillar Ribbon */}
        <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-6 lg:-mt-8">
          <div className="rounded-xl bg-[#0B2241] px-4 py-5 shadow-xl shadow-slate-900/15 sm:px-6">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:divide-x lg:divide-white/15">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3 lg:pl-4 first:lg:pl-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4942A]/50 bg-white/5 text-[#E7AE48]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h2 className="text-xs font-bold text-white tracking-wide">{item.title}</h2>
                      <p className="mt-1 text-[11px] text-slate-300 leading-snug">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* About Our Institute — 3-Column Editorial Section */}
      <section id="about" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Column: Story + 3 Mini Icons */}
            <div className="lg:col-span-4 space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4942A]">
                About Our Institute
              </span>
              <h2 className="font-serif-display text-3xl font-extrabold text-[#0B2241] leading-tight">
                Excellence in Education
                <span className="block text-[#D4942A]">Results for Life</span>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                At {INSTITUTE.name}, we believe every student deserves structured clarity,
                consistent feedback, and mentors who adapt to their learning pace—whether in our
                centers, at home, or live online.
              </p>

              <button
                onClick={() => onOpenDemo()}
                className="inline-flex items-center gap-2 rounded-md bg-[#0B2241] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#13325C] transition cursor-pointer"
              >
                Book a Free Counseling Call <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 shrink-0 text-[#D4942A]" />
                  <div>
                    <div className="text-sm font-extrabold text-[#0B2241]">
                      <AnimatedCounter value="14+" />
                    </div>
                    <div className="text-[10px] text-slate-500 leading-tight">Years Excellence</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 shrink-0 text-[#0B2241]" />
                  <div>
                    <div className="text-sm font-extrabold text-[#0B2241]">
                      <AnimatedCounter value="14,500+" />
                    </div>
                    <div className="text-[10px] text-slate-500 leading-tight">Happy Students</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 shrink-0 text-[#D4942A]" />
                  <div>
                    <div className="text-sm font-extrabold text-[#0B2241]">
                      <AnimatedCounter value="480+" />
                    </div>
                    <div className="text-[10px] text-slate-500 leading-tight">Top Mentors</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Center Column: Campus Visual Card */}
            <div className="lg:col-span-5">
              <TiltMotionCard className="rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">
                <div className="h-64 sm:h-72 overflow-hidden rounded-xl">
                  <CampusArchitectureArt />
                </div>
              </TiltMotionCard>
            </div>

            {/* Right Column: 3 Stacked Highlight Cards */}
            <div className="lg:col-span-3 space-y-3.5">
              <TiltMotionCard className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-[#D4942A]/50">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0B2241]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-serif-display text-lg font-extrabold text-[#0B2241]">
                      15:1
                    </div>
                    <div className="text-xs text-slate-500">Student–Mentor Ratio</div>
                  </div>
                </div>
              </TiltMotionCard>

              <TiltMotionCard
                delay={80}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-[#D4942A]/50"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-[#D4942A]">
                    <Heart className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-serif-display text-lg font-extrabold text-[#0B2241]">
                      3 Modes
                    </div>
                    <div className="text-xs text-slate-500">Home, Online &amp; In-Center</div>
                  </div>
                </div>
              </TiltMotionCard>

              <TiltMotionCard
                delay={160}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-[#D4942A]/50"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#0B2241]">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-serif-display text-lg font-extrabold text-[#0B2241]">
                      20+ Cities
                    </div>
                    <div className="text-xs text-slate-500">Centers &amp; Pan-India Online</div>
                  </div>
                </div>
              </TiltMotionCard>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
