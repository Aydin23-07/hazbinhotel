"use client";

import { useEffect, useState } from "react";
import type { NavItem } from "@/lib/types";

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Filmlar", href: "#filmlar" },
  { label: "Shorts", href: "#shorts" },
] as const;

export default function Header() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ): void => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass border-b border-[rgba(225,29,72,0.15)] shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-3 group select-none"
            aria-label="Hazbin Mehmonxonasi bosh sahifasi"
          >
            {/* Logo belgisi */}
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-[#e11d48] group-hover:bg-[#ff1744] transition-colors duration-250 neon-glow-sm group-hover:neon-glow-md">
              <span className="text-white font-bold text-sm tracking-tight leading-none font-[family-name:var(--font-outfit)]">
                HM
              </span>
            </div>

            {/* Logo matni */}
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-white font-bold text-base tracking-wide font-[family-name:var(--font-outfit)]">
                Hazbin
              </span>
              <span className="text-[#e11d48] font-semibold text-xs tracking-widest uppercase">
                Mehmonxonasi
              </span>
            </div>
          </a>

          {/* Navigatsiya */}
          <nav
            className="flex items-center gap-1 sm:gap-2"
            aria-label="Asosiy navigatsiya"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-250 ${
                    isActive
                      ? "text-white bg-[rgba(225,29,72,0.15)] border border-[rgba(225,29,72,0.4)]"
                      : "text-[#94a3b8] hover:text-white hover:bg-[rgba(255,255,255,0.05)]"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#e11d48] rounded-full neon-glow-sm" />
                  )}
                </a>
              );
            })}

            {/* Telegram tugmasi */}
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              id="header-telegram-btn"
              className="ml-2 flex items-center gap-2 px-4 py-2 rounded-lg bg-[#e11d48] hover:bg-[#ff1744] text-white text-sm font-semibold transition-all duration-250 neon-glow-sm hover:neon-glow-md active:scale-95"
              aria-label="Telegram kanalga o'tish"
            >
              {/* Telegram ikonkasi */}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248-1.97 9.269c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L6.32 14.4l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.836.948z" />
              </svg>
              <span className="hidden sm:inline">Kanal</span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
