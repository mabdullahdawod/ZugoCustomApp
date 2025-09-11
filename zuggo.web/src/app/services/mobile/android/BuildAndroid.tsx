"use client";

import Image from "next/image";
import Link from "next/link";

export default function BuildAndroid() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20 md:py-24">
        {/* ================= TOP HEADING ================= */}
        <header className="mb-10 sm:mb-14 text-center">
          <h1 className="font-gambetta font-extrabold leading-tight text-[#0b0c10] 
                         text-[30px] sm:text-[40px] md:text-[52px]">
            Building Smarter{" "}
            <span className="text-[#2276FF]">Android Apps</span>
            <br />
            <span className="inline-block">with Our Process</span>
          </h1>
        </header>

        {/* ================= CONTENT GRID ================= */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">
          {/* LEFT: Layered artwork (BG + FG) */}
          <div className="relative mx-auto w-full max-w-[650px]">
            <div className="relative aspect-[4/3] flex items-center justify-center">
              {/* BACKGROUND glow */}
              <Image
                src="/Component 84.png"
                alt="Background glow"
                fill
                priority
                className="pointer-events-none select-none object-contain"
                sizes="(max-width: 768px) 100vw, 650px"
              />

              {/* FOREGROUND illustration */}
              <Image
                src="/Group 48095765.png"
                alt="Android app development illustration"
                width={740}     // larger for impact
                height={500}
                className="relative z-10 object-contain drop-shadow-[0_18px_38px_rgba(2,6,23,0.18)]"
              />
            </div>
          </div>

          {/* RIGHT: Copy */}
          <div className="md:pl-2">
            <p className="font-roboto mt-2 max-w-xl text-[15px] leading-7 text-black/70 sm:text-[16px] sm:leading-7">
              At Zuggo, we build powerful Android apps using .NET and cutting-edge
              technologies to deliver seamless performance and superior user
              experiences. With cloud, AI, and machine learning, we unlock advanced
              capabilities like real-time data, predictive insights, and personalized
              features. From intuitive UI/UX designs and working prototypes to secure,
              scalable custom coding, our process ensures your app stands out on every
              Android device.
            </p>

            <div className="mt-6">
              <Link
                href="/book-demo"
                className="font-roboto inline-flex items-center rounded-full bg-[#2B63FF] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
