"use client";

import Image from "next/image";
import Link from "next/link";
import { useAppModals } from "@/components/app-modals-provider";

export default function Banner() {
  const { openSignup } = useAppModals();

  return (
    <section className="relative pt-24 md:pt-28 pb-16 bg-[#042578] text-white overflow-hidden">
      <Image
        src="/images/homepage/banner_poster.jpg"
        alt="SkillKwiz banner background"
        fill
        className="object-cover opacity-35"
        priority
      />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Assessments in Secure Centers
          </h2>
          <p className="text-base md:text-xl text-blue-100 mb-6">
            SkillKwiz delivers authenticated, proctored skill assessments so you
            can hire based on verified data, not guesswork.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/services"
              className="text-white py-2.5 px-6 rounded-full bg-[#f73e5d] font-semibold hover:bg-[#e03250] transition-colors"
            >
              Get Started
            </Link>
            <button
              type="button"
              onClick={() => openSignup("employee")}
              className="text-[#00418d] py-2.5 px-6 rounded-full bg-white font-semibold hover:bg-[#c3dfff] transition-colors"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
