"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

const NAV_ITEMS = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About me", href: "/#about", sectionId: "about" },
  { label: "Why me", href: "/why-me", sectionId: "why-me" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState("home");
  const [mobileOpenPath, setMobileOpenPath] = useState(null);
  const mobileOpen = mobileOpenPath === pathname;

  const currentActiveId =
    pathname === "/about"
      ? "about"
      : pathname === "/why-me"
      ? "why-me"
      : activeId;

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = ["home", "about", "why-me", "projects", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const handleNavSelect = useCallback((sectionId) => {
    setActiveId(sectionId);
    setMobileOpenPath(null);
  }, []);

  const handleToggleMobile = useCallback(() => {
    setMobileOpenPath((prev) => (prev === pathname ? null : pathname));
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-[var(--bg-header)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          prefetch
          data-logo="true"
          aria-label="SALMANSYNC Home"
          className="batman-btn shrink-0"
        >
          <span className="batman-btn__label">SALMANSYNC</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 md:flex lg:gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentActiveId === item.sectionId;

            return (
              <Link
                key={item.label}
                href={item.href}
                prefetch
                onClick={() => handleNavSelect(item.sectionId)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-[color,background-color,border-color,opacity,transform] duration-150 lg:text-sm ${
                  isActive
                    ? "border border-white/20 bg-white/[0.08] text-white"
                    : "border border-transparent text-zinc-400 hover:border-white/10 hover:bg-white/[0.04] hover:text-zinc-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle className="shrink-0" />

          <a
            href="/cv/Md_Salman_Farsi_CV.pdf"
            download="Md_Salman_Farsi_CV.pdf"
            className="cv-btn-theme shrink-0"
          >
            <span className="cv-btn-theme__dot" aria-hidden="true" />
            <span className="hidden sm:inline">Download CV</span>
            <span className="sm:hidden">CV</span>
            <span aria-hidden="true">↓</span>
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={handleToggleMobile}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-200 transition-[color,background-color,border-color,opacity,transform] duration-150 hover:border-white/30 hover:text-white md:hidden"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Primary"
          className="border-t border-white/[0.08] bg-[var(--bg-drawer)] px-4 py-3 backdrop-blur-md md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentActiveId === item.sectionId;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  prefetch
                  onClick={() => handleNavSelect(item.sectionId)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-[color,background-color,border-color,opacity,transform] duration-150 ${
                    isActive
                      ? "border border-white/20 bg-white/[0.08] text-white"
                      : "border border-transparent text-zinc-400 hover:border-white/10 hover:bg-white/[0.04] hover:text-zinc-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}