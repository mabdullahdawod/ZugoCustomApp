// app/components/CostingFlow.tsx
"use client";

type Tone = "light" | "dark";

function Card({
  tone,
  title,
  body,
  className = "",
}: {
  tone: Tone;
  title: string;
  body: string;
  className?: string;
}) {
  const isDark = tone === "dark";
  const bg = isDark ? "bg-[#6E9BFF]" : "bg-[#DCEAFF]";
  const titleColor = isDark ? "text-white" : "text-[#2b63ff]";
  const textColor = isDark ? "text-white/95" : "text-black/70";

  return (
    <div
      className={`rounded-2xl ${bg} ring-1 ring-black/10 shadow-[0_12px_24px_rgba(2,6,23,0.10)] ${className}`}
    >
      <div className="px-5 py-4 sm:px-6 sm:py-5 text-center">
        <h3 className={`font-gambetta text-[15px] sm:text-[16px] font-extrabold ${titleColor}`}>
          {title}
        </h3>
        <p className={`mt-2 text-[13px] sm:text-[14px] leading-6 ${textColor}`}>{body}</p>
      </div>
    </div>
  );
}

export default function CostingFlow() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 pt-10 sm:pt-12">
        {/* Heading */}
        <header className="text-center">
          <h2 className="font-gambetta text-[28px] sm:text-[36px] md:text-[44px] font-extrabold leading-tight">
            How the Costing System <span className="text-[#2b63ff]">Works</span>
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-[14px] sm:text-[15px] leading-7 text-black/70">
            Our costing software streamlines the entire order lifecycle, starting from quote
            requests to production execution and delivery. This ensures complete visibility and
            control over job costing, profitability, and reporting.
          </p>
        </header>

        {/* Mobile — simple vertical stack */}
        <div className="mt-8 space-y-4 md:hidden">
          <Card
            tone="light"
            title="Ticket Submission"
            body="Creating a new ticket when needed to assign"
          />
          <Card
            tone="dark"
            title="Ticket Review & Assignment"
            body="The IT support team/IT manager monitors the new tickets"
          />
          <Card
            tone="light"
            title="Ticket Submission"
            body="Creating a new ticket when needed to assign"
          />
        </div>

        {/* Desktop/Tablet — centered, slight vertical overlap like the mock */}
        <div className="relative mt-10 hidden md:block">
          {/* fixed height to place the three layers comfortably */}
          <div className="relative h-[255px] lg:h-[270px]">
            {/* 1 — top card */}
            <Card
              tone="light"
              title="Ticket Submission"
              body="Creating a new ticket when needed to assign"
              className="absolute left-1/2 -translate-x-1/2 top-0 w-[620px] max-w-[78vw] z-10"
            />

            {/* 2 — middle card (raised above others) */}
            <Card
              tone="dark"
              title="Ticket Review & Assignment"
              body="The IT support team/IT manager monitors the new tickets"
              className="absolute left-1/2 -translate-x-1/2 top-[84px] w-[620px] max-w-[78vw] z-20 shadow-[0_16px_28px_rgba(2,6,23,0.16)]"
            />

            {/* 3 — bottom card */}
            <Card
              tone="light"
              title="Ticket Submission"
              body="Creating a new ticket when needed to assign"
              className="absolute left-1/2 -translate-x-1/2 top-[168px] w-[620px] max-w-[78vw] z-10"
            />
          </div>
        </div>

        <div className="pb-10" />
      </div>
    </section>
  );
}
