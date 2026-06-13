import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function FAQSection({ items, openFaq, setOpenFaq }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 text-center lg:text-left">
        <p className="text-lg uppercase tracking-[0.35em] text-[#E30613]">FAQ</p>
        <h2 className="mt-8 text-3xl font-bold text-[#2F295B] sm:text-4xl">Frequently asked questions</h2>
      </div>
      <div className="space-y-4">
        {items.map((item, index) => {
          const open = openFaq === index;
          return (
            <motion.article
              key={item.question}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/80"
            >
              <button onClick={() => setOpenFaq(open ? -1 : index)} className="flex w-full items-center justify-between gap-4 text-left">
                <span className="text-lg font-semibold text-[#2F295B]">{item.question}</span>
                <ChevronDown className={`h-5 w-5 text-[#E30613] transition ${open ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="pt-4 text-slate-600">{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
