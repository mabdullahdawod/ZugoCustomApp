"use client";

/** Hiring Process — 4 separate arrows
 * - Tail (left notch): 30px on every step
 * - Head (right point): 50px on steps 1–3, 70px on step 4
 * - Colors: 1 light, 2 dark, 3 light, 4 dark
 * - Top markers over 02 & 04, bottom markers under 01 & 03
 * - Circle backgrounds are blue with a soft halo
 */

type Step = {
  no: string;
  top?: { title: string; desc: string };
  bottom?: { title: string; desc: string };
};

const STEPS: Step[] = [
  {
    no: "01",
    top: {
      title: "Share Your Requirements",
      desc: "Tell us your project goals and the skills you need",
    },
    bottom: {
      title: "Get Matched",
      desc: "We shortlist top developers tailored to your needs",
    },
  },
  { no: "02" },
  {
    no: "03",
    top: {
      title: "Interview & Select",
      desc: "Evaluate candidates and choose the perfect fit",
    },
    bottom: {
      title: "Start Your Project",
      desc: "Onboard quickly and kick off development without delays",
    },
  },
  { no: "04" },
];

export default function HiringProcess() {
  return (
    <section className="relative w-full bg-[#EAF3FF] px-4 py-16 sm:px-6 lg:px-10">
      <h2 className="mx-auto mb-10 max-w-5xl text-center font-gambetta text-3xl font-extrabold text-black sm:text-4xl">
        How Our <span className="text-[#2276FF]">Hiring Process</span> Works
      </h2>

      {/* Desktop / Tablet */}
      <div className="relative mx-auto hidden max-w-6xl grid-cols-4 items-start justify-items-center gap-x-6 gap-y-16 md:grid mt-26 mb-22">
        {/* Row 1 (top): text over 01 & 03, markers over 02 & 04 */}
        <TopText title={STEPS[0].top!.title} desc={STEPS[0].top!.desc} className="col-start-1 row-start-1" />
        <TopMarker className="col-start-2 row-start-1" imgSrc="/Requirements (1).png" />
        <TopText title={STEPS[2].top!.title} desc={STEPS[2].top!.desc} className="col-start-3 row-start-1" />
        <TopMarker className="col-start-4 row-start-1" imgSrc="/Mathway.png" />

        {/* Row 2: 4 separate arrows */}
        <div className="col-span-4 row-start-2 w-full">
          <ArrowTimeline steps={STEPS.map((s) => s.no)} />
        </div>

        {/* Row 3 (bottom): markers under 01 & 03, text under 02 & 04 */}
        <BottomMarker className="col-start-1 row-start-3" imgSrc="/Interview.png" />
        <BottomText title={STEPS[0].bottom!.title} desc={STEPS[0].bottom!.desc} className="col-start-2 row-start-3" />
        <BottomMarker className="col-start-3 row-start-3" imgSrc="/Project.png" />
        <BottomText title={STEPS[2].bottom!.title} desc={STEPS[2].bottom!.desc} className="col-start-4 row-start-3" />
      </div>

      {/* Mobile (stacked) */}
      <div className="mx-auto grid max-w-2xl gap-4 md:hidden">
        {STEPS.map((s, i) => (
          <div key={i} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-black/5">
            <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#5E8EF8] text-sm font-bold text-white">
              {s.no}
            </div>
            {i === 0 && (
              <>
                <p className="font-semibold text-black">Share Your Requirements</p>
                <p className="text-sm text-black/70">Tell us your project goals and the skills you need</p>
              </>
            )}
            {i === 1 && (
              <>
                <p className="font-semibold text-black">Get Matched</p>
                <p className="text-sm text-black/70">We shortlist top developers tailored to your needs</p>
              </>
            )}
            {i === 2 && (
              <>
                <p className="font-semibold text-black">Interview & Select</p>
                <p className="text-sm text-black/70">Evaluate candidates and choose the perfect fit</p>
              </>
            )}
            {i === 3 && (
              <>
                <p className="font-semibold text-black">Start Your Project</p>
                <p className="text-sm text-black/70">Onboard quickly and kick off development without delays</p>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ================== Subcomponents ================== */

/** 4 independent arrows
 * height: 112px (h-28), tail (left) 30px, head (right) 50px except last = 70px
 * Alternating colors: light/dark/light/dark
 */
function ArrowTimeline({ steps }: { steps: string[] }) {
  return (
    <div className="relative mx-auto flex h-28 w-full items-center">
      {steps.map((no, idx) => {
        const isLast = idx === steps.length - 1;
        const isLight = idx % 2 === 0;

        const gradient = isLight ? "from-[#6FA2FF] to-[#5E8EF8]" : "from-[#4E7CF2] to-[#3F6AE6]";
        const headClass = isLight ? (isLast ? "after:border-l-[#3F6AE6]" : "after:border-l-[#5E8EF8]") : "after:border-l-[#3F6AE6]";
        const headWidth = isLast ? "after:border-l-[70px]" : "after:border-l-[50px]";
        const headOffset = isLast ? "after:right-[-70px]" : "after:right-[-50px]";
        const z = 10 + idx;

        return (
          <div
            key={no}
            className={`
              relative flex-1 bg-gradient-to-b ${gradient}
              shadow-[0_10px_22px_rgba(40,80,180,0.25)]
              /* left tail (30px) */
              before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2
              before:border-y-[56px] before:border-y-transparent before:border-l-[30px]
              before:border-l-[#EAF3FF] before:content-['']
              /* right head */
              after:absolute ${headOffset} after:top-1/2 after:-translate-y-1/2
              after:border-y-[56px] after:border-y-transparent ${headWidth} ${headClass} after:content-['']
            `}
            style={{ height: "112px", zIndex: z }}
          >
            {(idx === 1 || idx === 2) && (
              <span className="pointer-events-none absolute right-[18px] top-1/2 -translate-y-1/2 border-y-[12px] border-y-transparent border-l-[12px] border-l-white" />
            )}
            <span className="absolute inset-0 grid place-items-center text-2xl font-extrabold text-black/80">
              {no}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** ---------- Top & Bottom text blocks ---------- */

function TopText({ title, desc, className = "" }: { title: string; desc: string; className?: string }) {
  return (
    <div className={`flex max-w-[280px] flex-col items-center text-center ${className}`}>
      <h4 className="font-semibold text-black">{title}</h4>
      <p className="mt-1 text-sm text-black/70">{desc}</p>
    </div>
  );
}

function BottomText({ title, desc, className = "" }: { title: string; desc: string; className?: string }) {
  return (
    <div className={`flex max-w-[300px] flex-col items-center text-center ${className}`}>
      <h4 className="font-semibold text-black">{title}</h4>
      <p className="mt-1 text-sm text-black/70">{desc}</p>
    </div>
  );
}

/** ---------- Markers with PNG icon slots (blue circles) ---------- */

function TopMarker({ className = "", imgSrc }: { className?: string; imgSrc: string }) {
  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      {/* Blue circle + subtle halo */}
      <div className="relative mb-3">
        <span className="pointer-events-none absolute -inset-1 rounded-full ring-2 ring-[#9DBBFF]/60" />
        <div className="grid h-12 w-12 place-items-center rounded-full bg-[#5E8EF8] shadow-[0_6px_16px_rgba(45,80,200,0.25)] ring-1 ring-[#2F51C9]/20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {imgSrc ? <img src={imgSrc} alt="" className="h-6 w-6 object-contain" /> : <div className="h-6 w-6" />}
        </div>
      </div>
      <span className="block h-[88px] w-px bg-[#A9C5FF]" />
    </div>
  );
}

function BottomMarker({ className = "", imgSrc }: { className?: string; imgSrc: string }) {
  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      <span className="mb-3 block h-[88px] w-px bg-[#A9C5FF]" />
      {/* Blue circle + subtle halo */}
      <div className="relative">
        <span className="pointer-events-none absolute -inset-1 rounded-full ring-2 ring-[#9DBBFF]/60" />
        <div className="grid h-12 w-12 place-items-center rounded-full bg-[#5E8EF8] shadow-[0_6px_16px_rgba(45,80,200,0.25)] ring-1 ring-[#2F51C9]/20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {imgSrc ? <img src={imgSrc} alt="" className="h-6 w-6 object-contain" /> : <div className="h-6 w-6" />}
        </div>
      </div>
    </div>
  );
}
