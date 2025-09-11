// app/components/TaskTypes.tsx
"use client";

export default function TaskTypes() {
  return (
    <section className="relative bg-[#EAF3FF]">
      {/* Optional wave decoration at the very top: put your SVG at /tasktypes-wave.svg */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-28 md:h-36 bg-no-repeat bg-top bg-cover"
        style={{ backgroundImage: "url('/hill.svg')" }}
      />

      <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24 lg:py-28">
        {/* 3-column layout: Title | Lines | Content */}
        <div className="grid grid-cols-1 md:grid-cols-[340px_240px_1fr] items-start gap-8 md:gap-10">
          {/* LEFT — Title */}
          <div className="md:pt-20">
            <h2 className="font-gambetta font-extrabold leading-none text-[42px] sm:text-[56px] md:text-[64px]">
              Task <span className="text-[#2b63ff]">Types</span>
            </h2>
          </div>

          {/* MIDDLE — Branch lines graphic */}
          <div className="relative h-[360px] md:h-[400px]">
            {/* center vertical line */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[280px] w-px bg-[#5B91FF]" />

            {/* short line from title into the spine */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 w-1/2 bg-[#5B91FF]" />

            {/* TOP branch to the right + diamond */}
            <div className="absolute left-1/2 top-[26%] -translate-y-1/2 -translate-x-1/2 h-0.5 w-[65%] bg-[#5B91FF]" />
            <div className="absolute right-0 top-[26%] -translate-y-1/2 h-3.5 w-3.5 rotate-45 bg-[#5B91FF] rounded-[2px]" />

            {/* BOTTOM branch to the right + diamond */}
            <div className="absolute left-1/2 bottom-[22%] translate-y-1/2 -translate-x-1/2 h-0.5 w-[65%] bg-[#5B91FF]" />
            <div className="absolute right-0 bottom-[22%] translate-y-1/2 h-3.5 w-3.5 rotate-45 bg-[#5B91FF] rounded-[2px]" />
          </div>

          {/* RIGHT — Two items aligned to branches */}
          <div className="flex flex-col justify-between gap-16 md:gap-28 py-8 md:py-0">
            {/* Item 1 */}
            <div className="md:mt-[6px]">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#2b63ff] text-white text-[12px] font-bold">
                  01
                </span>
                <p className="m-0 font-gambetta text-[20px] sm:text-[22px] font-extrabold">
                  One Time Task
                </p>
              </div>
              <p className="mt-2 max-w-2xl text-[15px] sm:text-[16px] leading-7 text-black/80">
                One time tasks page shows all one time needed tasks with descriptions, the person
                responsible, Manager, summary, last update, summary, and Tasks status like In
                progress, done, waiting for review, pending etc.
              </p>
            </div>

            {/* Item 2 */}
            <div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#2b63ff] text-white text-[12px] font-bold">
                  02
                </span>
                <p className="m-0 font-gambetta text-[20px] sm:text-[22px] font-extrabold">
                  Recurring Task
                </p>
              </div>
              <p className="mt-2 max-w-2xl text-[15px] sm:text-[16px] leading-7 text-black/80">
                Task Recurring Page shows all regular tasks that need to be done regularly. It shows
                total tasks, past months reports, tasks by departments, Task due date, past due
                tasks, add and reassign recurring tasks, reactivate tasks, and Misc task’s etc.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
