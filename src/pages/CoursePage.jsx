import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import Navbar from '../components/Navbar';
import CourseDetailsSection from '../components/CourseDetailsSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';
import { programs } from '../components/ProgramsSection';

export default function CoursePage({ onOpenBrochure, onOpenWhatsApp }) {
  const slug = window.location.pathname.replace('/', '');
  const program = programs.find((item) => item.slug === slug);

  if (!program) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <Navbar onOpenBrochure={onOpenBrochure} onOpenWhatsApp={onOpenWhatsApp} />

      <main className="pb-10">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8"
        >
          <div className="rounded-[32px] border border-slate-200 bg-gradient-to-r from-[#2F295B] via-[#342b69] to-[#1f234d] p-8 text-white shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
            <p className="text-sm uppercase tracking-[0.35em] text-[#F4C430]">Program</p>
            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{program.name}</h1>
            <p className="mt-3 max-w-2xl text-slate-100">Explore the curriculum, career outcomes, eligibility, and admission process for this online program.</p>
            <a
              href="#details"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#E30613] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200 transition hover:-translate-y-0.5 hover:bg-[#c70510]"
            >
              View details
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.section>

        <section id="details" className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <CourseDetailsSection programs={[program]} onOpenBrochure={onOpenBrochure} onOpenWhatsApp={onOpenWhatsApp} />
        </section>

        <CTASection onOpenBrochure={onOpenBrochure} onOpenWhatsApp={onOpenWhatsApp} />
      </main>

      <Footer onOpenWhatsApp={onOpenWhatsApp} />
    </div>
  );
}
