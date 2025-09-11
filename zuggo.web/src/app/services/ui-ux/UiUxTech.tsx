"use client";

import { useState } from "react";
import Image from "next/image";

type GridItem = {
  name: string;
  // Put logo files under /public (optional). If you don't have a file, leave src undefined
  src?: string;
};

/* ----------- Data ----------- */

const TOOLS: GridItem[] = [
  { name: "Sketch", src: "/sketch.png" },
  { name: "Craft", src: "/Creaft.png" },
  { name: "Axure", src: "/Axure.png" },
  { name: "Adobe Illustrator", src: "/image 41.png" },
  { name: "InVision Studio", src: "/Invision.png" },
  { name: "Adobe XD", src: "/Adobe.png" },
  { name: "Adobe Photoshop", src: "/image 40.png" },
  { name: "Marvel Studio", src: "/Marvel.png" },
];

const TECHNOLOGIES: GridItem[] = [
  { name: "HTML", src: "/html_861744c819.svg" },
  { name: "CSS", src: "/css_a973e2f793.svg" },
  { name: "JS", src: "/javascript_fc68280baa.svg" },
  { name: "SVG", src: "/svg_44dd84973b.svg" },
];

const TYPOGRAPHY: GridItem[] = [
  { name: "Google Fonts", src: "/google_fonts_58af18cebc.svg" },
  { name: "Adobe Fonts", src: "/adobe_fonts_4aad949110.svg" },
];

/* ----------- Small helpers ----------- */

function TabButton({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "flex-1 basis-0 text-center",            // <-- makes each tab grow evenly
        "rounded-t-xl px-6 py-3 text-sm font-semibold font-roboto",
        "transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2276FF]/60",
        active ? "bg-[#2276FF] text-white" : "bg-transparent text-[#0f172a]/70 hover:text-[#0f172a] hover:bg-white",
      ].join(" ")}
      role="tab"
      aria-selected={active}
    >
      {children}
    </button>
  );
}


function LogoCard({ item }: { item: GridItem }) {
  return (
    <div
      className="
        flex flex-col items-center justify-center gap-3
        rounded-xl bg-white p-6 text-center shadow-sm ring-1 ring-black/5
      "
    >
      {/* Logo / Fallback */}
      {item.src ? (
        <div className="relative h-14 w-14">
          <Image
            src={item.src}
            alt={item.name}
            fill
            className="object-contain"
            sizes="56px"
          />
        </div>
      ) : (
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#eef2ff] text-[#2276FF]">
          <span className="font-gambetta text-lg font-bold">
            {item.name.slice(0, 2).toUpperCase()}
          </span>
        </div>
      )}

      <p className="font-roboto text-xs font-medium text-[#475569]">{item.name}</p>
    </div>
  );
}

/* ----------- Main component ----------- */

export default function UiUxToolsTech() {
  const [tab, setTab] = useState<"tools" | "tech" | "type">("tools");

  const items =
    tab === "tools" ? TOOLS : tab === "tech" ? TECHNOLOGIES : TYPOGRAPHY;

  return (
    <section className="bg-[#f5f6f9]">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        {/* Heading */}
        <h2 className="font-gambetta text-center text-3xl font-extrabold leading-tight text-[#0f172a] sm:text-4xl">
          UI/UX Designing <span className="text-[#2276FF]">Tools</span> and{" "}
          <span className="text-[#2276FF]">Technologies</span>
        </h2>
        <p className="font-roboto mt-3 text-center text-sm text-[#64748b]">
          With our Top Technologies your success is guaranteed
        </p>

        {/* Tabs */}
        <div className="mt-8 overflow-x-auto">
          <div
            className="
              mx-auto flex w-max min-w-full items-end gap-2 rounded-xl
              border-b border-black/10 bg-white/60 backdrop-blur
              px-2 pt-2
            "
            role="tablist"
          >
            <TabButton active={tab === "tools"} onClick={() => setTab("tools")}>
              Tools
            </TabButton>
            <div className="h-7 w-px bg-black/10" />
            <TabButton active={tab === "tech"} onClick={() => setTab("tech")}>
              Technologies
            </TabButton>
            <div className="h-7 w-px bg-black/10" />
            <TabButton active={tab === "type"} onClick={() => setTab("type")}>
              Typography
            </TabButton>
          </div>
        </div>

        {/* Panel */}
        <div className="mt-6 rounded-xl bg-white/60 p-4 ring-1 ring-black/10">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((it) => (
              <LogoCard key={it.name} item={it} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
