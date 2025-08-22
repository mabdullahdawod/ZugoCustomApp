import Image from "next/image";

interface ShowcaseItem {
  icon: string;
  title: string;
  description: string;
}

const ITEMS: ShowcaseItem[] = [
  {
    icon: "/Group 45.png",
    title: "Setup Shack App",
    description:
      "The CNG Setup Shack application handles the entire setup process of the CNG station, including the registration and management of the filling stations.",
  },
  {
    icon: "/Group 45.png",
    title: "Tool Crib App",
    description:
      "A smart inventory management solution that streamlines the checkout and return process for tools.",
  },
  {
    icon: "/Group 45.png",
    title: "HR Management Application",
    description:
      "The HR Mobile is a mobile application for managing day-to-day HR activities for the employees.",
  },
  {
    icon: "/Group 45.png",
    title: "Task Management App",
    description:
      "The Task Management App is a simple and effective solution for managing and assigning tasks to employees.",
  },
  {
    icon: "/Group 45.png",
    title: "Costing App",
    description:
      "The IT Ticket Database is a management application for creating or assigning IT support tickets and tracking project costing.",
  },
  {
    icon: "/Group 45.png",
    title: "Surveillance Application",
    description:
      "The Surveillance Application is a monitoring application designed for managing and recording video feeds from multiple cameras.",
  },
];

export default function Showcase() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="mb-10 text-center text-2xl font-semibold sm:text-3xl">
        Explore Our Showcase of {" "}
        <span className="text-[#2267FF]">Cutting-Edge</span> Products and Projects
      </h2>
      <div className="flex flex-col gap-6">
        {ITEMS.map((item) => (
          <div
            key={item.title}
            className="flex flex-col items-center gap-4 rounded-3xl bg-white p-6 shadow sm:flex-row sm:gap-8"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#EFF2FF]">
              <Image
                src={item.icon}
                alt=""
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
            <div className="text-center sm:text-left">
              <h3 className="text-lg font-semibold text-[#0b0c10]">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-[#0b0c10]/70">
                {item.description}
              </p>
              <button className="mt-4 rounded-full bg-[#2267FF] px-4 py-2 text-sm font-medium text-white">
                Explore more
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
