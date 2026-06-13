import { Mail, MapPin, Phone } from 'lucide-react';
import logo from '../img/Arkajain_logo.png';

export default function Footer({ onOpenWhatsApp }) {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.8fr_1fr] lg:px-8">
        <div>
          <img src={logo} alt="Arka Jain University Online logo" className="h-12 w-auto rounded-lg object-contain" />
          <p className="mt-10 max-w-md text-slate-600">Premium online learning for future-ready careers, trusted by students seeking flexible, UGC-approved degrees and global digital classrooms.</p>
          {/* <div className="mt-8 flex gap-3 text-slate-700">
            {[Facebook, Instagram, Linkedin, Twitter].map((Icon) => <a key={Icon.displayName} href="#top" className="rounded-full border border-slate-200 bg-slate-50 p-3 transition hover:border-[#E30613] hover:bg-[#E30613]/8"><Icon className="h-4 w-4" /></a>)}
          </div> */}
        </div>
        <div>
          <h4 className="text-lg font-bold uppercase tracking-[0.35em] text-[#2F295B]">Quick links</h4>
          <ul className="mt-6 space-y-3 text-slate-600">
            <li><a href="#top" className="hover:text-[#E30613]">Home</a></li>
            <li><a href="#programs" className="hover:text-[#E30613]">Programs</a></li>
            <li><a href="#admission" className="hover:text-[#E30613]">Admission</a></li>
            <li><button type="button" onClick={onOpenWhatsApp} className="hover:text-[#E30613]">Contact</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg uppercase font-bold tracking-[0.35em] text-[#2F295B]">Contact</h4>
          <ul className="mt-8 space-y-3 text-slate-600">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-[#E30613]" />jainuniversity.adms@gmail.com</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#E30613]" /> +91 92418 25977</li>
            <li className="flex items-center gap-2"><MapPin className="h-6 w-8 text-[#E30613]" /> 312/A, Opp. Kerala Public School, Village Mohanpur, Gamharia, District Seraikela Kharsawan, Jamshepur, Jharkhand – 832108</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 px-4 py-4 text-center text-sm text-slate-500 sm:px-6 lg:px-8">© 2026 Arka Jain University Online. All rights reserved.</div>
    </footer>
  );
}
