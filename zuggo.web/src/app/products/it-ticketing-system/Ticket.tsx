"use client";

import Image from "next/image";

type Tone = "light" | "dark";
type ArrowPos = "right-top" | "right-bottom";

function StepCard({
  tone,
  title,
  body,
  offset, // "up" | "down"
  showArrow = false,
  arrowPos = "right-top",
}: {
  tone: Tone;
  title: string;
  body: string;
  offset: "up" | "down";
  showArrow?: boolean;
  arrowPos?: ArrowPos;
}) {
  const isDark = tone === "dark";
  const bg = isDark ? "bg-[#6E9BFF]" : "bg-[#DCEAFF]";
  const titleColor = isDark ? "text-white" : "text-[#2b63ff]";
  const textColor = isDark ? "text-white/95" : "text-black/80";
  const bump = offset === "up" ? "-translate-y-4 lg:-translate-y-6" : "translate-y-4 lg:translate-y-6";

  return (
    <div className={`relative h-full ${bg} rounded-[18px] ring-1 ring-black/10 shadow-[0_16px_28px_rgba(2,6,23,0.08)] ${bump}`}>
      {/* Card content */}
      <div className="flex h-full flex-col items-center justify-center px-6 pb-7 pt-8 text-center sm:px-7">
        <h3 className={`font-gambetta text-[22px] sm:text-[24px] md:text-[26px] font-extrabold leading-snug ${titleColor}`}>
          {title}
        </h3>
        <p className={`mt-3 text-[14px] sm:text-[15px] leading-6 ${textColor}`}>{body}</p>
      </div>

      {/* Arrow icon (same svg for all), placed to overlap edge */}
      {showArrow && (
        <div
          className={`absolute ${
            arrowPos === "right-top"
              ? "right-4 -top-5 sm:right-6"
              : "right-6 -bottom-6 sm:right-8"
          }`}
        >
          <Image
            src="/Curved Arrow Downward.svg"
            alt=""
            width={56}
            height={56}
            className="h-10 w-10 sm:h-12 sm:w-12 select-none pointer-events-none"
            priority={false}
          />
        </div>
      )}
    </div>
  );
}

export default function Ticket() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 pt-12 sm:pt-16">
        {/* Heading */}
        <header className="text-center">
          <h2 className="font-gambetta text-[34px] sm:text-[44px] md:text-[56px] font-extrabold leading-tight text-[#0b0c10]">
            The IT Ticketing <span className="text-[#2b63ff]">Process</span>
          </h2>
          <p className="mx-auto mt-4 max-w-4xl text-[15px] sm:text-[16px] leading-7 text-black/70">
            The IT Ticketing System streamlines issue management by allowing admins to create detailed
            tickets with urgency, type, and attachments. Tickets are assigned to employees and tracked
            through statuses like open, in progress, or closed. Once resolved, managers review and
            approve before final closure.
          </p>
        </header>

        {/* Steps row */}
        <div className="mt-10 md:mt-12">
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-4 md:gap-0">
            {/* 1 */}
            <StepCard
              tone="light"
              offset="down"
              showArrow
              arrowPos="right-top"
              title="Ticket Submission"
              body="Creating a new ticket when needed to assign"
            />

            {/* 2 */}
            <StepCard
              tone="dark"
              offset="up"
              showArrow
              arrowPos="right-bottom"
              title="Ticket Review & Assignment"
              body="The IT support team/IT manager monitors the new tickets"
            />

            {/* 3 */}
            <StepCard
              tone="light"
              offset="down"
              showArrow
              arrowPos="right-top"
              title="Ticket Completion"
              body="The employee reviews the ticket, reads the instructions, and completes it"
            />

            {/* 4 */}
            <StepCard
              tone="dark"
              offset="up"
              title="Ticket Review & Close"
              body="The IT manager/CHAMPION reviews the ticket work and approves"
            />
          </div>
        </div>

        <div className="pb-12" />
      </div>
    </section>
  );
}
