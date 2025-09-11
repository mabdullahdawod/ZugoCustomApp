// app/components/AiApps.tsx
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Card = {
  img: string;
  title: string;
  desc: string;
};

const CARDS: Card[] = [
  { img: "/image 121.png", title: "AI Integrations", desc: "We integrate AI into business operations to improve efficiency, automate processes, and unlock valuable data insights." },
  { img: "/image 122.png", title: "AI Agents", desc: "Our AI agents serve as smart virtual assistants, handling tasks like scheduling and data analysis to enhance productivity and simplify workflows." },
  { img: "/image 123.png", title: "AI Product Development", desc: "We provide end-to-end AI product development, from design to deployment, tailored to your business needs." },
  { img: "/image 124.png", title: "AI as a Service", desc: "We deliver AI through flexible, scalable models that provide easy, cost-effective access to powerful AI capabilities." },
];

export default function AiApps() {
  const containerRef = useRef<HTMLDivElement>(null); // <-- scroll container
  const unitRef = useRef<number>(0);                 // card width + gap
  const idxRef = useRef<number>(0);                  // current index
  const [active, setActive] = useState(0);           // leftmost (scaled) card
  const [paused, setPaused] = useState(false);

  // Measure one "step": card width + horizontal gap (gap-4 = 16px)
  const measureUnit = () => {
    const el = containerRef.current;
    if (!el) return 0;
    const first = el.querySelector<HTMLElement>("[data-card-index='0']");
    const w = first?.getBoundingClientRect().width ?? 300;
    return w + 16; // gap-4
  };

  // Keep unit up to date on resize
  useEffect(() => {
    const recalc = () => (unitRef.current = measureUnit());
    recalc();
    window.addEventListener("resize", recalc);
    return () => window.removeEventListener("resize", recalc);
  }, []);

  // Sync active index when user scrolls manually
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onScroll = () => {
      const u = unitRef.current || measureUnit();
      if (!u) return;
      const i = Math.round(el.scrollLeft / u);
      const clamped = Math.max(0, Math.min(CARDS.length - 1, i));
      idxRef.current = clamped;
      setActive(clamped);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-advance every ~2s
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const tick = () => {
      if (paused) return;
      const u = unitRef.current || measureUnit();
      if (!u) return;

      const next = (idxRef.current + 1) % CARDS.length;
      idxRef.current = next;
      setActive(next);
      el.scrollTo({ left: next * u, behavior: "smooth" });
    };

    const start = setTimeout(tick, 2000);
    const interval = setInterval(tick, 2000);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [paused]);

  return (
    <section className="relative isolate overflow-hidden bg-white">
      {/* Single background: poki.svg */}
      <Image
        src="/poki.svg"
        alt=""
        fill
        priority
        className="pointer-events-none -z-10 object-cover object-top"
      />

      <div
        className="mx-auto max-w-7xl px-6 pt-16 pb-14 sm:pt-20 sm:pb-20"
        style={{ paddingTop: 169 }}
      >
        {/* Heading */}
        <h2 className="text-center font-gambetta text-[32px] font-extrabold leading-tight text-[#0b0c10] sm:text-5xl md:text-6xl">
          AI Application Development
          <br />
          <span className="text-[#2276FF]">Services</span>
        </h2>

        {/* Description */}
        <p className="font-roboto mx-auto mt-6 max-w-4xl text-center text-[15px] leading-7 text-slate-700">
          Zuggo offers custom AI development services, including SaaS applications,
          AI integration, chatbots, agents, and business automation. With a
          customer-centric approach and tools like our “EMMA” platform, clients can
          easily organize features, track progress, and stay in control of development.
        </p>

        {/* Cards */}
        <div className="mt-10">
          {/* Mobile: auto-advancing horizontal list */}
          <div
            ref={containerRef}                                   // <-- put ref on SCROLLER
            className="-mx-6 overflow-x-auto pb-3 md:hidden"     // <-- make it scrollable
            style={{ WebkitOverflowScrolling: "touch" }}          // smooth on iOS
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
          >
            <div className="flex gap-4 px-6">
              {CARDS.map((c, i) => {
                const isActive = i === active;
                return (
                  <article
                    key={c.title}
                    data-card-index={i}
                    className={[
                      "w-[82%] shrink-0 rounded-[22px] bg-[#DDE8FF] p-4 shadow-sm ring-1 ring-[#BFD4FF] transition-all duration-300",
                      isActive
                        ? "scale-[1.06] ring-2 ring-[#2B63FF]/40 shadow-lg"
                        : "scale-100 opacity-90",
                    ].join(" ")}
                    style={{ transformOrigin: "left center" }}
                  >
                    <div className="relative h-40 w-full overflow-hidden rounded-2xl">
                      <Image src={c.img} alt={c.title} fill className="object-cover" />
                    </div>
                    <h3 className="mt-4 font-gambetta text-lg font-extrabold text-[#0b0c10]">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-6 text-[#1f2937]">{c.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Desktop grid */}
          <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-4">
            {CARDS.map((c) => (
              <article
                key={c.title}
                className="rounded-[22px] bg-[#DDE8FF] p-5 shadow-sm ring-1 ring-[#BFD4FF] transition-transform duration-300 hover:scale-[1.02]"
              >
                <div className="relative h-44 w-full overflow-hidden rounded-2xl">
                  <Image src={c.img} alt={c.title} fill className="object-cover" />
                </div>
                <h3 className="mt-4 font-gambetta text-[18px] font-extrabold text-[#0b0c10]">
                  {c.title}
                </h3>
                <p className="mt-2 text-[14px] leading-6 text-[#1f2937]">{c.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
