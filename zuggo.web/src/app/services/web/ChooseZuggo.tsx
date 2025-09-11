"use client";

import Image from "next/image";

export default function ChooseZuggo() {
  return (
    <section className="relative isolate overflow-hidden" style={{ backgroundColor: "rgb(248, 248, 248)" }}>
      {/* 🔵 Background wave */}
      <div className="absolute inset-x-0 top-0">
        <Image
          src="/poki.svg"
          alt="Background hill"
          width={1920}
          height={500}
          priority
          className="w-full h-auto"
        />
      </div>

      {/* ✅ Content above the image */}
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-14 sm:py-16 md:grid-cols-2 md:gap-12 lg:py-20" style={{paddingTop : 179}}>
        {/* ================= LEFT: COPY ================= */}
        <div data-aos="fade-right" className="relative z-20">
          <h2 className="font-gambetta text-[32px] font-extrabold leading-tight text-[#0b0c10] sm:text-[40px] md:text-[46px]">
            Why Choose <span className="text-[#2276FF]">Zuggo</span>?
          </h2>

          <p className="font-roboto mt-6 text-[15px] leading-7 text-slate-600">
           At Zuggo Custom Apps, we understand the unique needs of each business. We coded your custom software with .NET (open-source platform for building applications) framework so that your applications can be easily customizable and scalable in the future.
<br/>
When you partner with us, your CHAMPION can track the entire development process and every single member working on the project. Our team of highly qualified .NET developers and full stack engineers will work closely with you to customize your software according to your needs.
          </p>
        </div>

        {/* ================= RIGHT: ILLUSTRATION ================= */}
        <div
          className="relative z-20 mx-auto w-full max-w-[560px]"
          data-aos="fade-left"
        >
          <div className="relative aspect-[5/4]">
            <Image
              src="/Group 48095759.svg"
              alt="Why choose Zuggo illustration"
              fill
              className="object-contain drop-shadow-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
