"use client";

import Image from "next/image";
import Link from "next/link";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="bg-white overflow-x-clip">
      {/* Hero Section matching reference image (1) */}
      <section className="relative w-full bg-white overflow-x-clip">
        {/* Seamless dark tech/network backdrop wrapping hero copy + upper portion of 3D agents */}
        <div className="relative w-full bg-[#042578] text-white">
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

          {/* Deep blue readability overlay */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#021d52]/80 via-[#042578]/55 to-[#021d52]/40 z-0"
            aria-hidden="true"
          />

          {/* Top Hero Copy + Right Blue Globe (compact, responsive) */}
          <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-24 md:pt-28 pb-4 md:pb-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              {/* Left Copy Column */}
              <div className="md:col-span-7 text-center md:text-left">
                <h1 className="text-[1.65rem] sm:text-3xl lg:text-[2.6rem] font-bold leading-tight mb-2.5">
                  Master Your Skills with
                  <br className="hidden sm:block" /> Engaging Quizzes!
                </h1>
                <p className="text-sm sm:text-base text-blue-100 max-w-md mx-auto md:mx-0 mb-4 leading-relaxed">
                  Interactive, fun, and personalized learning designed to boost
                  your knowledge effortlessly.
                </p>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center min-h-[44px] bg-[#f73e5d] hover:bg-[#e03250] text-white px-7 py-2.5 rounded-full font-semibold text-sm sm:text-base shadow-md transition-colors"
                >
                  Get Started
                </Link>
              </div>

              {/* Right Blue Globe Graphic */}
              <div className="md:col-span-5 flex justify-center md:justify-end">
                <Image
                  src="/images/homepage/home_globe.gif"
                  alt="Blue globe graphic representing SkillKwiz"
                  width={260}
                  height={260}
                  priority
                  className="w-32 sm:w-44 md:w-48 lg:w-52 h-auto object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>

          {/* 3D Agents Strip (medium responsive size) + curved bottom edge on blue banner */}
          <div className="relative z-10 w-full -mt-1 sm:-mt-4 md:-mt-6">
            {/* Crisp white floor rising to y = 32% from top (68% from bottom) of call-center.png */}
            <div
              className="absolute inset-x-0 bottom-0 h-[68%] bg-white z-0"
              aria-hidden="true"
            >
              {/* Inverse rounded corner arcs curving the bottom-left and bottom-right edges of the blue banner */}
              <div
                className="absolute left-0 -top-6 sm:-top-9 w-6 h-6 sm:w-9 sm:h-9 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 100% 0, transparent calc(100% - 0.5px), #ffffff 100%)",
                }}
              />
              <div
                className="absolute right-0 -top-6 sm:-top-9 w-6 h-6 sm:w-9 sm:h-9 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 0 0, transparent calc(100% - 0.5px), #ffffff 100%)",
                }}
              />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-3 sm:px-4 pointer-events-none">
              <Image
                src="/images/homepage/call-center.png"
                alt="3D figures with orange headsets and orange laptops"
                width={1280}
                height={636}
                priority
                className="w-full h-auto max-w-[300px] sm:max-w-[500px] md:max-w-[620px] lg:max-w-[680px] mx-auto object-contain block"
              />
            </div>

            {/* Bottom-left angled orange ribbon badge on the white floor */}
            <div className="relative bg-white pt-2 pb-4 md:bg-transparent md:p-0 md:absolute md:left-0 md:bottom-4 z-20 flex justify-start">
              <div
                className="bg-[#e57800] text-white pl-4 pr-10 sm:pl-8 sm:pr-14 py-2.5 sm:py-3 shadow-lg max-w-[calc(100%-1rem)]"
                style={{
                  clipPath:
                    "polygon(0 0, 100% 0, calc(100% - 24px) 50%, 100% 100%, 0 100%)",
                }}
              >
                <h2 className="text-sm sm:text-base md:text-lg font-semibold leading-snug">
                  SkillKwiz – Verified Skills,
                  <br />
                  Simplified Hiring
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Existing 4-Slide Carousel */}
      <section className="py-8 md:py-12 bg-white">
        <LetterCarousel />
      </section>

      {/* Authenticate Skills Section (Two stacked blocks matching image.jpg) */}
      <AuthenticateSkillsSection />

      {/* Remaining Homepage Sections */}
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
