"use client";

import Image from "next/image";

type Benefit = {
  title: string;
  body: string;
  icon: string; // now just a path to your icon image
};

const BENEFITS: Benefit[] = [
  {
    title: "User Satisfaction",
    body:
      "We aim to enhance user satisfaction by creating smooth, engaging, and user-friendly designs. We prioritize user needs and preferences.",
    icon: "/Mobile_App_UI_UX_Design_9575b5fc4d.svg",
  },
  {
    title: "User Experience",
    body:
      "Our UI/UX is tailored to identify user needs and pain points to help businesses deliver exceptional user experiences.",
     icon: "/HCI_Design_64f649df62.svg",
  },
  {
    title: "Efficient Design",
    body:
      "We are committed to providing efficient designs and meeting your expectations. Our UI/UX services help you stand out and set new industry standards.",
    icon: "/UI_UX_Brand_Identity_2aa3dc4de6.svg",
  },
];

export default function BenefitsUIUx() {
  return (
    <section className="bg-[#f9fafb]"> {/* light grey background */}
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        {/* Heading */}
        <h2 className="font-gambetta text-center text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl">
          <span className="text-[#2276FF]">Benefits</span>{" "}
          <span className="text-[#0f172a]">of Our UI/UX Services</span>
        </h2>

        {/* 3-up grid */}
        <div className="mt-10 grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-3">
          {BENEFITS.map((b) => (
            <article
              key={b.title}
              className="max-w-prose rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 hover:shadow-md transition"
            >
              <div className="mb-4">
                <Image
                  src={b.icon}
                  alt={b.title}
                  width={30}
                  height={30}
                  className="h-6 w-6 object-contain"
                />
              </div>
              <h3 className="font-gambetta text-base font-semibold text-[#0f172a]">
                {b.title}
              </h3>
              <p className="font-roboto mt-3 text-[15px] leading-7 text-[#475569]">
                {b.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
