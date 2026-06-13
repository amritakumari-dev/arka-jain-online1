import { motion } from 'framer-motion';
import { Building2, Globe, GraduationCap, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';

const items = [
  { title: 'UGC Approved', text: 'Recognised degrees built to meet academic standards across India.', icon: ShieldCheck },
  { title: 'NAAC Accredited', text: 'Partnerships with quality-driven education institutions.', icon: Building2 },
  { title: 'AICTE Approved', text: 'Technology-led programs aligned with modern industry demand.', icon: GraduationCap },
  { title: 'NIRF Ranked', text: 'Universities with strong research, alumni and academic outcomes.', icon: TrendingUp },
  { title: 'Placement Assistance', text: 'Career services, mock interviews and recruiter access.', icon: Sparkles },
  { title: '100% Online Learning', text: 'Flexible delivery, digital libraries and live classes.', icon: Globe },
];

export default function TrustSection() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-[#E30613]">Trust & credibility</p>
          <h2 className="mt-8 text-3xl font-bold text-[#2F295B] sm:text-4xl">Why students trust our premium learning ecosystem</h2>
        </div>
        <p className="max-w-2xl text-slate-600">Every detail is designed to build confidence, from accreditation to placement readiness, ensuring a premium and conversion-focused experience.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/80"
            >
              <Icon className="h-10 w-10 text-[#E30613]" />
              <h3 className="mt-4 text-xl font-semibold text-[#2F295B]">{item.title}</h3>
              <p className="mt-3 text-slate-600">{item.text}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
