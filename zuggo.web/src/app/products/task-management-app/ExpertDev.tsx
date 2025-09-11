// app/components/ExpertDev.tsx
"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";

type ExpItem = { n: string; title: string; desc: string };

const ITEMS: ExpItem[] = [
  {
    n: "01",
    title: "Web Development – React, Angular, Vue.js",
    desc: "We build dynamic, scalable, and responsive websites using the latest frameworks. Our solutions are tailored to deliver seamless performance and user-friendly experiences. From startups to enterprises, we craft web platforms that drive results.",
  },
  {
    n: "02",
    title: "Mobile Apps – iOS, Android",
    desc: "We create cross-platform and native mobile applications with sleek UI and robust functionality. Our apps are designed to enhance user engagement and deliver smooth experiences. From concept to launch, we ensure high-performing apps users love.",
  },
  {
    n: "03",
    title: "AI & Machine Learning – Chatbots",
    desc: "Harness the power of AI to unlock smarter insights and automate processes. We specialize in building intelligent solutions like chatbots, predictive models, and computer vision. Our AI-driven applications help businesses innovate and grow faster.",
  },
  {
    n: "04",
    title: "Backend Development – Node.js, .NET",
    desc: "We design secure and scalable backends that serve as the foundation of your applications. Our team builds robust APIs and server-side systems for smooth operations. With reliable performance and flexibility, we empower your digital products to scale.",
  },
  {
    n: "05",
    title: "Cloud & DevOps – Azure, AWS",
    desc: "Automated CI/CD pipelines, IaC, observability, and cost-optimized cloud architectures for fast, reliable delivery.",
  },
  {
    n: "06",
    title: "UI/UX & Product Design",
    desc: "Human-centric design with modern visuals, accessible components, and polished micro-interactions.",
  },
];

export default function ExpertDev() {
  const firstCardRef = useRef<HTMLLIElement>(null);
  const [spacerHeight, setSpacerHeight] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const el = firstCardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const verticalGap = 20;
      const perCard = rect.height + verticalGap;

      const extra = perCard * (ITEMS.length - 1);
      setSpacerHeight(extra + 48);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (firstCardRef.current) ro.observe(firstCardRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <>
      {/* ✅ Heading OUTSIDE the section */}
      <div className="text-center max-w-4xl mx-auto px-6 pt-16">
        <h2 className="font-gambetta text-[28px] sm:text-[34px] font-extrabold text-[#0B0C10] leading-snug">
          Comprehensive Overview of{" "}
          <span className="text-[#2276FF]">Task App</span>{" "}
          <span className="text-[#2276FF]">
            Features
          </span>
        </h2>
        <p className="mt-4 text-[15px] sm:text-[16px] text-[#0B0C10]/70 leading-7">
          The Task Management App features one-time tasks and recurring task
          management, project management for creating and tracking projects, and
          reporting for task analysis and history. It also includes
          functionalities for task allocation, tracking, and completion and
          offers customization and scalability to meet organizational needs.
        </p>
      </div>

      {/* ✅ Sticky card section */}
      <section className="relative isolate bg-[#fff] mt-12">
        <Image
          src="/sticky notes.svg"
          alt=""
          fill
          priority
          className="pointer-events-none -z-10 object-cover object-top"
        />

        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[minmax(250px,360px)_1fr] lg:gap-14">
            {/* LEFT: Small heading inside section */}
            <div className="md:pt-3">
              <h2 className="font-gambetta text-[30px] font-extrabold leading-tight text-[#0B0C10] sm:text-[36px]">
                Our Developer
                <br />
                <span className="text-[#2276FF]">
                  Expertise
                </span>
              </h2>
            </div>

            {/* RIGHT: sticky stack */}
            <div className="relative">
              <ul className="space-y-5">
                {ITEMS.map((it, idx) => {
                  const isEven = idx % 2 === 1;
                  const bg = isEven ? "bg-[#EFEFEF]" : "bg-white";

                  return (
                    <li
                      key={it.n}
                      className="sticky top-24"
                      style={{ zIndex: 10 + idx }}
                      ref={idx === 0 ? firstCardRef : undefined}
                    >
                      <article
                        className={[
                          "rounded-2xl p-5 sm:p-6 ring-1 ring-black/5 shadow-sm backdrop-blur",
                          bg,
                        ].join(" ")}
                      >
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-8 min-w-[2rem] items-center justify-center rounded-md bg-[#2B63FF] px-2 text-[12px] font-bold text-white">
                            {it.n}
                          </span>
                          <h3 className="font-gambetta text-[18px] sm:text-[19px] font-extrabold leading-6 text-[#0B0C10]">
                            {it.title}
                          </h3>
                        </div>

                        <p className="mt-3 max-w-3xl text-[13.5px] leading-6 text-[#0B0C10]/70 sm:text-[14px] sm:leading-7">
                          {it.desc}
                        </p>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
