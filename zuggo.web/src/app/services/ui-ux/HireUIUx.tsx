"use client";

import Image from "next/image";

type Option = {
  label: string;
  lines?: string[];
  icon: string; // path to your image
};

const OPTIONS: Option[] = [
  {
    label: "Project-Based",
    icon: "/collaboration-project-based-3685b138a850f13df14803918ace6919.svg",
  },
  {
    label: "Hire Developers on",
    lines: ["Hourly Basis"],
    icon: "/collaboration-hourly-56141a94876cd595a6927dfa53c4c46e.svg",
  },
  {
    label: "Dedicated Team of",
    lines: ["Developers"],
    icon: "/collaboration-team-cbab9433f82f6d9f31fb2c73a5286541.svg",
  },
  {
    label: "I'm not sure",
    icon: "/collaboration-ask-1e39e0004eba7d817dc000730173b2b8.svg",
  },
];

function Bubble({ opt }: { opt: Option }) {
  return (
    <div className="group flex w-full flex-col items-center text-center">
      {/* Bigger Icon */}
      <Image
        src={opt.icon}
        alt={opt.label}
        width={90}   // Increased from 60
        height={90}  // Increased from 60
        className="drop-shadow-sm transition-transform duration-300 group-hover:-translate-y-2"
      />

      {/* Label(s) */}
      <div className="font-gambetta mt-4 text-base font-semibold text-[#0f172a]">
        {opt.label}
        {opt.lines?.map((l) => (
          <div key={l}>{l}</div>
        ))}
      </div>
    </div>
  );
}

export default function HireUIUx() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
        {/* Heading */}
        <h2 className="font-gambetta text-center text-4xl font-extrabold tracking-tight text-[#0f172a] sm:text-5xl">
          Hire <span className="text-[#2276FF]">UI UX Designers</span>
        </h2>
        <p className="font-roboto mt-4 text-center text-lg text-[#475569]">
          Flexible hiring options tailored to your design and development needs.
        </p>

        {/* Options */}
        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-x-16 gap-y-14 sm:grid-cols-4">
          {OPTIONS.map((opt) => (
            <Bubble key={opt.label} opt={opt} />
          ))}
        </div>
      </div>
    </section>
  );
}
