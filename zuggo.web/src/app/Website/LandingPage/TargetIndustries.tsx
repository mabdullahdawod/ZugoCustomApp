"use client";

import Image from "next/image";

type Industry = {
  title: string;
  bullets: string[];
  bg: string; // path under /public
};

const INDUSTRIES: Industry[] = [
  {
    title: "E-commerce",
    bullets: [
      "Social Commerce",
      "Subscription-Based E commerce",
      "Market placement Platforms",
      "Digital Goods E-commerce",
    ],
     bg: "/grocery.jpg",


  },
  {
    title: "Food & Grocery",
    bullets: [
      "Grocery Delivery App",
      "Meal Kit Delivery Services",
      "People And Cooking Apps",
      "Food Waste Management Apps",
    ],
    bg: "/grocery.jpg",
  },
  {
    title: "Healthcare",
    bullets: [
      "Telemedicine Platform",
      "Healthcare CRM",
      "Medical Billing App",
      "Patient Portals",
    ],
    bg: "/healthcare.jpg",
  },
];

function CTA({ label = "Explore more" }: { label?: string }) {
  return (
    <span
      className="
        font-roboto inline-flex items-center justify-between rounded-full
        border px-4 py-2 text-sm font-semibold transition
        border-[#2276FF] text-[#0f172a] bg-white/80 backdrop-blur
        group-hover:text-white group-hover:border-white/60 group-hover:bg-white/10
      "
    >
      {label}
      <span
        className="
          ml-3 grid h-8 w-8 place-items-center rounded-full
          bg-[#2276FF] text-white transition
          group-hover:bg-white group-hover:text-[#2276FF]
        "
      >
        →
      </span>
    </span>
  );
}

function IndustryCard({ item }: { item: Industry }) {
  return (
    <article
      className="
        group relative overflow-hidden rounded-[22px]
        bg-[#f5f6f9] ring-1 ring-black/10
        h-[560px] sm:h-[600px] flex flex-col justify-between
        px-10 py-12 transition-shadow duration-300 hover:shadow-xl
      "
    >
      {/* Hover background image (sits above card background) */}
      <Image
        src={item.bg}
        alt=""
        fill
        className="
          object-cover
          opacity-0 scale-[1.05]
          transition duration-700 ease-[cubic-bezier(.2,.8,.2,1)]
          group-hover:opacity-100 group-hover:scale-100
        "
        priority={false}
      />

      {/* Subtle overlay so text stays readable (above the image) */}
      <div
        className="
          pointer-events-none absolute inset-0
          bg-gradient-to-b from-black/10 via-black/5 to-transparent
          opacity-0 transition duration-700 group-hover:opacity-100
        "
      />

      <div>
        <h3
          className="
            font-gambetta text-[32px] sm:text-[34px] font-extrabold tracking-tight
            text-[#0f172a] transition-colors group-hover:text-white
          "
        >
          {item.title}
        </h3>

        {/* Perfectly aligned custom bullets */}
        <ul className="mt-6 space-y-3">
          {item.bullets.map((b) => (
            <li
              key={b}
              className="
                font-roboto relative pl-6 text-[15px] leading-7
                text-[#475569] transition-colors group-hover:text-white/90
                before:absolute before:left-0 before:top-[0.85em]
                before:h-1.5 before:w-1.5 before:rounded-full
                before:bg-[#2276FF] group-hover:before:bg-white
                before:content-['']
              "
            >
              {b}
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-10">
        <CTA />
      </div>

      {/* Border highlight on hover */}
      <div
        className="
          pointer-events-none absolute inset-0 rounded-[22px]
          ring-1 ring-black/10 group-hover:ring-white/40 transition
        "
      />
    </article>
  );
}


export default function TargetIndustries() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <h2 className="font-gambetta text-center text-[34px] sm:text-4xl md:text-5xl font-extrabold leading-tight text-[#0f172a]">
          Expertise in <span className="text-[#2276FF]">Software Development</span>
          <br />
          Across Multiple Industries
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((it) => (
            <IndustryCard key={it.title} item={it} />
          ))}
        </div>
      </div>
    </section>
  );
}
