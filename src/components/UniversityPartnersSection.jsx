import { motion } from 'framer-motion';

const partners = ['Amity Online', 'Manipal Online', 'UPES Online', 'Symbiosis', 'IIM Skills', 'Jain University', 'LPU Online', 'NMIMS Global'];

export default function UniversityPartnersSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/80">
        <div className="mb-6 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-[#E30613]">University partners</p>
          <h2 className="mt-8 text-3xl font-bold text-[#2F295B] sm:text-4xl">Trusted institutions, premium collaboration</h2>
        </div>
        <div className="overflow-hidden">
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, duration: 18, ease: 'linear' }}
            className="flex w-max gap-4"
          >
            {[...partners, ...partners].map((partner, index) => (
              <div key={`${partner}-${index}`} className="min-w-[220px] rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-center text-slate-700 shadow-sm">{partner}</div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
