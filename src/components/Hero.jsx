import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, GraduationCap, Users } from 'lucide-react';
import studentBanner from '../img/online_mba.jpg';

export default function Hero({ onOpenBrochure }) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid min-h-[calc(100vh-76px)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-16">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative z-10">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E30613]/20 bg-[#E30613]/8 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.35em] text-[#E30613]">UGC-Approved Online Learning</p>
          <h1 className="max-w-xl text-[clamp(2.2rem,5vw,4rem)] font-black leading-[1.02] tracking-[-0.02em] text-[#2F295B]">Shape Your Future with UGC-Approved Online Degrees</h1>
          <p className="mt-6 max-w-xl text-[1.02rem] text-slate-600 sm:text-lg">A premium online education experience with industry-led programs, placement support, flexible learning, and trusted university partnerships.</p>
      
          <div className="mt-8 flex flex-wrap gap-4">
            <button type="button" onClick={onOpenBrochure} className="rounded-xl bg-[#E30613] flex gap-2 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-red-200 transition duration-300 hover:-translate-y-0.5 hover:bg-[#c70510]">Apply Now <ArrowRight className="h-4 w-4 mt-1" /></button>
            <button
              type="button"
              onClick={onOpenBrochure}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#2F295B] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#2F295B] hover:bg-slate-50"
            >
              Download Brochure
            </button>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-slate-700">
            {['UGC Approved', 'NAAC Accredited', 'AICTE Compatible', 'NIRF Ranked'].map((item) => (
              <span key={item} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm"><BadgeCheck className="h-4 w-4 text-[#2F295B]" /> {item}</span>
            ))}
          </div>

          <div className="mt-10 grid gap-4 rounded-[28px] border border-slate-300 bg-slate-50/90 p-4 shadow-[0_18px_40px_rgba(15,23,42,0.08)] sm:grid-cols-3">
            {[['30K+', 'Students Enrolled'], ['95%', 'Placement Success'], ['50+', 'MOU Companies Hiring partners']].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition duration-300 hover:border-[#F4C430]/60 hover:shadow-md">
                <p className="text-2xl font-black text-[#2F295B] sm:text-3xl">{value}</p>
                <p className="mt-1 text-sm text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.1 }} className="relative z-10">
          <div className=" shadow-[0_25px_60px_rgba(47,41,91,0.12)]">
            <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white text-white shadow-inner shadow-slate-200/80">
              <div className="grid">
                <div className="relative h-[340px] overflow-hidden rounded-t-[28px] bg-[#2F295B] sm:h-[390px] lg:h-[430px]">
                  <img
                    src={studentBanner}
                    alt="Student learning online"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                </div>

                <div className="relative rounded-b-[28px] bg-gradient-to-br from-[#2F295B] via-[#342b69] to-[#1f234d] p-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                      <GraduationCap className="h-8 w-8 text-[#F4C430]" />
                      <h3 className="mt-3 text-lg font-semibold">Career Ready</h3>
                      <p className="mt-1 text-sm text-slate-100/90">Live mentors, projects and placement support.</p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                      <Users className="h-8 w-8 text-[#F4C430]" />
                      <h3 className="mt-3 text-lg font-semibold">Flexible Learning</h3>
                      <p className="mt-1 text-sm text-slate-100/90">Study on your schedule with recorded and live sessions.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div id="apply" className="mt-5 rounded-[28px] border border-slate-200 bg-slate-50 p-5 shadow-inner shadow-slate-200/80 text-sm text-slate-600">
              <p className="text-xs uppercase tracking-[0.35em] text-[#E30613]">Start admission</p>
              <h3 className="mt-2 text-2xl font-semibold text-[#2F295B]">Need tailored program guidance?</h3>
              <p className="mt-2">Use the brochure popup to request the latest details, fee structure, and program recommendations from our admissions team.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
