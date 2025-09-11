"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";

function Divider() {
  return <div className="h-px w-full bg-white/10" />;
}

function SocialIcon({
  label,
  children,
  href = "#",
}: {
  label: string;
  children: ReactNode;
  href?: string;
}) {
  return (
    <Link
      aria-label={label}
      href={href}
      className="grid h-9 w-9 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
    >
      {children}
    </Link>
  );
}

// ---------- Tiny inline icons ----------
const IconProjects = () => (
  <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#0E7490]" aria-hidden="true">
    <path d="M4 7h16M4 12h10M4 17h7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const IconClients = () => (
  <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#0E7490]" aria-hidden="true">
    <path
      d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm-8 8a8 8 0 0 1 16 0"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

const IconExperience = () => (
  <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#0E7490]" aria-hidden="true">
    <path
      d="M12 2v4m0 12v4m6-10h4M2 12h4m9.07 5.07 2.83 2.83M6.1 6.1 8.93 8.93m0 6.14L6.1 17.9m11.8-11.8-2.83 2.83"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

const IconTeam = () => (
  <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#0E7490]" aria-hidden="true">
    <path
      d="M16 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3ZM8 13a3 3 0 1 0-3-3 3 3 0 0 0 3 3Zm8 2a5 5 0 0 1 5 5H11a5 5 0 0 1 5-5Zm-8 0a5 5 0 0 1 5 5H3a5 5 0 0 1 5-5Z"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

// ---------- Small badge image ----------
const Badge = ({ src, alt }: { src: string; alt: string }) => (
  <Image
    src={src}
    alt={alt}
    width={64}
    height={64}
    className="h-16 w-auto rounded-md bg-white object-contain ring-1 ring-black/10"
    priority={false}
  />
);

// ---------- Stat box ----------
function StatBox({ icon, value, label }: { icon: ReactNode; value: string; label: string }) {
  return (
    <div className="rounded-xl border border-black/10 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-center">{icon}</div>
      <div className="font-gambetta mt-3 text-center text-2xl font-extrabold tracking-tight">{value}</div>
      <div className="font-roboto mt-1 text-center text-xs font-medium text-gray-600">{label}</div>
    </div>
  );
}

export default function Footer() {
  const [agree, setAgree] = useState(false);

  return (
    <>
      {/* Contact panel */}
      <section className="bg-gray-50" aria-label="Contact panel section">
        {/*
          The contact card slightly overlaps the footer on large screens.
          We use a negative margin bottom and a higher stacking context so
          it visually sits on top of the footer background.
        */}
        <div className="relative z-10 mx-auto -mb-24 max-w-7xl rounded-[28px] bg-white px-5 py-6 shadow-2xl ring-1 ring-black/10 sm:-mb-32 sm:px-8 sm:py-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Left: Form */}
            <div className="lg:col-span-2">
              <h2 className="font-gambetta text-2xl font-extrabold tracking-tight text-black sm:text-[32px]">
                Transforming Vision into Reality
              </h2>
              <p className="font-roboto mt-2 text-[15px] text-gray-600">
                Submit your information to take success to the next level.
              </p>

              <form
                className="mt-6 space-y-4"
                onSubmit={(e: FormEvent<HTMLFormElement>) => {
                  e.preventDefault();
                  // TODO: hook up to your backend/API
                }}
              >
                <input
                  type="text"
                  placeholder="Full Name"
                  autoComplete="name"
                  className="font-roboto h-12 w-full rounded-xl bg-gray-100 px-4 text-[15px] text-gray-900 outline-none ring-1 ring-black/10 placeholder:text-gray-500 focus:bg-white focus:ring-[#2276FF]"
                />
                <input
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  className="font-roboto h-12 w-full rounded-xl bg-gray-100 px-4 text-[15px] text-gray-900 outline-none ring-1 ring-black/10 placeholder:text-gray-500 focus:bg-white focus:ring-[#2276FF]"
                />
                <input
                  type="tel"
                  placeholder="Contact Number"
                  autoComplete="tel"
                  className="font-roboto h-12 w-full rounded-xl bg-gray-100 px-4 text-[15px] text-gray-900 outline-none ring-1 ring-black/10 placeholder:text-gray-500 focus:bg-white focus:ring-[#2276FF]"
                />
                <input
                  type="text"
                  placeholder="Enter your preferred tech stack"
                  className="font-roboto h-12 w-full rounded-xl bg-gray-100 px-4 text-[15px] text-gray-900 outline-none ring-1 ring-black/10 placeholder:text-gray-500 focus:bg-white focus:ring-[#2276FF]"
                />
                <textarea
                  placeholder="Tell us how we can help you?"
                  rows={5}
                  className="font-roboto w-full rounded-xl bg-gray-100 px-4 py-3 text-[15px] text-gray-900 outline-none ring-1 ring-black/10 placeholder:text-gray-500 focus:bg-white focus:ring-[#2276FF]"
                />

                <label className="font-roboto flex select-none items-center gap-2 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    checked={agree}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setAgree(e.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 text-[#2276FF] focus:ring-[#2276FF]"
                  />
                  Agree with Terms &amp; Conditions
                </label>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={!agree}
                    className="font-roboto inline-flex items-center justify-between rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-gray-800 shadow-sm transition hover:border-[#2276FF] hover:text-[#2276FF] disabled:opacity-60 disabled:hover:text-gray-800"
                  >
                    Send Message
                    <span className="ml-3 grid h-8 w-8 place-items-center rounded-full bg-[#2276FF] text-white">→</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Right: stats panel */}
            <aside className="rounded-[20px] border border-black/10 bg-gray-50 p-6">
              <h3 className="font-gambetta text-xl font-semibold tracking-tight text-black">Company’s Statistics</h3>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <StatBox icon={<IconProjects />} value="200+" label="Successful Projects" />
                <StatBox icon={<IconClients />} value="500+" label="Happy Clients" />
                <StatBox icon={<IconExperience />} value="10+" label="Years of Experience" />
                <StatBox icon={<IconTeam />} value="100+" label="Experienced Team" />
              </div>

              <div className="my-6 h-px w-full bg-black/10" />

              <div className="flex flex-wrap items-center gap-3">
                <Badge src="/image 68.svg" alt="Highly Recommended" />
                <Badge src="/image 69.svg" alt="Approved on SaaSHub" />
                <Badge src="/logoo.svg" alt="Approved on SaaSHub" />

                <div className="grid h-12 w-12 place-items-center rounded-full bg-white ring-1 ring-black/10">
                  <span className="font-bold text-[#F87171]">P</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1424] pt-24 text-white/90 sm:pt-32">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          {/* Top grid */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
            {/* Left: contact card */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl border border-white/10 p-5 md:p-6">
                {/* outer stroke mimic */}
                <div className="rounded-xl ring-1 ring-white/10">
                  <div className="space-y-0 overflow-hidden rounded-xl">
                    {/* Direct call */}
                    <div className="p-5">
                      <div className="flex items-start gap-3">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2b63ff]">
                          {/* phone */}
                          <svg width="18" height="18" viewBox="0 0 24 24" className="text-white">
                            <path
                              fill="currentColor"
                              d="M6.62 10.79a15.464 15.464 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V21a1 1 0 0 1-1 1C10.85 22 2 13.15 2 2a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.24 1.01z"
                            />
                          </svg>
                        </span>
                        <div>
                          <p className="font-gambetta text-sm font-semibold">Direct call</p>
                          <p className="font-roboto text-sm/6 mt-1 opacity-90">+1(938)999-9917</p>
                          <p className="font-roboto text-sm/6 opacity-90">+92(302)8000-100</p>
                        </div>
                      </div>
                    </div>

                    <Divider />

                    {/* Email */}
                    <div className="p-5">
                      <div className="flex items-start gap-3">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2b63ff]">
                          {/* mail */}
                          <svg width="18" height="18" viewBox="0 0 24 24" className="text-white">
                            <path
                              fill="currentColor"
                              d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 4l-8 5L4 8V6l8 5l8-5z"
                            />
                          </svg>
                        </span>
                        <div>
                          <p className="font-gambetta text-sm font-semibold">Email us</p>
                          <p className="font-roboto text-sm/6 mt-1 opacity-90">sales@gmail.com</p>
                        </div>
                      </div>
                    </div>

                    <Divider />

                    {/* Address */}
                    <div className="p-5">
                      <p className="font-roboto text-sm/6 opacity-90">
                        317, South Thomas, Sayre, Pennsylvania, United States
                      </p>
                    </div>

                    <Divider />

                    {/* Socials */}
                    <div className="p-5">
                      <div className="flex items-center gap-3">
                        <SocialIcon label="X / Twitter">
                          <svg width="18" height="18" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M13.5 10.5L21 3h-2.5L12 9.5L7 3H3l7.5 9.9L3.5 21H6l6-6.6L17.5 21H21z" />
                          </svg>
                        </SocialIcon>

                        <SocialIcon label="LinkedIn">
                          <svg width="18" height="18" viewBox="0 0 24 24">
                            <path
                              fill="currentColor"
                              d="M19 3A2.99 2.99 0 0 1 22 6v12a2.99 2.99 0 0 1-3 3H5a2.99 2.99 0 0 1-3-3V6a2.99 2.99 0 0 1 3-3h14M8 19V9H5v10h3m-1.5-11A1.5 1.5 0 1 0 5 5.5A1.5 1.5 0 0 0 6.5 8M20 19v-5.5A3.5 3.5 0 0 0 16.5 10A3.5 3.5 0 0 0 13 13.5V19h3v-5a1.5 1.5 0 0 1 3 0v5z"
                            />
                          </svg>
                        </SocialIcon>

                        <SocialIcon label="Facebook">
                          <svg width="18" height="18" viewBox="0 0 24 24">
                            <path
                              fill="currentColor"
                              d="M12 2a10 10 0 1 0 2.5 19.7v-6.97h-2.1V12h2.1V9.8c0-2.07 1.23-3.22 3.12-3.22c.9 0 1.84.16 1.84.16v2.02h-1.04c-1.03 0-1.35.64-1.35 1.3V12h2.3l-.37 2.73h-1.93v6.97A10 10 0 0 0 12 2"
                            />
                          </svg>
                        </SocialIcon>

                        <SocialIcon label="GitHub">
                          <svg width="18" height="18" viewBox="0 0 24 24">
                            <path
                              fill="currentColor"
                              d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73c.5.1.68-.22.68-.48c0-.24-.01-.88-.01-1.73c-2.78.62-3.37-1.37-3.37-1.37c-.45-1.17-1.1-1.48-1.1-1.48c-.9-.63.07-.62.07-.62c.99.07 1.5 1.05 1.5 1.05c.9 1.56 2.36 1.11 2.93.85c.09-.67.35-1.11.63-1.37c-2.22-.26-4.56-1.14-4.56-5.06c0-1.12.39-2.03 1.03-2.75c-.1-.26-.45-1.32.1-2.74c0 0 .85-.28 2.8 1.05c.81.59 1.7.87 2.59.9c.86.01 1.72.12 2.53.35c1.95-1.33 2.8-1.05 2.8-1.05c.55 1.42.2 2.48.1 2.74c.64.72 1.03 1.63 1.03 2.75c0 3.93-2.34 4.8-4.57 5.05c.36.32.68.94.68 1.9c0 1.37-.01 2.47-.01 2.81c0 .26.18.59.69.48C19.13 20.63 22 16.79 22 12.26C22 6.58 17.5 2 12 2z"
                            />
                          </svg>
                        </SocialIcon>

                        <SocialIcon label="Dribbble">
                          <svg width="18" height="18" viewBox="0 0 24 24">
                            <path
                              fill="currentColor"
                              d="M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2m6.92 6.02a8.03 8.03 0 0 1 1.62 4.98c-1.19-.25-2.36-.37-3.48-.35a19.7 19.7 0 0 0-1.32-3.02a8.1 8.1 0 0 1 3.18-1.61M12 4a8 8 0 0 1 4.41 1.3a6.5 6.5 0 0 1-2.9 1.88A29.8 29.8 0 0 0 11 4.2A7.9 7.9 0 0 1 12 4M8.33 4.88a28.7 28.7 0 0 1 2.9 3.08A6.4 6.4 0 0 1 7.7 9.4a6.5 6.5 0 0 1-2.04-.33a8 8 0 0 1 2.66-4.2M4.07 10.6a8.02 8.02 0 0 1 .92-3.01c.9.3 1.84.46 2.8.46c1.03 0 2.04-.18 3-.54c.22.29.44.6.65.9c-.74.25-1.41.6-2 .99c-1.35.94-2.34 2.18-2.9 3.57c-1.31-.16-2.4-.4-3.47-.89M12 20a8 8 0 0 1-7.2-4.46c.98.4 2.18.7 3.6.89c.28 1.65.74 3.02 1.3 4.22A7.96 7.96 0 0 1 12 20m-1.5-3.71c-1.2-.16-2.33-.42-3.38-.78c.48-1.15 1.3-2.26 2.44-3.07c.52-.37 1.12-.67 1.78-.89c.4.88.75 1.82 1.03 2.8c.25.84.45 1.72.59 2.61c-.8.18-1.62.29-2.46.33m4.26-.66c-.15-.82-.36-1.64-.6-2.43c-.25-.84-.57-1.63-.94-2.36c.94-.12 1.97-.09 3.08.08c.97.15 1.89.38 2.76.68c-.22 1.88-1.21 3.55-2.6 4.75c-.54-.25-1.13-.47-1.7-.72"
                            />
                          </svg>
                        </SocialIcon>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: link columns */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
                <div>
                  <p className="font-gambetta text-base font-semibold text-white">Services</p>
                  <ul className="font-roboto mt-4 space-y-3 text-sm text-white/80">
                    <li>
                      <Link href="#" className="hover:text-white">
                        Web App development
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        Mobile App development
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        Enterprise App development
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        AI App development
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        DevOps Services
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        UI/UX Design Services
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        Product development services
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-gambetta text-base font-semibold text-white">Hire</p>
                  <ul className="font-roboto mt-4 space-y-3 text-sm text-white/80">
                    <li>
                      <Link href="#" className="hover:text-white">
                        Full stack developer
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        .net developer
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        cnc sheet custom
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        Custom
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        Blazor
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        mssql
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        Mysql
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-gambetta text-base font-semibold text-white">Industry</p>
                  <ul className="font-roboto mt-4 space-y-3 text-sm text-white/80">
                    <li>
                      <Link href="#" className="hover:text-white">
                        Ecommerce
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        Fintech
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        ondemand
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        Custom
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        Education
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        Healthcare
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-gambetta text-base font-semibold text-white">Company</p>
                  <ul className="font-roboto mt-4 space-y-3 text-sm text-white/80">
                    <li>
                      <Link href="#" className="hover:text-white">
                        About us
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        Services
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        Contact us
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        News
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        Blogs
                      </Link>
                    </li>
                    <li>
                      <Link href="#" className="hover:text-white">
                        Book a demo
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              {/* address row */}
              <div className="mt-10 border-t border-white/10 pt-6">
                <div className="font-roboto flex items-center gap-3 text-sm text-white/80">
                  <span className="text-lg">🇺🇸</span>
                  <span>317, South Thomas, Sayre, Pennsylvania, United States</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* bottom blue bar */}
        <div className="bg-[#2763ff]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-4 text-sm text-white/90 md:flex-row">
            <p className="font-roboto">© 2077 Untitled UI. All rights reserved.</p>
            <nav className="font-roboto flex items-center gap-4">
              <Link href="#" className="hover:underline">
                IMS policy
              </Link>
              <span className="opacity-60">|</span>
              <Link href="#" className="hover:underline">
                Privacy &amp; policy
              </Link>
              <span className="opacity-60">|</span>
              <Link href="#" className="hover:underline">
                Terms &amp;conditions
              </Link>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}

