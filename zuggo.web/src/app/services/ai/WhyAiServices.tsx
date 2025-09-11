"use client";

import Image from "next/image";

export default function WhyAiServices() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:py-20">
        {/* Title */}
        <h2
          className="text-center font-gambetta text-[32px] font-extrabold leading-tight text-[#0b0c10] sm:text-5xl md:text-6xl"
          data-aos="fade-up"
          data-aos-duration="700"
          data-aos-once="true"
        >
          Why Do We Offer AI Development
          <br className="hidden sm:block" />
          <span className="text-[#2276FF]">Services?</span>
        </h2>

        {/* Content */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 md:grid-cols-[1fr_minmax(320px,520px)_1fr] md:gap-12">
          {/* LEFT: 01 */}
          <div
            className="order-2 md:order-1"
            data-aos="fade-right"
            data-aos-duration="700"
            data-aos-delay="100"
            data-aos-easing="ease-out-cubic"
            data-aos-once="true"
          >
            <h3 className="text-[18px] font-extrabold text-[#0b0c10] sm:text-[19px]">
              01- AI Integration for Task Automation and Optimization
            </h3>
            <p className="mt-3 max-w-prose text-[14px] leading-7 text-slate-700 sm:text-[15px]">
              AI helps automate and simplify operations through intelligent task
              automation and integrations. Our AI solutions optimize workflows,
              improve efficiency, and ensure faster task completion with seamless
              integration into existing systems.
            </p>
          </div>

          {/* CENTER: Single image only */}
          <div
            className="order-1 md:order-2"
            data-aos="fade-down"
            data-aos-duration="800"
            data-aos-delay="0"
            data-aos-once="true"
          >
            <div className="relative mx-auto aspect-square w-full max-w-[520px]">
              <Image
                src="/ChatGPT Image Aug 4, 2025, 04_18_14 PM 1.png"
                alt="AI services illustration"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 90vw, 520px"
                priority={false}
              />
            </div>
          </div>

          {/* RIGHT: 02 + 03 */}
          <div className="order-3 space-y-10 md:space-y-12">
            <div
              data-aos="fade-left"
              data-aos-duration="700"
              data-aos-delay="250"
              data-aos-easing="ease-out-cubic"
              data-aos-once="true"
            >
              <h3 className="text-[18px] font-extrabold text-[#0b0c10] sm:text-[19px]">
                02- Workflow Enhancement with AI
              </h3>
              <p className="mt-3 max-w-prose text-[14px] leading-7 text-slate-700 sm:text-[15px]">
                Workflow automation uses AI-powered software to reduce manual
                effort by automating tasks and processes. We build custom
                applications that enhance efficiency, eliminate repetitive work,
                and improve overall business performance.
              </p>
            </div>

            <div
              data-aos="fade-left"
              data-aos-duration="700"
              data-aos-delay="250"
              data-aos-easing="ease-out-cubic"
              data-aos-once="true"
            >
              <h3 className="text-[18px] font-extrabold text-[#0b0c10] sm:text-[19px]">
                03- Custom AI Software for Operational Enhancement
              </h3>
              <p className="mt-3 max-w-prose text-[14px] leading-7 text-slate-700 sm:text-[15px]">
                Operational enhancements focus on improving efficiency,
                performance, and results. We develop custom AI applications to
                identify inefficiencies, optimize processes, and automate
                operations using advanced AI techniques.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
