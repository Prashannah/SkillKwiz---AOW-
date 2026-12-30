"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  quote: string;
  image: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Jennifer Cooper",
    title: "Startup Founder, TechFlow",
    quote:
      "SkillKwiz has transformed our hiring process. We've reduced our time-to-hire by 40% and improved candidate quality significantly. The detailed skill reports give us confidence in every hiring decision.",
    image: "/images/homepage/6.png",
  },
  {
    id: 2,
    name: "Michael Donovan",
    title: "HR Director, Global Systems",
    quote:
      "As an enterprise with hundreds of technical hires annually, SkillKwiz has been invaluable. Their comprehensive skill assessments and secure testing environment ensure we get accurate insights into candidate capabilities.",
    image: "/images/homepage/5.png",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    title: "Talent Acquisition, InnovateTech",
    quote:
      "The flexibility of SkillKwiz's platform is what sets it apart. We can customize assessments to our specific needs, and the detailed reports help us make data-driven hiring decisions every time.",
    image: "/images/homepage/6.png",
  },
  {
    id: 4,
    name: "David Chen",
    title: "CTO, FutureTech Solutions",
    quote:
      "The technical assessments from SkillKwiz have been spot-on. We're able to quickly identify candidates with the right skills, saving our engineering team countless hours of interview time.",
    image: "/images/homepage/7.png",
  },
  {
    id: 5,
    name: "Emily Rodriguez",
    title: "Recruiting Manager, Innovate Inc",
    quote:
      "SkillKwiz has become an essential part of our hiring toolkit. The platform is intuitive, the assessments are comprehensive, and the customer support is exceptional.",
    image: "/images/homepage/6.png",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const resetInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (!prefersReducedMotion) {
      intervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
      }, 5500);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    resetInterval();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [resetInterval]);

  const goToPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
    resetInterval();
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    resetInterval();
  };

  const goToSlide = (index: number) => {
    setActiveIndex(index);
    resetInterval();
  };

  const prevIndex =
    (activeIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
  const nextIndex = (activeIndex + 1) % TESTIMONIALS.length;
  const visibleTestimonials: Testimonial[] = [
    TESTIMONIALS[prevIndex],
    TESTIMONIALS[activeIndex],
    TESTIMONIALS[nextIndex],
  ];

  return (
    <section className="py-10 md:py-14 bg-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-[#00418d] text-center mb-8 md:mb-10">
          What Our Clients Say
        </h2>

        <div className="relative">
          {/* Navigation buttons */}
          <button
            type="button"
            onClick={goToPrev}
            className="absolute -left-2 sm:left-0 top-1/2 -translate-y-1/2 z-30 w-11 h-11 flex items-center justify-center bg-white rounded-full shadow-md border border-slate-100 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-[#00418d]" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            className="absolute -right-2 sm:right-0 top-1/2 -translate-y-1/2 z-30 w-11 h-11 flex items-center justify-center bg-white rounded-full shadow-md border border-slate-100 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-[#00418d]" />
          </button>

          {/* Testimonial cards */}
          <div className="flex justify-center items-center gap-4 mb-6 px-10 sm:px-14">
            {visibleTestimonials.map((testimonial, index) => {
              const isCenter = index === 1;
              return (
                <div
                  key={`${testimonial.id}-${index}`}
                  className={`bg-[#00418d] rounded-2xl text-white transition-all duration-500 flex-col justify-start ${
                    isCenter
                      ? "flex w-full md:w-[50%] min-h-[290px] p-6 z-20 shadow-xl"
                      : "hidden md:flex md:w-[25%] min-h-[240px] p-4 opacity-75 z-10 shadow-md"
                  }`}
                >
                  <div className="flex flex-col items-center mb-3">
                    <div
                      className={`rounded-full overflow-hidden mb-2.5 border-2 border-white ${
                        isCenter ? "w-16 h-16" : "w-12 h-12"
                      }`}
                    >
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={isCenter ? 64 : 48}
                        height={isCenter ? 64 : 48}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3
                      className={`font-bold text-center ${
                        isCenter ? "text-lg" : "text-sm"
                      }`}
                    >
                      {testimonial.name}
                    </h3>
                    <p
                      className={`${
                        isCenter ? "text-xs sm:text-sm" : "text-xs"
                      } text-blue-100 text-center`}
                    >
                      {testimonial.title}
                    </p>
                    <div className="flex mt-2 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`fill-[#f6c648] text-[#f6c648] ${
                            isCenter ? "w-4 h-4" : "w-3 h-3"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p
                    className={`text-center leading-relaxed ${
                      isCenter ? "text-sm" : "text-xs line-clamp-4"
                    }`}
                  >
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </div>
              );
            })}
          </div>

          {/* Pagination dots */}
          <div className="flex justify-center items-center gap-0.5">
            {TESTIMONIALS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goToSlide(index)}
                className="p-2 flex items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-[#00418d]"
                aria-label={`Go to testimonial ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
              >
                <span
                  className={`block h-2.5 rounded-full transition-all ${
                    index === activeIndex
                      ? "bg-[#00418d] w-7"
                      : "bg-gray-300 w-2.5 hover:bg-gray-400"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
