"use client";

import { useState } from "react";

type FAQ = { q: string; a: string };

const ITEMS: FAQ[] = [
  {
    q: "What is UI/UX design service?",
    a: "UI focuses on the visual layer (layout, typography, color, components), while UX focuses on solving user problems end-to-end (flows, architecture, research, testing). Together they deliver products that are both usable and delightful."
  },
  {
    q: "What does a UI/UX Designer do?",
    a: "They research users, define personas and journeys, create information architecture, design wireframes and high-fidelity UIs, build interactive prototypes, run usability tests, and collaborate with engineering to ship the final product."
  },
  {
    q: "How much does a UI/UX designer cost?",
    a: "Costs vary by scope and seniority. Typical ranges are $35–$80/hr for mid-level and $80–$150/hr for senior/lead. We also offer fixed-price packages once the scope is defined."
  },
  {
    q: "What is the difference between UI and UX design?",
    a: "UI is how it looks and behaves on the screen; UX is how it works to solve user goals. A great product needs both: clear interaction design + a coherent end-to-end experience."
  }
];

function PlusIcon({ open }: { open: boolean }) {
  return (
    <span
      className={[
        "grid h-6 w-6 place-items-center rounded-full",
        "bg-[#1e40af] text-white transition-transform",
        open ? "rotate-45" : "rotate-0"
      ].join(" ")}
      aria-hidden
    >
      +
    </span>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex((current) => (current === i ? null : i));
  };

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
        <h2 className="font-gambetta text-center text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0f172a]">
          <span className="text-[#2276FF]">Frequently</span> Ask Questions
        </h2>

        <ul className="mt-8 space-y-5">
          {ITEMS.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <li key={i} className="rounded-2xl bg-gray-100">
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="
                    flex w-full items-center justify-between gap-4
                    rounded-2xl px-5 py-4 text-left
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2276FF]
                  "
                >
                  <span className="font-gambetta text-sm sm:text-base font-semibold text-[#0f172a]">
                    {item.q}
                  </span>
                  <PlusIcon open={isOpen} />
                </button>

                <div
                  className={[
                    "grid overflow-hidden px-5 transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  ].join(" ")}
                >
                  <div className="min-h-0">
                    <div className="font-roboto pb-5 pr-2 text-sm leading-7 text-[#334155]">
                      {item.a}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
