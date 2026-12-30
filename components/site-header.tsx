"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useAppModals } from "@/components/app-modals-provider";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { openSignup } = useAppModals();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isMenuOpen]);

  return (
    <header className="w-full fixed top-0 left-0 z-50 px-[max(0.5rem,env(safe-area-inset-left))] pr-[max(0.5rem,env(safe-area-inset-right))] sm:px-4 pt-[env(safe-area-inset-top)] pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto relative w-full max-w-4xl mx-auto bg-[#436b9c]/95 backdrop-blur-md text-white rounded-b-2xl md:rounded-b-3xl shadow-lg border-x border-b border-white/15"
      >
        <div className="flex items-center justify-between h-16 md:h-[72px] px-3 sm:px-4 md:px-7 gap-2 sm:gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="inline-flex items-center bg-white rounded-full px-2.5 py-1 shadow-sm hover:shadow transition-shadow shrink-0 focus:outline-none focus:ring-2 focus:ring-[#f6c648] min-h-[40px]"
            aria-label="SkillKwiz - How much do you know? Home"
          >
            <Image
              src="/images/skillkwiz-logo.svg"
              alt="SkillKwiz - How much do you know?"
              width={160}
              height={41}
              priority
              className="h-7 sm:h-8 md:h-9 w-auto max-w-[140px] sm:max-w-none aspect-[450/116] object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative group inline-flex items-center min-h-[44px] px-3 lg:px-4 py-2 text-sm lg:text-base transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[#f6c648] font-semibold"
                      : "text-white hover:text-[#c3dfff]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-3 right-3 bottom-1.5 h-0.5 transform origin-left transition-transform duration-300 ${
                      isActive
                        ? "bg-white scale-x-100"
                        : "bg-gradient-to-r from-[#48caed] to-[#f6c648] scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => openSignup("employee")}
              className="ml-2 inline-flex items-center justify-center min-h-[40px] rounded-full bg-[#f73e5d] hover:bg-[#e03250] text-white text-sm font-semibold px-5 py-2 shadow-sm transition-colors whitespace-nowrap"
            >
              Sign Up
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-[#f6c648] shrink-0"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden flex flex-col items-stretch px-4 pb-5 pt-2 border-t border-white/15 gap-1.5 max-h-[calc(100dvh-5rem)] overflow-y-auto"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`rounded-lg px-4 py-3 min-h-[44px] flex items-center justify-center text-base transition-colors ${
                    isActive
                      ? "bg-white/15 text-[#f6c648] font-semibold"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                openSignup("employee");
              }}
              className="mt-2 min-h-[44px] rounded-full bg-[#f73e5d] hover:bg-[#e03250] text-white text-base font-semibold py-2.5 px-6 transition-colors"
            >
              Sign Up
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
