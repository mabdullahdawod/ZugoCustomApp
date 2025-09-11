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
            <span className="text-[#0b0c10]">ToolCrib </span>
            <span className="text-[#2b63ff]">Database</span>
          </h2>
        </header>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:gap-8 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: QRNs Section */}
          <article className="h-full rounded-[22px] bg-[#DCEAFF] p-8 sm:p-10 shadow-[0_18px_36px_rgba(2,6,23,0.08)] ring-1 ring-black/10">
            <div className="mx-auto mb-6 grid h-28 w-28 place-items-center sm:h-32 sm:w-32 md:h-36 md:w-36">
              <Image
                src="/image160.svg"
                alt="QR code icon"
                width={160}
                height={160}
                className="h-full w-full object-contain"
                priority={false}
              />
            </div>

            <h3 className="text-center font-gambetta text-[26px] sm:text-[30px] md:text-[34px] font-extrabold text-[#2b63ff]">
              QRNs Section
            </h3>

            <p className="mx-auto mt-4 max-w-[560px] text-center text-[15px] leading-7 text-black/80">
              View Options allow users to browse all products and gauges while using powerful search
              features. These include general search, QRN or serial number search, location-based
              search, and additional field filters for more accurate results.
            </p>
          </article>

          {/* Card 2: Tool Kits Section */}
          <article className="h-full rounded-[22px] bg-[#DCEAFF] p-8 sm:p-10 shadow-[0_18px_36px_rgba(2,6,23,0.08)] ring-1 ring-black/10">
            <div className="mx-auto mb-6 grid h-28 w-28 place-items-center sm:h-32 sm:w-32 md:h-36 md:w-36">
              <Image
                src="/image160.svg"
                alt="Toolkit icon"
                width={160}
                height={160}
                className="h-full w-full object-contain"
                priority={false}
              />
            </div>

            <h3 className="text-center font-gambetta text-[26px] sm:text-[30px] md:text-[34px] font-extrabold text-[#2b63ff]">
              Tool Kits Section
            </h3>

            <p className="mx-auto mt-4 max-w-[560px] text-center text-[15px] leading-7 text-black/80">
              Tool Kits Section with fields like Shop Order Number to manage and track orders, Part
              Number to track parts associated with orders, Search Options to search for Kit/Multiple
              options for kit search, and Tool Kits Status Report to generate reports on the status
              of tool kits.
            </p>
          </article>

          {/* Card 3: Transaction Section */}
          <article className="h-full rounded-[22px] bg-[#DCEAFF] p-8 sm:p-10 shadow-[0_18px_36px_rgba(2,6,23,0.08)] ring-1 ring-black/10">
            <div className="mx-auto mb-6 grid h-28 w-28 place-items-center sm:h-32 sm:w-32 md:h-36 md:w-36">
              <Image
                src="/image160.svg"
                alt="Transactions icon"
                width={160}
                height={160}
                className="h-full w-full object-contain"
                priority={false}
              />
            </div>

            <h3 className="text-center font-gambetta text-[26px] sm:text-[30px] md:text-[34px] font-extrabold text-[#2b63ff]">
              Transaction Section
            </h3>

            <p className="mx-auto mt-4 max-w-[560px] text-center text-[15px] leading-7 text-black/80">
              The Transaction Section provides quick access to core Tool Crib functions, including
              daily inventory management, full transaction history, and advanced search options such
              as history by QRN, SO#, Gage ID, or employee.
            </p>
          </article>
        </div>

        <div className="pb-10 md:pb-14" />
      </div>
    </section>
  );
}
