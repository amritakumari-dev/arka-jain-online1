import { useEffect, useRef, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Briefcase, ShieldCheck, Sparkles } from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustSection from './components/TrustSection';
import ProgramsSection, { programs } from './components/ProgramsSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import UniversityPartnersSection from './components/UniversityPartnersSection';
import AdmissionProcessSection from './components/AdmissionProcessSection';
import PlacementSection from './components/PlacementSection';
import TestimonialsSection from './components/TestimonialsSection';
import FAQSection from './components/FAQSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import BrochurePopup from './components/BrochurePopup';
import CourseDetailsSection from './components/CourseDetailsSection';
import CoursePage from './pages/CoursePage';

const faqItems = [

  {
    question: 'Are the degrees UGC-entitled and recognised?',
    answer: 'Yes. Every program is designed to meet UGC and industry standards and is delivered through recognised university partners with accreditation support.',
  },
  {
    question: 'Can I study while working full-time?',
    answer: 'Absolutely. The online format includes recorded sessions, live classes, and flexible learning windows for working professionals and students.',
  },
  {
    question: 'Do you offer EMI and scholarship support?',
    answer: 'Yes, we provide EMI options, merit-based scholarships, and personalised financial guidance for eligible candidates.',
  },
  {
    question: 'How long does admission take?',
    answer: 'Most applications are processed in 48–72 hours after document verification and fee submission, with confirmation sent instantly.',
  },
  {
    question: 'Is my online degree will be valuable in camparision with traditional degrees?',
    answer: 'Yes, our online degrees are UGC-entitled and recognised, ensuring they hold the same value and credibility as their traditional counterparts.'
  }, 
  {
    question: 'What kind of placement support do you provide?',
    answer: 'We offer dedicated career services including resume building, interview preparation, and placement assistance through our extensive university and industry network.',
  }
];

function HomePage({ openFaq, setOpenFaq, onOpenBrochure, onOpenWhatsApp }) {
  return (
    <div className="min-h-screen text-slate-800 bg-white">
      <Navbar onOpenBrochure={onOpenBrochure} onOpenWhatsApp={onOpenWhatsApp} />

      <main>
        <Hero onOpenBrochure={onOpenBrochure} />

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-7xl px-4 pb-12 pt-4 sm:px-6 lg:px-8"
        >
          <div className="grid gap-4 rounded-[28px] border border-slate-200 bg-white/95 p-4 shadow-[0_18px_40px_rgba(15,23,42,0.08)] md:grid-cols-3">
            {[
              ['UGC Approved', BadgeCheck],
              ['AICTE Friendly', ShieldCheck],
              ['Placement Assistance', Briefcase],
            ].map(([label, Icon]) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-[#F4C430]/60 hover:bg-white">
                <Icon className="mx-auto mb-3 h-7 w-7 text-[#E30613]" />
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </motion.section>

        <TrustSection />
        <ProgramsSection />
        <CourseDetailsSection programs={programs} onOpenBrochure={onOpenBrochure} onOpenWhatsApp={onOpenWhatsApp} />
        <WhyChooseUsSection />
        <UniversityPartnersSection />
        <AdmissionProcessSection />
        <PlacementSection />
        <TestimonialsSection />
        <FAQSection items={faqItems} openFaq={openFaq} setOpenFaq={setOpenFaq} />
        <CTASection onOpenBrochure={onOpenBrochure} onOpenWhatsApp={onOpenWhatsApp} />
      </main>

      <Footer onOpenWhatsApp={() => window.open(whatsappUrl, '_blank', 'noopener,noreferrer')} />
    </div>
  );
}

function App() {
  const [openFaq, setOpenFaq] = useState(0);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const whatsappUrl = 'https://wa.me/919241825977';
  const reopenTimerRef = useRef(null);

  useEffect(() => {
    const hasSubmitted = localStorage.getItem('brochure-popup-submitted') === 'true';
    if (hasSubmitted) return;

    const lastClosedAt = Number(localStorage.getItem('brochure-popup-last-closed') || 0);
    const remaining = lastClosedAt ? 5 * 60 * 1000 - (Date.now() - lastClosedAt) : 20_000;
    const delay = Math.max(remaining, 0);
    const timer = window.setTimeout(() => setIsPopupOpen(true), delay || 20_000);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isPopupOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isPopupOpen]);

  const handleClosePopup = () => {
    setIsPopupOpen(false);
    localStorage.setItem('brochure-popup-last-closed', String(Date.now()));

    if (reopenTimerRef.current) {
      window.clearTimeout(reopenTimerRef.current);
    }

    reopenTimerRef.current = window.setTimeout(() => {
      if (localStorage.getItem('brochure-popup-submitted') !== 'true') {
        setIsPopupOpen(true);
      }
    }, 5 * 60 * 1000);
  };

  const handleSubmitPopup = (formData) => {
    console.info('Brochure request submitted', formData);
    localStorage.setItem('brochure-popup-submitted', 'true');
    localStorage.removeItem('brochure-popup-last-closed');
    if (reopenTimerRef.current) {
      window.clearTimeout(reopenTimerRef.current);
    }
    setIsPopupOpen(false);
  };

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              openFaq={openFaq}
              setOpenFaq={setOpenFaq}
              onOpenBrochure={() => setIsPopupOpen(true)}
              onOpenWhatsApp={() => window.open(whatsappUrl, '_blank', 'noopener,noreferrer')}
            />
          }
        />
        <Route
          path="/online-mba"
          element={<CoursePage onOpenBrochure={() => setIsPopupOpen(true)} onOpenWhatsApp={() => window.open(whatsappUrl, '_blank', 'noopener,noreferrer')} />}
        />
        <Route
          path="/online-bba"
          element={<CoursePage onOpenBrochure={() => setIsPopupOpen(true)} onOpenWhatsApp={() => window.open(whatsappUrl, '_blank', 'noopener,noreferrer')} />}
        />
        <Route
          path="/online-mca"
          element={<CoursePage onOpenBrochure={() => setIsPopupOpen(true)} onOpenWhatsApp={() => window.open(whatsappUrl, '_blank', 'noopener,noreferrer')} />}
        />
        <Route
          path="/online-mba-dual-specialization"
          element={<CoursePage onOpenBrochure={() => setIsPopupOpen(true)} onOpenWhatsApp={() => window.open(whatsappUrl, '_blank', 'noopener,noreferrer')} />}
        />
      </Routes>

      <BrochurePopup isOpen={isPopupOpen} onClose={handleClosePopup} onSubmit={handleSubmitPopup} />

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full border text-white border-[#2F295B]/10 bg-[#2F295B] px-4 py-3 text-sm font-semibold shadow-2xl shadow-slate-200/80 transition hover:-translate-y-1 hover:text-slate-700 hover:bg-slate-300"
      >
        <Sparkles className="h-4 w-4" /> WhatsApp Help
      </a>

      <button
        type="button"
        onClick={() => setIsPopupOpen(true)}
        className="fixed bottom-24 right-6 z-50 inline-flex items-center gap-2 rounded-full border border-[#F4C430]/40 bg-orange-200 px-4 py-3 text-sm font-semibold text-[#2F295B] shadow-2xl shadow-amber-100 transition hover:-translate-y-1 hover:bg-[#F4C430]/20"
      >
        <ArrowRight className="h-4 w-4 rotate-[-45deg]" /> Apply Now
      </button>
    </>
  );
}

export default App;
