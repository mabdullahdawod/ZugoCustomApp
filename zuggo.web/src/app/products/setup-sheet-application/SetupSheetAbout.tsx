// app/components/SetupSheetAbout.tsx
"use client";

import Image from "next/image";

export default function SetupSheetAbout() {
  const bullets = [
    "Replaces manual setup, spreadsheets, and Excel sheets with an automated setup process and digital setup sheets.",
    "Centralize all the machine shop, setup, and tooling information on a single platform and provide easy access to it.",
    "Provide detailed tooling information, tool selection, maintenance, and inventory, including images, GRNs (part numbers), and offsets.",
    "Eliminates machine downtime and production delays. It maximizes tools life and machine productivity.",
    "It provides custom reports and analytics for each job, e.g., daily, weekly, and monthly reports.",
  ];

  return (
    <section className="relative overflow-hidden bg-[#fff]">
      {/* top wave background */}
      <div className="pointer-events-none absolute inset-x-0 -top-12 h-40 sm:h-44 md:h-52">
        <Image
          src="/Rectangle 4455 (1).png"
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-10 sm:py-14 md:py-16">
        {/* Heading */}
        <header className="mb-6 text-center md:text-left">
          <h2 className="font-gambetta text-[32px] sm:text-[40px] md:text-[52px] leading-tight font-extrabold text-[#0b0c10]">
            <span className="text-[#2b63ff]">About</span> the Setup Sheet Application
          </h2>
        </header>

        {/* Content */}
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
          {/* Left illustration */}
          <div className="relative order-2 mx-auto w-full max-w-[640px] md:order-1">
            <Image
              src="/image 171.svg"
              alt="Setup tools illustration"
              width={1280}
              height={960}
              className="h-auto w-full object-contain"
              priority={false}
            />
          </div>

          {/* Right text */}
          <div className="order-1 md:order-2">
            <p className="text-[15px] sm:text-[16px] leading-7 text-black/70">
              The Setup Sheet Application is a custom web app designed to speed up the CNC machine
              setup process. The application is customized for manufacturing machine shops to set up
              various CNC machines, including lathes, milling machines, drills, etc.
            </p>

            <ul className="mt-5 space-y-4">
              {bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[#2b63ff]/10">
                    {/* small blue chevron/plane bullet */}
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5 text-[#2b63ff]"
                      aria-hidden="true"
                    >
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
