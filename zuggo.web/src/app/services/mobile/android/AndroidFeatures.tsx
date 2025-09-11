const FEATURES = [
  {
    title: "Kotlin & Jetpack Compose",
    description:
      "Modern Android apps built with Google's recommended tools and patterns.",
  },
  {
    title: "Play Store publishing",
    description:
      "Support for signing, testing, and releasing your app to the Play Store.",
  },
  {
    title: "Device compatibility",
    description:
      "Optimized experiences across phones, tablets, and foldables.",
  },
];

export default function AndroidFeatures() {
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

