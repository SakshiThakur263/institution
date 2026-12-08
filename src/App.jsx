import React, { useEffect, useState } from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';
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

      {/* Floating Modern Quick-Action Pill */}
      <div
        className={`fixed bottom-5 right-5 z-40 flex items-center gap-2.5 transition-all duration-300 ${
          showFloatingDock
            ? 'translate-y-0 opacity-100'
            : 'translate-y-6 opacity-0 pointer-events-none'
        }`}
      >
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-white/95 px-4 py-2.5 text-xs font-bold text-[#007A88] shadow-lg backdrop-blur hover:bg-teal-50 transition"
        >
          <MessageCircle className="h-4 w-4 text-[#0097A7]" /> Ask Anything
        </a>
        <button
          onClick={() => openDemo()}
          className="pulse-ring relative inline-flex items-center gap-1.5 rounded-full bg-[#E11D74] px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-pink-500/30 hover:bg-[#BE185D] transition cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5" /> Free Demo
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
