"use client";

import React, { useState } from "react";
import { ArcadeNavbar } from "./ArcadeNavbar";
import { CvModal } from "./CvModal";
import { HeroSection } from "./HeroSection";
import { WorkflowAndAbout } from "./WorkflowAndAbout";
import { SkillsMatrix } from "./SkillsMatrix";
import { ProjectsShowcase } from "./ProjectsShowcase";
import { RoadmapAndContact } from "./RoadmapAndContact";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export function PortfolioShell() {
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <>
      <ArcadeNavbar onOpenCv={() => setCvOpen(true)} />

      <main className="flex-1 no-print">
        <HeroSection />
        <WorkflowAndAbout />
        <SkillsMatrix />
        <ProjectsShowcase />
        <RoadmapAndContact />
      </main>

      <footer className="border-t-2 border-brand/40 bg-[#08030C] py-6 no-print">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
          <p className="font-mono text-xs text-text-muted">
            © {new Date().getFullYear()} {PORTFOLIO_DATA.profile.name} ·{" "}
            <span className="text-brand-glow">
              {PORTFOLIO_DATA.profile.role}
            </span>
          </p>
          <a
            href="#home"
            className="border border-brand/70 bg-elevated px-3 py-1 font-hud text-[10px] text-text-main uppercase transition-colors hover:border-brand-glow hover:bg-brand"
          >
            Back To Top ↑
          </a>
        </div>
      </footer>

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
}
