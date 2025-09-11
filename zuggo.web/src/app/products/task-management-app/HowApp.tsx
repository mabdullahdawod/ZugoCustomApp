// app/components/howapp.tsx
"use client";

import Image from "next/image";

type Item = { no: string; title: string; desc: string };

const ITEMS: Item[] = [
  {
    no: "01",
    title: "Task Selection",
    desc:
      "The app facilitates the organization, prioritization, and tracking of tasks within teams and organizations.",
  },
  {
    no: "02",
    title: "Task Assign",
    desc:
      "Enables efficient task assignment and tracking between employees or teams.",
  },
  {
    no: "03",
    title: "Task Progress",
    desc:
      "Supports managing projects, workflows, and deadlines.",
  },
  {
    no: "04",
    title: "Task Review & Close",
    desc:
      "Facilitates setting task priorities (e.g., high, medium, low) to ensure focus on the most critical items.",
  },
];

export default function HowApp() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 pt-10 sm:pt-12 md:pt-14 lg:pt-16">
        {/* Heading */}
        <header className="text-center">
          <h2 className="font-gambetta text-[34px] sm:text-[44px] md:text-[56px] font-extrabold leading-tight">
            How Task App <span className="text-[#2b63ff]">Works</span>
          </h2>
        </header>

        {/* Two-column content */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 items-start gap-10 lg:gap-14">
          {/* LEFT — Illustration */}
          <div className="flex justify-center md:justify-start">
            {/* Replace src with your actual file if different */}
            <Image
              src="/image 157.svg"
              alt="Task list illustration"
              width={600}
              height={470}
              className="h-auto max-w-full"
              priority
            />
          </div>

          {/* RIGHT — Text + bullets */}
          <div className="md:pl-4 lg:pl-6">
            <p className="text-[15px] sm:text-[16px] leading-7 text-black/80 mb-6">
              The Task App manages one-time and recurring tasks by allowing managers to
              assign, prioritize, and track progress. Employees can update task status,
              while the system records completions and provides reports for analysis and history.
            </p>

            <ul className="space-y-5">
              {ITEMS.map((it) => (
                <li key={it.no} className="flex items-start gap-3">
                  <span className="mt-[2px] inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#2b63ff] text-white text-[12px] font-bold">
                    {it.no}
                  </span>
                  <div>
                    <p className="font-extrabold text-[16px] sm:text-[17px]">{it.title}</p>
                    <p className="text-[15px] text-black/70 leading-6">{it.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pb-12" />
      </div>
    </section>
  );
}
