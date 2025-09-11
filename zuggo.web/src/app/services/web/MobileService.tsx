// app/components/AiApps.tsx
"use client";

import Image from "next/image";

export default function AiApps() {
  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-white">
      {/* Background */}
      <Image
        src="/poki.svg"
        alt="Background"
        fill
        priority
        className="object-cover object-top"
      />

      {/* ============== TOP TITLE ============== */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-10 sm:pt-14 md:pt-36">
        <h1 className="font-gambetta text-center text-[32px] font-extrabold leading-tight text-[#0b0c10] sm:text-[40px] md:text-[46px]">
          Mobile Application Development
          <br />
          <span className="mt-1 inline-block text-[#2276FF]">Services</span>
        </h1>
      </div>

      {/* ============== ANDROID APP DEVELOPMENT ============== */}
      <div
        className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-10 sm:py-14 md:grid-cols-2 md:gap-12 md:py-16"
        data-aos="fade-right" style={{paddingBottom:0}}>
        {/* LEFT: illustration */}
        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="relative aspect-[5/4]">
            <Image
              src="/image 84.svg"
              alt="Android app development"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* RIGHT: copy */}
        <div className="md:pl-2">
          <h2 className="font-gambetta text-[20px] font-extrabold tracking-wide text-[#0b0c10] sm:text-[22px] md:text-[24px]">
         UI/UX Design Excellence
          </h2>
          <p className="font-roboto mt-4 text-[15px] leading-7 text-slate-600">
          We design clean, intuitive, and visually appealing interfaces that create a strong first impression. Our approach ensures every element is easy to use, visually balanced, and aligned with your brand identity. We focus on usability and aesthetics to provide smooth navigation and engaging experiences. The result is a seamless user journey that enhances satisfaction and encourages long-term engagement.
          </p>
        </div>
      </div>
    </section>
  );
}
