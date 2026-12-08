import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LearningAndCourses from './components/LearningAndCourses';
import EcosystemAndPlatform from './components/EcosystemAndPlatform';
import FacultyAndSocialProof from './components/FacultyAndSocialProof';
import Footer from './components/Footer';
import { DemoBookingModal, FacultyModal, LegalModal } from './components/Modals';

export default function App() {
  const [demoModal, setDemoModal] = useState({ open: false, data: null });
  const [facultyOpen, setFacultyOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState(null);

  const openDemo = (data = null) => {
    setDemoModal({ open: true, data });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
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
