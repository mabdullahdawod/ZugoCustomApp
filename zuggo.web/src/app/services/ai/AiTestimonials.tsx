// app/components/AiTestimonials.tsx
import Image from "next/image";

type Testimonial = {
  img: string;
  quote: string;
  name: string;
  role: string;
  rating?: number;
};

// Your assets
const TOP_DECOR_SRC = "/Group 48095800.png";   // big quotes (top-left)
const QUOTE_BADGE_SRC = "/Group 48095800.png"; // small badge + bottom-right

const ITEMS: Testimonial[] = [
  {
    img: "/Rectangle 4500.png",
    quote:
      "It handles most customer inquiries with instant 24/7 support. We’re impressed by how well it matches our brand voice and scales effortlessly for future growth.",
    name: "David L.",
    role: "CEO — SaaS Company",
    rating: 5,
  },
  {
    img: "/Rectangle 4500.png",
    quote:
      "It handles most customer inquiries with instant 24/7 support. We’re impressed by how well it matches our brand voice and scales effortlessly for future growth.",
    name: "David L.",
    role: "CEO — SaaS Company",
    rating: 5,
  },
  {
    img: "/Rectangle 4500.png",
    quote:
      "It handles most customer inquiries with instant 24/7 support. We’re impressed by how well it matches our brand voice and scales effortlessly for future growth.",
    name: "David L.",
    role: "CEO — SaaS Company",
    rating: 5,
  },
];

export default function AiTestimonials() {
  return (
    <section className="relative overflow-visible bg-[#EAF2FF]">
      {/* Top-left big quotes — half outside the section */}
      <div className="pointer-events-none absolute left-6 top-0 -translate-y-1/2 z-0 h-24 w-24 sm:left-10 sm:h-28 sm:w-28">
        <Image src={TOP_DECOR_SRC} alt="" fill className="object-contain opacity-90" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(260px,360px)_1fr] lg:gap-10">
          {/* LEFT: heading + copy */}
          <div className="text-left">
            <p className="text-[12px] font-semibold tracking-wider text-[#2B63FF]">
              TESTIMONIALS
            </p>
            <h2 className="mt-2 font-gambetta text-[28px] font-extrabold leading-tight text-[#0b0c10] sm:text-[32px]">
              What Our
              <br />
              Customers Say
            </h2>
            <p className="mt-4 max-w-xs text-[13px] leading-6 text-[#0b0c10]/70">
              Hear from our satisfied customers who have experienced the quality
              and value of our products and services.
            </p>
          </div>

          {/* RIGHT: cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ITEMS.map((t, i) => (
              <article key={i} className="group relative rounded-2xl bg-transparent p-0">
                {/* Top image */}
                <div className="relative h-40 w-full overflow-hidden rounded-t-2xl sm:h-44">
                  <Image
                    src={t.img}
                    alt={t.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Blue body */}
                <div className="relative rounded-b-2xl bg-[#AFCBFF] px-5 pb-5 pt-6 shadow-sm ring-1 ring-[#BFD4FF]">
                  {/* SMALL QUOTE BADGE — centered on image/body seam */}
                  <div className="absolute left-4 top-0 -translate-y-1/2 h-10 w-10 rounded-full bg-white shadow-sm ring-1 ring-black/5 sm:h-11 sm:w-11">
                    <Image
                      src={QUOTE_BADGE_SRC}
                      alt=""
                      fill
                      className="object-contain p-1.5 opacity-90"
                    />
                  </div>

                  <p className="mt-1 text-[13.5px] leading-6 text-[#0b0c10]/85">{t.quote}</p>

                  <div className="mt-4 text-center">
                    <div className="text-[11.5px] font-semibold text-[#0b0c10]/90">
                      {t.name}
                      <span className="font-normal text-[#0b0c10]/70">, {t.role}</span>
                    </div>
                    <div className="mt-2 inline-flex items-center gap-1">
                      {Array.from({ length: t.rating ?? 5 }).map((_, s) => (
                        <svg
                          key={s}
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          className="text-amber-400"
                          fill="currentColor"
                        >
                          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom-right big quotes — half outside + flipped */}
      <div className="pointer-events-none absolute right-6 bottom-0 translate-y-1/2 z-0 h-24 w-24 rotate-180 sm:right-10 sm:h-28 sm:w-28">
        <Image src={QUOTE_BADGE_SRC} alt="" fill className="object-contain opacity-90" />
      </div>
    </section>
  );
}
