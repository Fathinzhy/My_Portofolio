"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { PixelFrame } from "./PixelFrame";
import { GradCapPixel, SparkPixel } from "./PixelIcons";

export function WorkflowAndAbout() {
  const { about, profile, workflowStages } = PORTFOLIO_DATA;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeStage = workflowStages[selectedIndex];

  return (
    <section id="about" className="border-b-2 border-brand/25 py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-hud text-xs tracking-widest text-mint uppercase">
              02 // PROFILE &amp; METHODOLOGY
            </p>
            <h2 className="mt-1 font-pixel text-3xl font-bold text-text-main sm:text-4xl">
              About Me &amp; Analytical Craft
            </h2>
          </div>
          <p className="font-mono text-xs text-text-dim">
            FROM RAW TABLES TO DECISION-READY BI
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Story + Education + Soft Skills (6 cols) */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <PixelFrame
              title="BIO // BACKGROUND.TXT"
              badge="TELKOM UNIV"
              contentClassName="p-6"
            >
              <div className="space-y-4 text-sm leading-relaxed text-text-muted sm:text-base">
                {about.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Education Banner */}
              <div className="mt-6 flex items-center gap-4 border-2 border-brand/70 bg-elevated p-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-brand bg-[#12071D]">
                  <GradCapPixel className="h-7 w-7" />
                </div>
                <div>
                  <p className="font-hud text-[10px] tracking-wider text-brand-glow uppercase">
                    Education
                  </p>
                  <p className="font-pixel text-lg font-bold text-text-main">
                    {profile.university}
                  </p>
                  <p className="font-mono text-xs text-text-muted">
                    {profile.degree} · Graduated {profile.graduationYear}
                  </p>
                </div>
              </div>
            </PixelFrame>

            {/* 4 Soft Skill Pixel Cards */}
            <div className="grid gap-3 sm:grid-cols-2">
              {about.softSkills.map((item) => (
                <div
                  key={item.title}
                  className="border-2 border-[#471452] bg-surface p-4 shadow-[4px_4px_0_#220428]"
                >
                  <div className="flex items-center gap-2">
                    <SparkPixel className="h-3.5 w-3.5 text-brand-glow" />
                    <h3 className="font-hud text-[11px] tracking-wide text-text-main uppercase">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-text-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive 4-Step Pipeline Explorer (6 cols) */}
          <div className="lg:col-span-6">
            <PixelFrame
              variant="accent"
              title="ANALYST_PIPELINE.EXE"
              badge={`STEP ${activeStage.step} / 04`}
              className="h-full"
              contentClassName="flex h-full flex-col justify-between p-6"
            >
              <div>
                <p className="font-mono text-xs text-text-muted">
                  Click any stage below to inspect how I turn raw datasets into
                  stakeholder-ready insights:
                </p>

                {/* Step Selector Tabs */}
                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {workflowStages.map((stage, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={stage.step}
                        type="button"
                        onClick={() => setSelectedIndex(idx)}
                        className={`cursor-pointer border-2 px-2.5 py-2.5 text-left transition-colors ${
                          isSelected
                            ? "border-brand-glow bg-brand text-white shadow-[3px_3px_0_#3A0845]"
                            : "border-[#4A1756] bg-elevated text-text-muted hover:border-brand hover:text-text-main"
                        }`}
                      >
                        <span className="block font-mono text-[10px] text-mint">
                          [{stage.step}]
                        </span>
                        <span className="mt-0.5 block font-hud text-[10px] tracking-wide uppercase">
                          {stage.code}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Stage Details */}
                <div className="mt-6 border-2 border-[#471452] bg-[#0F0718] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-pixel text-2xl font-bold text-text-main">
                      {activeStage.step}. {activeStage.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {activeStage.tools.map((tool) => (
                        <span
                          key={tool}
                          className="border border-brand bg-brand/20 px-2 py-0.5 font-mono text-[11px] text-brand-glow"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-text-muted">
                    {activeStage.summary}
                  </p>

                  <div className="mt-5 border-t border-brand/30 pt-4">
                    <p className="font-hud text-[10px] tracking-wider text-mint uppercase">
                      Key Execution Steps
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {activeStage.actions.map((action) => (
                        <li
                          key={action}
                          className="flex items-start gap-2.5 font-mono text-xs text-text-main"
                        >
                          <span className="mt-1 h-2 w-2 shrink-0 bg-brand-bright" />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Pipeline Progress Strip */}
              <div className="mt-6 flex items-center justify-between border-t-2 border-[#3A1144] pt-4 font-mono text-[11px] text-text-dim">
                <span>STAGE_ACTIVE: {activeStage.code}</span>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {workflowStages.map((s, idx) => (
                    <span
                      key={s.step}
                      className={`h-2.5 w-6 border ${
                        idx <= selectedIndex
                          ? "border-brand-glow bg-brand"
                          : "border-[#4A1756] bg-elevated"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </PixelFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
