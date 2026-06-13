import { motion } from 'framer-motion';
import { Briefcase, Building2, Users } from 'lucide-react';

const partners = ['Adani', 'Infosys', 'Wipro', 'HCL', 'Accenture', 'TATA', 'Deloitte'];

export default function PlacementSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/80">
          <p className="text-sm uppercase tracking-[0.35em] text-[#E30613]">Placement</p>
          <h2 className="mt-8 text-3xl font-bold text-[#2F295B] sm:text-4xl">Career outcomes that make the difference</h2>
          <p className="mt-6 text-slate-600">Our learners graduate with job-ready skills, recruiter connect, and placement assistance that reduces the gap between study and employment.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ['₹23 LPA', 'Highest package'],
              ['92%', 'Recruiter response rate'],
              ['50+', 'MOU Companies Hiring partners'],
              ['24/7', 'Career mentor support'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-slate-500 p-4">
                <p className="text-2xl font-black text-[#f7f6f8]">{value}</p>
                <p className="text-sm text-slate-300">{label}</p>
              </div>
            ))}
          </div>
        </motion.article>

          <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: 0.05 }} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-xl shadow-slate-200/80">
          <div className="flex items-center gap-3 text-[#E30613]"><Briefcase className="h-6 w-6" /> <span className="text-sm uppercase tracking-[0.35em]">Hiring partners</span></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {partners.map((partner) => (
              <div key={partner} className="rounded-2xl border border-slate-200 bg-white p-4 text-center text-slate-700 shadow-sm">{partner}</div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-teal-50 bg-emerald-400/8 p-4 text-sm text-cyan-800">
            <p className="flex items-center gap-2"><Users className="h-4 w-4" /> Student success stories are reviewed monthly and showcased in personalised career guidance sessions.</p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
