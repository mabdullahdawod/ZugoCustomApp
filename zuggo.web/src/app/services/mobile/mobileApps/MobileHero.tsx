"use client";

import Image from "next/image";
import Link from "next/link";

// 🔧 Set your single right-side image here
const RIGHT_IMG = "/Group 48095772 (1).png"; // e.g. "/leoo.png"

export default function MobileHero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* main layout */}
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 py-16 sm:gap-12 sm:py-20 md:flex-row lg:py-24">
        {/* LEFT: Copy */}
        <div className="w-full md:flex-1" data-aos="fade-right">
          <h1 className="font-gambetta text-4xl font-extrabold leading-tight tracking-tight text-black sm:text-5xl">
            Turn Your{" "}
            <span className="text-[#2276FF]">Ideas Into Powerful</span>
            <br />
            Custom Mobile Apps
          </h1>

          <p className="font-roboto mt-5 max-w-xl text-[15px] leading-7 text-black/70">
            At Zuggo, we create mobile applications tailored to your needs using .NET MAUI, React, C#, and other cutting-edge technologies. Our focus is delivering a rich, user-friendly, and secure experience for your audience.
          </p>

          <p className="font-roboto mt-3 max-w-xl text-[15px] leading-7 text-black/60">
            Risk-free 60-day trial — build with our experts, pay later.
            <br className="hidden sm:block" />
            Flexible rates from $12–$25/hr.
          </p>

          <div className="mt-7 flex items-center gap-4">
            {/* small circular icon button */}
            <button
              aria-label="Brand glyph"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#2276FF]/30 bg-white text-[#2276FF] shadow-sm"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" className="opacity-90">
                <path
                  fill="currentColor"
                  d="M12 2L3 7v10l9 5l9-5V7zm0 2.2l6.8 3.8L12 12.6L5.2 8zM5 9.5l6 3.4v6.6L5 16zM13 19.5v-6.6l6-3.4V16z"
                />
              </svg>
            </button>

            <Link
              href="/book-demo"
              className="font-roboto inline-flex items-center rounded-full bg-[#2B63FF] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E4EE0]"
            >
              Book a Call
              <span className="ml-2 inline-grid h-5 w-5 place-items-center rounded-full bg-white/20">→</span>
            </Link>
          </div>
        </div>

        {/* RIGHT: Single artwork image */}
        <div
          className="relative h-[420px] w-full max-w-[620px] md:h-[520px] md:flex-1"
          data-aos="fade-left"
        >
          <Image
            src={RIGHT_IMG}
            alt="Hero illustration"
            fill
            priority
            className="object-contain object-center"
            sizes="(max-width: 768px) 90vw, 600px"
          />
        </div>
      </div>

      {/* optional soft vignette at the bottom to fade into page */}
      <div className="pointer-events-none h-16 w-full bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
