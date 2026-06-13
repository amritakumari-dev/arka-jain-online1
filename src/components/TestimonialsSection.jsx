import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  { name: 'Aarav Sharma', course: 'Online MBA', review: 'The course structure, mentorship, and placement support helped me switch into a leadership role within 6 months.', rating: 5, photo: 'AS' },
  { name: 'Megha Iyer', course: 'Online MCA', review: 'The live classes and hands-on projects made the learning experience feel premium and highly practical.', rating: 5, photo: 'MI' },
  { name: 'Rohan Verma', course: 'Online BBA', review: 'Everything from admissions to career guidance was smooth, transparent, and well-organised.', rating: 4, photo: 'RV' },
];

export default function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 text-center lg:text-left">
        <p className="text-sm uppercase tracking-[0.35em] text-[#E30613]">Student reviews</p>
        <h2 className="mt-3 text-3xl font-bold text-[#2F295B] sm:text-4xl">What learners are saying</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {testimonials.map((item, index) => (
          <motion.article
            key={item.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/80"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-yellow-500 text-slate-950 font-semibold">{item.photo}</div>
              <div>
                <h3 className="text-lg font-semibold text-[#2F295B]">{item.name}</h3>
                <p className="text-sm text-slate-500">{item.course}</p>
              </div>
            </div>
            <div className="mt-4 flex gap-1 text-amber-300">{Array.from({ length: item.rating }).map((_, i) => <Star key={`${item.name}-${i}`} className="h-4 w-4 fill-current" />)}</div>
            <p className="mt-4 text-slate-600">“{item.review}”</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
