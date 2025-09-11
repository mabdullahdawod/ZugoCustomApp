// app/components/IntegrationToolCrib.tsx
"use client";

import Image from "next/image";

const LEFT_IMG = "/Group 48095819.svg"; // ⬅️ replace with your file (e.g. /gears-sync.svg)

export default function IntegrationToolCrib() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 pt-10 sm:pt-14 md:pt-16">
        {/* Heading */}
        <header className="text-center">
          <h2 className="font-gambetta text-[32px] sm:text-[42px] md:text-[56px] leading-tight font-extrabold text-[#0b0c10]">
            Integration with{" "}
            <span className="text-[#2b63ff]">Tool Crib App</span>{" "}
            <span className="text-black/30 text-[70%] align-baseline">(Optional)</span>
          </h2>
        </header>

        {/* Content */}
        <div className="mt-10 grid items-center gap-10 md:grid-cols-2 md:gap-12">
          {/* Left illustration */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <Image
              src={LEFT_IMG}
              alt="Gears integration illustration"
              width={1200}
              height={800}
              className="h-auto w-full object-contain"
              priority={false}
            />

            {/* small accent bubble (optional) */}
            <div className="pointer-events-none absolute -bottom-2 right-10 hidden h-14 w-14 items-center justify-center rounded-full bg-[#DCEAFF] sm:flex ring-1 ring-black/5">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-[#2b63ff]">
                <path
                  fill="currentColor"
                  d="M4 17c2.5 0 2.5-2 5-2s2.5 2 5 2s2.5-2 5-2v3c0 2-1.5 4-4 4H8c-2.5 0-4-2-4-4zm0-8c2.5 0 2.5-2 5-2s2.5 2 5 2s2.5-2 5-2v3c0 2-1.5 4-4 4H8c-2.5 0-4-2-4-4z"
                />
              </svg>
            </div>
          </div>

          {/* Right text */}
          <div className="mx-auto w-full max-w-[760px]">
            <p className="text-[15px] sm:text-[16px] leading-8 text-black/70">
              The setup sheet app is integrated with a Tool Crib Application (tools inventory and
              tooling information management app) for automatic synchronization of tooling
              information. This Tool Crib integration with the setup app is for automatic
              synchronization of tooling data (e.g., tool selection, maintenance, cutting tools like
              end mills, drill bits, face mills, reamers, thread mills, and specialized tools) to
              ensure only tools available on a specific machine are selectable for setup sheets
              associated with that machine profile.
            </p>
          </div>
        </div>

        <div className="pb-10 md:pb-14" />
      </div>
    </section>
  );
}
