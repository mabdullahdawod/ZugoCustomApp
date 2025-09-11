// app/components/CreatingCustomSetup.tsx
"use client";

import Image from "next/image";

const LEFT_IMG = "/image 175.svg"; // ⬅️ replace with your left image path (e.g. /lefter.svg)

export default function CreatingCustomSetup() {
  const bullets = [
    "Replaces manual setup, spreadsheets, and Excel sheets with an automated setup process and digital setup sheets.",
    "Centralize all the machine shop, setup, and tooling information on a single platform and provide easy access to it.",
    "Provide detailed tooling information, tool selection, maintenance, and inventory, including images, GRNs (part numbers), and offsets.",
    "Eliminates machine downtime and production delays. It maximizes tools life and machine productivity.",
    "It provides custom reports and analytics for each job, e.g., daily, weekly, and monthly reports.",
  ];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 pt-10 sm:pt-14 md:pt-16">
        {/* Heading */}
        <header className="text-center">
          <h2 className="font-gambetta text-[36px] sm:text-[46px] md:text-[56px] leading-tight font-extrabold text-[#0b0c10]">
            Creating <span className="text-[#2b63ff]">Custom</span> Setup Sheets
          </h2>
          <p className="mx-auto mt-5 max-w-4xl text-center text-[15px] sm:text-[16px] leading-8 text-black/70">
            To create the setup sheet to set up a machine job, select the machine, part number, operation,
            material requirements, turret, cycle time, cutting parameter, etc. These setup sheets in machine
            shops are generated automatically, the user just needs to specify the necessary information for
            each job.
          </p>
        </header>

        {/* Content */}
        <div className="mt-10 grid items-start gap-10 md:grid-cols-2 md:gap-12">
          {/* Left illustration */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <Image
              src={LEFT_IMG}
              alt="Creating custom setup sheets illustration"
              width={1200}
              height={900}
              className="h-auto w-full object-contain"
              priority={false}
            />
          </div>

          {/* Right bullets */}
          <div className="mx-auto w-full max-w-[760px]">
            <ul className="space-y-5">
              {bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#2b63ff]/10">
                    {/* blue dart/chevron bullet */}
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#2b63ff]" aria-hidden="true">
                      <path
                        fill="currentColor"
                        d="M3 11.25h10.5L9.5 7.25l1.5-1.5L18.75 13 11 20.75l-1.5-1.5 4-4H3z"
                      />
                    </svg>
                  </span>
                  <p className="text-[15px] sm:text-[16px] leading-8 text-black/70">{b}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pb-10 md:pb-14" />
      </div>
    </section>
  );
}
