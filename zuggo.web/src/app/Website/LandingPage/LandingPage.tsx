"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    title: "Advanced Mobile App Solutions",
    text: "Ideally placed between perfection and innovation, we are all set to provide the best web application development services. Designed for intuitive interactions, our web apps offer stunning visuals and blazing-fast performance across all platforms.",
    bg: "/Poi.jpg",
    img: "/Rectangle23.png",
  },
  {
    title: "End-to-End Ecommerce Platforms",
    text: "Engage your customers with secure and scalable online stores crafted for high conversions and seamless experiences.",
    bg: "/Group837.png",
    img: "/Poi.jpg",
  },
  {
    title: "Tailored IT Solutions",
    text: "From idea to deployment, our team delivers custom software that evolves with your business needs.",
    bg: "/Rectangle23.png",
    img: "/Group837.png",
  },  
];

export default function LandingPage() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((prev) => (prev + 1) % slides.length),
      2000,
    );
    return () => clearInterval(id);
  }, []);

  const nextIndex = (index + 1) % slides.length;

  return (
    <section className="relative isolate overflow-hidden bg-[#0b0c10] pt-24 sm:pt-32 min-h-screen">
      {/* Backgrounds */}
      <div className="absolute inset-0">
        {slides.map((slide, i) => (
          <Image
            key={slide.bg}
            src={slide.bg}
            alt=""
            fill
            priority={i === 0}
            className={`object-cover object-center transition-opacity duration-700 ${i === index ? "opacity-90" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-l from-[#0b0c10] via-[#0b0c10]/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-2xl py-14 sm:py-20 md:py-28">
          <h1 className="font-gambetta text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl transition-opacity duration-700">
            {slides[index].title}
          </h1>

          <p className="font-roboto mt-6 max-w-prose text-base leading-7 text-white/70 sm:text-lg transition-opacity duration-700">
            {slides[index].text}
          </p>

          <div className="mt-10 flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-white">
              <span className="inline-grid h-8 w-8 place-items-center rounded-full bg-indigo-500 text-white font-bold">
                C
              </span>
            </div>

            <Link
              href="/book-demo"
              className="font-roboto text-white/90 hover:text-white text-base font-semibold"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </div>

      {/* Rotating corner images */}
      <div className="pointer-events-none absolute inset-0 hidden md:flex items-end justify-end pb-6 pr-10 md:pb-14 md:pr-20">
        <div className="relative h-[300px] w-[200px] overflow-visible">
          {slides.map((slide, i) => {
            const isActive = i === index;
            const isNext = i === nextIndex;
            return (
              <div
                key={slide.img}
                className={`absolute bottom-10 right-0 transition-all duration-700 ${
                  isActive
                    ? "-translate-x-56 -translate-y-38 scale-195 opacity-100 z-20"
                    : isNext
                    ? "translate-x-0 translate-y-0 scale-90 opacity-100 z-10"
                    : "translate-x-0 translate-y-0 scale-90 opacity-0 z-0"
                }`}
              >
                <Image
                  src={slide.img}
                  alt=""
                  width={200}
                  height={300}
                  className={`rounded-xl object-cover box-border transition-all duration-700 ${
                    isActive ? "border-[2px] border-white" : "border-none"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="pointer-events-none mt-6 h-24 w-full bg-gradient-to-t from-[#0b0c10] to-transparent" />
    </section>
  );
}

