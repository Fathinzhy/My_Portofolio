"use client";

import React, { useState } from "react";
import {
  PORTFOLIO_DATA,
  type SkillCategory,
  type SkillItem,
} from "@/data/portfolio";
import { PixelFrame } from "./PixelFrame";
import {
  CleaningPixel,
  EdaPixel,
  PowerBiPixel,
  PythonPixel,
  SqlPixel,
  TableauPixel,
} from "./PixelIcons";

const FILTERS: { id: SkillCategory; label: string }[] = [
  { id: "all", label: "All Skills" },
  { id: "data-query", label: "Python & SQL" },
  { id: "bi-viz", label: "BI & Dashboards" },
  { id: "methodology", label: "Analysis Craft" },
];

function SkillSprite({ icon }: { icon: SkillItem["icon"] }) {
  switch (icon) {
    case "python":
      return <PythonPixel className="h-8 w-8" />;
    case "sql":
      return <SqlPixel className="h-8 w-8" />;
    case "powerbi":
      return <PowerBiPixel className="h-8 w-8" />;
    case "tableau":
      return <TableauPixel className="h-8 w-8" />;
    case "cleaning":
      return <CleaningPixel className="h-8 w-8" />;
    case "eda":
      return <EdaPixel className="h-8 w-8" />;
  }
}

export function SkillsMatrix() {
  const [activeFilter, setActiveFilter] = useState<SkillCategory>("all");

  const visibleSkills =
    activeFilter === "all"
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((s) => s.category === activeFilter);

  return (
    <section id="skills" className="border-b-2 border-brand/25 py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Filter Controls */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-hud text-xs tracking-widest text-mint uppercase">
              03 // TECHNICAL TOOLKIT
            </p>
            <h2 className="mt-1 font-pixel text-3xl font-bold text-text-main sm:text-4xl">
              Tools &amp; Core Capabilities
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter technical skills"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const selected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`cursor-pointer border-2 px-3 py-1.5 font-hud text-[10px] tracking-wider uppercase transition-colors ${
                    selected
                      ? "border-brand-glow bg-brand text-white shadow-[3px_3px_0_#3A0845]"
                      : "border-[#4A1756] bg-surface text-text-muted hover:border-brand hover:text-text-main"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill) => (
            <PixelFrame
              key={skill.id}
              className="group transition-transform duration-150 hover:-translate-y-1"
              contentClassName="flex h-full flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-13 w-13 shrink-0 items-center justify-center border-2 border-brand/80 bg-elevated shadow-[3px_3px_0_#2C0535]">
                      <SkillSprite icon={skill.icon} />
                    </div>
                    <div>
                      <h3 className="font-pixel text-xl leading-tight font-bold text-text-main">
                        {skill.name}
                      </h3>
                      <p className="font-mono text-[11px] text-brand-glow">
                        {skill.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-text-muted">
                  {skill.description}
                </p>

                {/* Tag Pills */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {skill.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#5A1C69] bg-[#1A0D27] px-2 py-0.5 font-mono text-[11px] text-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* 5-Block Pixel Focus Meter */}
              <div className="mt-5 flex items-center justify-between border-t border-[#3A1144] pt-3.5">
                <span className="font-hud text-[9px] tracking-wider text-mint uppercase">
                  {skill.focusLabel}
                </span>
                <div
                  className="flex items-center gap-1"
                  aria-label={`Focus level ${skill.focusBlocks} out of 5`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-2.5 w-3.5 border ${
                        i < skill.focusBlocks
                          ? "border-brand-glow bg-brand"
                          : "border-[#4A1756] bg-[#12071B]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </PixelFrame>
          ))}
        </div>
      </div>
    </section>
  );
}
