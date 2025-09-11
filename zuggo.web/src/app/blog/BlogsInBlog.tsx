"use client";

import Image from "next/image";

type CardProps = {
  title: string;
  linkText: string;
  linkHref: string;
  imgSrc: string;
  description: string;
};

function Card({ title, linkText, linkHref, imgSrc, description }: CardProps) {
  return (
    <div className="relative group rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden flex flex-col p-2 transition hover:shadow-md hover:-translate-y-1 duration-200">
      {/* Image */}
      <div className="relative w-full h-40 sm:h-48">
        <Image src={imgSrc} alt={title} fill className="object-cover" />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900">
          {title}
        </h3>
        <a
          href={linkHref}
          className="mt-1 text-sm sm:text-base font-semibold text-[#2276FF] no-underline hover:text-[#1b5ed6]"
        >
          {linkText}
        </a>

        {/* Description - hidden by default, shown on hover */}
        <p className="mt-2 text-sm text-gray-600 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-40 transition-all duration-300 ease-in-out overflow-hidden">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function BlogsInBlog() {
  const cards: CardProps[] = [
    {
      title: "CNC Work Instructions",
      linkText: "Often Setup Sheets",
      linkHref: "#",
      imgSrc: "/image 187.svg",
      description:
        "Detailed instructions for CNC operators to improve workflow.",
    },
    {
      title: "CNC Machine Setup",
      linkText: "Lathe, Milling Setup Sheets, App",
      linkHref: "#",
      imgSrc: "/image 189.svg",
      description: "Guidelines for setting up CNC machines efficiently.",
    },
    {
      title: "Must have CNC Softwares",
      linkText: "Simplify CNC Machine Shops & Jobs",
      linkHref: "#",
      imgSrc: "/image 190.svg",
      description: "Discover essential software for every CNC shop.",
    },
    {
      title: "Best Manufacturing ERP",
      linkText: "for Small Business",
      linkHref: "#",
      imgSrc: "/image 191.svg",
      description: "Explore ERP tools tailored for manufacturing businesses.",
    },
    {
      title: "About Setup Sheets",
      linkText: "CNC, Lathe, Milling, Tooling, Templates",
      linkHref: "#",
      imgSrc: "/image 193.svg",
      description: "All you need to know about setup sheets in CNC operations.",
    },
    {
      title: "App Development",
      linkText: "for Android and iOS Users/Devices",
      linkHref: "#",
      imgSrc: "/image 195.svg",
      description: "Custom mobile app development for manufacturers.",
    },
  ];

  return (
    <section className="w-full bg-gray-50 py-10">
      <div className="mx-auto max-w-6xl px-4">
        {/* ✅ Flexbox layout so only hovered card expands */}
        <div className="flex flex-wrap gap-6">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="w-full sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)]"
            >
              <Card {...card} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
