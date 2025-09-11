"use client";

import Image from "next/image";

export default function MissionValuePage() {
  const photo = "/image 48.png"; // use your attached image

  return (
    <section className="w-full bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:gap-12">
          {/* LEFT: Title + compact paragraph (like the mock) */}
          <div>
            <h3 className="text-[20px] font-extrabold tracking-tight text-[#0b0c10] sm:text-[22px]">
              Our Impactful Mission
            </h3>
            <p className="mt-3 max-w-[62ch] text-[12.5px] leading-6 text-[#0b0c10]/80 sm:text-[13px] sm:leading-6">
              At the core of our mission lies empowering businesses with
              transformative technology solutions. Through our proficiency in
              custom software development, Cloud Services, AI/ML/AI, DevOps, and
              cybersecurity, we craft personalized solutions that propel growth,
              optimize operations, and spur innovation. By prioritizing our
              clients’ needs, we consistently surpass expectations, nurturing
              enduring partnerships grounded in trust and mutual collaboration.
              Join us in shaping the future of business.
            </p>
          </div>

          {/* RIGHT: Rounded image */}
          <div className="relative">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] md:rounded-[20px]">
              <Image
                src={photo}
                alt="Team collaborating"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
                priority={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
