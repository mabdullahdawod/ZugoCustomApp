"use client";

import Image from "next/image";
import Link from "next/link";

export default function BuildAndroid() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-14 sm:py-20 md:grid-cols-2 md:gap-12 md:py-24">
        {/* ================= LEFT: Layered artwork (BG + FG) ================= */}
        <div className="relative mx-auto w-full max-w-[560px]">
          {/* keep a predictable box for responsive scaling */}
          <div className="relative aspect-[4/3]">
            {/* BACKGROUND image (soft glow / shapes) */}
            {/* TODO: replace src with your background image path */}
            <Image
              src="/Component 84.png"
              alt=""
              fill
              priority
              className="pointer-events-none select-none object-contain"
              sizes="(max-width: 768px) 90vw, 560px"
            />

            {/* FOREGROUND illustration (phone + android + tiles) */}
            {/* TODO: replace src with your foreground image path */}
            <Image
              src="/Group 48095765.png"
              alt="Android app development illustration"
              fill
              className="z-10 object-contain drop-shadow-[0_18px_38px_rgba(2,6,23,0.18)]"
              sizes="(max-width: 768px) 90vw, 560px"
            />
          </div>
        </div>

        {/* ================= RIGHT: Copy ================= */}
        <div className="md:pl-2">
          <h1 className="font-gambetta text-3xl font-extrabold leading-tight text-[#0b0c10] sm:text-4xl md:text-[42px]">
            Building Smarter{" "}
            <span className="text-[#2276FF]">Android Apps</span>
            <br className="hidden sm:block" /> with Our Process
          </h1>

          <p className="font-roboto mt-5 max-w-xl text-[15px] leading-7 text-black/70">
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
    </section>
  );
}
