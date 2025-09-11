"use client";

import Image from "next/image";

const ROW1 = [
  { name: "Globe", src: "/globe.svg" },
  { name: "Group 4", src: "/Group 4.png" },
  { name: "Group 45", src: "/Group 45.png" },
  { name: "Group 48", src: "/Group 48.png" },
  { name: "Group 48095582", src: "/Group 48095582.png" },
];

const ROW2 = [
  { name: "Image 4", src: "/image 4.png" },
  { name: "Image 11", src: "/image 11.png" },
  { name: "Next", src: "/next.svg" },
  { name: "Vercel", src: "/vercel.svg" },
  { name: "Window", src: "/window.svg" },
];

function Pill({ src, name }: { src: string; name: string }) {
  return (
    <div className="mx-2 inline-flex h-12 sm:h-14 lg:h-16 items-center rounded-[999px] bg-white/90 px-5 sm:px-6 lg:px-7 shadow-sm ring-1 ring-black/5">
      <Image src={src} alt={name} width={28} height={28} className="h-6 w-6 sm:h-7 sm:w-7 object-contain" />
    </div>
  );
}

function MarqueeRow({
  items,
  reverse = false,
  duration = 28,
}: {
  items: { name: string; src: string }[];
  reverse?: boolean;
  duration?: number;
}) {
  const track = [...items, ...items, ...items, ...items];
  return (
    <div className="relative max-w-full overflow-hidden">
      <div className={`msq ${reverse ? "msq-r" : ""}`} style={{ animationDuration: `${duration}s` }}>
        {track.map((it, i) => (
          <Pill key={`${it.name}-${i}`} src={it.src} name={it.name} />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 lg:w-24 [mask-image:linear-gradient(to_right,black,transparent)]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 lg:w-24 [mask-image:linear-gradient(to_left,black,transparent)]" />
    </div>
  );
}

export default function OurSkills() {
  return (
    <section className="relative w-full overflow-x-hidden bg-[#F8FAFC]">
      {/* Outer wrapper: sets a reasonable mobile/tablet height */}
      <div className="relative w-full overflow-x-hidden" style={{ minHeight: "clamp(260px, 38vw, 480px)" }}>
        {/* Inner wrapper: on large screens enforce the hill's original aspect ratio */}
        <div className="relative h-full w-full lg:aspect-[1100/300]">
          <Image
            src="/Rectangle 4456.png"
            alt="blue hill"
            fill
            priority
            className="object-fill object-top"
          />

          <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 sm:px-6 lg:px-10 py-10 sm:py-12 lg:py-14">
            <h2 className="font-gambetta text-white text-xl sm:text-2xl md:text-3xl font-bold">Our Skills</h2>

            <div className="mt-6 sm:mt-8 w-full space-y-4 sm:space-y-6">
              <MarqueeRow items={ROW1} duration={26} />
              <MarqueeRow items={ROW2} reverse duration={30} />
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .msq {
          display: flex;
          width: max-content;
          gap: 0.5rem;
          white-space: nowrap;
          will-change: transform;
          animation-name: msq-scroll;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          transform: translate3d(0, 0, 0);
        }
        .msq-r {
          animation-name: msq-scroll-r;
        }
        @media (prefers-reduced-motion: reduce) {
          .msq { animation-duration: 0s !important; }
        }
        @keyframes msq-scroll {
          from { transform: translate3d(0, 0, 0); }
          to   { transform: translate3d(-25%, 0, 0); }
        }
        @keyframes msq-scroll-r {
          from { transform: translate3d(-25%, 0, 0); }
          to   { transform: translate3d(0, 0, 0); }
        }
      `}</style>
    </section>
  );
}
