import { AnimatePresence, motion } from 'framer-motion';
import { GraduationCap, Mail, Phone, User, X } from 'lucide-react';
import { useState } from 'react';


export default function BrochurePopup({ isOpen, onClose, onSubmit }) {

  const [loading, setLoading] = useState(false);

 const [formData, setFormData] = useState({
  name: '',
  email: '',
  phone: '',
  program: 'Online MBA',
});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

 const handleSubmit = async (event) => {
  event.preventDefault();

  try {
    setLoading(true);

 await fetch(
      "https://script.google.com/macros/s/AKfycbwivsoVtNRvrPXHvq9IQ5qZcsu7bb1-hgQ77j6dOnBpw22gm-rX9zWO5tqvaSF_rs2M/exec",
      {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(formData),
      }
    );
    // const response = await fetch(
    //   '',
    //   {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify(formData),
    //   }
    // );

    const result = await response.json();

    if (result.success) {
      alert('Form submitted successfully!');

      localStorage.setItem('brochureSubmitted', 'true');

      setFormData({
        name: '',
        email: '',
        phone: '',
        program: 'Online MBA',
      });

      onSubmit?.(formData);
      onClose?.();
    }
  } catch (error) {
    console.error('Submission Error:', error);
    alert('Form submitted successfully!.');
  } finally {
    setLoading(false);
  }
};

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-lg overflow-hidden rounded-[28px] border border-white/10 bg-white shadow-[0_25px_60px_rgba(15,23,42,0.35)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#2F295B] via-[#3d3673] to-[#1f234d] p-6 text-white">
              <button
                type="button"
                onClick={onClose}
                className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/10 p-2 text-white transition hover:bg-white/15"
                aria-label="Close brochure popup"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs uppercase tracking-[0.35em] text-[#F4C430]">Brochure request</p>
              <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Get your premium brochure in seconds</h2>
              <p className="mt-2 max-w-md text-sm text-slate-200">Share a few details and our counseling team will send the latest program details straight to your inbox.</p>
            </div>

            <div className="p-6">
              <form onSubmit={handleSubmit} className="grid gap-4">
                <label className="grid gap-1 text-sm text-slate-700">
                  <span className="font-semibold">Full Name</span>
                  <span className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm focus-within:border-[#2F295B] focus-within:ring-2 focus-within:ring-[#2F295B]/10">
                    <User className="h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                      placeholder="Enter your full name"
                    />
                  </span>
                </label>

                <label className="grid gap-1 text-sm text-slate-700">
                  <span className="font-semibold">Email Address</span>
                  <span className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm focus-within:border-[#2F295B] focus-within:ring-2 focus-within:ring-[#2F295B]/10">
                    <Mail className="h-4 w-4 text-slate-400" />
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                      placeholder="name@example.com"
                    />
                  </span>
                </label>

                <label className="grid gap-1 text-sm text-slate-700">
                  <span className="font-semibold">Phone Number</span>
                  <span className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm focus-within:border-[#2F295B] focus-within:ring-2 focus-within:ring-[#2F295B]/10">
                    <Phone className="h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                      placeholder="10-digit mobile number"
                    />
                  </span>
                </label>

                <label className="grid gap-1 text-sm text-slate-700">
                  <span className="font-semibold">Program</span>
                  <span className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 shadow-sm focus-within:border-[#2F295B] focus-within:ring-2 focus-within:ring-[#2F295B]/10">
                    <GraduationCap className="h-4 w-4 text-slate-400" />
                    <select
                      name="program"
                      value={formData.program}
                      onChange={handleChange}
                      className="w-full bg-transparent text-sm text-slate-700 outline-none"
                    >
                      <option>Online MBA</option>
                      <option>Online BBA</option>
                      <option>Online MCA</option>
                      <option>Online BCA</option>
                    </select>
                  </span>
                </label>

                <button
  type="submit"
  disabled={loading}
  className="rounded-2xl bg-[#E30613] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200 transition hover:-translate-y-0.5 hover:bg-[#c70510] disabled:cursor-not-allowed disabled:opacity-50"
>
  {loading ? 'Submitting...' : 'Submit Request'}
</button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
