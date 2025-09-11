// app/components/HrSolutions.tsx
"use client";

import Image from "next/image";

export default function ModernSolution() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 pt-10 sm:pt-14 md:pt-16">
        {/* Heading */}
        <header className="text-center">
          <h2 className="font-gambetta text-[34px] sm:text-[44px] md:text-[56px] leading-tight font-extrabold">
       Tool Crib     <span className="text-[#2b63ff]">Development & Camco</span>{" "}
            Manufactring <span className="text-[#2b63ff]">Case Study</span>
          </h2>
        </header>

        {/* Cards */}
        <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-2">
          {/* SaaS Solution */}
          <article className="rounded-[22px] bg-[#DCEAFF] p-8 shadow-[0_18px_36px_rgba(2,6,23,0.08)] ring-1 ring-black/10 sm:p-10">
            {/* Icon — background matches the card (no separate tile) */}
            <div className="mx-auto mb-6 grid h-40 w-40 place-items-center">
              <Image
                src="/image160.svg"
                alt="SaaS icon"
                width={160}
                height={160}
                className="h-36 w-36 object-contain bg-[#DCEAFF]"
                priority={false}
              />
            </div>

            <h3 className="text-center font-gambetta text-[28px] sm:text-[32px] font-extrabold text-[#2b63ff]">
              SaaS Solution
            </h3>

            <p className="mx-auto mt-4 max-w-[520px] text-center text-[15px] leading-7 text-black/80">
              HR Software is a SaaS Application that can be used to sell to other companies who want to
              manage their Human Resources effectively. This app provides automatic updates, scalable
              performance, and remote accessibility to keep your operations running smoothly from anywhere.
            </p>
          </article>

          {/* Cloud Installation */}
          <article className="rounded-[22px] bg-[#DCEAFF] p-8 shadow-[0_18px_36px_rgba(2,6,23,0.08)] ring-1 ring-black/10 sm:p-10">
            {/* Icon — background matches the card (no separate tile) */}
            <div className="mx-auto mb-6 grid h-40 w-40 place-items-center">
              <Image
                src="/image%20161.svg"  // encoded space so the file loads
                alt="Cloud installation icon"
                width={160}
                height={160}
                className="h-36 w-36 object-contain bg-[#DCEAFF]"
                priority={false}
              />
            </div>

            <h3 className="text-center font-gambetta text-[28px] sm:text-[32px] font-extrabold text-[#2b63ff]">
              Cloud Installation
            </h3>

            <p className="mx-auto mt-4 max-w-[520px] text-center text-[15px] leading-7 text-black/80">
              This application runs on secure cloud services, allowing HR teams to access it directly
              through their web browsers with an internet connection. It ensures reliable performance,
              automatic updates, and data security, while providing the flexibility to manage human
              resources from anywhere, anytime.
            </p>
          </article>
        </div>

        <div className="pb-10 md:pb-14" />
      </div>
    </section>
  );
}
