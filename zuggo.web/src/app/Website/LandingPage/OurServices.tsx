"use client";

import { useState, useId, KeyboardEvent } from "react";
import Image from "next/image";

type Tech = { name: string; src: string };
type Service = {
  id: string;
  title: string;
  blurb: string;
  bullets: string[];
  tags?: string[];
  tech?: Tech[];
  icon: (selected: boolean) => React.ReactNode;
};

/* ===== Icons for each card ===== */
const MobileIcon = ({ selected }: { selected: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" className={selected ? "text-white" : "text-[#2276FF]"}>
    <path fill="currentColor" d="M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm0 3v14h8V5H8Zm4 13.5a1.25 1.25 0 1 0 0-2.5a1.25 1.25 0 0 0 0 2.5Z"/>
  </svg>
);
const SoftwareIcon = ({ selected }: { selected: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" className={selected ? "text-white" : "text-[#2276FF]"}>
    <path fill="currentColor" d="M4 4h16a2 2 0 0 1 2 2v5H2V6a2 2 0 0 1 2-2Zm0 9h10v7H4a2 2 0 0 1-2-2v-5Zm12 0h6v5a2 2 0 0 1-2 2h-4v-7Z"/>
  </svg>
);
const DataAiIcon = ({ selected }: { selected: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" className={selected ? "text-white" : "text-[#2276FF]"}>
    <path fill="currentColor" d="M12 3c5 0 9 1.79 9 4s-4 4-9 4s-9-1.79-9-4s4-4 9-4Zm0 7c5 0 9 1.79 9 4s-4 4-9 4s-9-1.79-9-4s4-4 9-4Zm0 7c5 0 9 1.79 9 4H3c0-2.21 4-4 9-4Z"/>
  </svg>
);
const AiDevIcon = ({ selected }: { selected: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" className={selected ? "text-white" : "text-[#2276FF]"}>
    <path fill="currentColor" d="m12 2l2.2 4.6L19 9l-4.6 2.4L12 16l-2.4-4.6L5 9l4.6-2.4z"/>
    <circle cx="12" cy="12" r="2" fill="currentColor"/>
  </svg>
);
const UiUxIcon = ({ selected }: { selected: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" className={selected ? "text-white" : "text-[#2276FF]"}>
    <path fill="currentColor" d="M3 5h18v2H3zM5 9h10v10H5zM17 9h2v10h-2z"/>
  </svg>
);
const CloudIcon = ({ selected }: { selected: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" className={selected ? "text-white" : "text-[#2276FF]"}>
    <path fill="currentColor" d="M6 19a6 6 0 1 1 9.33-5.58A5 5 0 1 1 18 19H6z"/>
  </svg>
);

/* ===== Data (with tech logos) ===== */
const SERVICES: Service[] = [
  {
    id: "mobile",
    title: "Mobile App Development",
    blurb:
      "User-friendly mobile, tablet, and web apps tailored to your needs. Supports iOS, Android, and cross-platform solutions.",
    bullets: ["Website development", "App development", "Custom software development", "Custom work"],
    tags: ["iOS", "Android", "Flutter", "React Native"],
    icon: (s) => <MobileIcon selected={s} />,
    tech: [
      { name: "React Native", src: "/Group 48.png" },
      { name: "Flutter", src: "/Group 45.png" },
      { name: ".NET", src: "/image 11.png" },
      { name: "Angular", src: "/image 4.png" },
      { name: "MySQL", src: "/Group 4.png" },
    ],
  },
  {
    id: "software",
    title: "Software Development",
    blurb:
      "Custom web and desktop apps with CI/CD pipelines. Maintainable code for long-term growth and velocity.",
    bullets: ["Monolith to microservices", "Clean Architecture", "Test automation", "Cloud-ready"],
    tags: [".NET 8", "Node", "PostgreSQL"],
    icon: (s) => <SoftwareIcon selected={s} />,
    tech: [
      { name: "React Native", src: "/Group 48.png" },
      { name: "Flutter", src: "/Group 45.png" },
      { name: ".NET", src: "/image 11.png" },
      { name: "Angular", src: "/image 4.png" },
      { name: "MySQL", src: "/Group 4.png" },
    ],
  },
  {
    id: "data-ai",
    title: "Data & AI",
    blurb:
      "Analytics pipelines, chatbots, and vector search with compliance in mind. Scalable, secure, and cost-aware AI solutions.",
    bullets: ["ETL pipelines", "Vector search", "RAG chatbots", "MLOps"],
    tags: ["Azure AI", "OpenAI", "LangChain"],
    icon: (s) => <DataAiIcon selected={s} />,
    tech: [
      { name: ".NET", src: "/image 11.png" },
      { name: "Angular", src: "/image 4.png" },
      { name: "MySQL", src: "/Group 4.png" },
    ],
  },
  {
    id: "ai-dev",
    title: "AI Development",
    blurb:
      "Production-grade AI features with evaluation and observability. Guardrails ensure safety, A/B tests validate results.",
    bullets: ["Eval harness", "Guardrails", "Observability", "A/B testing"],
    tags: ["Azure", "OpenAI"],
    icon: (s) => <AiDevIcon selected={s} />,
    tech: [
      { name: ".NET", src: "/image 11.png" },
      { name: "MySQL", src: "/Group 4.png" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud Services",
    blurb:
      "Reliable cloud infrastructure for apps of any scale. Migration, automation, and 24/7 monitoring across AWS, Azure, and GCP.",
    bullets: ["Cloud migration", "DevOps automation", "Scalable architecture", "24/7 monitoring"],
    tags: ["AWS", "Azure", "GCP"],
    icon: (s) => <CloudIcon selected={s} />,
    tech: [
      { name: "AWS", src: "/image 41.png" },
      { name: "Azure", src: "/image 121.png" },
    ],
  },
  {
    id: "uiux",
    title: "UI/UX Designing",
    blurb:
      "From Figma to production code with design systems. Accessible, component-driven designs that scale easily.",
    bullets: ["Design tokens", "Component library", "Accessibility", "Prototyping"],
    tags: ["Figma", "Tailwind", "shadcn/ui"],
    icon: (s) => <UiUxIcon selected={s} />,
    tech: [
      { name: ".NET", src: "/image 11.png" },
      { name: "MySQL", src: "/Group 4.png" },
    ],
  },
];



function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-roboto inline-flex items-center rounded-full border border-[#2276FF]/40 px-3 py-1 text-xs font-medium text-[#2276FF]">
      {children}
    </span>
  );
}

function TechLogo({ src, name }: Tech) {
  return (
    <div className="grid h-12 w-12 place-items-center rounded-full bg-white ring-1 ring-black/10 shadow-sm">
      <Image src={src} alt={name} width={22} height={22} className="h-5 w-5 object-contain" />
    </div>
  );
}

export default function OurServices() {
  const [active, setActive] = useState<string>(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === active)!;
  const groupId = useId();

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const last = SERVICES.length - 1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActive(SERVICES[idx === last ? 0 : idx + 1].id);
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActive(SERVICES[idx === 0 ? last : idx - 1].id);
    }
  };

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <h2 className="font-gambetta text-center text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
          Our Services
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Left: cards */}
          <div role="tablist" aria-label="Service categories" className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {SERVICES.map((s, i) => {
              const selected = s.id === active;
              return (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${groupId}-${s.id}-panel`}
                  id={`${groupId}-${s.id}-tab`}
                  onClick={() => setActive(s.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`group h-60 rounded-3xl border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2276FF]
                    ${selected ? "border-[#2276FF] bg-[#2276FF] text-white shadow-md" : "border-gray-200 bg-gray-50 text-[#2276FF] hover:bg-white"}`}
                >
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-3 text-center">
                    <div className={`grid h-8 w-8 place-items-center rounded-lg ${selected ? "bg-white/20" : "bg-[#2276FF]/10"}`} aria-hidden>
                      {s.icon(selected)}
                    </div>
                    <span className={`font-gambetta text-sm font-semibold leading-tight ${selected ? "text-white" : "text-[#000]"}`}>
                      {s.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: content */}
          <div
            role="tabpanel"
            id={`${groupId}-${activeService.id}-panel`}
            aria-labelledby={`${groupId}-${activeService.id}-tab`}
            className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm md:p-8"
          >
            <h3 className="font-gambetta text-2xl font-bold text-gray-900">{activeService.title}</h3>
            <p className="font-roboto mt-3 max-w-prose text-gray-600">{activeService.blurb}</p>

            {/* bullets */}
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {activeService.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2 text-gray-800">
                  <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2276FF] text-white">
                    <svg width="12" height="12" viewBox="0 0 24 24">
                      <path fill="currentColor" d="m10 15.172 8.071-8.07 1.414 1.413L10 18 4.515 12.515l1.414-1.414z" />
                    </svg>
                  </span>
                  <span className="font-roboto text-sm md:text-base">{b}</span>
                </li>
              ))}
            </ul>

            {/* optional tags */}
            {activeService.tags?.length ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {activeService.tags.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
            ) : null}

            {/* === tech logos row (added back, before CTA) === */}
            {activeService.tech?.length ? (
              <div className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
                {activeService.tech.map((t) => (
                  <TechLogo key={t.name} src={t.src} name={t.name} />
                ))}
              </div>
            ) : null}

            {/* CTA */}
            <div className="mt-8">
              <button className="font-roboto group inline-flex items-center gap-3 rounded-full border border-[#A78BFA] px-5 py-2 font-medium text-gray-900 transition hover:-translate-y-0.5 hover:bg-[#F5F3FF] hover:shadow">
                view more
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2276FF] text-white transition group-hover:translate-x-0.5">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
