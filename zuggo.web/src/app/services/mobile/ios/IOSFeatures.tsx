const FEATURES = [
  {
    title: "Swift & SwiftUI expertise",
    description:
      "We build modern iOS applications using Apple's latest frameworks and design guidelines.",
  },
  {
    title: "App Store deployment",
    description:
      "Guidance through provisioning profiles and publishing to the App Store.",
  },
  {
    title: "Performance optimization",
    description:
      "Smooth animations and fast load times for a polished user experience.",
  },
];

export default function IOSFeatures() {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2">
      {FEATURES.map((f) => (
        <li key={f.title} className="rounded-lg bg-white/5 p-4">
          <h3 className="font-gambetta text-lg font-semibold">{f.title}</h3>
          <p className="font-roboto text-sm text-white/70">{f.description}</p>
        </li>
      ))}
    </ul>
  );
}

