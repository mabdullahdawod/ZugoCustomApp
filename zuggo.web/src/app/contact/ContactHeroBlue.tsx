// app/components/ContactPageBlue.tsx
"use client";

export default function ContactPageBlue() {
  return (
    <main className="relative overflow-hidden bg-white">
      {/* ===== animated background blobs (blue family) ===== */}
      <div
        className="pointer-events-none absolute -top-24 -left-28 h-[28rem] w-[28rem] rounded-full opacity-60 blur-3xl animate-float-a"
        style={{
          background:
            "radial-gradient(closest-side, rgba(34,118,255,0.30), rgba(34,118,255,0.0) 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-28 -right-24 h-[30rem] w-[30rem] rounded-full opacity-60 blur-3xl animate-float-b"
        style={{
          background:
            "radial-gradient(closest-side, rgba(34,118,255,0.22), rgba(34,118,255,0.0) 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[44rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl animate-spin-slow"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 50%, rgba(34,118,255,0.20), rgba(34,118,255,0.10), rgba(34,118,255,0.18), rgba(34,118,255,0.20))",
        }}
      />

      {/* ===== HERO ===== */}
      <section className="relative mx-auto max-w-7xl px-6 pt-20 sm:pt-24 md:pt-28">
        <div className="mx-auto mb-5 w-fit rounded-full border border-[#2276FF33] bg-[#2276FF14] px-3.5 py-1 text-[12px] font-semibold tracking-wide text-[#2276FF]">
          We’d love to hear from you
        </div>

        <header className="mx-auto max-w-3xl text-center">
          <h1 className="font-gambetta font-extrabold leading-tight text-[36px] sm:text-[50px] md:text-[60px]">
            <span className="text-[#0b0c10]">Contact </span>
            <span className="bg-[linear-gradient(90deg,#2276FF_0%,#4B92FF_40%,#7CB0FF_100%)] bg-clip-text text-transparent animate-sheen">
              Us
            </span>
          </h1>

          <p className="mt-4 text-[15px] sm:text-[16px] leading-7 text-[#0b0c10]/75">
            Tell us about your project, request a quote, or just say hello. We respond fast and can
            guide you from idea to launch with clear next steps.
          </p>

          <div className="mx-auto mt-5 h-[3px] w-24 overflow-hidden rounded-full bg-[#2276FF22]">
            <span className="block h-full w-1/2 translate-x-[-50%] animate-swipe rounded-full bg-[#2276FF]" />
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#contact-form"
              className="inline-flex items-center justify-center rounded-xl bg-[#2276FF] px-6 py-3 text-white shadow-lg shadow-[#2276FF33] transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#2276FF99]"
            >
              Send a message
            </a>
            <a
              href="tel:+15555550123"
              className="inline-flex items-center justify-center rounded-xl border border-[#2276FF33] bg-white px-6 py-3 text-[#0b0c10] shadow-sm transition hover:bg-[#2276FF0D] focus:outline-none focus:ring-2 focus:ring-[#2276FF1A]"
            >
              Book a quick call
            </a>
          </div>
        </header>

        {/* quick stats */}
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { k: "Avg. response", v: "~2 hrs" },
            { k: "Projects delivered", v: "250+" },
            { k: "Client satisfaction", v: "4.9/5" },
          ].map((i) => (
            <div
              key={i.k}
              className="rounded-2xl border border-[#2276FF22] bg-white/80 p-5 text-center shadow-sm backdrop-blur"
            >
              <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-[#2276FF]" />
              <p className="text-xs uppercase tracking-wide text-[#0b0c10]/50">{i.k}</p>
              <p className="mt-1 text-[18px] font-semibold text-[#0b0c10]">{i.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CONTACT OPTIONS ===== */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-[#2276FF22] bg-white p-6 shadow-sm">
            <h3 className="text-[18px] font-extrabold text-[#0b0c10]">General inquiries</h3>
            <p className="mt-2 text-[15px] text-[#0b0c10]/70">
              Questions about services, pricing, or timelines.
            </p>
            <a
              href="mailto:hello@yourdomain.com"
              className="mt-4 inline-block text-[15px] font-semibold text-[#2276FF] hover:underline"
            >
              hello@yourdomain.com
            </a>
          </div>

          <div className="rounded-2xl border border-[#2276FF22] bg-white p-6 shadow-sm">
            <h3 className="text-[18px] font-extrabold text-[#0b0c10]">Support</h3>
            <p className="mt-2 text-[15px] text-[#0b0c10]/70">
              Need help with an existing project or account?
            </p>
            <a
              href="mailto:support@yourdomain.com"
              className="mt-4 inline-block text-[15px] font-semibold text-[#2276FF] hover:underline"
            >
              support@yourdomain.com
            </a>
          </div>

          <div className="rounded-2xl border border-[#2276FF22] bg-white p-6 shadow-sm">
            <h3 className="text-[18px] font-extrabold text-[#0b0c10]">Sales</h3>
            <p className="mt-2 text-[15px] text-[#0b0c10]/70">
              Talk to our team about a proposal or demo.
            </p>
            <a
              href="mailto:sales@yourdomain.com"
              className="mt-4 inline-block text-[15px] font-semibold text-[#2276FF] hover:underline"
            >
              sales@yourdomain.com
            </a>
          </div>
        </div>
      </section>



      {/* ===== FAQ ===== */}
      <section className="mx-auto max-w-7xl px-6 pb-12 sm:pb-16">
        <div className="rounded-2xl border border-[#2276FF22] bg-white p-6 shadow-sm">
          <h3 className="text-[22px] font-extrabold text-[#0b0c10]">Frequently asked questions</h3>
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FAQ.map((f) => (
              <div key={f.q} className="group rounded-xl border border-[#2276FF1A] p-4 hover:bg-[#2276FF08] transition">
                <p className="font-semibold text-[#0b0c10]">{f.q}</p>
                <p className="mt-1 text-[15px] leading-7 text-[#0b0c10]/75">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CLOSING CTA ===== */}
      <section className="mx-auto max-w-7xl px-6 pb-20 sm:pb-24 md:pb-28">
        <div className="relative overflow-hidden rounded-2xl border border-[#2276FF22] bg-gradient-to-r from-[#F5F9FF] via-white to-[#F5F9FF] p-8 sm:p-10">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-50 blur-2xl"
               style={{ background: "radial-gradient(closest-side, rgba(34,118,255,0.25), transparent 70%)" }} />
          <div className="pointer-events-none absolute -left-10 -bottom-10 h-40 w-40 rounded-full opacity-50 blur-2xl"
               style={{ background: "radial-gradient(closest-side, rgba(124,176,255,0.25), transparent 70%)" }} />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-[1fr_auto] items-center">
            <div>
              <h4 className="text-[22px] font-extrabold text-[#0b0c10]">
                Ready to start your project?
              </h4>
              <p className="mt-1 text-[15px] text-[#0b0c10]/75">
                Let’s plan your roadmap and deliverables together. We’ll reply within a few hours.
              </p>
            </div>
            <a
              href="#contact-form"
              className="inline-flex items-center justify-center rounded-xl bg-[#2276FF] px-6 py-3 text-white shadow-lg shadow-[#2276FF33] transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#2276FF99]"
            >
              Get in touch
            </a>
          </div>
        </div>
      </section>

      {/* ===== animations ===== */}
      <style jsx>{`
        @keyframes floatA {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(10px, -12px) scale(1.05); }
          100% { transform: translate(0, 0) scale(1); }
        }
        @keyframes floatB {
          0% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-12px, 10px) scale(1.04); }
          100% { transform: translate(0, 0) scale(1); }
        }
        @keyframes spinSlow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes sheen {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes swipe {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(150%); }
        }
        .animate-float-a { animation: floatA 8s ease-in-out infinite; }
        .animate-float-b { animation: floatB 12s ease-in-out infinite; }
        .animate-spin-slow { animation: spinSlow 30s linear infinite; }
        .animate-sheen { background-size: 200% 100%; animation: sheen 6s ease-in-out infinite; }
        .animate-swipe { animation: swipe 2.6s ease-out infinite; }
      `}</style>
    </main>
  );
}

const FAQ = [
  {
    q: "How quickly will you respond?",
    a: "We aim to reply within ~2 hours during business hours (PKT).",
  },
  {
    q: "Can you estimate cost and timeline?",
    a: "Yes. Share your requirements and we’ll provide a clear estimate and milestones.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Absolutely. We can sign your NDA or provide ours before sharing details.",
  },
  {
    q: "What industries do you serve?",
    a: "We build for startups and enterprises across manufacturing, SaaS, e-commerce, and more.",
  },
];
