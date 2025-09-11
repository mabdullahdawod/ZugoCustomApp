// app/components/AboutTask.tsx
"use client";

import Image from "next/image";

export default function AboutTask() {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/Rectangle 4455.svg')" }} // full section background
    >
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 lg:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:gap-16">
          {/* LEFT: Text */}
          <div>
            <h2 className="font-gambetta font-extrabold leading-tight text-[34px] sm:text-[44px] md:text-[52px] mb-6">
              About <span className="text-[#2b63ff]">Task Management</span> App
            </h2>

            <p className="text-[15px] sm:text-[16px] leading-7 text-black/80 mb-7 max-w-2xl">
              The Task Management App is a custom web application designed to help teams and
              organizations manage and complete tasks. This app is also available as a modular part
              of our Manufacturing ERP system to manage organizational tasks.
            </p>

            <ul className="space-y-6">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#2b63ff] text-white text-[12px] font-bold">
                  01
                </span>
                <div>
                  <p className="font-extrabold text-[16px]">Task Management</p>
                  <p className="text-[15px] text-black/70 leading-6">
                    The app facilitates the organization, prioritization, and tracking of tasks
                    within teams and organizations.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#2b63ff] text-white text-[12px] font-bold">
                  02
                </span>
                <div>
                  <p className="font-extrabold text-[16px]">Task Allocation</p>
                  <p className="text-[15px] text-black/70 leading-6">
                    Enables efficient task assignment and tracking between employees or teams.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#2b63ff] text-white text-[12px] font-bold">
                  03
                </span>
                <div>
                  <p className="font-extrabold text-[16px]">Project Management</p>
                  <p className="text-[15px] text-black/70 leading-6">
                    Supports managing projects, workflows, and deadlines.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#2b63ff] text-white text-[12px] font-bold">
                  04
                </span>
                <div>
                  <p className="font-extrabold text-[16px]">Prioritization</p>
                  <p className="text-[15px] text-black/70 leading-6">
                    Facilitates setting task priorities (e.g., high, medium, low) to ensure focus on
                    the most critical items.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* RIGHT: Illustration */}
          <div className="flex justify-center md:justify-end">
            <Image
              src="/image 156.svg"
              alt="Task management illustration"
              width={560}
              height={460}
              className="max-w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
