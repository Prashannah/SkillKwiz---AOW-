"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  id: string;
  label: string;
  backgroundImage: string;
  imageAlt: string;
}

const SLIDES: CarouselSlide[] = [
  {
    id: "skill",
    label: "Skill Assessment",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
    imageAlt: "Government ID verification for authenticated skill assessments",
  },
  {
    id: "quiz",
    label: "Quiz Excellence",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
    imageAlt: "Selecting verified top candidates from a pool of applicants",
  },
  {
    id: "learning",
    label: "Learning Journey",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
    imageAlt: "Candidates taking proctored exams at a secure testing center",
  },
  {
    id: "hire",
    label: "Hiring Simplified",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
    imageAlt: "SkillKwiz tested badge alongside comprehensive skill library",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(((index % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const interval = setInterval(nextSlide, 5500);
    return () => clearInterval(interval);
  }, [isPaused, prefersReducedMotion, nextSlide]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = touchStartXRef.current - endX;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) nextSlide();
      else prevSlide();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div
        className="relative bg-white py-5 sm:py-8 rounded-2xl border border-slate-200/80 shadow-[0_12px_40px_-10px_rgba(0,65,141,0.18),0_4px_16px_-4px_rgba(15,23,42,0.08)] focus:outline-none focus:ring-2 focus:ring-[#00418d]"
        role="region"
        aria-roledescription="carousel"
        aria-label="SkillKwiz highlight slides"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Slide Track */}
        <div className="relative overflow-hidden h-[250px] sm:h-[330px] md:h-[400px] w-full bg-white">
          {SLIDES.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${SLIDES.length}: ${slide.label}`}
                aria-hidden={!isActive}
                className={`absolute inset-0 flex flex-col items-center justify-between px-12 sm:px-16 transition-all duration-500 ease-in-out ${
                  isActive
                    ? "opacity-100 translate-x-0 z-10 pointer-events-auto"
                    : index < currentSlide
                    ? "opacity-0 -translate-x-full z-0 pointer-events-none"
                    : "opacity-0 translate-x-full z-0 pointer-events-none"
                }`}
              >
                {/* Clean Gradient Title + Short Underline (matches reference image 1) */}
                <div className="flex flex-col items-center text-center pt-1 mb-3 sm:mb-4 shrink-0">
                  <h2 className="text-xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#00418d] via-[#1f4e8c] to-[#b8a972] bg-clip-text text-transparent">
                    {slide.label}
                  </h2>
                  <span
                    className="mt-2 h-0.5 w-14 rounded-full bg-gradient-to-r from-[#00418d] to-[#e5c158]"
                    aria-hidden="true"
                  />
                </div>

                {/* Unobstructed Original-Color Image */}
                <div className="relative flex-1 w-full max-w-3xl mx-auto min-h-0">
                  <Image
                    src={slide.backgroundImage}
                    alt={slide.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 800px"
                    className="object-contain opacity-100"
                    priority={index === 0}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Side Navigation Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-1.5 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-white hover:bg-slate-50 border border-slate-200 rounded-full shadow-md hover:shadow-lg z-20 transition-all focus:outline-none focus:ring-2 focus:ring-[#00418d]"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 text-[#00418d]" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-1.5 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-white hover:bg-slate-50 border border-slate-200 rounded-full shadow-md hover:shadow-lg z-20 transition-all focus:outline-none focus:ring-2 focus:ring-[#00418d]"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 text-[#00418d]" />
        </button>

        {/* Bottom Pill Dots */}
        <div className="mt-4 sm:mt-5 flex justify-center">
          <div className="inline-flex items-center gap-0.5 rounded-full bg-slate-100 px-2 py-0.5 border border-slate-200/70 shadow-sm">
            {SLIDES.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(index)}
                className="p-2 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#00418d] rounded-full"
                aria-label={`Go to slide ${index + 1}: ${slide.label}`}
                aria-current={index === currentSlide ? "true" : undefined}
              >
                <span
                  className={`block h-2 rounded-full transition-all ${
                    index === currentSlide
                      ? "bg-[#f73e5d] w-6"
                      : "bg-[#9eb1c7] hover:bg-[#6e86a3] w-2"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
