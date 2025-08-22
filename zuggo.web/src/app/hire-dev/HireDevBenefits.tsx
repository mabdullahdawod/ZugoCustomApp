"use client";

import Image from "next/image";

type BubbleProps = { icon: string; text: string };

function Bubble({ icon, text }: BubbleProps) {
  return (
    <div className="relative w-[min(240px,84vw)] rounded-2xl bg-[#E8F1FF] px-5 py-4 text-center text-[14px] leading-5 text-black shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
      <div className="mb-1 text-lg">{icon}</div>
      <div>{text}</div>
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-0 w-0 border-x-8 border-t-8 border-x-transparent border-t-[#E8F1FF]" />
    </div>
  );
}

export default function Benefit() {
  return (
    <section
      className="relative bg-white bg-cover bg-center bg-no-repeat px-4 pb-20 pt-12 sm:px-6 lg:px-10"
      style={{ backgroundImage: "url('/Rectangle-4455.png')" }} // 👈 your background
    >
      {/* Overlay (optional: if you want to soften the background) */}
      <div className="absolute inset-0 bg-white/70" />

      {/* Content */}
      <div className="relative z-10">
        <h2 className="mb-12 text-center font-gambetta text-3xl font-extrabold text-black sm:text-4xl">
          Why Hire from Us / <span className="text-[#2276FF]">Key Benefits</span>
        </h2>

        {/* -------- Mobile (stacked) -------- */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 place-items-center gap-6 md:hidden">
          <div className="relative h-[260px] w-[260px]" data-aos="fade-down">
            <Image
              src="/component hire dev.png"
              alt="Robot mascot"
              fill
              className="object-contain hover:animate-bob"
              sizes="260px"
              priority
            />
          </div>

          <Bubble icon="🚀" text="Scalable teams tailored to your project size" />
          <Bubble icon="🌍" text="Global expertise across industries" />
          <Bubble icon="⏳" text="On-time delivery with guaranteed quality" />
          <Bubble icon="💰" text="Cost-effective and flexible engagement models" />
          <Bubble icon="👩‍💻" text="Highly experienced & vetted professionals" />
        </div>

        {/* -------- Desktop+ (orbit layout) -------- */}
        <div className="relative mx-auto hidden h-[620px] w-full max-w-[1200px] md:block lg:h-[640px]">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[55%]" data-aos="fade-down">
            <div className="relative h-[340px] w-[340px] lg:h-[380px] lg:w-[380px]">
              <Image
                src="/component hire dev.png"
                alt="Robot mascot"
                fill
                className="object-contain hover:animate-bob"
                sizes="(max-width:1200px) 380px, 380px"
                priority
              />
            </div>
          </div>

          {/* Bubbles */}
          <div className="absolute left-[6%] top-[8%] lg:left-[10%] lg:top-[10%]" data-aos="fade-right">
            <Bubble icon="🚀" text="Scalable teams tailored to your project size" />
          </div>
          <div className="absolute right-[6%] top-[8%] lg:right-[10%] lg:top-[10%]" data-aos="fade-left">
            <Bubble icon="🌍" text="Global expertise across industries" />
          </div>
          <div className="absolute bottom-[24%] left-[10%] lg:bottom-[26%] lg:left-[16%]" data-aos="fade-right">
            <Bubble icon="⏳" text="On-time delivery with guaranteed quality" />
          </div>
          <div className="absolute bottom-[24%] right-[10%] lg:bottom-[26%] lg:right-[16%]" data-aos="fade-left">
            <Bubble icon="💰" text="Cost-effective and flexible engagement models" />
          </div>
          <div className="absolute bottom-[4%] left-1/2 -translate-x-1/2" data-aos="fade-up">
            <Bubble icon="👩‍💻" text="Highly experienced & vetted professionals" />
          </div>
        </div>
      </div>

      {/* Hover bob animation */}
      <style jsx>{`
        @keyframes bob {
          0%   { transform: translateY(0); }
          40%  { transform: translateY(-10px); }
          70%  { transform: translateY(4px); }
          100% { transform: translateY(0); }
        }
        .hover\\:animate-bob:hover {
          animation: bob 700ms ease-out both;
        }
      `}</style>
    </section>
  );
}
