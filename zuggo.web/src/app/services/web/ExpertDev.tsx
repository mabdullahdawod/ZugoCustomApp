// app/components/ExpertDev.tsx
"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";

type ExpItem = { n: string; title: string; desc: string };

const ITEMS: ExpItem[] = [
  { n: "01", title: "Discovery & Planning", desc: "We work closely with you and your designated champion to understand your operational goals, figure out what you require, and create solutions that fit your requirements. Our team collaborates with your champion to ensure that the development process aligns with your vision and objectives." },
  { n: "02", title: "Complimentary 60-Day Trial", desc: "When you decide to build your app, we provide you a two months free trial to develop your own software. During these free trials, we follow our development process and start working with you to develop the software application. You don’t have to pay anything for initial two months." },
  { n: "03", title: "Design & Working Model", desc: "Our design team creates a UI/UX design and working model within a week to ensure the interface and features match your requirements. This design provides a clear visualization of the software’s layout, features, and user experience, helping you validate the concept before development begins." },
  { n: "04", title: "Development", desc: "Once the software design is approved, our App Coordinator assigns the required team of engineers and developers. Your Champion ensures the development stays on track with your requirements and delivers a solution that meets your business needs." },
  { n: "05", title: "Deployment", desc: "At this stage, the software is deployed and made available for users. The process involves executing and releasing the code to ensure smooth accessibility. After deployment, our Champion regularly reviews the application on a daily, weekly, or monthly basis, making this a continuous process to keep the app optimized and reliable." },
  { n: "06", title: "On Going Maintenance", desc: "After the deployment, the application is maintained and updated according to user feedback. We have a strong testing and validation process to make sure that the deployed and updated version of the application does not break. In addition to it, we provide complete support and maintenance to keep your software running smoothly." },
];

export default function ExpertDev() {
  const firstCardRef = useRef<HTMLLIElement>(null);
  const [spacerHeight, setSpacerHeight] = useState(0);

  // Keep sticky stack smooth and ensure the section's height is sufficient
  useLayoutEffect(() => {
    const measure = () => {
      const el = firstCardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const verticalGap = 20; // gap between cards (matches space-y-5)
      const perCard = rect.height + verticalGap;

      // Allow the last card to fully slide over the first before the section ends
      const extra = perCard * (ITEMS.length - 1);
      setSpacerHeight(extra + 48); // tiny buffer so the last card fully settles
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
  <section className="relative isolate bg-[#F7F7F7]">
      {/* Single BG: poki.svg (covers entire section) */}
      <Image
        src="/poki.svg"
        alt=""
        fill
        priority
        className="pointer-events-none -z-10 object-cover object-top"
      />

      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[minmax(250px,360px)_1fr] lg:gap-14 pt-40">
          {/* LEFT: heading like the mock */}
          <div className="md:pt-3">
            <h2 className="font-gambetta text-[30px] font-extrabold leading-tight text-[#0B0C10] sm:text-[36px]">
              Our Custom Software Development
              <br />
              <span className="text-[#2276FF]">Process</span>
            </h2>
          </div>

          {/* RIGHT: sticky stack of cards */}
          <div className="relative">
            <ul className="space-y-5">
              {ITEMS.map((it, idx) => {
                const isEven = idx % 2 === 1; // 2nd, 4th, ...
                const bg = isEven ? "bg-[#EFEFEF]" : "bg-white"; // alternate like in the screenshot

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
  );
}
