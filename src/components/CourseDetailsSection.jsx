import { motion } from 'framer-motion';
import { ArrowRight, BadgeDollarSign, BookOpen, Briefcase, CalendarRange, GraduationCap, PhoneCall, ShieldCheck, Sparkles } from 'lucide-react';

const detailContent = {
  'Online MBA': {
    overview: 'Build leadership, strategy, and business decision-making skills with a flexible online MBA designed for working professionals and ambitious graduates.',
    highlights: ['Industry-ready management modules', 'Live mentorship and case-based learning', 'Specialisation support for HR, Marketing, Finance, and Operations'],
    eligibility: 'Graduation in any discipline from a recognised university with minimum 50% marks.',
    duration: '2 Years (4 semesters)',
    fee: '₹1,08,500 total program fee',
    syllabus: ['Management Principles', 'Marketing and Consumer Behaviour', 'Financial Management', 'Operations & Supply Chain', 'HR and Leadership'],
    career: ['Business Analyst', 'Operations Manager', 'Project Coordinator', 'Marketing Executive'],
    placement: 'Dedicated career guidance, resume review, interview preparation, and placement support through our university network.',
    admission: 'Submit your application, upload documents, complete fee payment, and receive admission confirmation within 48–72 hours.',
    faqs: [
      ['Is the program suitable for working professionals?', 'Yes. The program is designed with flexible live and recorded sessions to support working professionals.'],
      ['Will I get placement support?', 'Yes. We provide resume reviews, interview prep, and placement guidance throughout the program.'],
    ],
  },
  'Online MBA (Dual Specialization)': {
    overview: 'Earn an MBA with dual specialization and gain expertise in two high-demand business domains such as Finance, Marketing, HR, and Operations for stronger career growth.',
    highlights: ['Dual specialization in two business domains', 'Industry-led curriculum and live mentor interactions', 'Career-focused learning with leadership and analytics modules'],
    dualBenefits: ['Broader career options across multiple business functions', 'Stronger profile for management and leadership roles', 'Higher flexibility to align studies with your career goals'],
    eligibility: 'Graduation in any discipline from a recognised university with minimum 50% marks.',
    duration: '2 Years (4 semesters)',
    fee: '₹1,25,000 total program fee',
    syllabus: ['Management Principles', 'Financial Management', 'Marketing Strategy', 'Human Resource Management', 'Operations Management', 'Business Analytics', 'Leadership & Ethics'],
    career: ['Business Analyst', 'Marketing Manager', 'HR Executive', 'Operations Manager', 'Project Coordinator'],
    placement: 'Dedicated placement guidance, resume review, interview preparation, and career support through our university and industry network.',
    admission: 'Submit your application, upload your documents, complete the admission fee, and receive confirmation within 48–72 hours.',
    faqs: [
      ['Who should choose this program?', 'Working professionals and graduates who want an MBA with deeper business expertise across two specializations.'],
      ['How is dual specialization useful?', 'It gives you a broader skill set and improves your employability for multiple business and leadership roles.'],
    ],
  },
  'Online BBA': {
    overview: 'Develop strong business fundamentals and entrepreneurial thinking through a modern online BBA focused on practical learning and career readiness.',
    highlights: ['Business communication and digital skills', 'Live classes with industry mentors', 'Project-based learning and leadership development'],
    eligibility: '10+2 or equivalent from a recognised board.',
    duration: '3 Years (6 semesters)',
    fee: '₹1,16,500 total program fee',
    syllabus: ['Principles of Management', 'Business Economics', 'Accounting', 'Marketing', 'Entrepreneurship'],
    career: ['Business Executive', 'Operations Associate', 'Sales Coordinator', 'Startup Associate'],
    placement: 'Career mentoring, internship guidance, and placement readiness sessions to help students secure early opportunities.',
    admission: 'Fill the online form, upload your 10+2 documents, pay the fee, and receive your admission status promptly.',
    faqs: [
      ['Can I apply after Class 12?', 'Yes. Students who have completed 10+2 are eligible to apply.'],
      ['Are there internship opportunities?', 'Yes, the program includes internship and project exposure to build practical skills.'],
    ],
  },
  'Online MCA': {
    overview: 'Advance your IT career with a future-ready online MCA focused on software development, databases, and emerging technologies.',
    highlights: ['Programming and software engineering focus', 'Hands-on coding labs and project work', 'Strong base for software and data roles'],
    eligibility: 'Graduation in BCA/BSc (CS/IT) or equivalent with mathematics at 10+2 or graduation level.',
    duration: '2 Years (4 semesters)',
    fee: '₹1,08,500 total program fee',
    syllabus: ['Programming in Java', 'Data Structures', 'DBMS', 'Web Technologies', 'Software Engineering'],
    career: ['Software Developer', 'Data Analyst', 'Web Engineer', 'IT Consultant'],
    placement: 'Help with resume building, coding rounds, portfolio development, and placement support for the IT sector.',
    admission: 'Apply online, upload graduation and maths details, submit the fee, and receive confirmation from the admissions team.',
    faqs: [
      ['Do I need a coding background?', 'Basic understanding of programming is helpful, but the program is structured to support learners at different levels.'],
      ['What jobs can I target?', 'You can aim for software development, testing, data analysis, and IT support roles.'],
    ],
  },
  'Online BCA': {
    overview: 'Start your journey in computing with a structured online BCA program that blends theory, application, and practical exposure.',
    highlights: ['Strong foundation in programming and computer science', 'Digital projects and practical assignments', 'Ideal for students preparing for higher studies or IT roles'],
    eligibility: '10+2 from a recognised board with mathematics/computer science preferred.',
    duration: '3 Years (6 semesters)',
    fee: '₹1,16,500 total program fee',
    syllabus: ['C Programming', 'Data Structures', 'Networking', 'Database Management', 'Web Design'],
    career: ['Software Trainee', 'Technical Support', 'Web Developer', 'IT Analyst'],
    placement: 'Career readiness sessions, mock interviews, and skill development support tailored for entry-level IT roles.',
    admission: 'Apply with your 10+2 details, upload the documents, complete fee payment, and get your admission status.',
    faqs: [
      ['Is BCA suitable for beginners?', 'Yes. It is ideal for students who want a strong foundation in tech and programming.'],
      ['Can I move into MCA later?', 'Yes. This degree is a strong base for advanced IT studies like MCA.'],
    ],
  },
  'Online M.Com': {
    overview: 'Advance your academic and professional understanding of finance, taxation, and commerce through a flexible online M.Com curriculum.',
    highlights: ['Finance-focused modules and research exposure', 'Flexible learning for working professionals', 'Strong foundation for higher studies and corporate roles'],
    eligibility: 'B.Com/BBA/Equivalent degree with minimum 50% marks from a recognised university.',
    duration: '2 Years (4 semesters)',
    fee: '₹1,08,500 total program fee',
    syllabus: ['Advanced Accounting', 'Corporate Taxation', 'Business Research', 'Financial Management', 'Marketing Strategy'],
    career: ['Accounts Executive', 'Finance Analyst', 'Tax Consultant', 'Commerce Faculty'],
    placement: 'Career guidance, interview preparation, and industry exposure support for finance and commerce roles.',
    admission: 'Complete the application, upload your degree documents, make the payment, and receive your admission confirmation.',
    faqs: [
      ['Who should choose M.Com?', 'Students who want to deepen their knowledge in finance, accounting, and business.'],
      ['Is it useful for teaching careers?', 'Yes. It is an excellent qualification for teaching and professional commerce roles.'],
    ],
  },
  'Online B.Com': {
    overview: 'Build a strong base in commerce, accounting, and business operations with a flexible online B.Com program tailored for career growth.',
    highlights: ['Commerce and accounting fundamentals', 'Interactive learning with practical examples', 'Good pathway to higher studies and corporate roles'],
    eligibility: '10+2 in commerce or equivalent from a recognised board.',
    duration: '3 Years (6 semesters)',
    fee: '₹1,16,500 total program fee',
    syllabus: ['Financial Accounting', 'Business Law', 'Economics', 'Taxation', 'Business Communication'],
    career: ['Accountant', 'Banking Associate', 'Commerce Executive', 'Business Analyst'],
    placement: 'Placement-readiness support, career guidance, and practical exposure to help students enter the workforce confidently.',
    admission: 'Fill the application, submit your 10+2 documents, complete the admission fee, and confirm your seat online.',
    faqs: [
      ['Is there any commerce background requirement?', 'A commerce or equivalent 10+2 background is preferred.'],
      ['Can I pursue higher studies after B.Com?', 'Yes. It is a strong base for M.Com, MBA, and professional certifications.'],
    ],
  },
};

export default function CourseDetailsSection({ programs, onOpenBrochure, onOpenWhatsApp }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {programs.map((program, index) => {
        const details = detailContent[program.name];

        return (
          <motion.article
            key={program.name}
            id={program.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: index * 0.04 }}
            className="scroll-mt-28 rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.08)] sm:p-8 lg:p-10"
          >
            <div className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-[#E30613]">Course Details</p>
                <h3 className="mt-3 text-3xl font-bold text-[#2F295B] sm:text-4xl">{program.name}</h3>
                <nav className="mt-2 text-sm text-slate-500">Home &gt; Programs &gt; {program.name}</nav>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">Admission Open</div>
            </div>

            <div className="grid gap-20 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-8">
                <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
                  <p className="text-sm uppercase tracking-[0.35em] text-[#E30613]">Course Overview</p>
                  <p className="mt-3 text-slate-600">{details.overview}</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {[
                    ['Program Highlights', details.highlights, Sparkles],
                    ['Eligibility Criteria', [details.eligibility], GraduationCap],
                    ['Duration', [details.duration], CalendarRange],
                    ['Fee Structure', [details.fee], BadgeDollarSign],
                  ].map(([label, items, Icon]) => (
                    <div key={label} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                      <Icon className="h-5 w-5 text-[#E30613]" />
                      <h4 className="mt-3 text-lg font-semibold text-[#2F295B]">{label}</h4>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600">
                        {items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>

                {details.dualBenefits && (
                  <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5 shadow-sm">
                    <h4 className="text-xl font-semibold text-[#2F295B]">Dual Specialization Benefits</h4>
                    <ul className="mt-4 space-y-3 text-sm text-slate-600">
                      {details.dualBenefits.map((item) => <li key={item} className="flex items-start gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 text-emerald-500" /> {item}</li>)}
                    </ul>
                  </div>
                )}

                <div className="grid gap-6 xl:grid-cols-2">
                  <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                    <h4 className="text-xl font-semibold text-[#2F295B]">Curriculum / Syllabus</h4>
                    <ul className="mt-4 space-y-3 text-sm text-slate-600">
                      {details.syllabus.map((item) => <li key={item} className="flex items-start gap-2"><BookOpen className="mt-0.5 h-4 w-4 text-[#E30613]" /> {item}</li>)}
                    </ul>
                  </div>
                  <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                    <h4 className="text-xl font-semibold text-[#2F295B]">Career Opportunities</h4>
                    <ul className="mt-4 space-y-3 text-sm text-slate-600">
                      {details.career.map((item) => <li key={item} className="flex items-start gap-2"><Briefcase className="mt-0.5 h-4 w-4 text-[#E30613]" /> {item}</li>)}
                    </ul>
                  </div>
                </div>

                <div className="grid gap-6 xl:grid-cols-2">
                  <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                    <h4 className="text-xl font-semibold text-[#2F295B]">Placement Support</h4>
                    <p className="mt-3 text-sm text-slate-600">{details.placement}</p>
                  </div>
                  <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
                    <h4 className="text-xl font-semibold text-[#2F295B]">Admission Process</h4>
                    <p className="mt-3 text-sm text-slate-600">{details.admission}</p>
                  </div>
                </div>

                <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5 shadow-sm">
                  <h4 className="text-xl font-semibold text-[#2F295B]">FAQs</h4>
                  <div className="mt-4 space-y-4">
                    {details.faqs.map(([question, answer]) => (
                      <div key={question} className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
                        <p className="font-semibold text-[#2F295B]">{question}</p>
                        <p className="mt-1">{answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
                <div className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-[#2F295B] via-[#342b69] to-[#1f234d] p-6 text-white shadow-xl">
                  <p className="text-xs uppercase tracking-[0.35em] text-[#F4C430]">Ready to apply?</p>
                  <h4 className="mt-3 text-2xl font-semibold">Start your admission journey now.</h4>
                  <p className="mt-3 text-sm text-slate-100">Use the popup to request a brochure or connect with our counselling team on WhatsApp.</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button type="button" onClick={onOpenBrochure} className="inline-flex items-center gap-2 rounded-full bg-[#E30613] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200 transition hover:-translate-y-0.5 hover:bg-[#c70510]">Apply Now <ArrowRight className="h-4 w-4" /></button>
                    <button type="button" onClick={onOpenWhatsApp} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xl transition hover:bg-white/15"><PhoneCall className="h-4 w-4" /> Get Counselling</button>
                  </div>
                </div>

                <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-sm lg:hidden">
                  <p className="text-sm uppercase tracking-[0.35em] text-[#E30613]">Mobile quick action</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button type="button" onClick={onOpenBrochure} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E30613] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200">Apply Now</button>
                    <button type="button" onClick={onOpenWhatsApp} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#2F295B]">Get Counselling</button>
                  </div>
                </div>

                <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="text-sm uppercase tracking-[0.35em] text-[#E30613]">Why choose this program?</p>
                  <ul className="mt-4 space-y-3 text-sm text-slate-600">
                    <li className="flex items-start gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 text-emerald-500" /> Flexible online learning with mentor support.</li>
                    <li className="flex items-start gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 text-emerald-500" /> Premium placement and career-readiness assistance.</li>
                    <li className="flex items-start gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 text-emerald-500" /> Admission support and brochure request available instantly.</li>
                  </ul>
                </div>
              </aside>
            </div>
          </motion.article>
        );
      })}
    </section>
  );
}
