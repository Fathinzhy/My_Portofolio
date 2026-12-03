import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ArrowRightPixel, LogoChartPixel, MailPixel } from "./PixelIcons";
import { SunsetBeachRoadBg } from "./SunsetBeachRoadBg";

export function HeroSection() {
  const { profile, heroTelemetry } = PORTFOLIO_DATA;

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b-2 border-brand/35 pt-[228px] pb-12 sm:pt-[258px] sm:pb-14"
    >
      {/* Sunset beach & cruising pixel car background (only on Home section) */}
      <SunsetBeachRoadBg />

      {/* Centered Hero Content */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center sm:px-6">
        {/* Status Chip */}
        <div className="inline-flex items-center gap-2.5 border-2 border-brand bg-[#12071D]/90 px-3 py-1.5 shadow-[3px_3px_0_#34073D]">
          <span className="h-2.5 w-2.5 bg-mint" aria-hidden="true" />
          <span className="font-hud text-[10px] tracking-widest text-text-main uppercase sm:text-[11px]">
            {profile.availability}
          </span>
        </div>

        {/* Small Character Sprite placed directly on top of Name */}
        <div className="mt-5 flex flex-col items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/character.png"
            alt="Ghazy Fathin pixel character"
            className="h-16 w-auto object-contain drop-shadow-[0_4px_12px_rgba(142,30,162,0.55)] sm:h-20"
            style={{ imageRendering: "pixelated" }}
          />
          <p className="mt-1.5 font-hud text-xs tracking-widest text-brand-glow uppercase sm:text-sm">
            Hi, I&apos;m
          </p>
          <h1 className="mt-1 font-pixel text-5xl leading-[0.95] font-bold tracking-tight text-text-main sm:text-6xl lg:text-7xl">
            <span className="text-white">Ghazy </span>
            <span className="text-brand-glow">Fathin </span>
            <span className="text-white">Febozsa</span>
            <span
              aria-hidden="true"
              className="ml-2 inline-block h-10 w-3 bg-brand-bright align-middle animate-pixel-blink sm:h-12 sm:w-4"
            />
          </h1>
        </div>

        {/* Role & Degree Line */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 font-mono text-xs text-text-muted sm:text-sm">
          <span className="inline-flex items-center gap-1.5 border border-brand/70 bg-brand/25 px-2.5 py-1 text-brand-glow">
            <LogoChartPixel className="h-4 w-4" />
            {profile.role}
          </span>
          <span className="text-text-dim">{"//"}</span>
          <span>{profile.university}</span>
          <span className="text-text-dim">·</span>
          <span>
            {profile.degree} ({profile.graduationYear})
          </span>
        </div>

        {/* Centered Bio / Description */}
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-main/90 sm:text-lg">
          {profile.tagline} {profile.heroLead}
        </p>

        {/* Centered CTA Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="pixel-btn-primary inline-flex items-center gap-2.5 px-5 py-3 font-hud text-xs tracking-wider uppercase"
          >
            <span>View Olist Case Study</span>
            <ArrowRightPixel className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="pixel-btn-secondary inline-flex items-center gap-2.5 px-5 py-3 font-hud text-xs tracking-wider uppercase"
          >
            <MailPixel className="h-4 w-4 text-brand-glow" />
            <span>Contact Me</span>
          </a>
        </div>

        {/* Centered 3-Cell Pixel Telemetry Strip */}
        <div className="mt-7 grid w-full max-w-3xl grid-cols-1 gap-3 text-left sm:grid-cols-3">
          {heroTelemetry.map((item) => {
            const accentText =
              item.accent === "mint"
                ? "text-mint"
                : item.accent === "amber"
                  ? "text-amber"
                  : "text-brand-glow";

            return (
              <div
                key={item.label}
                className="border-2 border-[#471452] bg-surface/95 px-4 py-3 text-center shadow-[4px_4px_0_#220428]"
              >
                <p className="font-hud text-[9px] tracking-widest text-text-dim uppercase">
                  {item.label}
                </p>
                <p className={`mt-1 font-pixel text-lg font-bold ${accentText}`}>
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
