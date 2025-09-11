"use client";

import Image from "next/image";

type Service = {
  icon: string; // now just a path to the icon
  title: string;
  desc: string;
};

const services: Service[] = [
  {
    icon: "/HCI_Design_64f649df62.svg",
    title: "Mobile App UI/UX design",
    desc: "Build a flawless user interface for your mobile users to provide a seamless experience. We design according to iOS and Android conventions.",
  },
  {
    icon: "/UI_UX_Brand_Identity_2aa3dc4de6.svg",
    title: "Website UI/UX design",
    desc: "Simplify technically complex products with modern aesthetics, dynamic features, and growth-ready web experiences.",
  },
  {
    icon: "/Web_UI_UX_Design_920efa4083.svg",
    title: "UI/UX Brand Identity",
    desc: "Research-driven visual systems: color, CTA, iconography, and typography that strengthen brand presence.",
  },
  {
    icon: "/Mobile_App_UI_UX_Design_9575b5fc4d.svg",
    title: "HCI Design",
    desc: "Interviews, personas, and usability research to maximize efficiency and productivity with user-friendly HCI.",
  },
  {
  icon: "/Mobile_App_UI_UX_Design_9575b5fc4d.svg",
    title: "UI/UX Strategy and Consulting",
    desc: "We align designs with business goals through audience research, market trends, and measurable UX strategies.",
  },
  {
    icon: "/HCI_Design_64f649df62.svg",
    title: "UI Design and Development",
    desc: "Bring digital products to life—websites, apps, or platforms—with seamless, production-ready UI.",
  },
  {
    icon: "/Web_UI_UX_Design_920efa4083.svg",
    title: "User Research and Analysis",
    desc: "Quantitative and qualitative studies to uncover behaviors, pain points, and preferences that guide design decisions.",
  },
  {
    icon: "/HCI_Design_64f649df62.svg",
    title: "Wireframing and Prototyping",
    desc: "Low-to-high fidelity flows that validate ideas early, reduce risk, and communicate interactions clearly.",
  },
  {
 icon: "/Mobile_App_UI_UX_Design_9575b5fc4d.svg",
    title: "UX Testing and Optimization",
    desc: "Usability tests, feedback loops, and data-driven refinements to continuously improve product experience.",
  },
];

export default function DesignServices() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background hills */}
      <Image
        src="/hill.png"
        alt=""
        fill
        priority={false}
        className="pointer-events-none -z-10 object-cover object-top opacity-90"
      />

      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        {/* Heading */}
        <div className="text-center">
          <h2 className="font-gambetta text-3xl font-extrabold leading-tight text-[#0b0c10] sm:text-4xl md:text-5xl">
            UI UX Design <span className="text-[#2276FF]">Services</span>
          </h2>
          <p className="font-roboto mx-auto mt-3 max-w-3xl text-[15px] leading-7 text-black/50">
            At Zuggo Custom Apps, we craft intuitive and user-centered designs that elevate product experiences.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5 hover:shadow-md transition"
            >
              <div className="mb-4">
                <Image
                  src={s.icon}
                  alt={s.title}
                  width={36}
                  height={36}
                  className="h-9 w-9 object-contain"
                />
              </div>
              <h3 className="font-gambetta text-[17px] font-semibold text-[#0b0c10]">{s.title}</h3>
              <p className="font-roboto mt-2 text-[14px] leading-6 text-[#0b0c10]/70">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
