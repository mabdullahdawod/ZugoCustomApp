"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";

/* ---------- Nav model (now supports children) ---------- */
type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

const SERVICES: NavItem[] = [
  {
    label: "Mobile Apps",
    href: "/services/mobile",
    children: [
      { label: "Mobile App Development", href: "/services/mobile/mobileApps" },
      { label: "Android Development", href: "/services/mobile/android" },
      { label: "iOS Development", href: "/services/mobile/ios" },
    ],
  },
  { label: "Web Development", href: "/services/web" },
  { label: "AI & Data", href: "/services/ai" },
  { label: "UI/UX Design", href: "/services/ui-ux" },
  { label: "Cloud Services", href: "/services/cloud" },
  { label: "Hire Dev", href: "/hire-dev" },
];

const PRODUCTS: NavItem[] = [
  { label: "Task Management App", href: "/products/task-management-app" },
  { label: "HR Management App", href: "/products/hr-management-app" },
  { label: "Custom Product", href: "/products/custom" },
  { label: "Tool Crib Application", href: "/products/tool-crib-application" },
  { label: "Setup Sheet Application", href: "/products/setup-sheet-application" },
  { label: "IT Ticketing System", href: "/products/it-ticketing-system" },
  { label: "Costing App", href: "/products/costing-app" },
];

export default function Header() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  // Desktop: which top-level service is hovered (to show nested panel)
  const [hoveredService, setHoveredService] = useState<string | null>(null);

  // Mobile: expand/collapse "Mobile Apps" children
  const [mobileAppsOpen, setMobileAppsOpen] = useState(false);

  // Prefetch for snappy nav (top-level + children)
  useEffect(() => {
    SERVICES.forEach((s) => {
      router.prefetch?.(s.href);
      s.children?.forEach((c) => router.prefetch?.(c.href));
    });
    PRODUCTS.forEach((p) => router.prefetch?.(p.href));
  }, [router]);

  const closeAll = useCallback(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setProductsOpen(false);
    setHoveredService(null);
    setMobileAppsOpen(false);
  }, []);

  const navigate = (href: string) => {
    closeAll();
    router.push(href);
  };

  // Close on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeAll]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0b0c10]/70 backdrop-blur supports-[backdrop-filter]:bg-[#0b0c10]/60">
      {/* NAV BAR */}
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2"
          aria-label="Go home"
        >
          <span className="font-gambetta text-xl font-black tracking-widest text-indigo-400">
            Z
          </span>
          <span className="font-gambetta font-semibold text-white/90">
            Zuggo
          </span>
        </button>

        {/* Desktop menu (md+) */}
        <div className="hidden md:flex md:flex-1 md:justify-center">
          <ul className="flex items-center gap-6 lg:gap-8">
            <li>
              <button
                onClick={() => navigate("/")}
                className="font-roboto text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                Home
              </button>
            </li>

            <li>
              <button
                onClick={() => navigate("/about")}
                className="font-roboto text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                About
              </button>
            </li>

            {/* Services dropdown (desktop) */}
            <li
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => {
                setServicesOpen(false);
                setHoveredService(null);
              }}
            >
              <button
                type="button"
                className="font-roboto flex items-center gap-1 text-sm font-medium text-white/80 transition-colors hover:text-white"
                aria-haspopup="menu"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((s) => !s)}
              >
                Services
                <svg width="16" height="16" viewBox="0 0 24 24" className="text-white/70">
                  <path fill="currentColor" d="M7 10l5 5 5-5z" />
                </svg>
              </button>

              {servicesOpen && (
                <div
                  role="menu"
                  className="absolute left-1/2 mt-0 -translate-x-1/2 rounded-xl border border-white/10 bg-[#0f1116] p-2 shadow-2xl"
                >
                  {/* Two-column flyout: left list, right nested (for items with children) */}
                  <div className="relative flex w-[540px] gap-2">
                    {/* LEFT: top-level services */}
                    <div className="w-56">
                      {SERVICES.map((s) => {
                        const isHovered = hoveredService === s.label;
                        const hasKids = !!s.children?.length;

                        return (
                          <div
                            key={s.href}
                            onMouseEnter={() => setHoveredService(s.label)}
                            className="group"
                          >
                            <button
                              role="menuitem"
                              onClick={() => navigate(s.href)}
                              className={`font-roboto block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                                isHovered
                                  ? "bg-white/5 text-white"
                                  : "text-white/80 hover:bg-white/5 hover:text-white"
                              }`}
                            >
                              <span className="flex items-center justify-between">
                                {s.label}
                                {hasKids && (
                                  <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    className="text-white/60"
                                  >
                                    <path
                                      fill="currentColor"
                                      d="M9 6l6 6-6 6"
                                    />
                                  </svg>
                                )}
                              </span>
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    {/* RIGHT: nested panel (only when hovered item has children) */}
                    <div className="min-h-full flex-1">
                      {SERVICES.map(
                        (s) =>
                          s.children &&
                          hoveredService === s.label && (
                            <div
                              key={s.label}
                              className="h-full rounded-lg border border-white/10 bg-[#0b0c10] p-2"
                            >
                              {s.children.map((c) => (
                                <button
                                  key={c.href}
                                  onClick={() => navigate(c.href)}
                                  className="font-roboto block w-full rounded-lg px-3 py-2 text-left text-sm text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                                >
                                  {c.label}
                                </button>
                              ))}
                            </div>
                          )
                      )}
                    </div>
                  </div>
                </div>
              )}
            </li>

            {/* Products dropdown (desktop) */}
            <li
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                type="button"
                className="font-roboto flex items-center gap-1 text-sm font-medium text-white/80 transition-colors hover:text-white"
                aria-haspopup="menu"
                aria-expanded={productsOpen}
                onClick={() => setProductsOpen((o) => !o)}
              >
                Products
                <svg width="16" height="16" viewBox="0 0 24 24" className="text-white/70">
                  <path fill="currentColor" d="M7 10l5 5 5-5z" />
                </svg>
              </button>

              {productsOpen && (
                <div
                  role="menu"
                  className="absolute left-1/2 mt-0 -translate-x-1/2 rounded-xl border border-white/10 bg-[#0f1116] p-2 shadow-2xl"
                >
                  <div className="w-56">
                    {PRODUCTS.map((p) => (
                      <button
                        key={p.href}
                        role="menuitem"
                        onClick={() => navigate(p.href)}
                        className="font-roboto block w-full rounded-lg px-3 py-2 text-left text-sm text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </li>

            <li>
              <button
                onClick={() => navigate("/blog")}
                className="font-roboto text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                Blog
              </button>
            </li>

            <li>
              <button
                onClick={() => navigate("/contact")}
                className="font-roboto text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                Contact
              </button>
            </li>
          </ul>
        </div>

        {/* Desktop CTA */}
        <button
          onClick={() => navigate("/book-demo")}
          className="font-roboto hidden items-center rounded-full border border-indigo-400/40 bg-white/5 px-4 py-2 text-sm font-semibold text-white/90 transition-colors hover:bg-white/10 md:inline-flex"
        >
          Book A Demo
          <span className="ml-2 inline-grid h-5 w-5 place-items-center rounded-full bg-indigo-500" />
        </button>

        {/* Hamburger (mobile) */}
        <button
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          className="inline-flex items-center justify-center rounded-md p-2 text-white/80 transition-colors hover:text-white md:hidden"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M18.3 5.7L12 12l6.3 6.3-1.4 1.4L12 13.4l-4.9 4.9-1.4-1.4L10.6 12 4.3 5.7 5.7 4.3 12 10.6l6.3-6.3z"
              />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path fill="currentColor" d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile overlay + drawer */}
      <div className={`md:hidden ${mobileOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
        {/* Dim backdrop */}
        <div
          className={`fixed inset-0 bg-black/50 transition-opacity duration-200 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeAll}
        />

        <div
          id="mobile-menu"
          className={`
            fixed inset-x-0 bottom-0 top-16 sm:top-20 origin-top overflow-y-auto border-t border-white/10 bg-[#0b0c10]
            transition-transform duration-200 ${mobileOpen ? "translate-y-0" : "-translate-y-full"}
          `}
          role="dialog"
          aria-modal="true"
        >
          <div className="space-y-2 px-4 py-6 sm:px-6">
            <button
              onClick={() => navigate("/")}
              className="font-roboto block w-full rounded-lg px-4 py-3 text-left text-base font-medium text-white/90 transition-colors hover:bg-white/5"
            >
              Home
            </button>

            <button
              onClick={() => navigate("/about")}
              className="block w-full rounded-lg px-4 py-3 text-left text-base font-medium text-white/90 transition-colors hover:bg-white/5"
            >
              About
            </button>

            {/* Mobile Services list with nested Mobile Apps */}
            <div className="rounded-lg">
              <div className="font-gambetta px-4 py-3 text-base font-medium text-white/90">
                Services
              </div>

              <div className="mt-1 space-y-1">
                {/* Mobile Apps row with collapse */}
                <div className="px-2">
                  <button
                    onClick={() => setMobileAppsOpen((o) => !o)}
                    className="font-roboto flex w-full items-center justify-between rounded-md px-4 py-3 text-left text-sm text-white/90 transition-colors hover:bg-white/5"
                    aria-expanded={mobileAppsOpen}
                    aria-controls="mobileapps-sublist"
                  >
                    <span onClick={(e) => e.stopPropagation()}>Mobile Apps</span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      className={`transition-transform ${mobileAppsOpen ? "rotate-180" : ""}`}
                    >
                      <path fill="currentColor" d="M7 10l5 5 5-5z" />
                    </svg>
                  </button>

                  {/* Sub-items */}
                  <div
                    id="mobileapps-sublist"
                    className={`overflow-hidden pl-4 transition-all ${
                      mobileAppsOpen ? "max-h-60" : "max-h-0"
                    }`}
                  >
                    <button
                      onClick={() => navigate("/services/mobile")}
                      className="font-roboto mt-1 block w-full rounded-md px-4 py-3 text-left text-sm text-white/80 transition-colors hover:bg-white/5"
                    >
                      Overview
                    </button>
                    <button
                      onClick={() => navigate("/services/mobile/mobileApps")}
                      className="font-roboto block w-full rounded-md px-4 py-3 text-left text-sm text-white/80 transition-colors hover:bg-white/5"
                    >
                      Mobile App Development
                    </button>
                    <button
                      onClick={() => navigate("/services/mobile/android")}
                      className="font-roboto block w-full rounded-md px-4 py-3 text-left text-sm text-white/80 transition-colors hover:bg-white/5"
                    >
                      Android Development
                    </button>
                    <button
                      onClick={() => navigate("/services/mobile/ios")}
                      className="font-roboto block w-full rounded-md px-4 py-3 text-left text-sm text-white/80 transition-colors hover:bg-white/5"
                    >
                      iOS Development
                    </button>
                  </div>
                </div>

                {/* The rest of the service items */}
                {SERVICES.filter((s) => s.label !== "Mobile Apps").map((s) => (
                  <button
                    key={s.href}
                    onClick={() => navigate(s.href)}
                    className="font-roboto block w-full rounded-md px-6 py-3 text-left text-sm text-white/80 transition-colors hover:bg-white/5"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-lg">
              <div className="font-gambetta px-4 py-3 text-base font-medium text-white/90">
                Products
              </div>

              <div className="mt-1 space-y-1">
                {PRODUCTS.map((p) => (
                  <button
                    key={p.href}
                    onClick={() => navigate(p.href)}
                    className="font-roboto block w-full rounded-md px-6 py-3 text-left text-sm text-white/80 transition-colors hover:bg-white/5"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => navigate("/blog")}
              className="font-roboto block w-full rounded-lg px-4 py-3 text-left text-base font-medium text-white/90 transition-colors hover:bg-white/5"
            >
              Blog
            </button>
            <button
              onClick={() => navigate("/contact")}
              className="font-roboto block w-full rounded-lg px-4 py-3 text-left text-base font-medium text-white/90 transition-colors hover:bg-white/5"
            >
              Contact
            </button>

            <button
              onClick={() => navigate("/book-demo")}
              className="font-roboto mt-4 inline-flex w-full items-center justify-center rounded-full border border-indigo-400/40 bg-white/5 px-4 py-3 text-base font-semibold text-white/90 transition-colors hover:bg-white/10"
            >
              Book A Demo
              <span className="ml-2 inline-grid h-5 w-5 place-items-center rounded-full bg-indigo-500" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
