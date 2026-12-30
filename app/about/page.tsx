"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Play, Pause, Download } from "lucide-react";
import { useAppModals } from "@/components/app-modals-provider";

const PILLARS = [
  {
    title: "OUR VISION",
    gif: "/images/aboutpage/eye.gif",
    alt: "Vision icon",
    description:
      "We envision a future where skill assessments empower companies to grow confidently by hiring and developing talent based on data, not guesswork.",
  },
  {
    title: "OUR MISSION",
    gif: "/images/aboutpage/mission.gif",
    alt: "Mission icon",
    description:
      "To deliver secure, unbiased, and proctored skill assessments that turn claimed abilities into trusted, verifiable benchmarks for employers and professionals.",
  },
  {
    title: "OUR PURPOSE",
    gif: "/images/aboutpage/purpose.gif",
    alt: "Purpose icon",
    description:
      "Creating lasting stakeholder value by reducing hiring friction, saving technical interview hours, and rewarding genuine skill mastery.",
  },
];

export default function AboutPage() {
  const { openSignup, triggerDownload } = useAppModals();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  return (
    <div className="bg-white overflow-x-clip">
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden pt-24 md:pt-28 pb-14">
        <video
          className="absolute inset-0 w-full h-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/homepage/banner_poster.jpg"
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#001d4a]/75 via-[#042578]/70 to-[#00418d]/80 z-0"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="max-w-3xl mx-auto text-sm sm:text-base text-blue-100 mb-6 leading-relaxed">
            Skill assessments done with the utmost knowledge, integrity, trust,
            respect, and security. Our objective is to provide you with accurate
            insights into the skill levels of your current and prospective
            workforce.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => openSignup("employer")}
              className="min-h-[44px] bg-[#f73e5d] hover:bg-[#e03250] text-white px-8 py-3 rounded-full font-semibold shadow-md transition-colors"
            >
              Sign Up
            </button>
            <a
              href="/skillkwiz-sample-info.pdf"
              download="skillkwiz-sample-info.pdf"
              onClick={(e) => {
                e.preventDefault();
                triggerDownload("info", "Company Profile PDF");
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-white text-[#00418d] hover:bg-[#c3dfff] px-6 py-3 rounded-full font-semibold shadow-md transition-colors"
            >
              <Download className="h-4 w-4 shrink-0" />
              Company Brochure (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Purpose Cards - All text always visible & smooth hover */}
      <section className="w-full bg-white py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="group bg-white hover:bg-[#00418d] transition-colors duration-300 p-6 rounded-2xl shadow-md hover:shadow-xl border border-slate-100 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-[#f6f9fd] group-hover:bg-white flex items-center justify-center mb-4 p-2 transition-colors">
                <Image
                  src={pillar.gif}
                  alt={pillar.alt}
                  width={80}
                  height={80}
                  className="w-20 h-20 object-contain opacity-100"
                />
              </div>
              <h3 className="text-[#00418d] font-bold text-lg group-hover:text-[#f6c648] transition-colors duration-300 mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-slate-600 group-hover:text-blue-50 transition-colors duration-300 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="w-full bg-[#f6f9fd] py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4">
                Who We Are?
              </h2>
              <p className="text-slate-700 mb-4 leading-relaxed">
                We are your partner in skill assessment. Our expertise lies in
                evaluating skill levels in people and quantifying them accurately
                inside secure, proctored testing centers so organizations can
                hire and upskill with complete confidence.
              </p>
              <blockquote className="border-l-4 border-[#f73e5d] pl-4 text-sm italic text-slate-700 mb-3">
                &ldquo;SkillKwiz has a single purpose and that is to create
                stakeholder value by bringing trust, transparency, and precision
                to skill evaluation.&rdquo;
              </blockquote>
              <p className="text-sm font-semibold text-[#00418d]">
                — Venugopal B A
                <span className="block font-normal text-slate-600">
                  CEO, SkillKwiz
                </span>
              </p>
            </div>

            <div className="w-full md:w-1/2 flex justify-center items-center gap-2.5 sm:gap-4">
              <div className="w-[88px] sm:w-[130px] h-[220px] sm:h-[300px] rounded-2xl overflow-hidden shadow-md animate-float-delay-2 bg-white">
                <Image
                  src="/images/aboutpage/about_who_we_are-0.png"
                  alt="SkillKwiz team collaboration panel 1"
                  width={171}
                  height={463}
                  className="w-full h-full object-cover opacity-100"
                />
              </div>
              <div className="w-[98px] sm:w-[140px] h-[255px] sm:h-[340px] rounded-2xl overflow-hidden shadow-lg animate-float bg-white">
                <Image
                  src="/images/aboutpage/about_who_we_are-1.png"
                  alt="SkillKwiz team collaboration hands united"
                  width={179}
                  height={527}
                  className="w-full h-full object-cover opacity-100"
                />
              </div>
              <div className="w-[88px] sm:w-[130px] h-[220px] sm:h-[300px] rounded-2xl overflow-hidden shadow-md animate-float-delay-1 bg-white">
                <Image
                  src="/images/aboutpage/about_who_we_are-2.png"
                  alt="SkillKwiz team collaboration panel 3"
                  width={179}
                  height={469}
                  className="w-full h-full object-cover opacity-100"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full max-w-[260px] md:w-1/3 shrink-0">
              <div className="rounded-2xl overflow-hidden shadow-lg bg-[#f73e5d]">
                <div className="p-3 pb-0">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="Venugopal B A, CEO of SkillKwiz"
                    width={453}
                    height={399}
                    className="w-full h-auto rounded-t-xl object-cover opacity-100"
                  />
                </div>
                <div className="text-white text-center py-3 font-bold text-lg">
                  Venugopal B A · CEO
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3 space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-[#00418d]">
                Leadership
              </h2>
              <p className="text-slate-700 leading-relaxed">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-slate-700 leading-relaxed">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI-first company poised to take skill
                evaluation to its next level of growth—shaped entirely by the
                market it serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section - Real extracted thumbnail + smooth custom play/pause overlay */}
      <section className="w-full bg-[#f6f9fd] py-10 md:py-14">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-[#00418d] text-center mb-2">
            See SkillKwiz in Action
          </h2>
          <p className="text-sm sm:text-base text-slate-600 text-center mb-6 max-w-2xl mx-auto">
            Learn how standardized, unbiased assessments transform candidate
            evaluation and accelerate hiring.
          </p>
          <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-black aspect-video">
            <video
              ref={videoRef}
              className="w-full h-full object-contain bg-black"
              controls
              playsInline
              preload="metadata"
              poster="/images/aboutpage/about_video_poster.jpg"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
            >
              <source
                src="/images/aboutpage/about_video.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>

            {!isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Play SkillKwiz overview video"
                className="group absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors cursor-pointer"
              >
                <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#00418d] group-hover:bg-[#f73e5d] text-white flex items-center justify-center shadow-2xl transition-colors">
                  <Play className="w-8 h-8 sm:w-9 sm:h-9 ml-1 fill-white" />
                </span>
              </button>
            )}

            {isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Pause video"
                className="absolute top-3 right-3 w-11 h-11 flex items-center justify-center rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors"
              >
                <Pause className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
