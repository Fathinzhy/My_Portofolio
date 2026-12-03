"use client";

import React, { useEffect, useState } from "react";
import { DownloadPixel, LogoChartPixel } from "./PixelIcons";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface ArcadeNavbarProps {
  onOpenCv: () => void;
}

const NAV_ITEMS = [
  { id: "home", num: "01", label: "Home" },
  { id: "about", num: "02", label: "About" },
  { id: "skills", num: "03", label: "Skills" },
  { id: "projects", num: "04", label: "Projects" },
  { id: "roadmap", num: "05", label: "Quests" },
  { id: "contact", num: "06", label: "Contact" },
];

export function ArcadeNavbar({ onOpenCv }: ArcadeNavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleCvClick = () => {
    if (PORTFOLIO_DATA.profile.cvPdfPath) {
      const link = document.createElement("a");
      link.href = PORTFOLIO_DATA.profile.cvPdfPath;
      link.download = "Ghazy-Fathin-CV.pdf";
      link.click();
      return;
    }
    onOpenCv();
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-brand/60 bg-[#0B0510]/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center border-2 border-brand bg-elevated shadow-[3px_3px_0_#3A0845] transition-transform group-hover:translate-x-[1px] group-hover:translate-y-[1px]">
            <LogoChartPixel className="h-5 w-5" />
          </span>
          <div className="leading-none">
            <span className="block font-pixel text-lg font-bold tracking-wide text-text-main">
              {PORTFOLIO_DATA.profile.name}
            </span>
            <span className="block font-hud text-[9px] tracking-widest text-brand-glow">
              {PORTFOLIO_DATA.profile.shortBrand}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`border-2 px-3 py-1.5 font-hud text-[11px] tracking-wider uppercase transition-colors ${
                  isActive
                    ? "border-brand-glow bg-brand text-white shadow-[3px_3px_0_#3E084A]"
                    : "border-transparent text-text-muted hover:border-brand/60 hover:bg-elevated hover:text-text-main"
                }`}
              >
                <span className="mr-1 text-[9px] text-mint/80">{item.num}.</span>
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCvClick}
            className="pixel-btn-primary inline-flex cursor-pointer items-center gap-2 px-3.5 py-2 font-hud text-[11px] tracking-wider uppercase"
          >
            <DownloadPixel className="h-3.5 w-3.5" />
            <span>Download CV</span>
          </button>

          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 cursor-pointer flex-col items-center justify-center gap-1.5 border-2 border-brand bg-elevated lg:hidden"
          >
            <span
              className={`h-0.5 w-4 bg-text-main transition-transform ${
                mobileOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-4 bg-brand-glow transition-opacity ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-4 bg-text-main transition-transform ${
                mobileOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t-2 border-brand/50 bg-[#12071B] px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`border-2 px-3 py-2 font-hud text-[11px] uppercase ${
                    isActive
                      ? "border-brand-glow bg-brand text-white"
                      : "border-[#3E1048] bg-surface text-text-muted"
                  }`}
                >
                  <span className="mr-1.5 text-mint">{item.num}</span>
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
