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
    <div className="mx-2 inline-flex h-16 items-center rounded-[999px] bg-white/90 px-7 shadow-sm ring-1 ring-black/5">
      <Image src={src} alt={name} width={28} height={28} className="h-7 w-7 object-contain" />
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
    <div className="relative overflow-hidden">
      <div
        className={`msq ${reverse ? "msq-r" : ""}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {track.map((it, i) => (
          <Pill key={`${it.name}-${i}`} src={it.src} name={it.name} />
        ))}
      </div>

      {/* fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 [mask-image:linear-gradient(to_right,black,transparent)]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 [mask-image:linear-gradient(to_left,black,transparent)]" />
    </div>
  );
}

export default function OurSkills() {
  return (
    <section className="relative w-full bg-[#F8FAFC]"> {/* grey base layer */}
      {/* Blue hill background */}
      <div className="relative w-full" style={{ aspectRatio: "1100 / 300" }}>
        <Image
          src="/Rectangle 4456.png"
          alt="blue hill"
          fill
          priority
          className="object-fill"
        />

        <div className="relative z-10 flex h-full flex-col items-center justify-center py-14">
          <h2 className="font-gambetta text-white text-2xl font-bold sm:text-3xl">
            Our Skills
          </h2>

          <div className="mt-8 space-y-6">
            <MarqueeRow items={ROW1} duration={26} />
            <MarqueeRow items={ROW2} reverse duration={30} />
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
        }
        .msq-r {
          animation-name: msq-scroll-r;
        }
        @keyframes msq-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-25%);
          }
        }
        @keyframes msq-scroll-r {
          from {
            transform: translateX(-25%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
}
