"use client";

import Image from "next/image";
import Link from "next/link";

export default function AndroidHero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 py-16 sm:gap-12 sm:py-20 md:flex-row lg:py-24">
        {/* LEFT: Copy */}
        <div className="w-full md:flex-1">
          <h1 className="font-gambetta text-4xl font-extrabold leading-tight tracking-tight text-black sm:text-5xl">
            <span>Develop Your Own Custom</span>
            <br />
            Applications for <span className="text-[#2276FF]">Android Devices</span>
          </h1>

          <p className="font-roboto mt-5 max-w-xl text-[15px] leading-7 text-black/70">
            At Zuggo, we create Android applications tailored to your needs using
            .NET MAUI, React, C#, and other cutting-edge technologies. Our focus
            is delivering a rich, user-friendly, and secure experience for your
            audience.
          </p>

          <p className="font-roboto mt-3 max-w-xl text-[15px] leading-7 text-black/60">
            Risk-free 60-day trial — build with our experts, pay later.
            <br className="hidden sm:block" />
            Flexible rates from $12–$25/hr.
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
              Book a Call
              <span className="ml-2 inline-grid h-5 w-5 place-items-center rounded-full bg-white/20">
                →
              </span>
            </Link>
          </div>
        </div>

        {/* RIGHT: Background + Foreground image */}
        <div className="relative h-[420px] w-full max-w-[620px] md:h-[520px] md:flex-1">
          {/* Background image (behind) */}
          {/* TODO: change src to your background image path */}
          <Image
            src="/Component 84.png"
            alt=""
            fill
            priority={false}
            className="pointer-events-none select-none object-contain object-center"
            sizes="(max-width: 768px) 90vw, 600px"
          />

          {/* Foreground image (on top) */}
          <Image
            src="/image 104.png"
            alt="Android app hero artwork"
            fill
            priority
            className="z-10 object-contain object-center"
            sizes="(max-width: 768px) 90vw, 600px"
          />
        </div>
      </div>

      {/* soft fade at bottom */}
      <div className="pointer-events-none h-16 w-full bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
