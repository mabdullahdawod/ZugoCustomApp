"use client";

import Image from "next/image";
import Link from "next/link";

export default function ZuggoProduct() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20 md:py-24">
        {/* ================= TOP HEADING ================= */}
        <header className="mb-10 sm:mb-14 text-center">
          <h1
            className="font-gambetta font-extrabold leading-tight text-[#0b0c10] 
                         text-[30px] sm:text-[40px] md:text-[52px]"
          >
            <span className="text-[#2276FF]">Zuggo </span>
            <span className="inline-block">Products & Projects</span>
          </h1>
        </header>

        {/* ================== STATS BOXES (added) ================== */}
        <div className="mb-10 sm:mb-14">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* 1 */}
            <article className="rounded-2xl bg-[#DDE8FF] shadow-lg ring-1 ring-black/5 p-6 md:p-7 lg:p-8 md:translate-y-2">
              <h3 className="text-center text-[18px] font-semibold text-[#5382CE]">
                Project Completed
                <br />
                Successfully
              </h3>
              <div className="mt-5 flex items-center justify-center gap-4">
                {/* Icon */}
                <svg
                  width="46"
                  height="46"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-[#97B7F9]"
                >
                  <path
                    d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    opacity=".4"
                  />
                  <path
                    d="m7.5 12 2.8 2.8 6.2-6.2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="text-5xl font-extrabold text-black">71+</div>
              </div>
            </article>

            {/* 2 */}
            <article className="rounded-2xl bg-[#87B6FF] shadow-lg ring-1 ring-black/5 p-6 md:p-7 lg:p-8 md:-translate-y-2">
              <h3 className="text-center text-[18px] font-semibold text-white">
                Expert .Net, React, Blazor…
                <br />
                Engineers
              </h3>
              <div className="mt-5 flex items-center justify-center gap-4">
                {/* Icon */}
                <svg
                  width="46"
                  height="46"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-white"
                >
                  <path
                    d="M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                    fill="currentColor"
                    opacity=".9"
                  />
                  <path
                    d="M4 20.5c.7-3.4 4.1-5.5 8-5.5s7.3 2.1 8 5.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="text-5xl font-extrabold text-black">49+</div>
              </div>
            </article>

            {/* 3 */}
            <article className="rounded-2xl bg-[#DDE8FF] shadow-lg ring-1 ring-black/5 p-6 md:p-7 lg:p-8 md:translate-y-2">
              <h3 className="text-center text-[18px] font-semibold text-[#5382CE]">
                Years In Software
                <br />
                Development
              </h3>
              <div className="mt-5 flex items-center justify-center gap-4">
                {/* Icon */}
                <svg
                  width="46"
                  height="46"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-[#97B7F9]"
                >
                  <path
                    d="M5 12 9 16M9 8l-4 4m10-4 4 4m0-4-4 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="text-5xl font-extrabold text-black">10+</div>
              </div>
            </article>

            {/* 4 */}
            <article className="rounded-2xl bg-[#87B6FF] shadow-lg ring-1 ring-black/5 p-6 md:p-7 lg:p-8 md:-translate-y-2">
              <h3 className="text-center text-[18px] font-semibold text-white">
                Rating And Client
                <br />
                Satisfaction
              </h3>
              <div className="mt-5 flex items-center justify-center gap-4">
                {/* Icon */}
                <svg
                  width="46"
                  height="46"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="text-white"
                >
                  <path d="M12 17.3 6.2 20l1.1-6.4L2 8.8l6.4-.9L12 2l2.6 5.9 6.4.9-4.6 4.8L17.8 20 12 17.3z" />
                </svg>
                <div className="text-5xl font-extrabold text-black">5</div>
              </div>
            </article>
          </div>
        </div>
        {/* ================== /STATS BOXES ================== */}

        {/* ================= CONTENT GRID ================= */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">
          {/* LEFT: Layered artwork (BG + FG) */}
          <div className="relative mx-auto w-full max-w-[650px]">
            <div className="relative aspect-[4/3] flex items-center justify-center">
              {/* BACKGROUND glow */}
              <Image
                src="/image 143.svg"
                alt="Background glow"
                fill
                priority
                className="pointer-events-none select-none object-contain"
                sizes="(max-width: 768px) 100vw, 650px"
              />

              {/* FOREGROUND illustration */}
              <Image
                src="/Group 48095765.png"
                alt="Android app development illustration"
                width={740}
                height={500}
                className="relative z-10 object-contain drop-shadow-[0_18px_38px_rgba(2,6,23,0.18)]"
              />
            </div>
          </div>

          {/* RIGHT: Copy */}
          <div className="md:pl-2">
            <p className="font-roboto mt-2 max-w-xl text-[15px] leading-7 text-black/70 sm:text-[16px] sm:leading-7">
              Zuggo is a custom application development company specializing in custom
              mobile, web, desktop, and cross-platform applications for start-ups and
              small and medium businesses. We have completed 71+ projects with 100%
              customer satisfaction.
            </p>
            <p className="font-roboto mt-2 max-w-xl text-[15px] leading-7 text-black/70 sm:text-[16px] sm:leading-7">
              We’ve developed these products for business use and designed them so that we
              can easily customize them to meet individual business needs. You can
              customize these applications if they relate to your business goals, or you
              can make your own with us that is fully customizable to fit your needs.
            </p>

            <div className="mt-6">
              <Link
                href="/book-demo"
                className="font-roboto inline-flex items-center rounded-full bg-[#2B63FF] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105"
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
