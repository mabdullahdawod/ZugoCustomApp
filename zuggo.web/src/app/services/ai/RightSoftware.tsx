"use client";

import Image from "next/image";
import Link from "next/link";

export default function RightSoftware() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        {/* ===== Title ===== */}
        <h2 className="text-center font-gambetta text-[32px] font-extrabold leading-tight text-[#0b0c10] sm:text-5xl md:text-6xl">
          Choosing the{" "}
          <span className="text-[#2276FF]">Right Software Design</span>
          <br className="hidden sm:block" />
          for Your Success
        </h2>

        {/* ===== Content Row ===== */}
        <div className="mt-12 grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">
          {/* LEFT: Illustration (replace src as needed) */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="relative aspect-[4/3]">
              {/* TODO: replace with your image path if different */}
              <Image
                src="/Group-754.png"
                alt="Software design process illustration"
                fill
                className="object-contain"
                priority={false}
                sizes="(max-width: 768px) 90vw, 560px"
              />
            </div>
          </div>

          {/* RIGHT: Copy */}
          <div className="md:pl-2">
            <p className="text-[15px] leading-7 text-slate-600">
              The right software design for your business aligns with your
              operational requirements and provides a seamless user experience.
              We ensure that the software is user-friendly and efficient, and
              helps you maximize return on investment. We customize the user
              interface to align with your business standards and ensure it
              meets your business objectives.
            </p>

            <ul className="mt-6 space-y-4 text-[15px] leading-7 text-slate-700">
              <li>
                <span className="font-extrabold text-[#0b0c10]">
                  Discovery &amp; Planning:
                </span>{" "}
                We work closely with you to understand your operational goals,
                figure out what you require, and create solutions that fit your
                requirements.
              </li>
              <li>
                <span className="font-extrabold text-[#0b0c10]">
                  Design &amp; Working Model:
                </span>{" "}
                Our team crafts a basic design and working model to ensure
                seamless user experiences and operational efficiency.
              </li>
              <li>
                <span className="font-extrabold text-[#0b0c10]">
                  Development:
                </span>{" "}
                By using the latest technologies, we code the entire custom
                software applications that work more efficiently and help
                businesses grow.
              </li>
              <li>
                <span className="font-extrabold text-[#0b0c10]">
                  Ongoing Support:
                </span>{" "}
                We provide continuous support and updates to keep your
                applications running optimally.
              </li>
            </ul>

            <div className="mt-8">
              <Link
                href="/book-demo"
                className="inline-flex items-center rounded-full bg-[#2B63FF] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-105"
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
