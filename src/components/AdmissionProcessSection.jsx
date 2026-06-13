import { motion } from 'framer-motion';
import { CheckCircle2, FileCheck2, Landmark, ShieldCheck } from 'lucide-react';

const steps = [
  { title: 'Apply Online', text: 'Fill the form, select your preferred program and submit your details.', icon: FileCheck2 },
  { title: 'Document Verification', text: 'Our admission team reviews your academic records and eligibility.', icon: ShieldCheck },
  { title: 'Fee Payment', text: 'Secure payment options, EMI facilities and instant confirmation.', icon: Landmark },
  { title: 'Admission Confirmation', text: 'Get your admission letter, LMS access and orientation schedule.', icon: CheckCircle2 },
];

export default function AdmissionProcessSection() {
  return (
    <section id="admission" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 text-center lg:text-left">
        <p className="text-lg uppercase tracking-[0.35em] text-[#E30613]">Admission process</p>
        <h2 className="mt-8 text-3xl font-bold text-[#2F295B] sm:text-4xl">A smooth, transparent path to enrolment</h2>
      </div>
      <div className=" mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4 border-r-2 ">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="rounded-3xl border border-slate-300 hover:bg-slate-100 bg-white p-6 shadow-xl shadow-slate-200/80"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full border border-[#E30613]/20 bg-[#E30613]/8 px-3 py-1 text-xs uppercase tracking-[0.25em] text-[#E30613]">Step {index + 1}</span>
                <Icon className="h-8 w-8 text-[#2F295B]" />
              </div>
              <h3 className="text-xl font-semibold text-[#2F295B]">{step.title}</h3>
              <p className="mt-3 text-slate-600">{step.text}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
