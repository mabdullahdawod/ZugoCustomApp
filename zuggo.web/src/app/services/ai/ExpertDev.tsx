// app/components/ExpertDev.tsx
// “Our Developer Expertise”
// - Two layered backgrounds (cover + wave from 60px top, same as AiApps)
// - Left intro heading
// - Right: 6 sticky cards. Card #1 pins at the top; cards 2–6 scroll
//   up and overlap it (higher z-index), then the section releases to the next one.

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ExpItem = {
  n: string;
  title: string;
  desc: string;
};

const ITEMS: ExpItem[] = [
  {
    n: "01",
    title: "Web Development – React, Angular, Vue.js",
    desc:
      "We build dynamic, scalable, and responsive websites using modern frameworks. Our solutions deliver seamless performance and user-friendly experiences for startups and enterprises.",
  },
  {
    n: "02",
    title: "Mobile Apps – iOS, Android",
    desc:
      "Cross-platform and native mobile apps with sleek UI and robust functionality. From concept to launch, we ship high-performing apps users love.",
  },
  {
    n: "03",
    title: "AI & Machine Learning – Chatbots",
    desc:
      "Unlock smarter insights and automation with AI. We build intelligent chatbots, predictive models, and computer-vision systems that accelerate growth.",
  },
  {
    n: "04",
    title: "Backend Development – Node.js, .NET",
    desc:
      "Secure, scalable backends with robust APIs and services for smooth operations. We enable reliability, performance, and flexibility as you scale.",
  },
  {
    n: "05",
    title: "Cloud & DevOps – Azure, AWS",
    desc:
      "Automated CI/CD pipelines, infrastructure as code, monitoring, and cost optimization to run your workloads efficiently in the cloud.",
  },
  {
    n: "06",
    title: "UI/UX & Product Design",
    desc:
      "Human-centric design systems and prototypes that improve usability, accessibility, and conversion—across web and mobile.",
  },
];

export default function ExpertDev() {
  const firstCardRef = useRef<HTMLLIElement>(null);
  const [spacerHeight, setSpacerHeight] = useState(0);

  useEffect(() => {
    function calcHeight() {
      const el = firstCardRef.current;
      if (!el) return;
      const styles = window.getComputedStyle(el);
      const margin = parseFloat(styles.marginBottom || "0");
      const total = el.getBoundingClientRect().height + margin;
      setSpacerHeight(total * ITEMS.length);
    }

    calcHeight();
    window.addEventListener("resize", calcHeight);
    return () => window.removeEventListener("resize", calcHeight);
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-white">
      {/* Background 1: full cover */}
      <Image
        src="/Rectangle 4485 (1).png"
        alt=""
        fill
        priority
        className="pointer-events-none -z-20 object-cover object-top"
      />

      {/* Background 2: fill section from 60px downwards */}
      <div className="pointer-events-none absolute inset-x-0 top-[60px] bottom-0 -z-10">
        <Image src="/Rectangle 4455 (2).png" alt="" fill className="object-cover" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[minmax(260px,360px)_1fr] lg:gap-14">
          {/* LEFT: Heading */}
          <div className="text-left">
            <h2 className="font-gambetta text-[28px] font-extrabold leading-tight text-[#0b0c10] sm:text-[34px]">
              Our Developer
              <br />
              <span className="text-[#2276FF]">Expertise</span>
            </h2>
          </div>

          {/* RIGHT: Sticky cards */}
          <div className="relative">
            {/* The extra spacer at the end ensures the last sticky card can fully overlap
               the first before the section releases to the next section.
               Tweak the multiplier if your card height changes. */}
            <ul className="space-y-6">
              {ITEMS.map((it, idx) => (
                <li
                  key={it.n}
                  className="sticky top-24"
                  style={{ zIndex: 10 + idx }}
                  ref={idx === 0 ? firstCardRef : undefined}
                >
                  <article className="rounded-2xl bg-white/85 p-5 shadow-sm ring-1 ring-black/5 backdrop-blur">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-8 min-w-[2rem] items-center justify-center rounded-md bg-[#2B63FF] px-2 text-[12px] font-bold text-white">
                        {it.n}
                      </span>
                      <h3 className="font-gambetta text-[18px] font-extrabold leading-6 text-[#0b0c10] sm:text-[19px]">
                        {it.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-[13.5px] leading-6 text-[#0b0c10]/70 sm:text-[14px] sm:leading-7">
                      {it.desc}
                    </p>
                  </article>
                </li>
              ))}
            </ul>

            {/* Spacer lets the last card finish overlapping the first before leaving the viewport */}
            <div aria-hidden="true" style={{ height: spacerHeight }} />
          </div>
        </div>
      </div>
    </section>
  );
}
