import React, { useEffect, useState } from 'react';
import { CalendarCheck, PhoneCall } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LearningAndCourses from './components/LearningAndCourses';
import EcosystemAndPlatform from './components/EcosystemAndPlatform';
import FacultyAndSocialProof from './components/FacultyAndSocialProof';
import Footer from './components/Footer';
import { DemoBookingModal, FacultyModal, LegalModal } from './components/Modals';
import { ScrollProgressBar } from './components/Motion';

export default function App() {
  const [demoModal, setDemoModal] = useState({ open: false, data: null });
  const [facultyOpen, setFacultyOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState(null);
  const [showFloatingDock, setShowFloatingDock] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowFloatingDock(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openDemo = (data = null) => {
    setDemoModal({ open: true, data });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <ScrollProgressBar />
      <Navbar onOpenDemo={openDemo} onOpenFaculty={() => setFacultyOpen(true)} />

      <main className="flex-1">
        <Hero onOpenDemo={openDemo} />
        <LearningAndCourses onOpenDemo={openDemo} />
        <EcosystemAndPlatform
          onOpenDemo={openDemo}
          onOpenFaculty={() => setFacultyOpen(true)}
        />
        <FacultyAndSocialProof onOpenDemo={openDemo} />
      </main>

      <Footer
        onOpenDemo={openDemo}
        onOpenFaculty={() => setFacultyOpen(true)}
        onOpenLegal={(key) => setLegalDoc(key)}
      />

      {/* Floating Prestige Quick-Action Dock */}
      <div
        className={`fixed bottom-5 right-5 z-40 flex items-center gap-2.5 transition-all duration-300 ${
          showFloatingDock
            ? 'translate-y-0 opacity-100'
            : 'translate-y-6 opacity-0 pointer-events-none'
        }`}
      >
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-4 py-2.5 text-xs font-bold text-[#0B2241] shadow-lg backdrop-blur hover:border-[#D4942A] transition"
        >
          <PhoneCall className="h-3.5 w-3.5 text-[#D4942A]" /> Counseling
        </a>
        <button
          onClick={() => openDemo()}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#D4942A] px-4 py-2.5 text-xs font-bold text-white shadow-lg hover:bg-[#BA7D1A] transition cursor-pointer"
        >
          <CalendarCheck className="h-3.5 w-3.5" /> Book Free Demo
        </button>
      </div>

      <DemoBookingModal
        isOpen={demoModal.open}
        initialData={demoModal.data}
        onClose={() => setDemoModal({ open: false, data: null })}
      />
      <FacultyModal isOpen={facultyOpen} onClose={() => setFacultyOpen(false)} />
      <LegalModal docKey={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
