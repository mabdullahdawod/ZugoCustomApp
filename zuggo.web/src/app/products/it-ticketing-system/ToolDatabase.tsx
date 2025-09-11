// app/components/tooldatabase.tsx
"use client";

import Image from "next/image";

export default function ToolDatabase() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 pt-10 sm:pt-14 md:pt-16">
        {/* Heading */}
        <header className="text-center">
          <h2 className="font-gambetta text-[34px] sm:text-[44px] md:text-[56px] leading-tight font-extrabold">
            <span className="text-[#2b63ff]">IT Ticketing System</span>{" "}
            <span className="text-[#0b0c10]">Features</span>
          </h2>
          <p className="mx-auto mt-4 max-w-4xl text-center text-[15px] sm:text-[16px] leading-7 text-black/70">
            The IT Ticketing System provides a centralized platform for managing IT support
            requests. It allows employees to submit issues while enabling IT teams to track,
            prioritize, assign, and resolve tickets efficiently, ensuring no request is overlooked.
          </p>
        </header>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:gap-8 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 */}
          <article className="h-full rounded-[22px] bg-[#DCEAFF] p-8 sm:p-10 shadow-[0_18px_36px_rgba(2,6,23,0.08)] ring-1 ring-black/10">
            <div className="mx-auto mb-6 grid h-28 w-28 place-items-center sm:h-32 sm:w-32 md:h-36 md:w-36">
              {/* ⬇️ image kept exactly as you had it */}
              <Image
                src="/image160.svg"
                alt="Ticket add icon"
                width={160}
                height={160}
                className="h-full w-full object-contain"
                priority={false}
              />
            </div>

            <h3 className="text-center font-gambetta text-[26px] sm:text-[30px] md:text-[34px] font-extrabold text-[#2b63ff]">
              Entering New Ticket
            </h3>

            <p className="mx-auto mt-4 max-w-[560px] text-center text-[15px] leading-7 text-black/80">
              The Submit/Add New Ticket section lets users create tickets with details like ticket ID,
              description, assigned employee, urgency, and type. It also supports contact info, file or
              image uploads, and displays recently submitted tickets with ID, submitter, and description.
            </p>
          </article>

          {/* Card 2 */}
          <article className="h-full rounded-[22px] bg-[#DCEAFF] p-8 sm:p-10 shadow-[0_18px_36px_rgba(2,6,23,0.08)] ring-1 ring-black/10">
            <div className="mx-auto mb-6 grid h-28 w-28 place-items-center sm:h-32 sm:w-32 md:h-36 md:w-36">
              {/* ⬇️ image kept exactly as you had it */}
              <Image
                src="/image160.svg"
                alt="View edit icon"
                width={160}
                height={160}
                className="h-full w-full object-contain"
                priority={false}
              />
            </div>

            <h3 className="text-center font-gambetta text-[26px] sm:text-[30px] md:text-[34px] font-extrabold text-[#2b63ff]">
              View/Edit Tickets
            </h3>

            <p className="mx-auto mt-4 max-w-[560px] text-center text-[15px] leading-7 text-black/80">
              The View/Edit Tickets section gives a complete overview of each ticket, including
              submitter, assignee, dates, status, and related projects. IT managers can add
              descriptions, notes, images, and file uploads when assigning or updating tickets.
            </p>
          </article>

          {/* Card 3 */}
          <article className="h-full rounded-[22px] bg-[#DCEAFF] p-8 sm:p-10 shadow-[0_18px_36px_rgba(2,6,23,0.08)] ring-1 ring-black/10">
            <div className="mx-auto mb-6 grid h-28 w-28 place-items-center sm:h-32 sm:w-32 md:h-36 md:w-36">
              {/* ⬇️ image kept exactly as you had it */}
              <Image
                src="/image160.svg"
                alt="Admin section icon"
                width={160}
                height={160}
                className="h-full w-full object-contain"
                priority={false}
              />
            </div>

            <h3 className="text-center font-gambetta text-[26px] sm:text-[30px] md:text-[34px] font-extrabold text-[#2b63ff]">
              Admin Section
            </h3>

            <p className="mx-auto mt-4 max-w-[560px] text-center text-[15px] leading-7 text-black/80">
              The Admin Section allows IT admins and managers to manage ticket types, users,
              permissions, and settings. It provides access to ticket databases, detailed reports,
              analytics, and insights such as new or closed tickets in the last 28 days.
            </p>
          </article>
        </div>

        <div className="pb-10 md:pb-14" />
      </div>
    </section>
  );
}
