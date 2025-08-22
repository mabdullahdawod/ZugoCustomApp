import Image from "next/image";

export default function ImpactMissionPage() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-900">Our Impactful Mission</h2>
        <p className="mx-auto mt-4 max-w-3xl text-gray-700">
          At the core of our mission lies empowering businesses through intelligent solutions. With a deep commitment to custom software, we aim to streamline operations, amplify performance, and drive tangible results. Our software solutions are crafted to tackle real-world challenges with precision and care. We believe in fostering relationships built on trust and mutual collaboration. As we continue to grow, our mission remains to deliver impactful results that help our clients thrive.
        </p>
        <Image
          src="/Group-753.png"
          alt="team working"
          width={1000}
          height={300}
          className="mx-auto mt-10 rounded-lg object-cover"
        />
      </div>
    </section>
  );
}
