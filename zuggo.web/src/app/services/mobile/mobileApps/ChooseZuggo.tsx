// app/components/ChooseZuggo.tsx
"use client";

import Image from "next/image";

export default function ChooseZuggo() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f8f8f8]">
      {/* 🔵 Full Background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/Rectangle 4493 (1).svg"
          alt="Background hill"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* ✅ Content */}
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pt-24 pb-14 sm:pt-28 sm:pb-16 md:grid-cols-2 md:gap-12 lg:pt-32 lg:pb-20">
        {/* ================= LEFT: COPY ================= */}
        <div data-aos="fade-right" className="relative z-20">
          <h2 className="font-gambetta text-[32px] font-extrabold leading-tight text-[#0b0c10] sm:text-[40px] md:text-[46px]">
            Why Choose <span className="text-[#2276FF]">Zuggo</span>?
          </h2>

          <p className="font-roboto mt-6 text-[15px] leading-7 text-slate-600">
            Zuggo is a custom application development company that provides
            solutions using .NET, React, Blazor, and other cutting-edge
            technologies. Zuggo acquires highly qualified engineers who work to
            develop your own custom application according to your preferences,
            whether for B2B, B2C, and other industries.
          </p>

          <div className="mt-6 space-y-5 font-roboto text-[15px] leading-7 text-slate-600">
            <p>
              <span className="font-gambetta font-extrabold text-[#0b0c10]">
                Expertise Across Platforms:
              </span>{" "}
              Zuggo’s engineers provide custom application development
              solutions according to client preferences and platforms.
            </p>
            <p>
              <span className="font-gambetta font-extrabold text-[#0b0c10]">
                Superior User Experience:
              </span>{" "}
              Our priority is to develop highly user-friendly custom apps with
              visually appealing and engaging application interfaces.
            </p>
            <p>
              <span className="font-gambetta font-extrabold text-[#0b0c10]">
                End-to-End Services:
              </span>{" "}
              We provide a comprehensive solution for developing your own
              application, from initial consultation to deployment, app
              maintenance, and future updates.
            </p>
          </div>
        </div>

        {/* ================= RIGHT: ILLUSTRATION ================= */}
        <div
          className="relative z-20 mx-auto w-full max-w-[560px]"
          data-aos="fade-left"
        >
          <div className="relative aspect-[5/4]">
            <Image
              src="/Group-999.png"
              alt="Why choose Zuggo illustration"
              fill
              className="object-contain drop-shadow-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
