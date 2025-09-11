// app/components/RightSoftware.tsx
"use client";

import Image from "next/image";
import Link from "next/link";

export default function RightSoftware() {
  // break the lead text into separate lines so each animates independently
  const leadLines = [
    "The right software design for your business aligns with your operational requirements and provides a seamless user experience.",
    "We ensure that the software is user-friendly and efficient and helps you maximize return on investment.",
    "We customize the user interface to align with your business standards and ensure it meets your business objectives.",
  ];

  // bullets (title + body) — will also be staggered
  const bullets: { title: string; body: string }[] = [
    {
      title: "Discovery & Planning:",
      body:
        "We work closely with you to understand your operational goals, figure out what you require, and create solutions that fit your requirements.",
    },
    {
      title: "Design & Working Model:",
      body:
        "Our team crafts a basic design and working model to ensure seamless user experiences and operational efficiency.",
    },
    {
      title: "Development:",
      body:
        "By using the latest technologies, we code the entire custom software applications that work more efficiently and help businesses grow.",
    },
    {
      title: "Ongoing Support:",
      body:
        "We provide continuous support and updates to keep your applications running optimally.",
    },
  ];

  // timing
  const base = 0;       // ms
  const step = 150;     // ms between items

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 pt-12 sm:pt-16 md:pt-20">
        {/* Heading */}
        <header className="text-center">
          <h2
            className="font-gambetta text-[36px] sm:text-[44px] md:text-[56px] leading-tight font-extrabold text-[#0b0c10]"
            data-aos="fade-right"
            data-aos-delay={base}
          >
            Choosing the{" "}
            <span className="text-[#2276FF]">Right Software Design</span>
            <br className="hidden md:block" /> for Your Success
          </h2>
        </header>

        {/* Content */}
        <div className="mt-10 grid items-center gap-10 md:grid-cols-2 md:gap-12">
          {/* Left illustration */}
          <div
            className="relative mx-auto w-full max-w-[640px]"
            data-aos="fade-up"
            data-aos-delay={base + step}
          >
            <Image
              src="/newoo.svg"
              alt="Choosing the right software design"
              width={1280}
              height={960}
              priority={false}
              className="h-auto w-full object-contain"
            />
          </div>

          {/* Right copy */}
          <div className="mx-auto w-full max-w-[720px]">
            {/* lead lines */}
            <div className="text-[16px] md:text-[18px] leading-8 text-black/55">
              {leadLines.map((line, i) => (
                <p
                  key={i}
                  className={i === 0 ? "" : "mt-2"}
                  data-aos="fade-right"
                  data-aos-delay={base + step * (i + 2)} // start after heading+image
                >
                  {line}
                </p>
              ))}
            </div>

            {/* bullets */}
            <ul className="mt-6 space-y-4 text-[16px] md:text-[18px] leading-8">
              {bullets.map((b, i) => (
                <li
                  key={b.title}
                  data-aos="fade-right"
                  data-aos-delay={base + step * (i + 5)} // continue the stagger
                >
                  <span className="font-semibold text-[#0b0c10]">{b.title}</span>{" "}
                  {b.body}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div
              className="mt-8"
              data-aos="fade-right"
              data-aos-delay={base + step * (bullets.length + 6)}
            >
              <Link
                href="/contact"
                className="
                  inline-flex items-center justify-center
                  rounded-full px-7 py-3
                  text-white text-[16px] md:text-[18px] font-semibold
                  shadow-[0_12px_30px_rgba(34,118,255,0.35)]
                  bg-gradient-to-b from-[#3C8BFF] to-[#1E62FF]
                  hover:shadow-[0_14px_34px_rgba(34,118,255,0.45)]
                  active:translate-y-[1px]
                  transition
                "
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>

        <div className="pb-10 md:pb-16" />
      </div>
    </section>
  );
}
