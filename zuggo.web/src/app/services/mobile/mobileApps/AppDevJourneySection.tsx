"use client";

import Image from "next/image";
import Link from "next/link";

export default function AppDevJourneySection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-6xl px-6 py-7 sm:py-16">
        {/* Heading */}
        <h2 className="text-center font-gambetta text-[28px] font-extrabold leading-tight text-[#0b0c10] sm:text-[34px]">
          Our App <span className="text-[#2276FF]">Development</span> Journey
        </h2>

        {/* Content */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          {/* LEFT: single artwork image */}
          <div
            className="relative mx-auto w-full max-w-[500px] md:max-w-[520px] lg:max-w-[560px]"
            data-aos="fade-left"
          >
            <div className="relative aspect-[3/5]">
              <Image
                src="/leoo.png"
                alt="App analytics mockup"
                fill
                priority={false}
                className="object-contain drop-shadow-[0_20px_40px_rgba(2,6,23,0.18)]"
                sizes="(max-width: 768px) 90vw, 560px"
              />
            </div>
          </div>

          {/* RIGHT: copy + CTA */}
          <div data-aos="fade-right">
            <div className="flex items-start gap-3">
              <span className="mt-[10px] inline-block h-2.5 w-2.5 rounded-full bg-[#2B63FF]" />
              <h3 className="font-gambetta text-[16px] font-extrabold text-[#0b0c10] sm:text-[17px]">
                Our 9-Step App Development Process
              </h3>
            </div>

            <p className="font-roboto mt-3 max-w-prose text-[14px] leading-6 text-slate-700 sm:text-[15px] sm:leading-7">
              We start with initial consultation and planning, followed by
              crafting a UI/UX design tailored to your requirements and industry
              trends. Next, we create a basic working prototype to ensure it
              meets your vision. If adjustments are needed, we refine it until
              it’s a perfect fit.
            </p>

            <p className="font-roboto mt-3 max-w-prose text-[14px] leading-6 text-slate-700 sm:text-[15px] sm:leading-7">
              Once approved, our development team codes your app with a focus on
              security, reliability, and exceptional user experience. We also
              provide ongoing maintenance and timely updates to keep your app
              performing at its best.
            </p>

            <div className="mt-5">
              <Link
                href="/book-demo"
                className="font-roboto inline-flex items-center rounded-full bg-[#2B63FF] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E4EE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2B63FF]/40"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
