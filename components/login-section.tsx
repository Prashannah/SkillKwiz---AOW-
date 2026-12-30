"use client";

import Image from "next/image";
import { useState } from "react";
import { Download } from "lucide-react";
import { useAppModals } from "@/components/app-modals-provider";

export default function LoginSection() {
  const { openSignup, openThankYou, triggerDownload } = useAppModals();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openThankYou({
      title: "Thank You for Signing In!",
      message: `Welcome back${email ? `, ${email}` : ""}! Your SkillKwiz sign-in request has been processed. Visit Services to access the Employer or Employee portal.`,
      actionLabel: "Done",
    });
    setPassword("");
  };

  return (
    <section className="py-12 md:py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">
          {/* Left side - Lighter, cleaner Skill Assessment Library visual */}
          <div className="p-6 sm:p-8 bg-[#f6f9fd] flex flex-col justify-between items-center text-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#00418d] mb-1">
                Verified Competency Insights
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#00418d] mb-4">
                Skill Assessment Library
              </h2>
            </div>

            <div className="relative w-full aspect-[4/3] max-w-[380px] rounded-xl overflow-hidden border border-slate-200/70 bg-white shadow-sm mb-4">
              <Image
                src="/images/homepage/skill-assessment-clean.jpg"
                alt="Clean illustration of the SkillKwiz digital skill assessment dashboard and competency analytics"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover"
              />
            </div>

            <a
              href="/skillkwiz-sample-info.pdf"
              download="skillkwiz-sample-info.pdf"
              onClick={(e) => {
                e.preventDefault();
                triggerDownload("info", "Skill Library Overview");
              }}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-sm font-semibold text-[#00418d] hover:text-[#042578] underline underline-offset-4 transition-colors"
            >
              <Download className="h-4 w-4 shrink-0" />
              Download Skill Library Guide (PDF)
            </a>
          </div>

          {/* Right side - Login Form */}
          <div className="bg-[#00418d] p-6 sm:p-8 flex items-center">
            <div className="w-full">
              <h2 className="text-2xl font-bold text-white mb-1">
                Sign in to SkillKwiz
              </h2>
              <p className="text-sm text-blue-100 mb-6">
                Access your verified assessments and hiring dashboard.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="home-login-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="home-login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full bg-white text-slate-900 placeholder-slate-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="home-login-password" className="sr-only">
                    Password
                  </label>
                  <input
                    id="home-login-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full bg-white text-slate-900 placeholder-slate-500 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#48caed]"
                    required
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <label className="inline-flex items-center min-h-[44px] text-white cursor-pointer">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="h-4 w-4 mr-2 rounded"
                    />
                    Remember me
                  </label>
                  <a
                    href="/skillkwiz-sample-info.pdf"
                    download="skillkwiz-sample-info.pdf"
                    onClick={(e) => {
                      e.preventDefault();
                      triggerDownload("info", "Password Help Guide");
                    }}
                    className="inline-flex items-center min-h-[44px] text-[#c3dfff] hover:text-white underline underline-offset-2"
                  >
                    Forgot Password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[44px] bg-[#f73e5d] hover:bg-[#e03250] text-white p-3 rounded-lg font-semibold transition-colors shadow-md"
                >
                  Sign In
                </button>

                <div className="pt-1 text-center text-sm text-blue-100">
                  Don&apos;t have an account?{" "}
                  <button
                    type="button"
                    onClick={() => openSignup("employee")}
                    className="inline-flex items-center min-h-[40px] px-1 font-semibold text-[#f6c648] hover:underline"
                  >
                    Sign Up
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
