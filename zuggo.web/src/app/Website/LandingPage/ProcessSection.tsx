"use client";

import React, { useEffect, useRef } from "react";

/* ----------------------------- Types & Data ----------------------------- */

type Step = {
  title: string;
  body: string;
  bg: string; // decorative bg image for the card (bottom-right)
};

const STEPS: Step[] = [
  {
    title: "Step 01",
    body:
      "Email us to schedule a free introductory call with one of our senior App Coordinators. You’ll be able to ask questions about our process in detail, and the Coordinator you speak with will be the one assigned to your project. Once your questions are answered, we’ll end the call and wait to hear back from you.",
    bg: "/Gr5.svg",
  },
  {
    title: "Step 02",
    body:
      "Ready to move forward? We’re confident in our process and team, which is why we offer a Free 60-Day Trial. You’ll select a Champion from your company, and we’ll assign the same App Coordinator from your intro call to lead the project. Together, they’ll form the core team driving your custom app forward.",
    bg: "/Group-5.png",
  },
  {
    title: "Step 03",
    body:
      "The Champion and App Coordinator will collaborate to build the right team for your project — including skilled Programmers and any required specialists. You’ll have full access and control to lead the team based on your requirements and technical specifications.",
    bg: "/Group-6.png",
  },
  {
    title: "Step 04",
    body:
      "We kick off discovery, finalize scope and timelines, and agree on demo cadence. You’ll have a clear, trackable plan forward.",
    bg: "/Group-5.png",
  },
  {
    title: "Step 05",
    body:
      "Design and implementation begin. Expect transparent progress, regular demos, and a feedback loop with your team.",
    bg: "/cardbk-1.png",
  },
  {
    title: "Step 06",
    body:
      "Launch, measure, iterate. We provide support, handover, and scaling guidance to match your roadmap.",
    bg: "/Group-5.png",
  },
];

/* --------------------------------- UI ---------------------------------- */

function StepCard({ step }: { step: Step }) {
  return (
    <article
      className="
        relative shrink-0 snap-start overflow-hidden
        w-[260px] sm:w-[320px] md:w-[360px] lg:w-[380px]
        h-[360px] md:h-[380px]
        rounded-[26px] text-[#0f172a] shadow-sm ring-1 ring-[#2276FF]/15
        bg-[#E6F0FF]
      "
    >
      {/* decorative blob, anchored bottom-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[26px] bg-no-repeat bg-right-bottom opacity-90"
        style={{
          backgroundImage: `url(${step.bg})`,
          backgroundSize: "70% auto",
        }}
      />
      {/* header (icon + title) */}
      <div className="relative z-[1] mb-3 flex items-center gap-3 px-5 pt-5 md:px-6 md:pt-6">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#2276FF]">
          <svg width="22" height="22" viewBox="0 0 24 24" className="text-white" aria-hidden="true">
            <path
              fill="currentColor"
              d="M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v3H3V6a2 2 0 0 1 2-2h2zm14 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9h18zM7 12h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2z"
            />
          </svg>
        </span>

        <h3 className="font-gambetta text-[20px] font-bold tracking-tight md:text-[22px]">
          <span className="text-black">Step</span>{" "}
          <span className="text-[#2276FF]">{step.title.split(" ")[1]}</span>
        </h3>
      </div>

      {/* body */}
      <div className="relative z-[1] px-5 md:px-6">
        <p className="font-roboto max-h-[260px] overflow-hidden text-[14.5px] leading-7 text-[#0f172a]/90 md:text-[15px]">
          {step.body}
        </p>
      </div>
    </article>
  );
}

/* -------------------------- Main: Process Section ----------------------- */

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  // helper: only enable hijack when the section is *centered* in viewport
  // We check if the viewport center (vh/2) lies inside the element bounds,
  // and additionally require that it's within an inner band of the element
  // (top/bottom padding %) to avoid triggering at the very start/end.
  const isViewportCenterInsideSection = (el: HTMLElement, innerPaddingPct = 0.1) => {
    const vh = window.innerHeight;
    const centerY = vh / 2;
    const r = el.getBoundingClientRect();
    if (r.height <= 0) return false;
    // Convert inner band padding to pixels relative to element height
    const pad = r.height * innerPaddingPct;
    const topBand = r.top + pad;
    const bottomBand = r.bottom - pad;
    return centerY >= topBand && centerY <= bottomBand;
  };

  useEffect(() => {
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    const EPS = 6; // tolerance for snap rounding
    const H_STEP_MIN = 60;
    const H_STEP_MAX = 220;

    const onWheel = (e: WheelEvent) => {
      const sec = sectionRef.current;
      const track = trackRef.current;
      if (!sec || !track) return;

      // Only when pointer event originates inside this section
      const targetNode = (e.target as Node) ?? null;
      if (!targetNode || !sec.contains(targetNode)) return;

      // Only when the section is centered in viewport
      if (!isViewportCenterInsideSection(sec, 0.12)) {
        return; // don't hijack
      }

      // Must have horizontal overflow
      if (track.scrollWidth <= track.clientWidth + 1) return;

      // Use vertical intent (or horizontal on some devices)
      const primarilyVertical = Math.abs(e.deltaY) >= Math.abs(e.deltaX);
      const delta = primarilyVertical ? e.deltaY : e.deltaX;

      // Only intercept when scrolling DOWN
      if (delta <= 0) return;

      const atEnd =
        track.scrollLeft + track.clientWidth >= track.scrollWidth - EPS;

      // If we still have cards to the right, intercept and move horizontally
      if (!atEnd) {
        e.preventDefault(); // requires passive:false + capture:true
        const step = Math.max(
          H_STEP_MIN,
          Math.min(H_STEP_MAX, Math.abs(delta) * 1.2)
        );
        track.scrollBy({ left: step, behavior: "smooth" });
        return;
      }

      // If already at end, do not intercept -> page continues to next section
    };

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    return () => window.removeEventListener("wheel", onWheel, true);
  }, []);

  // Drag-to-scroll (desktop nicety)
  const drag = useRef<{ down: boolean; startX: number; startLeft: number; pid?: number }>({
    down: false,
    startX: 0,
    startLeft: 0,
    pid: undefined,
  });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    drag.current.down = true;
    drag.current.startX = e.clientX;
    drag.current.startLeft = el.scrollLeft;
    drag.current.pid = e.pointerId;
    el.setPointerCapture(e.pointerId);
    el.classList.add("cursor-grabbing");
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || !drag.current.down) return;
    const dx = e.clientX - drag.current.startX;
    el.scrollLeft = drag.current.startLeft - dx;
  };

  const endDrag = () => {
    const el = trackRef.current;
    if (!el || !drag.current.down) return;
    drag.current.down = false;
    if (drag.current.pid !== undefined) {
      try {
        el.releasePointerCapture(drag.current.pid);
      } catch {}
    }
    el.classList.remove("cursor-grabbing");
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white"
      style={{ padding: "180px 0px", minHeight: "80vh" }} // no overscroll-y-contain so upward scroll is free
      aria-label="Zuggo process"
    >
      {/* background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 bg-[url('/hill.png')] bg-top bg-no-repeat bg-cover"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-12 pt-16 sm:pt-20">
        <h2 className="font-gambetta text-center text-2xl font-extrabold tracking-tight text-black sm:text-3xl md:text-4xl">
          This is how <span className="text-[#2276FF]">zuggo process</span> look
        </h2>

        <div className="relative mt-8 sm:mt-10">
          <div
            ref={trackRef}
            className="
              flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4
              scroll-smooth select-none cursor-grab touch-pan-x
              overscroll-x-contain
              [-ms-overflow-style:none] [scrollbar-width:none]
            "
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            onPointerCancel={endDrag}
          >
            <div aria-hidden className="w-2 shrink-0" />
            {STEPS.map((s, i) => (
              <div key={i} className="shrink-0">
                <StepCard step={s} />
              </div>
            ))}
            <div aria-hidden className="w-24 shrink-0 sm:w-32 md:w-40" />
          </div>
        </div>
      </div>
    </section>
  );
}
