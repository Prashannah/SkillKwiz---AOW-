import Image from "next/image";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-10 md:py-16 bg-white overflow-x-clip">
      <div className="max-w-6xl mx-auto px-6 space-y-14 md:space-y-20">
        {/* Block 1 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-center">
          {/* Left tilted rounded card */}
          <div className="md:col-span-3 lg:col-span-4 flex justify-center">
            <div className="w-[210px] sm:w-[230px] md:w-full max-w-[260px] transform transition-transform duration-300 hover:scale-[1.03]">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional reviewing digital grid of verified skill benchmarks"
                width={350}
                height={521}
                className="w-full h-auto object-contain opacity-100 drop-shadow-lg"
              />
            </div>
          </div>

          {/* Center text column */}
          <div className="md:col-span-6 lg:col-span-4 text-center px-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#042578] mb-4 leading-tight">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              SkillKwiz seeks to benchmark people&apos;s skills in their chosen
              profession. We conduct skill testing in secure centers with
              candidate authentication. The skill reports will be available to
              you, so you no longer have to conduct technical interviews
            </p>
          </div>

          {/* Right tilted rounded card */}
          <div className="md:col-span-3 lg:col-span-4 flex justify-center">
            <div className="w-[210px] sm:w-[230px] md:w-full max-w-[260px] transform transition-transform duration-300 hover:scale-[1.03]">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Software professional working on a laptop in a modern workspace"
                width={350}
                height={521}
                className="w-full h-auto object-contain opacity-100 drop-shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Block 2 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-center">
          {/* Left stacked tilted rounded cards */}
          <div className="md:col-span-3 lg:col-span-4 flex justify-center">
            <div className="relative w-[220px] sm:w-[240px] md:w-full max-w-[270px] aspect-[350/520]">
              <div className="absolute inset-0 transform -rotate-3 translate-y-1 z-10">
                <Image
                  src="/images/homepage/skills_2.png"
                  alt=""
                  aria-hidden="true"
                  width={350}
                  height={521}
                  className="w-full h-full object-contain opacity-100 drop-shadow-md"
                />
              </div>
              <div className="relative z-20 w-full h-full transform transition-transform duration-300 hover:scale-[1.03] hover:-translate-y-1">
                <Image
                  src="/images/homepage/skills_3.png"
                  alt="Professional completing a practical tablet skill assessment"
                  width={350}
                  height={520}
                  className="w-full h-full object-contain opacity-100 drop-shadow-xl"
                />
              </div>
            </div>
          </div>

          {/* Center text column */}
          <div className="md:col-span-6 lg:col-span-4 text-center px-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#042578] mb-4 leading-tight">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right stacked tilted rounded cards */}
          <div className="md:col-span-3 lg:col-span-4 flex justify-center">
            <div className="relative w-[220px] sm:w-[240px] md:w-full max-w-[270px] aspect-[350/520]">
              <div className="absolute inset-0 transform rotate-3 translate-y-1 z-10">
                <Image
                  src="/images/homepage/skills_1.png"
                  alt=""
                  aria-hidden="true"
                  width={350}
                  height={521}
                  className="w-full h-full object-contain opacity-100 drop-shadow-md"
                />
              </div>
              <div className="relative z-20 w-full h-full transform transition-transform duration-300 hover:scale-[1.03] hover:-translate-y-1">
                <Image
                  src="/images/homepage/skills_4.png"
                  alt="Business professional reviewing verified assessment reports"
                  width={350}
                  height={520}
                  className="w-full h-full object-contain opacity-100 drop-shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
