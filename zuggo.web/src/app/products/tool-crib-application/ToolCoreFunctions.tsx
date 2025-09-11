// app/components/ToolCoreFunctions.tsx
"use client";

import Image from "next/image";
import Link from "next/link";

type Item = {
  title: string;
  desc: string;
  iconSrc: string;   // <-- path to your SVG in /public
  alt: string;
  href?: string;     // <-- optional: make the whole card clickable
  flip?: boolean;    // place icon on the right on md+
};

export default function ToolCoreFunctions() {
  const items: Item[] = [
    {
      title: "Departments",
      iconSrc: "/image 153.svg", // <-- put your file in /public
      alt: "Departments icon",
      href: "/departments",        // optional; remove if no link
      desc:
        "The ToolCrib application’s department feature provides a structured way to manage products across operations. It organizes products by departments such as LATHE, MILL, QUALITY, GRIND, GEAR, and BENCH, ensuring efficient management for multiple machine processes.",
    },
    {
      title: "Tool Crib Manager",
      iconSrc: "/image 153.svg",     // <-- your second SVG
      alt: "Tool Crib Manager icon",
      href: "/manager",            // optional; remove if no link
      flip: true,
      desc:
        "The ToolCrib Manager oversees all processes with easy access to details and reports. Managers can check product availability, identify shortages or issues, and efficiently manage inventory and operations.",
    },    {
      title: "Departments",
      iconSrc: "/image 153.svg", // <-- put your file in /public
      alt: "Departments icon",
      href: "/departments",        // optional; remove if no link
      desc:
        "The ToolCrib application’s department feature provides a structured way to manage products across operations. It organizes products by departments such as LATHE, MILL, QUALITY, GRIND, GEAR, and BENCH, ensuring efficient management for multiple machine processes.",
    },  {
      title: "Tool Crib Manager",
      iconSrc: "/image 153.svg",     // <-- your second SVG
      alt: "Tool Crib Manager icon",
      href: "/manager",            // optional; remove if no link
      flip: true,
      desc:
        "The ToolCrib Manager oversees all processes with easy access to details and reports. Managers can check product availability, identify shortages or issues, and efficiently manage inventory and operations.",
    }, 

    
  ];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 pt-12 sm:pt-14 md:pt-16">
        <header className="text-center">
          <h2 className="font-gambetta text-[34px] sm:text-[44px] md:text-[56px] leading-tight font-extrabold">
            <span className="text-[#0b0c10]">Tool Crib Application </span>
            <span className="text-[#2b63ff]">Core Functions</span>
          </h2>
        </header>

        <div className="mt-8 space-y-6 md:mt-10">
          {items.map((it) => (
            <Card key={it.title} item={it} />
          ))}
        </div>

        <div className="pb-10 md:pb-14" />
      </div>
    </section>
  );
}

function Card({ item }: { item: Item }) {
  const content = (
    <article className="rounded-[22px] bg-white p-6 sm:p-8 md:p-10 ring-1 ring-black/15 shadow-[0_10px_28px_rgba(2,6,23,0.06)] transition hover:shadow-[0_14px_34px_rgba(2,6,23,0.10)]">
      <div
        className={`grid items-center gap-6 sm:gap-8 md:gap-10 ${
          item.flip ? "md:grid-cols-[1fr_180px]" : "md:grid-cols-[180px_1fr]"
        }`}
      >
        {/* Icon */}
        <div className={`flex justify-center ${item.flip ? "md:order-2" : "md:order-1"}`}>
          <div className="h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32">
            <Image
              src={item.iconSrc}
              alt={item.alt}
              width={128}
              height={128}
              className="h-full w-full object-contain"
              priority={false}
            />
          </div>
        </div>

        {/* Text */}
        <div className={`${item.flip ? "md:order-1" : "md:order-2"} text-center`}>
          <h3 className="font-gambetta text-[#2b63ff] text-[28px] sm:text-[34px] md:text-[40px] font-extrabold">
            {item.title}
          </h3>
          <p className="mt-3 text-[15px] sm:text-[16px] leading-7 text-black/80">{item.desc}</p>
        </div>
      </div>
    </article>
  );

  // If href is provided, make the whole card clickable
  return item.href ? (
    <Link href={item.href} className="block">{content}</Link>
  ) : (
    content
  );
}
