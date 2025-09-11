"use client";

import Image from "next/image";
import { useState } from "react";

const faqs = [
  {
    question: "How do I develop Android apps?",
    answer:
      "Begin by defining your app idea, then choose the right technology stack and development approach. Our experts guide you through the entire process from planning to deployment.",
  },
  {
    question: "What is Android application development?",
    answer:
      "Android application development is the process of creating software applications that run on Android devices using technologies like .NET, React and more.",
  },
  {
    question: "What is Android web application development?",
    answer:
      "It involves building web applications that behave like native Android apps, providing cross-platform compatibility and easier distribution.",
  },
  {
    question: "What does an Android app development company do?",
    answer:
      "An Android app development company designs, builds and maintains custom Android applications tailored to clients' needs.",
  },
  {
    question: "How much does it cost to develop an Android application?",
    answer:
      "The cost varies based on complexity, features and platforms. We provide tailored quotes after understanding your project requirements.",
  },
];

export default function AndroidFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // tiny delay when opening (not closing) + smooth height animation
  const toggle = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
      return;
    }
    // 150ms open delay
    setTimeout(() => setOpenIndex(index), 150);
  };

  return (
    <section className="bg-white">
      {/* ALIGN TO START so the left image doesn't jump when right column grows */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 md:grid-cols-2 items-start gap-10 px-6 py-14 sm:py-16 md:gap-12 lg:py-20">
        {/* LEFT: illustration (sticky on md+ so it stays put while FAQ opens) */}
        <div className="relative mx-auto w-full max-w-[560px] self-start md:sticky md:top-8">
          <div className="relative aspect-[5/4]">
            <Image
              src="/image 135.png"
              alt="FAQ illustration"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* RIGHT: FAQ list */}
        <div className="self-start">
          <h2 className="font-gambetta text-[32px] font-extrabold leading-tight text-[#0b0c10] sm:text-[40px] md:text-[46px]">
            <span className="text-[#2276FF]">Frequently</span> Asked Questions
          </h2>

          <div className="mt-8 border border-slate-200 rounded-md overflow-hidden">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx}>
                  {/* Question row */}
                  <button
                    className="font-gambetta flex w-full items-center justify-between px-4 py-3 text-left text-[15px] font-medium text-[#0b0c10] bg-gray-100"
                    onClick={() => toggle(idx)}
                  >
                    <span className="flex items-center gap-4">
                      <span className="font-gambetta text-[#2276FF] font-bold">
                        {String(idx + 1).padStart(2, "0")}.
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
                      {isOpen ? (
                        <path strokeLinecap="round" d="M5 10h10" />
                      ) : (
                        <path strokeLinecap="round" d="M10 5v10m5-5H5" />
                      )}
                    </svg>
                  </button>

                  {/* Answer with smooth height transition */}
                  <div
                    className={[
                      "bg-gray-50 font-roboto px-12 text-[15px] leading-7 text-slate-600 overflow-hidden transition-[max-height,opacity] duration-300 ease-out",
                      isOpen ? "max-h-96 opacity-100 pb-4" : "max-h-0 opacity-0 pb-0",
                    ].join(" ")}
                  >
                    {item.answer}
                  </div>

                  {/* Divider line */}
                  {idx < faqs.length - 1 && <div className="border-b border-white" />}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
