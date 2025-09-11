"use client";

type Item = {
  company: string;
  author: string;
  body: string[];
};

const ITEMS: Item[] = [
  {
    company: "CAMCO Manufacturing Inc.",
    author: "Rich Arnold.",
    body: [
      "Their Manufacturing ERP manages all aspects of our business e.g. shop floor management, machine jobs, human resources, tasks, IT administration, Tooling, quality, quantity, quoting, etc.",
      "After developing the custom ERP according to our needs, we have experienced up to 32% increase in our production and overall product quality.",
    ],
  },
  {
    company: "CAMCO Manufacturing Inc.",
    author: "Rich Arnold.",
    body: [
      "Their Manufacturing ERP manages all aspects of our business e.g. shop floor management, machine jobs, human resources, tasks, IT administration, Tooling, quality, quantity, quoting, etc.",
      "After developing the custom ERP according to our needs, we have experienced up to 32% increase in our production and overall product quality.",
    ],
  },
  {
    company: "CAMCO Manufacturing Inc.",
    author: "Rich Arnold.",
    body: [
      "Their Manufacturing ERP manages all aspects of our business e.g. shop floor management, machine jobs, human resources, tasks, IT administration, Tooling, quality, quantity, quoting, etc.",
      "After developing the custom ERP according to our needs, we have experienced up to 32% increase in our production and overall product quality.",
    ],
  },
];

/** Decorative images used per card (bottom-right). Put these in /public */
const CARD_BGS = ["/Group-5.png", "/Group-6.png", "/cardbk-1.png"];

function CTAButton({ label = "Get started" }: { label?: string }) {
  return (
    <button
      className="
        font-roboto group/btn inline-flex items-center justify-between rounded-full
        border border-blue-500/60 px-4 py-2 text-sm font-semibold
        text-[#0f172a] transition-colors
        hover:bg-[#1e40af] hover:text-white
        group-hover:bg-[#1e40af] group-hover:text-white
      "
    >
      {label}
      <span
        className="
          ml-3 grid h-8 w-8 place-items-center rounded-full bg-blue-600
          transition-colors group-hover/btn:bg-blue-800
        "
      />
    </button>
  );
}

function Card({ item, bg }: { item: Item; bg: string }) {
  return (
    <article
      className="
        group relative overflow-hidden
        rounded-[28px] p-6 sm:p-7 shadow-sm ring-1 ring-blue-200/60
        bg-[#cfe0ff]/40 text-[#0f172a] transition-colors duration-300
        hover:bg-[#1e3a8a] hover:text-white
      "
    >
      {/* Decorative image anchored bottom-right */}
      <div
        aria-hidden
        className="
          pointer-events-none absolute bottom-0 right-0
          h-[80%] w-[88%] bg-no-repeat bg-right-bottom
          opacity-90 transition-opacity duration-300
          group-hover:opacity-100
        "
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "90% auto",
        }}
      />

      <h4 className="font-gambetta relative z-[1] text-sm font-extrabold tracking-wide transition-colors">
        {item.company}
      </h4>

      <h3
        className="
          font-gambetta relative z-[1] text-2xl font-extrabold leading-tight
          text-[#2276FF] transition-colors
          group-hover:text-white
        "
      >
        {item.author}
      </h3>

      <div className="relative z-[1] mt-4 space-y-4">
        {item.body.map((p, i) => (
          <p key={i} className="font-roboto leading-7 transition-colors">
            {p}
          </p>
        ))}
      </div>

      <div className="relative z-[1] mt-5">
        <CTAButton />
      </div>
    </article>
  );
}

export default function SuccessStories() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        <h2 className="font-gambetta text-center text-2xl font-extrabold tracking-tight text-[#0f172a] sm:text-3xl">
          Success Stories from <span className="text-[#2276FF]">Satisfied</span> Clients
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((it, idx) => (
            <Card key={idx} item={it} bg={CARD_BGS[idx % CARD_BGS.length]} />
          ))}
        </div>
      </div>
    </section>
  );
}
