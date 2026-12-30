"use client";

import Image from "next/image";
import { useState } from "react";
import { Download } from "lucide-react";
import { useAppModals } from "@/components/app-modals-provider";

const FEATURED_POSTS = [
  {
    img: "/images/blogpage/1.png",
    title: "The Importance of Upskilling in Today's Job Market",
    subtitle: "Why Upskilling Matters in 2026",
  },
  {
    img: "/images/blogpage/2.png",
    title: "How Gamified Learning Enhances Skill Retention",
    subtitle: "The Psychology Behind Gamification",
  },
  {
    img: "/images/blogpage/3.png",
    title: "Soft Skills vs. Hard Skills: What Matters More?",
    subtitle: "The Difference Between Soft and Hard Skills",
  },
];

const KNOWLEDGE_ARTICLES = [
  {
    img: "/images/blogpage/6.png",
    alt: "Online learning",
    tag: "Trends to Watch",
    title: "The Future of Online Learning",
  },
  {
    img: "/images/blogpage/7.png",
    alt: "Career skills",
    tag: "Career Growth",
    title: "5 Essential Skills to Boost Your Career",
  },
  {
    img: "/images/blogpage/8.png",
    alt: "Gamification",
    tag: "Assessment Science",
    title: "How Gamification Enhances Learning & Engagement",
  },
  {
    img: "/images/blogpage/1.png",
    alt: "Skill benchmarking",
    tag: "Hiring Insights",
    title: "Benchmarking Technical Talent With Data",
  },
  {
    img: "/images/blogpage/4.png",
    alt: "Microlearning",
    tag: "Learning Design",
    title: "The Power of Microlearning",
  },
  {
    img: "/images/blogpage/2.png",
    alt: "Learning revolution",
    tag: "Future of Work",
    title: "Revolutionizing the Way We Verify Skills",
  },
];

export default function BlogPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { triggerDownload } = useAppModals();

  const handleDownloadGuide = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string
  ) => {
    e.preventDefault();
    triggerDownload("info", label);
  };

  return (
    <div className="bg-white pt-24 md:pt-28 pb-12 overflow-x-clip">
      <section className="max-w-7xl mx-auto px-6">
        {/* Intro */}
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-[#00418d] text-center mb-3">
            Mastering Knowledge &amp; Growth
          </h1>
          <p className="text-center text-slate-600 max-w-3xl mx-auto mb-6 text-sm sm:text-base leading-relaxed">
            In a world of constant change, continuous learning and verified skill
            assessments are the foundation of lasting career and business
            success.
          </p>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mb-8">
            {FEATURED_POSTS.map((_, index) => (
              <div
                key={index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  hoveredIndex === index
                    ? "w-20 sm:w-48 bg-[#00418d]"
                    : "w-10 sm:w-24 bg-[#c3dfff]"
                }`}
              />
            ))}
          </div>

          {/* Featured Blog Posts */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_POSTS.map((post, index) => (
              <article
                key={post.title}
                className="flex flex-col group cursor-pointer bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md overflow-hidden transition-shadow"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={post.img}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="text-lg font-bold text-slate-900 mb-1.5">
                    {post.title}
                  </h3>
                  <a
                    href="/skillkwiz-sample-info.pdf"
                    download="skillkwiz-sample-info.pdf"
                    onClick={(e) => handleDownloadGuide(e, post.subtitle)}
                    className="mt-auto inline-flex items-center gap-1.5 text-sm text-[#00418d] font-medium hover:underline"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {post.subtitle} (PDF)
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Secondary Blog Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <article className="flex flex-col h-full rounded-xl overflow-hidden border border-slate-100 shadow-sm">
            <div className="relative h-56">
              <Image
                src="/images/blogpage/4.png"
                alt="High-paying tech skills"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-slate-900 mb-1.5">
                Top 10 Tech Skills That Can Land You a High-Paying Job
              </h3>
              <a
                href="/skillkwiz-sample-info.pdf"
                download="skillkwiz-sample-info.pdf"
                onClick={(e) =>
                  handleDownloadGuide(e, "Top 10 Tech Skills Guide")
                }
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00418d] hover:underline"
              >
                <Download className="h-3.5 w-3.5" />
                Download Tech Skills Brief (PDF)
              </a>
            </div>
          </article>

          <article className="flex flex-col h-full rounded-xl overflow-hidden border border-slate-100 shadow-sm">
            <div className="relative h-56">
              <Image
                src="/images/blogpage/5.png"
                alt="Learning motivation"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-slate-900 mb-1.5">
                How to Stay Motivated While Learning New Skills
              </h3>
              <a
                href="/skillkwiz-sample-info.pdf"
                download="skillkwiz-sample-info.pdf"
                onClick={(e) =>
                  handleDownloadGuide(e, "Learning Motivation Guide")
                }
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#00418d] hover:underline"
              >
                <Download className="h-3.5 w-3.5" />
                Download Learning Guide (PDF)
              </a>
            </div>
          </article>
        </div>

        {/* Knowledge Articles */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#00418d] mb-3">
            Latest Insights
          </h2>
          <p className="max-w-3xl text-slate-600 mb-8 text-sm sm:text-base">
            Embrace new ideas, sharpen your skills, and stay inspired with
            practical resources that empower your personal and professional
            journey.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {KNOWLEDGE_ARTICLES.map((article) => (
              <div
                key={article.title}
                className="flex gap-4 items-center p-3 rounded-xl border border-slate-100 hover:shadow-sm transition-shadow"
              >
                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 relative">
                  <Image
                    src={article.img}
                    alt={article.alt}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#00418d] mb-1">
                    {article.tag}
                  </p>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
                    {article.title}
                  </h3>
                  <a
                    href="/skillkwiz-sample-info.pdf"
                    download="skillkwiz-sample-info.pdf"
                    onClick={(e) => handleDownloadGuide(e, article.title)}
                    className="inline-flex items-center min-h-[36px] py-1 text-xs font-medium text-[#00418d] hover:underline"
                  >
                    Read Summary (PDF)
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
