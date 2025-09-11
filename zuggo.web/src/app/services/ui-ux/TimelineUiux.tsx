"use client";

import Image from "next/image";

export default function TimelineUiux() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6 text-center">
        {/* Heading */}
        <h2 className="font-gambetta text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
          Kickstart Your Project with{" "}
          <span className="text-[#2276FF]">Zuggo&apos;s Reliable</span>{" "}
          <span className="text-[#0f172a]">UI/UX Process</span>
        </h2>

        {/* Sub-heading */}
        <p className="font-roboto mt-4 max-w-2xl mx-auto text-[15px] leading-7 text-gray-500">
          Begin your project journey with InvoZone&apos;s trusted UI/UX process.
          We follow a straightforward procedure to ensure efficient progress.
        </p>

        {/* Responsive image container */}
        <div className="relative mt-12 w-full">
          <Image
            src="/reliable_ui_ux_process_3e58dabaa4.svg" // replace with your cropped timeline image
            alt="UI/UX Process Timeline"
            width={1200}
            height={600}
            className="mx-auto h-auto w-full max-w-5xl"
            priority
          />
        </div>
      </div>
    </section>
  );
}
