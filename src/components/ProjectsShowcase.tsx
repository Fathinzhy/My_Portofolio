"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { PixelFrame } from "./PixelFrame";
import { ArrowRightPixel } from "./PixelIcons";

type ConsoleView = "insights" | "schema" | "code";
type CodeLanguage = "sql" | "python";

export function ProjectsShowcase() {
  const { olistCaseStudy, companionModules } = PORTFOLIO_DATA;
  const [consoleView, setConsoleView] = useState<ConsoleView>("insights");
  const [pillarIdx, setPillarIdx] = useState(0);
  const [codeLang, setCodeLang] = useState<CodeLanguage>("sql");
  const [copiedCode, setCopiedCode] = useState(false);

  const activePillar = olistCaseStudy.pillars[pillarIdx];
  const activeSnippet =
    codeLang === "sql"
      ? olistCaseStudy.sqlSnippet
      : olistCaseStudy.pythonSnippet;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <section id="projects" className="border-b-2 border-brand/25 py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-hud text-xs tracking-widest text-mint uppercase">
              04 // FEATURED CASE STUDY &amp; PROJECTS
            </p>
            <h2 className="mt-1 font-pixel text-3xl font-bold text-text-main sm:text-4xl">
              Analytics in Action
            </h2>
          </div>
          <span className="inline-flex w-fit items-center gap-2 border border-brand bg-brand/15 px-3 py-1 font-mono text-xs text-brand-glow">
            OLIST PUBLIC DATASET · MULTI-TABLE BI
          </span>
        </div>

        {/* Flagship Case Study Interactive Console */}
        <PixelFrame
          variant="accent"
          title="CASE_STUDY_01 // OLIST_BRAZIL_ECOMMERCE"
          badge={olistCaseStudy.badge}
          contentClassName="p-5 sm:p-7"
        >
          {/* Project Intro + Tool Chips */}
          <div className="flex flex-col justify-between gap-5 border-b-2 border-[#3A1144] pb-6 lg:flex-row lg:items-start">
            <div className="max-w-3xl">
              <h3 className="font-pixel text-2xl font-bold text-text-main sm:text-3xl">
                {olistCaseStudy.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-text-muted sm:text-base">
                {olistCaseStudy.subtitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
              {olistCaseStudy.tools.map((tool) => (
                <span
                  key={tool}
                  className="border-2 border-brand bg-elevated px-2.5 py-1 font-mono text-[11px] font-medium text-brand-glow"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive Console Mode Switcher */}
          <div className="mt-5 flex flex-wrap gap-2">
            {(
              [
                { id: "insights", label: "01. BI Insights & Visuals" },
                { id: "schema", label: "02. Multi-Dataset Schema" },
                { id: "code", label: "03. BigQuery & Pandas" },
              ] as const
            ).map((tab) => {
              const active = consoleView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setConsoleView(tab.id)}
                  className={`cursor-pointer border-2 px-3.5 py-2 font-hud text-[10px] tracking-wider uppercase transition-colors sm:text-[11px] ${
                    active
                      ? "border-brand-glow bg-brand text-white shadow-[3px_3px_0_#3A0845]"
                      : "border-[#4A1756] bg-[#11081B] text-text-muted hover:border-brand hover:text-text-main"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* VIEW 1: BI INSIGHTS & PIXEL BAR CHART */}
          {consoleView === "insights" && (
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-6">
                {/* Sub-pillar tabs */}
                <div className="flex flex-wrap gap-2">
                  {olistCaseStudy.pillars.map((pillar, idx) => {
                    const active = idx === pillarIdx;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        onClick={() => setPillarIdx(idx)}
                        className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                          active
                            ? "border-mint bg-mint/15 text-mint"
                            : "border-[#4A1756] bg-[#12071D] text-text-muted hover:border-brand-bright hover:text-text-main"
                        }`}
                      >
                        {pillar.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5">
                  <span className="font-hud text-[10px] tracking-widest text-brand-glow uppercase">
                    {`${activePillar.code} // ANALYTICAL DIMENSION`}
                  </span>
                  <h4 className="mt-1 font-pixel text-2xl font-bold text-text-main">
                    {activePillar.headline}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                    {activePillar.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-brand/25 pt-4">
                    {activePillar.metricsChecked.map((metric) => (
                      <li
                        key={metric}
                        className="flex items-start gap-2.5 font-mono text-xs text-text-main"
                      >
                        <span className="mt-1 h-2 w-2 shrink-0 bg-mint" />
                        <span>{metric}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Stepped Pixel Bar Chart Box */}
              <div className="border-2 border-[#4A1756] bg-[#0D0614] p-5 lg:col-span-6">
                <div className="flex items-center justify-between gap-2 border-b border-brand/30 pb-3">
                  <p className="font-hud text-[10px] tracking-wider text-brand-glow uppercase">
                    {activePillar.chartTitle}
                  </p>
                  <span className="border border-brand/50 bg-brand/15 px-2 py-0.5 font-mono text-[10px] text-text-muted">
                    PREVIEW
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {activePillar.bars.map((bar) => {
                    const barColor =
                      bar.accent === "mint"
                        ? "bg-mint border-[#8CF5CB]"
                        : bar.accent === "amber"
                          ? "bg-amber border-[#FFD792]"
                          : "bg-brand border-brand-glow";

                    return (
                      <div key={bar.label}>
                        <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
                          <span className="text-text-main">{bar.label}</span>
                          <span className="text-text-muted">{bar.tag}</span>
                        </div>
                        <div className="h-6 w-full border-2 border-[#3C1047] bg-[#180B24] p-0.5">
                          <div
                            className={`h-full border ${barColor} transition-all duration-300`}
                            style={{ width: `${bar.value}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <p className="mt-5 border-t border-[#320D3B] pt-3 font-mono text-[11px] text-text-dim">
                  Note: {activePillar.chartNote}
                </p>
              </div>
            </div>
          )}

          {/* VIEW 2: MULTI-DATASET SCHEMA */}
          {consoleView === "schema" && (
            <div className="mt-6">
              <p className="font-mono text-xs text-text-muted">
                Joined and reconciled 6 interconnected Olist e-commerce tables
                using primary/foreign keys (<span className="text-mint">order_id</span>,{" "}
                <span className="text-mint">customer_id</span>,{" "}
                <span className="text-mint">product_id</span>) while avoiding
                many-to-many aggregation inflation:
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {olistCaseStudy.schemaTables.map((tbl, idx) => (
                  <div
                    key={tbl.name}
                    className="border-2 border-brand/60 bg-[#0E0617] p-4 shadow-[4px_4px_0_#290531]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-hud text-[10px] text-mint">
                        TBL_0{idx + 1}
                      </span>
                      <span className="h-2 w-2 bg-brand-bright" />
                    </div>
                    <p className="mt-2 font-mono text-sm font-semibold text-brand-glow">
                      {tbl.name}
                    </p>
                    <p className="mt-1 text-xs text-text-muted">{tbl.role}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIEW 3: SQL & PANDAS CODE SNIPPETS */}
          {consoleView === "code" && (
            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-[#4A1756] border-b-0 bg-[#180C26] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCodeLang("sql")}
                    className={`cursor-pointer border px-2.5 py-1 font-hud text-[10px] uppercase ${
                      codeLang === "sql"
                        ? "border-brand-glow bg-brand text-white"
                        : "border-[#4A1756] bg-surface text-text-muted hover:text-text-main"
                    }`}
                  >
                    BigQuery SQL
                  </button>
                  <button
                    type="button"
                    onClick={() => setCodeLang("python")}
                    className={`cursor-pointer border px-2.5 py-1 font-hud text-[10px] uppercase ${
                      codeLang === "python"
                        ? "border-brand-glow bg-brand text-white"
                        : "border-[#4A1756] bg-surface text-text-muted hover:text-text-main"
                    }`}
                  >
                    Python (Pandas)
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="cursor-pointer border border-mint/60 bg-mint/10 px-2.5 py-1 font-hud text-[10px] text-mint uppercase hover:bg-mint/20"
                >
                  {copiedCode ? "Copied!" : "Copy Snippet"}
                </button>
              </div>

              <pre className="overflow-x-auto border-2 border-[#4A1756] bg-[#0B0511] p-4 font-mono text-xs leading-relaxed text-[#E9D7F8]">
                <code>{activeSnippet}</code>
              </pre>
            </div>
          )}
        </PixelFrame>

        {/* Companion Analytical Modules */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {companionModules.map((mod) => (
            <PixelFrame key={mod.id} contentClassName="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="border border-brand bg-brand/20 px-2.5 py-0.5 font-hud text-[10px] text-brand-glow uppercase">
                    {mod.tag}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {mod.tools.map((tool) => (
                      <span
                        key={tool}
                        className="font-mono text-[11px] text-text-dim"
                      >
                        #{tool}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="mt-3 font-pixel text-2xl font-bold text-text-main">
                  {mod.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {mod.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#3A1144] pt-4">
                  {mod.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-mono text-xs text-text-main"
                    >
                      <span className="mt-1 h-2 w-2 shrink-0 bg-brand-bright" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-2">
                <a
                  href={mod.repoPlaceholderUrl}
                  className="inline-flex items-center gap-2 font-hud text-[11px] text-mint uppercase transition-colors hover:text-brand-glow"
                >
                  <span>Discuss Architecture</span>
                  <ArrowRightPixel className="h-3.5 w-3.5" />
                </a>
              </div>
            </PixelFrame>
          ))}
        </div>
      </div>
    </section>
  );
}
