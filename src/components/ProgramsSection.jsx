import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeDollarSign,
  CalendarRange,
  GraduationCap,
} from "lucide-react";

import mbaImg from "../img/banner_img5.jpg";
import bbaImg from "../img/online_bba.jpg";
import mcaImg from "../img/online_mca.jpg";
import bcaImg from "../img/online_bca.jpg";
import mcomImg from "../img/online_mcom.jpg";
import bcomImg from "../img/online_bcom.jpg";

export const programs = [
  {
    name: "Online MBA",
    slug: "online-mba",
    image: mbaImg,
    duration: "2 Years",
    eligibility: "Graduation",
    fee: "₹1,08,500",
    description: "Build strong management skills with a flexible online MBA designed for working professionals and ambitious graduates.",
    mode: "100% Online",
    approved: "UGC Approved",
  },
  {
    name: "Online MBA (Dual Specialization)",
    slug: "online-mba-dual-specialization",
    image: mbaImg,
    duration: "2 Years",
    eligibility: "Graduation",
    fee: "₹1,25,000",
    description: "Earn an MBA with dual specialization and gain expertise in two high-demand business domains for enhanced career opportunities.",
    mode: "100% Online",
    approved: "UGC Approved",
  },
  {
    name: "Online BBA",
    slug: "online-bba",
    image: bbaImg,
    duration: "3 Years",
    eligibility: "10+2",
    fee: "₹1,16,500",
  },
  {
    name: "Online MCA",
    slug: "online-mca",
    image: mcaImg,
    duration: "2 Years",
    eligibility: "Graduation",
    fee: "₹1,08,500",
  },
  {
    name: "Online BCA",
    slug: "online-bca",
    image: bcaImg,
    duration: "3 Years",
    eligibility: "10+2",
    fee: "₹1,16,500",
  },
  {
    name: "Online M.Com",
    slug: "online-mcom",
    image: mcomImg,
    duration: "2 Years",
    eligibility: "Graduation",
    fee: "₹1,08,500",
  },
  {
    name: "Online B.Com",
    slug: "online-bcom",
    image: bcomImg,
    duration: "3 Years",
    eligibility: "10+2",
    fee: "₹1,16,500",
  },

];

export default function ProgramsSection() {
  return (
    <section
      id="programs"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
    >
      {/* Heading */}
      <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-[#E30613]">
            Programs
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[#2F295B] sm:text-4xl">
            Choose a Future-Ready Program
          </h2>
        </div>

        <p className="max-w-2xl text-slate-600">
          Industry-led modules, academic flexibility, and placement support
          built into every program for faster career outcomes.
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {programs.map((program, index) => (
          <motion.article
            key={program.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: index * 0.1,
            }}
            whileHover={{
              y: -8,
              scale: 1.02,
            }}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition-all"
          >
            {/* Image */}
            <div className="h-56 overflow-hidden">
              <img
                src={program.image}
                alt={program.name}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#E30613]">
                {program.name}
              </span>

              <h3 className="mt-4 text-2xl font-bold text-[#2F295B]">
                {program.name}
              </h3>

              <p className="mt-3 text-sm text-slate-600">{program.description}</p>

              <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#2F295B]">
                <span className="rounded-full bg-[#2F295B]/6 px-3 py-1">{program.mode}</span>
                <span className="rounded-full bg-[#E30613]/8 px-3 py-1 text-[#E30613]">{program.approved}</span>
              </div>

              <ul className="mt-5 space-y-4 text-sm text-slate-600">
                <li className="flex items-center gap-3">
                  <CalendarRange className="h-5 w-5 text-amber-500" />
                  <span>
                    <strong>Duration:</strong> {program.duration}
                  </span>
                </li>

                <li className="flex items-center gap-3">
                  <GraduationCap className="h-5 w-5 text-cyan-500" />
                  <span>
                    <strong>Eligibility:</strong> {program.eligibility}
                  </span>
                </li>

                <li className="flex items-center gap-3">
                  <BadgeDollarSign className="h-5 w-5 text-emerald-500" />
                  <span>
                    <strong>Fee:</strong> {program.fee}
                  </span>
                </li>
              </ul>

              <Link
                to={`/${program.slug}`}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#2F295B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1f1a45]"
              >
                Learn More
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}