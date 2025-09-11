"use client";

import Image from "next/image";
import Link from "next/link";

export default function TaskManagementLandingPage() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 py-16 sm:gap-12 sm:py-20 md:flex-row lg:py-24">
        {/* LEFT: Copy */}
        <div className="w-full md:flex-1">
          <h1 className="font-gambetta text-4xl font-extrabold leading-tight tracking-tight text-black sm:text-5xl">
            Hire 
            <span className="text-[#2276FF]"> Expert Developers</span> for Your Project
          </h1>

          <p className="font-roboto mt-5 max-w-xl text-[15px] leading-7 text-black/70">
            Gain access to top-tier developers who combine technical excellence with innovative problem-solving to transform your ideas into reality. Our experts specialize in delivering scalable, secure, and high-performing solutions that are tailored to your specific business needs. Whether you’re building from scratch or enhancing existing systems, our developers ensure efficiency, reliability, and future-ready performance that drives your business forward with confidence.
          </p>
          <div className="mt-7 flex items-center gap-4">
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
              Hire Dev
              <span className="ml-2 inline-grid h-5 w-5 place-items-center rounded-full bg-white/20">
                →
              </span>
            </Link>
          </div>
        </div>

        {/* RIGHT: Single hero image */}
        <div className="relative h-[420px] w-full max-w-[620px] md:h-[520px] md:flex-1">
          <Image
            src="/image 146.svg"
            alt="Android app hero artwork"
            fill
            priority
            className="pointer-events-none select-none object-contain object-center"
            sizes="(max-width: 768px) 90vw, 600px"
          />
        </div>
      </div>

      {/* soft fade at bottom */}
      <div className="pointer-events-none h-16 w-full bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
