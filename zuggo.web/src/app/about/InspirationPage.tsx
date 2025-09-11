"use client";

import Image from "next/image";

export default function InspirationPage() {
  const heroImage = "/image 48.png"; // or "/image%2048.png"

  return (
    <section className="w-full bg-[#F3F4F6] py-10 sm:py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-2 lg:gap-12">
        {/* LEFT: Single rounded image */}
        <div className="order-1 md:order-none">
          <div className="relative overflow-hidden rounded-[24px]">
            <div className="relative aspect-[16/10]">
              <Image
                src={heroImage}
                alt="Team collaborating"
                fill
                className="object-cover"
                priority={false}
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 44vw, 560px"
              />
            </div>
          </div>
        </div>

        {/* RIGHT: Heading + paragraph */}
        <div className="text-left">
          <h2 className="text-2xl font-extrabold tracking-tight text-black sm:text-[28px]">
            Our Inspiring Vision
          </h2>
          <p className="mt-4 max-w-[58ch] text-sm leading-6 text-black/70 sm:text-[15px] sm:leading-7">
            We envision a future where innovation knows no bounds, where groundbreaking ideas
            transform industries, and where technological advancements create positive change.
            We strive to create disruptive AI-driven solutions that redefine the landscape of
            the digital world. With unwavering determination, we leverage the power of our
            collective imagination to shape a world filled with endless possibilities.
            Together, we dare to dream, innovate fearlessly, and pave the way for a brighter
            tomorrow.
          </p>
        </div>
      </div>
    </section>
  );
}
