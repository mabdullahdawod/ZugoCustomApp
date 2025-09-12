// app/components/BenefitsLoop.tsx
"use client";

import Image from "next/image";

// ---------- Center graphic ----------
function CenterGraphic() {
  return (
    <div
      className="relative -top-[68px] h-[300px] w-[300px] lg:h-[340px] lg:w-[340px]"
      data-aos="zoom-in"
      data-aos-duration="700"
    >
      <Image
        src="/Group 48095820.svg"
        alt="Center graphic"
        fill
        sizes="(max-width:1024px) 300px, 340px "
        className="object-contain absolute -top-[68px]"
        priority={false}
      />
    </div>
  );
}

// ---------- Card (icon on the side) ----------
type CardProps = {
  title: string;
  desc: string;
  iconSrc: string;
  delay?: number;
};

function BubbleCard({ title, desc, iconSrc, delay = 0 }: CardProps) {
  return (
    <div
      className="
        relative w-[min(420px,88vw)]
        rounded-2xl bg-[#E8F1FF]
        px-5 py-4 sm:px-6 sm:py-5
        shadow-[0_8px_20px_rgba(0,0,0,0.08)]
        ring-1 ring-black/5
        min-h-[96px] sm:min-h-[104px]
      "
      data-aos="zoom-in"
      data-aos-duration="650"
      data-aos-delay={delay}
      data-aos-easing="ease-out-cubic"
    >
      <div className="flex items-start gap-4">
        {/* Side icon slot — same background as the card */}
        <div className="grid h-12 w-12 flex-none place-items-center rounded-full bg-[#E8F1FF]">
          <Image
            src={iconSrc}
            alt=""
            width={28}
            height={28}
            className="h-7 w-7 object-contain"
          />
        </div>

        <div>
          <h4 className="font-gambetta text-[16px] sm:text-[17px] font-extrabold leading-5 text-[#0b0c10]">
            {title}
          </h4>
          <p className="mt-1 text-[13px] sm:text-[14px] leading-5 text-black/70">{desc}</p>
        </div>
      </div>

      {/* speech-tail */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-0 w-0 border-x-8 border-t-8 border-x-transparent border-t-[#E8F1FF]" />
    </div>
  );
}

export default function BenefitsLoop() {
  const bullets: CardProps[] = [
    {
      iconSrc: "/Flow Chart.svg",
      title: "Increased Machine Utilization",
      desc: "Optimized setups boost machine use by 10–15%",
      delay: 100,
    },
    {
      iconSrc: "/Flow Chart.svg",
      title: "Reduced Setup Time",
      desc: "Standardized procedures and automation cut setup time by 30–40%",
      delay: 180,
    },
    {
      iconSrc: "/Flow Chart.svg",
      title: "Enhanced Data-Driven Decision Making",
      desc: "Real-time analytics improve decision-making",
      delay: 260,
    },
    {
      iconSrc: "/Flow Chart.svg",
      title: "Improved Product Quality",
      desc: "Consistent processes reduce defects and rework by 10–15%",
      delay: 340,
    },
    {
      iconSrc: "/Flow Chart.svg",
      title: "Enhanced Employee Training",
      desc: "Clear instructions speed up training by 30–40%",
      delay: 420,
    },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Optional full-section bg */}
      <Image
        src="/Rectangle 4455.svg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 pointer-events-none select-none object-cover object-top"
      />

      <div className="px-4 sm:px-6 lg:px-10 pt-16 pb-20">
        <h2 className="mb-10 text-center font-gambetta text-3xl font-extrabold text-black sm:text-4xl pt-60">
          Why Hire from Us / <span className="text-[#2276FF]">Key Benefits</span>
        </h2>

        {/* Mobile */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 place-items-center gap-6 md:hidden">
          <CenterGraphic />
          {bullets.map((b, i) => (
            <BubbleCard key={i} {...b} />
          ))}
        </div>

        {/* Desktop */}
        <div className="relative mx-auto hidden h-[640px] w-full max-w-[1200px] md:block">
          {/* Center image — perfectly centered now */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <CenterGraphic />
          </div>

          {/* Bubbles positioned around */}
          <div className="absolute left-[6%] top-[10%]">
            <BubbleCard {...bullets[0]} />
          </div>

          <div className="absolute right-[6%] top-[6%]">
            <BubbleCard {...bullets[1]} />
          </div>

          <div className="absolute right-[10%] bottom-[28%]">
            <BubbleCard {...bullets[2]} />
          </div>

          <div className="absolute left-[10%] bottom-[28%]">
            <BubbleCard {...bullets[3]} />
          </div>

          <div className="absolute left-1/2 bottom-[8%] -translate-x-1/2">
            <BubbleCard {...bullets[4]} />
          </div>
        </div>
      </div>
    </section>
  );
}
