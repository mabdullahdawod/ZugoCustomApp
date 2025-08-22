import Image from "next/image";
import Link from "next/link";

export default function LandingPage() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b0c10] pt-24 sm:pt-32">
      {/* Full-section background image */}
      <div className="absolute inset-0">
        <Image
          src="/poi.jpg"
          alt="Developer at workstation"
          fill
          priority
          className="object-cover object-center opacity-90"
        />
        {/* dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#0b0c10] via-[#0b0c10]/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-2xl py-14 sm:py-20 md:py-28">
          <h1 className="font-gambetta text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl">
            Turn your idea to custom
            <br className="hidden sm:block" />
            design
          </h1>

          <p className="font-roboto mt-6 max-w-prose text-base leading-7 text-white/70 sm:text-lg">
            At Zuggo, we turn your ideas into fully functional web, mobile, and desktop
            applications without the tech overwhelm. Whether you&apos;re a startup or an
            enterprise, our custom SaaS and ERP solutions are designed to scale with your business.
          </p>

          <div className="mt-10 flex items-center gap-4">
            {/* circular brand glyph */}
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

      {/* Subtle wave at bottom */}
      <div className="pointer-events-none mt-6 h-24 w-full bg-gradient-to-t from-[#0b0c10] to-transparent" />
    </section>
  );
}
