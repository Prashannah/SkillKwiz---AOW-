import Link from "next/link";

const FEATURES = [
  {
    title: "Skill Library",
    gif: "/images/homepage/books.gif",
    alt: "Skill Library animated icon",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    tiltClass: "lg:-rotate-3",
  },
  {
    title: "Secure Testing",
    gif: "/images/homepage/guard.gif",
    alt: "Secure Testing animated icon",
    description:
      "Testing is conducted in secure content-aware environments with multi-layer identification including facial recognition and periodic validation throughout the exam.",
    tiltClass: "lg:rotate-0 lg:-mt-3",
  },
  {
    title: "Flexible Pricing",
    gif: "/images/homepage/dollar.gif",
    alt: "Flexible Pricing animated icon",
    description:
      "Scale effortlessly with a pay-as-you-go credit system. Larger organizations benefit from Enterprise plans with unlimited testing and custom tools.",
    tiltClass: "lg:rotate-3",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="py-12 md:py-16 text-white relative overflow-hidden bg-[#042578]">
      {/* Full-coverage blue network background + subtle animated globe */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#042578]/80 via-[#00418d]/75 to-[#042578]/90" />
        <div className="absolute inset-0 flex justify-center items-end opacity-25 pointer-events-none">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-full max-w-xl object-contain"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-2xl mx-auto mb-10 text-sm sm:text-base text-blue-100 leading-relaxed">
          Discover our unique value propositions designed to enhance your
          recruitment strategy and experience the difference SkillKwiz can make
          in your organization.
        </p>

        {/* Responsive, non-overlapping card grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7 items-stretch mb-10 md:mb-12">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className={`bg-white rounded-2xl p-6 text-slate-900 shadow-xl border border-slate-100 flex flex-col items-center text-center transform transition-all duration-300 ${feature.tiltClass} hover:rotate-0 hover:-translate-y-1.5`}
            >
              <div className="w-20 h-20 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden mb-4 shrink-0">
                <img
                  src={feature.gif}
                  alt={feature.alt}
                  className="w-16 h-16 object-contain opacity-100"
                />
              </div>
              <h3 className="text-[#00418d] text-xl font-bold mb-2.5">
                {feature.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center relative z-20">
          <h3 className="text-2xl md:text-3xl font-bold mb-3">
            Join the Talent Revolution
          </h3>
          <p className="max-w-xl mx-auto mb-6 text-sm sm:text-base text-blue-100">
            Take the first step towards transforming your hiring process with
            verified, data-driven assessments.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center min-h-[44px] bg-[#f6c648] hover:bg-[#e5b537] text-[#042578] px-8 py-3 rounded-full font-semibold shadow-md transition-colors"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
