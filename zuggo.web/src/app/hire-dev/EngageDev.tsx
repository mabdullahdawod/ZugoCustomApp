// app/components/EngageDev.tsx
// Engage Developers the Way You Want — alternating timeline (with PNG icon slots)
// - Desktop (md+): centered vertical line with alternating left/right items
// - Mobile: single-column timeline
// - Add your PNG per item via `iconSrc` (kept optional)

"use client";

import Image from "next/image";

type Node = {
  side: "left" | "right";
  title: string;
  desc: string;
  /** Put your PNG here (e.g., "/icons/fulltime.png"). Leave empty to keep the placeholder circle. */
  iconSrc?: string;
};

const NODES: Node[] = [
  {
    side: "right",
    title: "Full-time Developer",
    desc: "Dedicated expert working exclusively on your project",
     iconSrc: "/Clock.png",
  },
  {
    side: "left",
    title: "Part-time Developer",
    desc: "Flexible hours to support your team",
    iconSrc: "/Clock.png",
  },
  {
    side: "right",
    title: "Hourly / Project-based",
    desc: "Pay only for actual work done",
    iconSrc: "/Clock.png",
  },
  {
    side: "left",
    title: "Dedicated Team",
    desc: "End-to-end team of developers, designers, and QA specialists",
   iconSrc: "/Clock.png",
  },
];

export default function EngageDev() {
  return (
    <section className="relative overflow-visible bg-white py-16 sm:py-20">
      {/* ===== Title ===== */}
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-center font-gambetta text-[32px] font-extrabold leading-tight text-[#0b0c10] sm:text-5xl">
          <span className="text-[#2276FF]">Engage</span> Developers the Way
          <br className="hidden sm:block" />
          You Want
        </h2>
      </div>

      <div className="mx-auto mt-12 max-w-5xl px-6">
        {/* ================= DESKTOP (md+) ================= */}
        <div className="relative hidden grid-cols-[1fr_32px_1fr] gap-y-20 md:grid">
          {/* Center vertical line (rounded, gradient, with top/bottom caps) */}
          <div className="pointer-events-none absolute left-1/2 top-0 h-full w-[6px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#7FB0FF] via-[#BFD4FF] to-[#7FB0FF] shadow-[inset_0_0_6px_rgba(255,255,255,0.7)] " />
          {/* top cap */}
          <span className="pointer-events-none absolute left-1/2 top-0 z-0 -translate-x-1/2 -translate-y-1/2 inline-block h-4 w-4 rounded-full bg-[#5B82FF]" />
          {/* bottom cap */}
          <span className="pointer-events-none absolute bottom-0 left-1/2 z-0 -translate-x-1/2 translate-y-1/2 inline-block h-4 w-4 rounded-full bg-[#5B82FF]" />

          {NODES.map((n, i) => (
            <div key={i} className="contents">
              {/* LEFT column */}
              <div className={`col-start-1 col-end-2 ${n.side === "left" ? "" : "opacity-0"}`}>
                {n.side === "left" && (
                  <div className="ml-auto max-w-xs text-right">
                    {/* === ICON SLOT (PNG) === */}
                    {n.iconSrc ? (
                      <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#E7F0FF] ring-1 ring-[#BFD4FF]">
                        <Image
                          src={n.iconSrc}
                          alt=""
                          width={28}
                          height={28}
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-[#E7F0FF] ring-1 ring-[#BFD4FF]" />
                    )}

                    <h3 className="font-gambetta text-[22px] font-extrabold text-[#5B82FF]">
                      {n.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-7 text-slate-600">{n.desc}</p>
                  </div>
                )}
              </div>

              {/* CENTER column: joint dot on the line */}
              <div className="col-start-2 col-end-3 grid place-items-center">
                <span className="inline-block h-5 w-5 rounded-full border-[5px] border-white bg-[#5B82FF] shadow-md" />
              </div>

              {/* RIGHT column */}
              <div className={`col-start-3 col-end-4 ${n.side === "right" ? "" : "opacity-0"}`}>
                {n.side === "right" && (
                  <div className="mr-auto max-w-xs text-left">
                    {/* === ICON SLOT (PNG) === */}
                    {n.iconSrc ? (
                      <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#E7F0FF] ring-1 ring-[#BFD4FF]">
                        <Image
                          src={n.iconSrc}
                          alt=""
                          width={28}
                          height={28}
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-[#E7F0FF] ring-1 ring-[#BFD4FF]" />
                    )}

                    <h3 className="font-gambetta text-[22px] font-extrabold text-[#5B82FF]">
                      {n.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-7 text-slate-600">{n.desc}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* ================= MOBILE (single column) ================= */}
        <div className="relative md:hidden">
          {/* left-side vertical line */}
          <div className="pointer-events-none absolute left-4 top-0 h-full w-[6px] rounded-full bg-gradient-to-b from-[#7FB0FF] via-[#BFD4FF] to-[#7FB0FF] shadow-[inset_0_0_6px_rgba(255,255,255,0.7)]" />
          {/* top/bottom caps */}
          <span className="pointer-events-none absolute left-4 top-0 -translate-y-1/2 inline-block h-4 w-4 -translate-x-1/2 rounded-full bg-[#5B82FF]" />
          <span className="pointer-events-none absolute bottom-0 left-4 translate-y-1/2 inline-block h-4 w-4 -translate-x-1/2 rounded-full bg-[#5B82FF]" />

          <ul className="space-y-12 pl-10">
            {NODES.map((n, i) => (
              <li key={i} className="relative">
                {/* joint on the line */}
                <span className="absolute left-[-1.3rem] top-1 inline-block h-5 w-5 rounded-full border-[5px] border-white bg-[#5B82FF] shadow-md" />

                {/* === ICON SLOT (PNG) === */}
                {n.iconSrc ? (
                  <div className="mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#E7F0FF] ring-1 ring-[#BFD4FF]">
                    <Image
                      src={n.iconSrc}
                      alt=""
                      width={28}
                      height={28}
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <div className="mb-3 h-12 w-12 rounded-full bg-[#E7F0FF] ring-1 ring-[#BFD4FF]" />
                )}

                <h3 className="font-gambetta text-[20px] font-extrabold text-[#5B82FF]">
                  {n.title}
                </h3>
                <p className="mt-2 text-[15px] leading-7 text-slate-600">{n.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
