import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import logo from '../img/Arkajain_logo.png';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Online MBA', to: '/online-mba' },
  { label: 'Online BBA', to: '/online-bba' },
  { label: 'Online MCA', to: '/online-mca' },
  { label: 'Admission', to: null },
  { label: 'Contact', to: null },
];

export default function Navbar({ onOpenBrochure, onOpenWhatsApp }) {
  return (
    <header id="top" className="sticky top-0 p-2 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-xl shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 text-slate-900">
          <img src={logo} alt="Arka Jain University Online logo" className="h-11 w-auto  object-contain" />
          <span className="hidden text-[0.85rem]    font-small text-slate-500 sm:block">Online | Admission Ready</span>
        </a>

        <div className="hidden items-center gap-5 lg:flex">
          {navItems.map((item) => {
            if (item.label === 'Admission') {
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={onOpenBrochure}
                  className="text-[0.95rem] font-semibold text-slate-700 transition hover:text-[#E30613]"
                >
                  {item.label}
                </button>
              );
            }

            if (item.label === 'Contact') {
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={onOpenWhatsApp}
                  className="text-[0.95rem] font-semibold text-slate-700 transition hover:text-[#E30613]"
                >
                  {item.label}
                </button>
              );
            }

            return (
              <Link
                key={item.label}
                to={item.to}
                className="text-[0.95rem] font-semibold text-slate-700 transition hover:text-[#E30613]"
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button type="button" onClick={onOpenBrochure} className="rounded-full bg-[#E30613] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-red-200 transition duration-300 hover:-translate-y-0.5 hover:bg-[#c70510]">Apply Now</button>
          <button type="button" onClick={onOpenWhatsApp} className="rounded-full border border-[#2F295B]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#2F295B] transition duration-300 hover:-translate-y-0.5 hover:bg-[#2F295B] hover:text-white">Get Counselling</button>
        </div>

        <button className="rounded-full border border-slate-200 bg-slate-50 p-3 text-slate-700 lg:hidden" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
      </nav>
    </header>
  );
}
