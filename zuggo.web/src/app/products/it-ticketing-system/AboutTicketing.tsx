// app/components/AboutTicketing.tsx
"use client";

import Image from "next/image";

const BG_WAVE = "/hill.svg";        // section background (top wave)
const LEFT_IMG = "/image 179.svg";  // left illustration

export default function AboutTicketing() {
  const bullets = [
    "The advanced IT Ticketing Process (Ticket Submission, Review & Assignment, Completion, Review & Close) streamlines the workflow.",
    "It provides the ability to track, prioritize, assign, and resolve tickets efficiently.",
    "It offers a comprehensive overview of ticketing, including the status and details of each issue.",
    "It includes advanced features like automation to further enhance efficiency by automating repetitive tasks.",
  ];

  return (
    <section className="relative overflow-hidden bg-[#F7F8FA]">
      {/* top wave background */}
      <div className="pointer-events-none absolute inset-x-0 -top-10 h-44 sm:h-52 md:h-60">
        <Image src={BG_WAVE} alt="" fill className="object-cover" priority />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-12 sm:py-16 md:py-20">
        {/* Heading (centered on all breakpoints) */}
        <header className="mb-6 text-center">
          <h2 className="font-gambetta text-[32px] sm:text-[42px] md:text-[56px] leading-tight font-extrabold">
            <span className="text-[#2b63ff]">About</span>{" "}
            <span className="text-[#0b0c10]">IT Ticketing System</span>
          </h2>
        </header>

        {/* Content */}
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          {/* Left illustration */}
          <div className="order-2 mx-auto w-full max-w-[640px] md:order-1">
            <Image
              src={LEFT_IMG}
              alt="IT ticketing illustration"
              width={1280}
              height={960}
              className="h-auto w-full object-contain"
              priority={false}
            />
          </div>

          {/* Right text */}
          <div className="order-1 md:order-2">
            <p className="text-[15px] sm:text-[16px] leading-8 text-black/70">
              The IT Ticketing System, available as a desktop and web app and a module of Zuggo
              Manufacturing ERP, provides a centralized platform to submit, track, and manage IT
              support tickets.
            </p>

            <ul className="mt-5 space-y-4">
              {bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#2b63ff]/10">
                    {/* blue chevron bullet */}
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#2b63ff]" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M3 11.25h10.5L9.5 7.25l1.5-1.5L18.75 13 11 20.75l-1.5-1.5 4-4H3z"
                      />
                    </svg>
                  </span>
                  <p className="text-[15px] sm:text-[16px] leading-7 text-black/70">{b}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6" />
      </div>
    </section>
  );
}
