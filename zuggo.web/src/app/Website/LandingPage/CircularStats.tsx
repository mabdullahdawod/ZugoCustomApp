"use client";

import React, { useEffect, useId, useRef, useState } from "react";

/* ---------------- in-view helper ---------------- */
function useInView<T extends HTMLElement>(
  opts: IntersectionObserverInit = { threshold: 0.35 }
) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), opts);
    io.observe(el);
    return () => io.disconnect();
  }, [opts.root, opts.rootMargin, opts.threshold]);
  return { ref, inView };
}

/* ---------------- types ---------------- */
type RingCard = {
  value: string;
  lines: string[];
  size: number;          // px
  portion: number;       // 0..1
  colors: {
    shell: string;       // outer gray ring
    track: string;       // inner light track
    arc: string;         // animated arc color
    dash?: string;       // dotted outline color
    cloud?: string;      // per-ring hover cloud color
    innerFrom?: string;  // inner ring gradient start (on hover)
    innerTo?: string;    // inner ring gradient end (on hover)
    innerFill?: string;  // center fill color (on hover)
  };
  className?: string;
  z?: number;
  playOnView?: boolean;  // play once when visible
  wave?: number;         // parent “wave” trigger to replay draw animation
  onWave?: () => void;   // ask parent to trigger a wave
};

/* ---------------- single ring ---------------- */
function Ring(props: RingCard) {
  const {
    value, lines, size, portion, colors, className = "",
    z = 0, playOnView = false, wave = 0, onWave,
  } = props;

  const id = useId();

  // geometry
  const SAFE_M = Math.max(10, Math.round(size * 0.025));
  const DASH_R = (size - 2 * SAFE_M) / 2;

  const SHELL_W = Math.round(size * 0.13);
  const SHELL_R = size / 2 - SAFE_M - SHELL_W / 2;

  const GAP = Math.max(8, Math.round(size * 0.025));
  const ARC_W = Math.round(size * 0.10);
  const ARC_R = SHELL_R - SHELL_W / 2 - GAP - ARC_W / 2;

  const CIRC = 2 * Math.PI * ARC_R;
  const pct = Math.max(0, Math.min(1, portion));
  const tgtLen = pct * CIRC;
  const targetOffset = CIRC - tgtLen;

  // inner color ring + filled center
  const INNER_GAP = Math.max(8, Math.round(size * 0.035));
  const INNER_W = Math.max(6, Math.round(ARC_W * 0.42));
  const INNER_R = ARC_R - ARC_W / 2 - INNER_GAP - INNER_W / 2;

  const CENTER_GAP = Math.max(6, Math.round(size * 0.02));
  const CENTER_R = INNER_R - INNER_W / 2 - CENTER_GAP;

  // animation state
  const [offset, setOffset] = useState(CIRC);
  const playedOnce = useRef(false);

  const runDraw = () => {
    const prefersReduce =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduce) {
      setOffset(targetOffset);
      return;
    }

    setOffset(CIRC); // reset
    const DURATION = 900;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
      setOffset(CIRC - eased * tgtLen);
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  };

  // play once when visible (optional)
  useEffect(() => {
    if (!playOnView || playedOnce.current) return;
    playedOnce.current = true;
    const stop = runDraw();
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playOnView]);

  // replay animation whenever parent “wave” changes
  const lastWave = useRef<number | null>(null);
  useEffect(() => {
    if (lastWave.current === null) {
      lastWave.current = wave;
      return;
    }
    if (wave !== lastWave.current) {
      lastWave.current = wave;
      runDraw();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wave]);

  const handleEnter = () => {
    // Ask parent to start a wave (all rings will animate)
    onWave?.();
  };

  return (
    <div
      className={[
        "group relative z-10 grid place-items-center rounded-full select-none",
        "transition-transform duration-300 will-change-transform",
        className,
      ].join(" ")}
      style={{ width: size, height: size, zIndex: z }}
      onMouseEnter={handleEnter}
      onTouchStart={handleEnter}
    >
      {/* per-ring halo cloud */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-110"
          style={{
            width: size * 1.35,
            height: size * 1.35,
            background: `radial-gradient(ellipse at center, ${
              colors.cloud ?? "rgba(34,118,255,0.22)"
            } 0%, transparent 60%)`,
          }}
        />
      </div>

      {/* dotted outline */}
      <svg className="pointer-events-none absolute inset-0 z-10" width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={DASH_R}
          fill="none"
          stroke={colors.dash ?? "#0f172a"}
          strokeOpacity={0.55}
          strokeWidth={1.25}
          strokeDasharray="4 6"
        />
      </svg>

      {/* gray shell */}
      <svg className="absolute inset-0 z-10" width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={SHELL_R}
          fill="none"
          stroke={colors.shell}
          strokeWidth={SHELL_W}
          strokeLinecap="round"
        />
      </svg>

      {/* tracks + arcs + inner elements */}
      <svg className="absolute inset-0 z-10" width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id={`inner-${id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={colors.innerFrom ?? colors.arc} />
            <stop offset="100%" stopColor={colors.innerTo ?? "#ffffff"} />
          </linearGradient>
        </defs>

        {/* rotate so arcs start at 12 o'clock */}
        <g style={{ transform: "rotate(-90deg)", transformOrigin: "center" }}>
          {/* base track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={ARC_R}
            fill="none"
            stroke={colors.track}
            strokeWidth={ARC_W}
            strokeLinecap="round"
          />

          {/* animated arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={ARC_R}
            fill="none"
            stroke={colors.arc}
            strokeWidth={ARC_W}
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={offset}
            style={{ transition: "filter 200ms ease" }}
            className="group-hover:[filter:drop-shadow(0_0_10px_rgba(0,0,0,0.25))]"
          />

          {/* INNER COLOR RING (appears on hover) */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={INNER_R}
            fill="none"
            stroke={`url(#inner-${id})`}
            strokeWidth={INNER_W}
            className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          {/* CENTER FILL (soft color, appears on hover) */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={CENTER_R}
            fill={colors.innerFill ?? "rgba(63,91,250,0.08)"}
            className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </g>
      </svg>

      {/* center text */}
      <div className="relative z-20 text-center">
        <div className="font-gambetta text-[28px] md:text-[32px] font-extrabold text-black">{value}</div>
        <div className="font-roboto mt-1 text-[12px] leading-5 text-black/85">
          {lines.map((l, i) => (
            <div key={`${id}-ln-${i}`}>{l}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- section ---------------- */
export default function StatsRings() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.35 });

  // “wave” counter – bump it to replay animation on all rings
  const [wave, setWave] = useState(0);
  const fireWave = () => setWave((w) => w + 1);

  return (
    <section className="bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <h2 className="font-gambetta text-center text-[28px] sm:text-[34px] font-extrabold leading-tight text-black">
          Driven by <span className="text-[#2276FF]">Innovation, Trusted by</span>
          <br />
          Clients
        </h2>

        {/* wrapper + ambient cloud */}
        <div
          ref={ref}
          className={[
            "relative group mt-12 flex flex-col md:flex-row",
            "items-center md:items-end justify-center",
            "gap-y-10 md:gap-y-0 md:gap-x-6",
          ].join(" ")}
        >
          {/* ambient cloud shows when hovering ANY ring */}
          <div className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div
                className="absolute -translate-x-1/2 left-1/2 rounded-full blur-3xl"
                style={{
                  width: 1000,
                  height: 420,
                  background:
                    "radial-gradient(ellipse at center, rgba(63,91,250,0.18) 0%, transparent 60%)",
                }}
              />
              <div
                className="absolute -left-40 top-20 rounded-full blur-2xl"
                style={{
                  width: 380,
                  height: 280,
                  background:
                    "radial-gradient(ellipse at center, rgba(59,130,246,0.16) 0%, transparent 60%)",
                }}
              />
              <div
                className="absolute -right-36 bottom-10 rounded-full blur-2xl"
                style={{
                  width: 360,
                  height: 260,
                  background:
                    "radial-gradient(ellipse at center, rgba(124,107,196,0.16) 0%, transparent 60%)",
                }}
              />
            </div>
          </div>

          {/* LEFT */}
          <div className="relative z-10 flex justify-center md:block md:-mr-28">
            <Ring
              wave={wave}
              onWave={fireWave}
              playOnView={inView}
              value="27+"
              lines={["Happy", "clients"]}
              size={240}
              portion={0.66}
              colors={{
                shell: "#E5E7EB",
                track: "#EEF1F6",
                arc: "#4C63B3",                    // darker bluish-gray
                dash: "#0f172a",
                cloud: "rgba(59,130,246,0.22)",
                innerFrom: "#9DB4FB",
                innerTo: "#FFFFFF",
                innerFill: "rgba(77,103,179,0.10)", // soft fill
              }}
              z={5}
            />
          </div>

          {/* CENTER (on top) */}
          <div className="relative z-20 flex justify-center">
            <Ring
              wave={wave}
              onWave={fireWave}
              playOnView={inView}
              value="71+"
              lines={["Projects", "Completed", "Successfully"]}
              size={380}
              portion={0.78}
              colors={{
                shell: "#E5E7EB",
                track: "#F2F4F8",
                arc: "#2F46E3",                    // deeper royal blue
                dash: "#0f172a",
                cloud: "rgba(63,91,250,0.22)",
                innerFrom: "#C7D9FF",
                innerTo: "#FFFFFF",
                innerFill: "rgba(47,70,227,0.09)",
              }}
              z={30}
            />
          </div>

          {/* RIGHT */}
          <div className="relative z-10 flex justify-center md:block md:-ml-28">
            <Ring
              wave={wave}
              onWave={fireWave}
              playOnView={inView}
              value="49+"
              lines={["Experienced", "team"]}
              size={260}
              portion={0.70}
              colors={{
                shell: "#E5E7EB",
                track: "#F4F2FB",
                arc: "#6E5DB7",                    // darker lavender
                dash: "#0f172a",
                cloud: "rgba(124,107,196,0.22)",
                innerFrom: "#D8CFF3",
                innerTo: "#FFFFFF",
                innerFill: "rgba(110,93,183,0.10)",
              }}
              z={5}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
