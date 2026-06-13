import { ArrowRight, PhoneCall } from 'lucide-react';

export default function CTASection({ onOpenBrochure, onOpenWhatsApp }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="rounded-[32px] border border-slate-200 bg-gradient-to-r from-white via-slate-50 to-[#F8FAFC] p-8 shadow-xl shadow-slate-200/80 lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#E30613]">Start learning today</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold text-[#2F295B] sm:text-4xl">Start Your Learning Journey Today</h2>
            <p className="mt-4 max-w-xl text-slate-600">Take the next step toward a premium career upgrade with flexible online programs, scholarships, and personalised counselling.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button type="button" onClick={onOpenBrochure} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-xl shadow-amber-400/20 transition hover:scale-[1.03]">Apply Now <ArrowRight className="h-4 w-4" /></button>
            <button type="button" onClick={onOpenWhatsApp} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-xl transition hover:border-cyan-400/40 hover:bg-cyan-400/10">Get Counselling <PhoneCall className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
