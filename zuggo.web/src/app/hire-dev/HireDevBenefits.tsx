"use client";

import Image from "next/image";

type BubbleProps = { icon: string; text: string; delay?: number };

function Bubble({ icon, text, delay = 0 }: BubbleProps) {
  return (
    <div
      className="relative w-[min(240px,84vw)] rounded-2xl bg-[#E8F1FF] px-5 py-4 text-center text-[14px] leading-5 text-black shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
      data-aos="zoom-in"
      data-aos-duration="700"
      data-aos-delay={delay}
      data-aos-easing="ease-out-cubic"
    >
      <div className="mb-2 text-[40px] leading-none">{icon}</div>
      <div>{text}</div>
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-0 w-0 border-x-8 border-t-8 border-x-transparent border-t-[#E8F1FF]" />
    </div>
  );
}

export default function Benefit() {
  return (
    <section className="relative overflow-hidden">
      {/* 🔵 Full-section SVG background (covers whole section) */}
      <Image
        src="/Rectangle 4455.svg"
        alt="Hill background"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-10 object-cover object-top pointer-events-none select-none"
      />

      <div className="px-4 sm:px-6 lg:px-10 pt-[30vh] pb-20">
        <div className="relative z-10">
          <h2 className="mb-12 text-center font-gambetta text-3xl font-extrabold text-black sm:text-4xl">
            Why Hire from Us / <span className="text-[#2276FF]">Key Benefits</span>
          </h2>

          {/* -------- Mobile (stacked) -------- */}
          <div className="mx-auto grid max-w-5xl grid-cols-1 place-items-center gap-6 md:hidden">
            <div className="relative h-[260px] w-[260px]" data-aos="fade-down" data-aos-duration="800">
              <Image
                src="/component hire dev.png"
                alt="Robot mascot"
                fill
                className="object-contain hover:animate-bob"
                sizes="260px"
                priority
              />
            </div>

            <Bubble icon="🚀" text="Scalable teams tailored to your project size" delay={150} />
            <Bubble icon="🌍" text="Global expertise across industries" delay={250} />
            <Bubble icon="⏳" text="On-time delivery with guaranteed quality" delay={350} />
            <Bubble icon="💰" text="Cost-effective and flexible engagement models" delay={450} />
            <Bubble icon="👩‍💻" text="Highly experienced & vetted professionals" delay={550} />
          </div>

          {/* -------- Desktop+ (orbit layout) -------- */}
          <div className="relative mx-auto hidden h-[620px] w-full max-w-[1200px] md:block lg:h-[640px]">
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[55%]"
              data-aos="fade-down"
              data-aos-duration="800"
            >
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

            {/* Bubbles with staggered delays */}
            <div className="absolute left-[6%] top-[8%] lg:left-[10%] lg:top-[10%]">
              <Bubble icon="🚀" text="Scalable teams tailored to your project size" delay={100} />
            </div>
            <div className="absolute right-[6%] top-[8%] lg:right-[10%] lg:top-[10%]">
              <Bubble icon="🌍" text="Global expertise across industries" delay={200} />
            </div>
            <div className="absolute bottom-[24%] left-[10%] lg:bottom-[26%] lg:left-[16%]">
              <Bubble icon="⏳" text="On-time delivery with guaranteed quality" delay={300} />
            </div>
            <div className="absolute bottom-[24%] right-[10%] lg:bottom-[26%] lg:right-[16%]">
              <Bubble icon="💰" text="Cost-effective and flexible engagement models" delay={400} />
            </div>
            <div className="absolute bottom-[4%] left-1/2 -translate-x-1/2">
              <Bubble icon="👩‍💻" text="Highly experienced & vetted professionals" delay={500} />
            </div>
          </div>
        </div>
      </div>

      {/* Hover bob animation */}
      <style jsx>{`
        @keyframes bob {
          0% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          70% { transform: translateY(4px); }
          100% { transform: translateY(0); }
        }
        .hover\\:animate-bob:hover {
          animation: bob 700ms ease-out both;
        }
      `}</style>
    </section>
  );
}
