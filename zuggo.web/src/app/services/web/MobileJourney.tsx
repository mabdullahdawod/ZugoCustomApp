// app/components/AppServices.tsx
"use client";

import Image from "next/image";

export default function AppServices() {
  return (
    <section className="relative isolate overflow-hidden" style={{ backgroundColor: "#f8f8f8" }}>

      {/* ============== SECTION: iOS APP DEVELOPMENT ============== */}
      <div
        className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-0 sm:py-10 md:grid-cols-2 md:gap-12"
        data-aos="fade-right"
      >
        {/* LEFT: copy */}
        <div>
          <h3 className="font-gambetta text-[20px] font-extrabold tracking-wide text-[#0b0c10] sm:text-[22px] md:text-[24px]">
    Tailored Software Solutions
          </h3>
          <p className="font-roboto mt-4 text-[15px] leading-7 text-slate-600">
            We develop custom software solutions tailored to your unique business requirements. Our team ensures that every feature is built to streamline workflows and simplify complex processes. From performance to scalability, everything is optimized for efficiency and long-term growth. The result is a powerful software solution that adapts to your business and drives success.
          </p>
        </div>

        {/* RIGHT: illustration */}
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="relative aspect-[5/4]">
            <Image
              src="/Group 48095753.svg"
              alt="iOS app development"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>

      {/* ============== SECTION: NATIVE iOS & ANDROID APP ============== */}
      <div
        className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-6 sm:py-10 md:grid-cols-2 md:gap-12"
        data-aos="fade-right"
      >
        {/* LEFT: illustration */}
        <div className="order-2 md:order-1 relative mx-auto w-full max-w-[520px]">
          <div className="relative aspect-[5/4]">
            <Image
              src="/Group 48095752.svg"
              alt="Native iOS & Android app"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* RIGHT: copy */}
        <div className="order-1 md:order-2 md:pl-4">
          <h3 className="font-gambetta text-[20px] font-extrabold tracking-wide text-[#0b0c10] sm:text-[22px] md:text-[24px]">
      Testing & Quality Assurance
          </h3>
          <p className="font-roboto mt-4 text-[15px] leading-7 text-slate-600">
            Through comprehensive testing, we make sure your software performs seamlessly under all conditions. Every feature is carefully reviewed to eliminate bugs, enhance security, and ensure reliability. Our testing process focuses on stability, so your software continues to deliver consistent performance. With rigorous quality checks, we guarantee a solution that is dependable for the long run.
          </p>
        </div>
      </div>

      {/* ============== SECTION: CROSS-PLATFORM MOBILE APP ============== */}
      <div
        className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-6 sm:py-10 md:grid-cols-2 md:gap-12"
        data-aos="fade-right"
      >
        {/* LEFT: copy */}
        <div>
          <h3 className="font-gambetta text-[20px] font-extrabold tracking-wide text-[#0b0c10] sm:text-[22px] md:text-[24px]">
            CROSS-PLATFORM MOBILE APP
          </h3>
          <p className="font-roboto mt-4 text-[15px] leading-7 text-slate-600">
            We develop custom cross-platform mobile applications to operate optimally on all
            mobile devices and platforms. You can develop a custom application that operates
            flawlessly on all devices including Android and iOS devices with a single code
            base and optimizes for both app stores following their policies.
          </p>
        </div>

        {/* RIGHT: illustration */}
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="relative aspect-[5/4]">
            <Image
              src="/Group 48095751.svg"
              alt="Cross-platform mobile app"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>

      {/* ============== SECTION: PROGRESSIVE WEB APPLICATION ============== */}
      <div
        className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 pb-14 pt-6 sm:py-10 md:grid-cols-2 md:gap-12"
        data-aos="fade-right"
      >
        {/* LEFT: illustration */}
        <div className="order-2 md:order-1 relative mx-auto w-full max-w-[520px]">
          <div className="relative aspect-[5/4]">
            <Image
              src="/Group 48095750.svg"
              alt="Progressive web application"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* RIGHT: copy */}
        <div className="order-1 md:order-2 md:pl-4">
          <h3 className="font-gambetta text-[20px] font-extrabold tracking-wide text-[#0b0c10] sm:text-[22px] md:text-[24px]">
            PROGRESSIVE WEB APPLICATION
          </h3>
          <p className="font-roboto mt-4 text-[15px] leading-7 text-slate-600">
            Develop your own progressive web application (PWA) that can be easily installed
            on user devices and used like a native app. We develop your own custom app with
            combined features of websites and native apps with our custom .NET frameworks
            and cutting-edge technologies.
          </p>
        </div>
      </div>
    </section>
  );
}
