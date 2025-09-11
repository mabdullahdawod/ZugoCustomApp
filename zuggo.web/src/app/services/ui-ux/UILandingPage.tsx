"use client";

import Image from "next/image";
const BRAND_BLUE = "#2276FF";

type UiUxIntroProps = {
  /** Path to your image in /public (e.g. "/images/uiux-hero.png") */
  imgSrc?: string;
  imgAlt?: string;
};

export default function UiUxIntro({
  imgSrc = "/Top_UI_UX_Design_Services_445256c452.svg",
  imgAlt = "UI/UX design illustration",
}: UiUxIntroProps) {
  return (
    <section className="bg-white">
      <div
        className="
          mx-auto grid max-w-7xl grid-cols-1 items-center gap-10
          px-6 py-20 sm:py-24 md:py-28 lg:py-32
          lg:grid-cols-2 lg:min-h-[70vh]
        "
      >
        {/* Left: copy */}
        <div>
          <h1 className="font-gambetta text-4xl font-extrabold leading-tight text-black sm:text-5xl md:text-6xl">
            <span className="font-gambetta text-[34px] font-extrabold text-[#2276FF] sm:text-[42px] md:text-[48px]">
              UI UX
            </span>{" "}
            <span>Design Services</span>
          </h1>

          <p
            className="font-roboto mt-6 max-w-prose text-[16px] leading-7 text-gray-600 sm:text-[17px] md:text-[18px]"
          >
            Create impactful User Interface (UI) and User Experience (UX) designs that align with
            your vision, engage users, and drive results. At Zuggo Custom Apps, we craft intuitive
            and user-centered designs that elevate product experiences.
          </p>

          <ul className="mt-6 space-y-3 text-gray-600">
            {[
              "Tailored UI/UX design for custom apps",
              "User-first approach to improve engagement",
              "Clean, modern, and responsive interfaces",
              "Best practices in usability and accessibility",
            ].map((item) => (
              <li key={item} className="font-roboto flex items-start gap-3">
                <span
                  className="mt-2 inline-block h-2 w-2 flex-none rounded-full"
                  style={{ backgroundColor: BRAND_BLUE }}
                />
                <span className="font-roboto text-[16px] leading-7 md:text-[17px]">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-[#2276FF]/30 text-[#2276FF]">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2276FF] text-xs font-bold text-white">
                Z
              </span>
            </span>

            <a
              href="/book-demo"
              className="font-roboto inline-flex items-center rounded-full bg-[#2276FF] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-105"
            >
              Book a Call
            </a>
          </div>
        </div>

        {/* Right: image */}
        <div className="mx-auto w-full max-w-[640px]">
          {/* Responsive height is larger at each breakpoint */}
          <div className="relative h-72 sm:h-96 md:h-[520px] lg:h-[600px]">
            <Image
              src={imgSrc}
              alt={imgAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 640px"
              className="object-contain drop-shadow-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
