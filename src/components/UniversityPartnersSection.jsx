const recruiters = [
  { name: 'Google', logo: 'google' },
  { name: 'Infosys', logo: 'infosys' },
  { name: 'TCS', logo: 'tcs' },
  { name: 'Wipro', logo: 'wipro' },
  { name: 'Accenture', logo: 'accenture' },
  { name: 'HCL', logo: 'hcl' },
  { name: 'SAP', logo: 'sap' },
  { name: 'Paytm', logo: 'paytm' },
  { name: 'BYJU\'S', logo: 'byjus' },
  { name: 'PhonePe', logo: 'phonepe' },
  { name: 'Zoho', logo: 'zoho' },
  { name: 'Intel', logo: 'intel' },
  { name: 'Cisco', logo: 'cisco' },
  { name: 'NVIDIA', logo: 'nvidia' },
];

export default function UniversityPartnersSection() {
  const logoSet = [...recruiters, ...recruiters];

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.10)] sm:p-8 lg:p-10">
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-[#E30613]">50+ MOU PARTNERS</p>
          <h2 className="mt-5 text-3xl font-bold text-[#2F295B] sm:text-4xl lg:text-[2.6rem]">Trusted Industry Partners & Recruiters</h2>
          <p className="mx-auto mt-4 max-w-3xl text-base text-slate-600 sm:text-lg">Leading companies collaborate with us for internships, placements, hiring drives, industry projects, and career opportunities.</p>
        </div>

        <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-gradient-to-b from-white via-slate-50 to-white p-3 shadow-inner shadow-slate-200/80 sm:p-4">
          <div className="marquee-track flex w-max items-center gap-4 sm:gap-5">
            {logoSet.map((logo, index) => (
              <article
                key={`${logo.name}-${index}`}
                className="group min-w-[150px] rounded-[24px] border border-slate-200 bg-white p-4 shadow-[0_16px_30px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#E30613]/30 hover:shadow-[0_18px_35px_rgba(227,6,19,0.14)] sm:min-w-[180px] sm:p-5"
              >
                <div className="flex h-16 items-center justify-center rounded-2xl bg-gradient-to-br from-white via-slate-50 to-white ring-1 ring-slate-100">
                  <img
                    src={`https://cdn.simpleicons.org/${logo.logo}/000000?size=160`}
                    alt={`${logo.name} logo`}
                    title={logo.name}
                    className="h-8 w-full max-w-[110px] object-contain grayscale transition duration-300 group-hover:grayscale-0 sm:h-10"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
