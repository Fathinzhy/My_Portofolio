"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  if (!open) return null;

  const { profile, about, skills, olistCaseStudy } = PORTFOLIO_DATA;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ghazy Fathin Resume Preview"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
    >
      <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border-2 border-brand-glow bg-surface shadow-[8px_8px_0_#2F0638]">
        {/* Modal Top Controls */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b-2 border-brand bg-[#1B0C29] px-5 py-3 no-print">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-mint" />
            <span className="font-hud text-xs tracking-wider text-text-main uppercase">
              CV_SHEET // GHAZY_FATHIN.PDF
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="pixel-btn-primary cursor-pointer px-3.5 py-1.5 font-hud text-[11px] uppercase"
            >
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="pixel-btn-secondary cursor-pointer px-3 py-1.5 font-hud text-[11px] uppercase"
            >
              Close [X]
            </button>
          </div>
        </div>

        {/* Printable CV Sheet */}
        <div id="printable-cv" className="bg-white p-6 text-zinc-900 sm:p-10">
          <div className="border-b-4 border-[#8E1EA2] pb-4">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-zinc-950">
                  {profile.name}
                </h2>
                <p className="text-base font-semibold text-[#8E1EA2]">
                  {profile.role} — {profile.specialization}
                </p>
              </div>
              <div className="text-xs leading-relaxed text-zinc-600 sm:text-right">
                <p>{profile.contact.email}</p>
                <p>
                  {profile.university} · {profile.degree} ({profile.graduationYear})
                </p>
              </div>
            </div>
          </div>

          <section className="mt-5">
            <h3 className="text-xs font-bold tracking-widest text-[#8E1EA2] uppercase">
              Professional Summary
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">
              {about.paragraphs[0]} {about.paragraphs[2]}
            </p>
          </section>

          <section className="mt-5">
            <h3 className="text-xs font-bold tracking-widest text-[#8E1EA2] uppercase">
              Education
            </h3>
            <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2 text-sm">
              <p className="font-semibold text-zinc-900">
                {profile.university} — {profile.degree}
              </p>
              <span className="font-mono text-xs text-zinc-600">
                Graduated {profile.graduationYear}
              </span>
            </div>
          </section>

          <section className="mt-5">
            <h3 className="text-xs font-bold tracking-widest text-[#8E1EA2] uppercase">
              Technical Skills & Core Strengths
            </h3>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className="border border-zinc-200 bg-zinc-50 p-2.5 text-xs"
                >
                  <p className="font-bold text-zinc-900">{skill.name}</p>
                  <p className="mt-0.5 text-zinc-600">
                    {skill.highlights.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <h3 className="text-xs font-bold tracking-widest text-[#8E1EA2] uppercase">
              Featured Analytics Project
            </h3>
            <div className="mt-1.5 border-l-4 border-[#8E1EA2] pl-3.5 text-sm">
              <p className="font-bold text-zinc-900">{olistCaseStudy.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-700">
                {olistCaseStudy.subtitle}
              </p>
              <p className="mt-1.5 font-mono text-[11px] text-zinc-600">
                Stack: {olistCaseStudy.tools.join(", ")}
              </p>
            </div>
          </section>

          <section className="mt-5">
            <h3 className="text-xs font-bold tracking-widest text-[#8E1EA2] uppercase">
              Attributes & Career Direction
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-700">
              Analytical thinking, structured problem-solving, attention to detail,
              and continuous learning — focused on growing as a Data Analyst with
              long-term goals in Data Science and Data Engineering.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
