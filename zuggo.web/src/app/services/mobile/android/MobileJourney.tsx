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
            IOS APP DEVELOPMENT
          </h3>
          <p className="font-roboto mt-4 text-[15px] leading-7 text-slate-600">
            Zuggo iOS app development services offer iOS devices friendly rich applications
            for different iOS devices. We also optimize them for the app store by meeting
            Apple’s strict guidelines for app approval. Our team ensures that the app not
            only operates user-friendly but also performs flawlessly on all iOS devices.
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
            NATIVE IOS & ANDROID APP
          </h3>
          <p className="font-roboto mt-4 text-[15px] leading-7 text-slate-600">
            Zuggo’s Native iOS & Android application development provides the best custom
            application optimized for both Android and iOS platforms. Our approach to custom
            native app development ensures maximum performance, security, and user
            experience for both platform audiences.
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
