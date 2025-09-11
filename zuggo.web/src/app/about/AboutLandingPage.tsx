import Image from "next/image";
import Link from "next/link";

export default function AboutLandingPage() {
  return (
    <section className="relative isolate w-full overflow-hidden">
      {/* Background image */}
      <Image
        src="/picture.png"
        alt="About background"
        fill
        priority
        className="object-cover object-center -z-10"
      />

      {/* Soft light overlay to keep text readable */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white/65 via-white/40 to-transparent" />

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex min-h-[560px] flex-col justify-center py-10 sm:min-h-[640px]">
          <h1 className="font-gambetta text-4xl font-extrabold leading-tight text-[#0b0c10] sm:text-5xl md:text-6xl">
            About Zuggo Custom Apps
          </h1>

          <p className="font-roboto mt-5 max-w-3xl text-base leading-7 text-[#0b0c10]/80 sm:text-[17px]">
            Zuggo is a custom software development company focused on building tailored
            applications. A technology-agnostic team, we excel in open-source technologies
            like Node.js, React, and Next.js to deliver solutions aligned with each client’s
            unique needs. We also harness the power of ASP.NET, integrating the Microsoft
            stack for robust enterprise-grade applications.
          </p>

          <div className="mt-8">
            <Link
              href="/book-demo"
              className="inline-flex items-center rounded-full bg-[#2B63FF] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-105"
            >
              Book A demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
