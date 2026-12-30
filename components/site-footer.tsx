"use client";

import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { useAppModals } from "@/components/app-modals-provider";

export default function Footer() {
  const { triggerDownload } = useAppModals();

  const handleDummyInfoDownload = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string
  ) => {
    e.preventDefault();
    triggerDownload("info", label);
  };

  return (
    <footer className="bg-[#003b8e] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* About Us Column */}
          <div className="sm:col-span-2 md:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center bg-white rounded-full px-3.5 py-1.5 mb-4 shadow-sm"
              aria-label="SkillKwiz Home"
            >
              <Image
                src="/images/skillkwiz-logo.svg"
                alt="SkillKwiz - How much do you know?"
                width={180}
                height={46}
                className="h-9 w-auto aspect-[450/116] object-contain"
              />
            </Link>
            <p className="text-sm text-blue-100 mb-4 leading-relaxed">
              SkillKwiz is at the forefront of transforming recruitment with
              innovative skill assessment solutions in secure testing centers.
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
              <a
                href="/skillkwiz-sample-info.pdf"
                download="skillkwiz-sample-info.pdf"
                onClick={(e) => handleDummyInfoDownload(e, "Contact Info Sheet")}
                className="text-[#c3dfff] hover:text-white underline underline-offset-2 py-1 inline-flex items-center"
              >
                Contact
              </a>
              <span className="text-blue-400">|</span>
              <a
                href="/skillkwiz-sample-info.pdf"
                download="skillkwiz-sample-info.pdf"
                onClick={(e) => handleDummyInfoDownload(e, "Sales Overview PDF")}
                className="text-[#c3dfff] hover:text-white underline underline-offset-2 py-1 inline-flex items-center"
              >
                Sales
              </a>
              <span className="text-blue-400">|</span>
              <a
                href="/skillkwiz-sample-info.pdf"
                download="skillkwiz-sample-info.pdf"
                onClick={(e) =>
                  handleDummyInfoDownload(e, "SkillKwiz Brochure")
                }
                className="inline-flex items-center gap-1 text-[#c3dfff] hover:text-white underline underline-offset-2 py-1"
              >
                <Download className="h-3.5 w-3.5" />
                Brochure (PDF)
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-blue-100">
              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-white hover:underline"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white hover:underline">
                  Blog
                </Link>
              </li>
              <li>
                <a
                  href="/skillkwiz-sample-info.pdf"
                  download="skillkwiz-sample-info.pdf"
                  onClick={(e) =>
                    handleDummyInfoDownload(e, "Resources Overview PDF")
                  }
                  className="text-[#c3dfff] hover:text-white underline underline-offset-2"
                >
                  Resources (PDF)
                </a>
              </li>
              <li>
                <a
                  href="/skillkwiz-sample-info.pdf"
                  download="skillkwiz-sample-info.pdf"
                  onClick={(e) =>
                    handleDummyInfoDownload(e, "Investor Brief PDF")
                  }
                  className="text-[#c3dfff] hover:text-white underline underline-offset-2"
                >
                  Investors (PDF)
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2 text-sm text-blue-100">
              <p>
                <span className="block">Address: 5th Block,</span>
                <span className="block">Jayanagar, Bangalore 560041</span>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:info@skillkwiz.com"
                  className="text-[#c3dfff] hover:text-white hover:underline"
                >
                  info@skillkwiz.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href="tel:+919740377330"
                  className="text-[#c3dfff] hover:text-white hover:underline"
                >
                  +91-9740377330
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-blue-700/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 pt-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] text-sm text-blue-100 text-center">
          Copyright © 2026 SkillKwiz. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
