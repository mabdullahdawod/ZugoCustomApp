// app/components/AiApps.tsx

import Image from "next/image";

type Card = {
  img: string;
  title: string;
  desc: string;
};

const CARDS: Card[] = [
  { img: "/image 121.png", title: "AI Integrations", desc: "We integrate AI into business operations to improve efficiency, automate processes, and unlock valuable data insights." },
  { img: "/image 122.png", title: "AI Agents", desc: "Our AI agents serve as smart virtual assistants, handling tasks like scheduling and data analysis to enhance productivity and simplify workflows." },
  { img: "/image 123.png", title: "AI Product Development", desc: "We provide end-to-end AI product development, from design to deployment, tailored to your business needs." },
  { img: "/image 124.png", title: "AI as a Service", desc: "We deliver AI through flexible, scalable models that provide easy, cost-effective access to powerful AI capabilities." },
];

export default function AiApps() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      {/* Background 1: full cover */}
      <Image
        src="/Rectangle 4485 (1).png"
        alt=""
        fill
        priority
        className="pointer-events-none -z-20 object-cover object-top"
      />

      {/* Background 2: cover ENTIRE section except the top 50px */}
      <div className="pointer-events-none absolute inset-x-0 top-[50px] bottom-0 -z-10">
        <Image
          src="/Rectangle 4455 (2).png"
          alt=""
          fill
          className="object-cover"
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 pt-16 pb-14 sm:pt-20 sm:pb-20">
        {/* Heading */}
        <h2 className="text-center font-gambetta text-[32px] font-extrabold leading-tight text-[#0b0c10] sm:text-5xl md:text-6xl">
          AI Application Development
          <br />
          <span className="text-[#2276FF]">Services</span>
        </h2>

        {/* Description */}
        <p className="font-roboto mx-auto mt-6 max-w-4xl text-center text-[15px] leading-7 text-slate-700">
          Zuggo offers custom AI development services, including SaaS applications,
          AI integration, chatbots, agents, and business automation. With a
          customer-centric approach and tools like our “EMMA” platform, clients can
          easily organize features, track progress, and stay in control of development.
        </p>

        {/* Cards */}
        <div className="mt-10">
          {/* Mobile: horizontal snap */}
          <div className="md:hidden -mx-6 overflow-x-auto pb-3">
            <div className="flex snap-x snap-mandatory gap-4 px-6">
              {CARDS.map((c) => (
                <article
                  key={c.title}
                  className="snap-start w-[82%] shrink-0 rounded-[22px] bg-[#DDE8FF] p-4 shadow-sm ring-1 ring-[#BFD4FF]"
                >
                  <div className="relative h-40 w-full overflow-hidden rounded-2xl">
                    <Image src={c.img} alt={c.title} fill className="object-cover" />
                  </div>
                  <h3 className="mt-4 font-gambetta text-lg font-extrabold text-[#0b0c10]">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-6 text-[#1f2937]">
                    {c.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Desktop grid */}
          <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-4">
            {CARDS.map((c) => (
              <article
                key={c.title}
                className="rounded-[22px] bg-[#DDE8FF] p-5 shadow-sm ring-1 ring-[#BFD4FF]"
              >
                <div className="relative h-44 w-full overflow-hidden rounded-2xl">
                  <Image src={c.img} alt={c.title} fill className="object-cover" />
                </div>
                <h3 className="mt-4 font-gambetta text-[18px] font-extrabold text-[#0b0c10]">
                  {c.title}
                </h3>
                <p className="mt-2 text-[14px] leading-6 text-[#1f2937]">
                  {c.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
