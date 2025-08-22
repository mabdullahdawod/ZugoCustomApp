"use client";

import Image from "next/image";
import { useState } from "react";

const faqs = [
  {
    question: "How do I develop mobile apps?",
    answer:
      "Begin by defining your app idea, then choose the right technology stack and development approach. Our experts guide you through the entire process from planning to deployment.",
  },
  {
    question: "What is mobile application development?",
    answer:
      "Mobile application development is the process of creating software applications that run on mobile devices using technologies like .NET, React and more.",
  },
  {
    question: "What is mobile web application development?",
    answer:
      "It involves building web applications that behave like native mobile apps, providing cross-platform compatibility and easier distribution.",
  },
  {
    question: "What does a mobile app development company do?",
    answer:
      "A mobile app development company designs, builds and maintains custom mobile applications tailored to clients' needs.",
  },
  {
    question: "How much does it cost to develop a mobile application?",
    answer:
      "The cost varies based on complexity, features and platforms. We provide tailored quotes after understanding your project requirements.",
  },
];

export default function MobileFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-14 sm:py-16 md:grid-cols-2 md:gap-12 lg:py-20">
        {/* LEFT: illustration */}
        <div className="relative mx-auto w-full max-w-[560px]" data-aos="fade-left">
          <div className="relative aspect-[5/4]">
            {/* Replace src with actual image path */}
            <Image
              src="/image 91.png"
              alt="FAQ illustration"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* RIGHT: FAQ list */}
        <div data-aos="fade-right">
          <h2 className="font-gambetta text-[32px] font-extrabold leading-tight text-[#0b0c10] sm:text-[40px] md:text-[46px]">
            <span className="text-[#2276FF]">Frequently</span> Asked Questions
          </h2>

          <div className="mt-8 space-y-4">
            {faqs.map((item, idx) => (
              <div key={idx} className="rounded-md border border-slate-200">
                <button
                  className="font-gambetta flex w-full items-center justify-between px-4 py-3 text-left text-[15px] font-medium text-[#0b0c10]"
                  onClick={() => toggle(idx)}
                >
                  <span className="flex items-center gap-4">
                    <span className="font-gambetta text-[#2276FF] font-bold">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {item.question}
                  </span>
                  <svg
                    className="h-5 w-5 text-[#0b0c10]"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    {openIndex === idx ? (
                      <path strokeLinecap="round" d="M5 10h10" />
                    ) : (
                      <path strokeLinecap="round" d="M10 5v10m5-5H5" />
                    )}
                  </svg>
                </button>
                {openIndex === idx && (
                  <div className="font-roboto px-12 pb-4 text-[15px] leading-7 text-slate-600">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

