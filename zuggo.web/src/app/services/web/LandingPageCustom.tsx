// app/components/CustomSoftwareHero.tsx
"use client";

import Image from "next/image";
import Link from "next/link";

export default function CustomSoftwareHero() {
  return (
    <section className="relative overflow-hidden bg-[#cfe0ff]">
      {/* decorative top-left waves */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 h-[380px] w-[380px] rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(closest-side, #6fa0ff 65%, transparent 66%), conic-gradient(from 220deg at 70% 30%, #6fa0ff, #9fc0ff 30%, transparent 31%)",
          filter: "blur(6px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-16 -left-10 h-[220px] w-[220px] rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(closest-side, #a9c7ff 55%, transparent 56%)",
          filter: "blur(4px)",
        }}
      />

      {/* main content layout (copied height/padding style from MobileHero) */}
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 px-6 py-16 sm:gap-12 sm:py-20 md:flex-row lg:py-24">
        {/* LEFT: copy */}
        <div className="w-full md:flex-1">
          <h1 className="font-gambetta text-4xl font-extrabold leading-tight tracking-tight text-[#0b0c10] sm:text-5xl">
            Develop Your Own Custom
            <br />
            <span className="text-[#2b63ff]">Software</span>
          </h1>

          <p className="font-roboto mt-5 max-w-xl text-[15px] leading-7 text-black/70">
            At Zuggo Custom Apps, we create powerful, scalable, and tailored
            software solutions that match your business needs and exceed your
            quality standards.
          </p>
          <p className="font-roboto mt-3 max-w-xl text-[15px] leading-7 text-black/70">
            <span className="font-semibold">
              Get started with a FREE 60-day trial
            </span>{" "}
            — experience your own software in action before you commit. With
            Zuggo, you don’t just get software, you get a partner in growth.
          </p>

          {/* actions */}
          <div className="mt-7 flex items-center gap-4">
            {/* small circular icon */}
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/70 ring-1 ring-black/10">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2b63ff] text-white">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  className="translate-x-[1px]"
                >
                  <path
                    fill="currentColor"
                    d="M5 12h10.17l-4.59-4.59L12 6l7 7l-7 7l-1.41-1.41L15.17 14H5z"
                  />
                </svg>
              </span>
            </span>

            <Link
              href="/contact"
              className="font-roboto inline-flex items-center rounded-full bg-gradient-to-b from-[#3C8BFF] to-[#1E62FF] px-5 py-2.5 text-white shadow-[0_10px_24px_rgba(34,118,255,0.35)] hover:shadow-[0_12px_28px_rgba(34,118,255,0.45)]"
            >
              Book a Call
            </Link>
          </div>
        </div>

        {/* RIGHT: image frame with controlled height */}
        <div className="relative h-[420px] w-full max-w-[560px] md:h-[520px] md:flex-1">
          <Image
            src="/Group 48095829 (1).svg"
            alt="Software development preview"
            fill
            priority={false}
            className="object-contain object-center"
            sizes="(max-width: 768px) 90vw, 560px"
          />
        </div>
      </div>

      {/* optional soft vignette for smooth page transition */}
      <div className="pointer-events-none h-16 w-full bg-gradient-to-t from-[#cfe0ff] to-transparent" />
    </section>
  );
}
