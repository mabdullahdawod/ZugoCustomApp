"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";

type Feature = { n: string; title: string; desc: string };

const FEATURES: Feature[] = [
  {
    n: "01",
    title: "Ticket Creation",
    desc: "The Zuggo IT Ticketing System allows users to submit support requests by opening a ticket using the “Create New Ticket Section” for submitting new tickets, such as a unique ticket number, description of the issue, employee selection, urgency, and ticket type.",
  },
  {
    n: "02",
    title: "Categorization & Prioritization",
    desc: "The app enables sorting tickets based on “Ticket Type” and “Urgency” during the ticket creation process. The system empowers IT teams to prioritize these tickets. The admin section allows IT admins and managers to manage the ticket type, further supporting categorization.",
  },
  {
    n: "03",
    title: "Assignment & Tracking",
    desc: "The System simplifies assigning tickets to appropriate agents through the “Employee selection” field when entering a new ticket and provides a comprehensive overview of each ticket, including who it’s assigned to and its current status (open, closed, in progress, or awaiting approval).",
  },
  {
    n: "04",
    title: "Resolution & Closure",
    desc: "The Zuggo IT Ticketing System is designed to manage the entire lifecycle of IT tasks, including resolution, and displays open and close dates. The process involves “Ticket Completion” by the assigned employee and subsequent “Ticket Review & Close” by the IT manager/CHAMPION.",
  },
  {
    n: "05",
    title: "IT Project Management",
    desc: "The IT System also used to manage the entire IT project and provides details about each ticket, including the “Ticket and Project associated”. The system is described as being able to organize and assign IT administration tasks and projects and helps manage the lifecycle of IT tasks/projects.",
  },
  {
    n: "06",
    title: "Reporting & Analytics",
    desc: "The admin section provides access to tickets/project reports, total tickets (including the ticket database and details on closed tickets), and data on new/closed tickets. The system offers comprehensive reports/analytics to track key metrics and potentially identify trends in the support process.",
  },
];

export default function CoreFeatures() {
  const firstCardRef = useRef<HTMLLIElement>(null);
  const [spacerHeight, setSpacerHeight] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const el = firstCardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const verticalGap = 20;
      const perCard = rect.height + verticalGap;

      const extra = perCard * (FEATURES.length - 1);
      setSpacerHeight(extra + 48);
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (firstCardRef.current) ro.observe(firstCardRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div className="relative bg-[#fff]">
      {/* 🔵 Centered Heading */}
      <header className="flex items-center justify-center text-center py-12 sm:py-16">
        <h1 className="font-gambetta font-extrabold leading-tight text-[#0b0c10] text-[28px] sm:text-[40px] md:text-[50px]">
          Zuggo IT Ticket Management System{" "}
          <span className="text-[#2276FF]">Core Features</span>
        </h1>
      </header>

      {/* 🔵 Section with features */}
      <section className="relative isolate sm:rounded-t-[100px] pb-20">
        {/* Background */}
        <Image
          src="/sticky notes.svg"
          alt=""
          fill
          priority
          className="pointer-events-none -z-10 object-cover object-top"
        />

        <div className="mx-auto max-w-7xl px-6 pt-14 sm:pt-20">
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[minmax(250px,360px)_1fr] lg:gap-14">
            {/* LEFT Small Heading */}
            <div className="md:pt-3">
              <h2 className="font-gambetta text-[30px] font-extrabold leading-tight text-[#0B0C10] sm:text-[36px]">
                Core
                <br />
                <span className="text-[#2276FF] underline underline-offset-4">
                  Features
                </span>
              </h2>
            </div>

            {/* RIGHT Sticky Cards */}
            <div className="relative">
              <ul className="space-y-5">
                {FEATURES.map((it, idx) => {
                  const bg = idx % 2 === 0 ? "bg-white" : "bg-[#EFEFEF]";

                  return (
                    <li
                      key={it.n}
                      className="sticky top-24"
                      style={{ zIndex: 10 + idx }}
                      ref={idx === 0 ? firstCardRef : undefined}
                    >
                      <article
                        className={[
                          "rounded-2xl p-5 sm:p-6 ring-1 ring-black/5 shadow-sm backdrop-blur",
                          bg,
                        ].join(" ")}
                      >
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-8 min-w-[2rem] items-center justify-center rounded-md bg-[#2B63FF] px-2 text-[12px] font-bold text-white">
                            {it.n}
                          </span>
                          <h3 className="font-gambetta text-[18px] sm:text-[19px] font-extrabold leading-6 text-[#0B0C10]">
                            {it.title}
                          </h3>
                        </div>

                        <p className="mt-3 max-w-3xl text-[13.5px] leading-6 text-[#0B0C10]/70 sm:text-[14px] sm:leading-7">
                          {it.desc}
                        </p>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
