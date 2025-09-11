// app/components/AboutCosting.tsx
"use client";

import Image from "next/image";

const BG_WAVE = "/hill.svg";     // section wave background at the top
const LEFT_IMG = "/image 181.svg"; // left illustration

export default function AboutCosting() {
  const bullets = [
    {
      n: "01",
      title: "Cost Tracking:",
      body:
        "Efficiently track, shop orders, request quotes, material, labor, and overhead costs, etc. at a single platform.",
    },
    {
      n: "02",
      title: "Cost Analysis:",
      body:
        "Provide tools to analyze costs, identify areas for improvement, and make informed decisions.",
    },
    {
      n: "03",
      title: "Integration:",
      body:
        "Easily integrates with other systems, such as ERP, inventory management, or sales software, or external tools.",
    },
    {
      n: "04",
      title: "Reporting:",
      body:
        "Features to generate reports on costs, profitability, and other key metrics, e.g., profit and loss, financials, etc.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#DCEAFF]">
      {/* top wave background */}
      <div className="pointer-events-none absolute inset-x-0 -top-6 h-40 sm:h-48 md:h-56">
        <Image src={BG_WAVE} alt="" fill className="object-cover" priority />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-12 pt-14 sm:pb-16 sm:pt-18 md:pb-20 md:pt-24">
        {/* Heading */}
        <header className="text-center">
          <h2 className="font-gambetta text-[34px] sm:text-[46px] md:text-[56px] leading-tight font-extrabold">
            <span className="text-[#2b63ff]">About</span>{" "}
            <span className="text-[#0b0c10]">Manufacturing Costing</span>
            <br />
            <span className="text-[#0b0c10]">Software</span>
          </h2>

        {/* Intro paragraph */}
          <p className="mx-auto mt-4 max-w-4xl text-center text-[15px] sm:text-[16px] leading-7 text-black/70">
            The Costing Software is designed as a customizable module within the manufacturing ERP
            system and is also available as a standalone application. These are core components of
            job costing software, especially for discrete manufacturing, since each job/order may
            differ in scope, materials, and cost estimation.
          </p>
        </header>

        {/* Content grid */}
        <div className="mt-10 grid items-start gap-10 md:grid-cols-[1.05fr_1fr] md:gap-14">
          {/* Left illustration */}
          <div className="mx-auto w-full max-w-[680px]">
            <Image
              src={LEFT_IMG}
              alt="Costing software illustration"
              width={1280}
              height={960}
              className="h-auto w-full object-contain"
              priority={false}
            />
          </div>

          {/* Right bullets */}
          <div className="space-y-4">
            {bullets.map((b) => (
              <div key={b.n} className="flex items-start gap-4">
                <span className="mt-1 inline-flex h-7 w-9 flex-none items-center justify-center rounded-md bg-[#2b63ff] text-[12px] font-bold text-white">
                  {b.n}
                </span>
                <div>
                  <p className="text-[16px] sm:text-[17px] font-extrabold text-[#0b0c10]">
                    {b.title}
                  </p>
                  <p className="mt-1 text-[15px] sm:text-[16px] leading-7 text-black/70">
                    {b.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
