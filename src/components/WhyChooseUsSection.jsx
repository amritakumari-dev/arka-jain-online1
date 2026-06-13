import { motion } from 'framer-motion';
import { BadgeCheck, Briefcase, Landmark, Laptop2, ShieldCheck, Sparkles } from 'lucide-react';

const cards = [
  { title: 'UGC Entitled Degrees', text: 'Degrees recognised for academic and professional credibility.', icon: BadgeCheck },
  { title: 'Expert Faculty', text: 'Mentors from academia and industry with hands-on expertise.', icon: ShieldCheck },
  { title: 'Live Classes', text: 'Interactive online classes, recorded support and doubt sessions.', icon: Laptop2 },
  { title: 'Placement Support', text: 'Career coaching, resume reviews and recruitment pathways.', icon: Briefcase },
  { title: 'EMI Options', text: 'Flexible payment plans that fit your financial goals.', icon: Landmark },
  { title: 'Industry Certifications', text: 'Skill credentials that make your profile stand out.', icon: Sparkles },
];

export default function WhyChooseUsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 text-center lg:text-left">
        <p className="text-sm uppercase tracking-[0.35em] text-[#E30613]">Why choose us</p>
        <h2 className="mt-3 text-3xl font-bold text-[#2F295B] sm:text-4xl">A premium edge for ambitious learners</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/80"
            >
              <Icon className="h-10 w-10 text-[#E30613]" />
              <h3 className="mt-4 text-xl font-semibold text-[#2F295B]">{card.title}</h3>
              <p className="mt-3 text-slate-600">{card.text}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
