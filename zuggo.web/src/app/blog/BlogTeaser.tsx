// app/components/BlogTeaser.tsx
"use client";

export default function BlogTeaser() {
  const posts = [
    {
      id: 1,
      title: "Behind the Scenes of Our Platform",
      desc: "Take a sneak peek at how we’re building the next-gen features you’ll soon enjoy.",
      tag: "Coming Soon",
    },
    {
      id: 2,
      title: "Expert Tips & Insights",
      desc: "Our blog will share knowledge on productivity, AI, and software development trends.",
      tag: "Stay Tuned",
    },
    {
      id: 3,
      title: "Stories from Our Users",
      desc: "Real experiences from teams using our platform to transform their workflow.",
      tag: "Launching Soon",
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-[#F8FAFF] to-white py-20">
      {/* heading */}
      <header className="text-center mb-12">
        <h2 className="font-gambetta font-extrabold text-[32px] sm:text-[44px] md:text-[52px] text-[#0b0c10]">
          Our <span className="text-[#2276FF]">Blog</span>
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-[15px] text-[#0b0c10]/70">
          The blog is under construction — but here’s what you can expect soon!
        </p>
      </header>

      {/* cards */}
      <div className="mx-auto max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
        {posts.map((post, i) => (
          <div
            key={post.id}
            className="group relative rounded-2xl border border-[#2276FF22] bg-white p-6 shadow-md transition hover:shadow-xl hover:-translate-y-1"
          >
            <span className="inline-block rounded-full bg-[#2276FF14] px-3 py-1 text-xs font-semibold text-[#2276FF]">
              {post.tag}
            </span>
            <h3 className="mt-4 text-[18px] font-extrabold text-[#0b0c10] group-hover:text-[#2276FF] transition">
              {post.title}
            </h3>
            <p className="mt-2 text-[14px] text-[#0b0c10]/70">{post.desc}</p>

            {/* shimmering overlay for animation */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-[#2276FF0A] to-transparent opacity-0 group-hover:opacity-100 animate-shimmer" />
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-14 text-center">
        <span className="inline-block rounded-xl bg-[#2276FF] px-6 py-3 text-white font-semibold shadow-lg shadow-[#2276FF33] animate-bounce-slow">
          Explore More🚀
        </span>
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
        .animate-shimmer {
          background-size: 200% 100%;
          animation: shimmer 2s linear infinite;
        }
        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2.2s infinite;
        }
      `}</style>
    </section>
  );
}
