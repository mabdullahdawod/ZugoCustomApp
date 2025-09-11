"use client";

import Image from "next/image";

type ShowcaseItem = {
  title: string;
  desc: string;
  icon: string;
};

const ICON_PANEL_BG = "/Group-804.svg";

const ITEMS: ShowcaseItem[] = [
  {
    title: "Setup Sheet App",
    desc:
      "The CNC Setup Sheet Application streamlines manufacturing by eliminating manual processes, reducing setup time, lowering costs, and improving efficiency. It delivers clear, standardized instructions for every step of the CNC setup process.",
    icon: "/noii.svg",
  },
  {
    title: "Tool Crib App",
    desc:
      "ToolCrib is a smart tool management system that centralizes tool data and streamlines administrative tasks. It enables complete tracking of usage, availability, and maintenance schedules while providing detailed reports for efficient resource allocation.",
    icon: "/image-147.svg",
  },
];

export default function ShowcasePills() {
  return (
    <section className="bg-white pt-12 sm:pt-16">
      <div className="mx-auto max-w-6xl px-6">
        {/* Heading */}
        <header className="text-center">
          <h2 className="font-gambetta text-[32px] leading-tight sm:text-[40px] md:text-[46px] font-extrabold text-[#0b0c10]">
            Explore Our Showcase of{" "}
            <span className="text-[#2276FF]">Cutting-Edge</span>
            <br className="hidden sm:block" />
            {" "}Products and Projects
          </h2>
          <p className="mx-auto mt-4 max-w-4xl text-[15px] sm:text-[16px] leading-7 text-black/70">
            Zuggo has successfully delivered 71+ projects, including custom SaaS-based cloud
            applications. Here are a few highlights from our product lineup.
          </p>
        </header>

        {/* Pills */}
        <div className="mt-10 space-y-7">
          {ITEMS.map((it, idx) => (
            <PillCard key={it.title} item={it} flip={idx % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PillCard({ item, flip }: { item: ShowcaseItem; flip: boolean }) {
  const pillBg =
    "radial-gradient(480px 340px at 120px 50%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.75) 40%, rgba(255,255,255,0) 72%), #DCEAFF";
  const pillBgFlipped =
    "radial-gradient(480px 340px at calc(100% - 120px) 50%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.75) 40%, rgba(255,255,255,0) 72%), #DCEAFF";

  const mask = flip
    ? "linear-gradient(to left, black 74%, transparent 100%)"
    : "linear-gradient(to right, black 74%, transparent 100%)";

  return (
    <div
      className="
        relative isolate overflow-hidden
        rounded-[48px] sm:rounded-[56px] md:rounded-[64px]
        shadow-[0_10px_34px_rgba(2,6,23,0.10)]
        min-h-[180px] sm:min-h-[200px] md:min-h-[220px]
      "
      style={{ background: flip ? pillBgFlipped : pillBg }}
    >
      <div
        className="
          grid md:grid-cols-2 gap-6 sm:gap-7 md:gap-8
          p-5 sm:p-7 md:px-10 md:py-8
          items-center
          h-full
        "
      >
        {/* ICON SIDE */}
        <div className={`${flip ? "md:order-2" : "md:order-1"} relative h-full`}>
          {/* Capsule background */}
          <div
            className={`
              pointer-events-none absolute inset-y-3
              ${flip ? "left-[52%] right-3" : "left-3 right-[52%]"}
            `}
          >
            <div
              className="h-full w-full rounded-[999px] bg-[#DCEAFF] shadow-[0_18px_38px_rgba(2,6,23,0.10)]"
              style={{ WebkitMaskImage: mask, maskImage: mask }}
            >
              <div className="absolute inset-0 rounded-[999px] bg-[radial-gradient(260px_180px_at_center,rgba(255,255,255,0.85),rgba(255,255,255,0))]" />
            </div>
          </div>

          {/* Icon with decorative panel */}
          <div className="relative z-10 flex h-full w-full items-center justify-center py-6 sm:py-8">
            <Image
              src={ICON_PANEL_BG}
              alt=""
              width={260}
              height={120}
              className="absolute -z-10 w-[180px] sm:w-[220px] md:w-[260px] h-auto object-contain"
            />
            <Image
              src={item.icon}
              alt={item.title}
              width={140}
              height={140}
              className="h-20 w-20 sm:h-24 sm:w-24 md:h-[120px] md:w-[120px] object-contain"
            />
          </div>
        </div>

        {/* TEXT SIDE */}
        <div className={`${flip ? "md:order-1" : "md:order-2"} text-center px-1`}>
          <h3 className="font-gambetta text-[20px] sm:text-[22px] md:text-[26px] font-extrabold text-[#0b0c10]">
            {item.title}
          </h3>
          <p className="mt-2 text-[14px] sm:text-[15px] leading-6 sm:leading-7 text-black/70">
            {item.desc}
          </p>
        </div>
      </div>
    </div>
  );
}
