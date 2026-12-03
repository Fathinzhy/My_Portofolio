"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { PixelFrame } from "./PixelFrame";
import {
  ArrowRightPixel,
  GithubPixel,
  LinkedinPixel,
  MailPixel,
} from "./PixelIcons";

export function RoadmapAndContact() {
  const { roadmapQuests, profile } = PORTFOLIO_DATA;
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sentStatus, setSentStatus] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
    setSentStatus(
      "Mail client opened! You can also reach out directly via LinkedIn or copy the email address."
    );
  };

  return (
    <>
      {/* SECTION 05: CAREER GROWTH QUESTS */}
      <section id="roadmap" className="border-b-2 border-brand/25 py-16 sm:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-hud text-xs tracking-widest text-mint uppercase">
                05 // GROWTH TRAJECTORY
              </p>
              <h2 className="mt-1 font-pixel text-3xl font-bold text-text-main sm:text-4xl">
                Career Quests &amp; Ambitions
              </h2>
            </div>
            <p className="font-mono text-xs text-text-muted">
              CONTINUOUSLY LEVELING UP IN DATA
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {roadmapQuests.map((quest) => {
              const badgeClass =
                quest.status === "ACTIVE"
                  ? "border-mint bg-mint/15 text-mint"
                  : quest.status === "NEXT"
                    ? "border-brand-glow bg-brand/20 text-brand-glow"
                    : "border-amber bg-amber/15 text-amber";

              return (
                <PixelFrame
                  key={quest.phase}
                  variant={quest.status === "ACTIVE" ? "accent" : "default"}
                  contentClassName="flex h-full flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-text-dim">
                        {quest.phase}
                      </span>
                      <span
                        className={`border px-2 py-0.5 font-hud text-[9px] uppercase ${badgeClass}`}
                      >
                        {quest.status}
                      </span>
                    </div>

                    <h3 className="mt-3 font-pixel text-2xl font-bold text-text-main">
                      {quest.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-brand-glow">
                      {quest.subtitle}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {quest.skills.map((skill) => (
                        <span
                          key={skill}
                          className="border border-[#4D175A] bg-[#170A22] px-2 py-0.5 font-mono text-[11px] text-text-muted"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pixel XP Bar */}
                  <div className="mt-6">
                    <div className="mb-1.5 flex items-center justify-between font-hud text-[9px] text-text-dim uppercase">
                      <span>Focus Track</span>
                      <span className="text-text-main">{quest.progress}%</span>
                    </div>
                    <div className="h-3 w-full border-2 border-[#471452] bg-[#0D0614] p-0.5">
                      <div
                        className={`h-full ${
                          quest.status === "ACTIVE"
                            ? "bg-mint"
                            : quest.status === "NEXT"
                              ? "bg-brand-bright"
                              : "bg-amber"
                        }`}
                        style={{ width: `${quest.progress}%` }}
                      />
                    </div>
                  </div>
                </PixelFrame>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 06: CONTACT TERMINAL */}
      <section id="contact" className="py-16 sm:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10">
            <p className="font-hud text-xs tracking-widest text-mint uppercase">
              06 // CONTACT TERMINAL
            </p>
            <h2 className="mt-1 font-pixel text-3xl font-bold text-text-main sm:text-4xl">
              Let&apos;s Connect
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Info & Social Tiles (5 cols) */}
            <div className="flex flex-col gap-5 lg:col-span-5">
              <PixelFrame
                title="TRANSMISSION // CHANNELS"
                badge="ONLINE"
                contentClassName="p-6"
              >
                <p className="text-sm leading-relaxed text-text-muted sm:text-base">
                  Feel free to reach out for Data Analyst or Business
                  Intelligence opportunities, dataset collaborations, or a chat
                  about analytics and dashboards.
                </p>

                {/* Copy Email Block */}
                <div className="mt-5 border-2 border-brand/70 bg-elevated p-3.5">
                  <p className="font-hud text-[9px] tracking-wider text-text-dim uppercase">
                    Direct Email
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-text-main break-all">
                      {profile.contact.email}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="cursor-pointer border border-brand-glow bg-brand px-2.5 py-1 font-hud text-[9px] text-white uppercase hover:bg-brand-bright"
                    >
                      {copiedEmail ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>

                {/* Social Icon Buttons */}
                <div className="mt-5 grid grid-cols-3 gap-3">
                  <a
                    href={profile.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn-secondary flex flex-col items-center justify-center gap-1.5 py-3 text-text-main"
                  >
                    <LinkedinPixel className="h-5 w-5 text-brand-glow" />
                    <span className="font-hud text-[9px] uppercase">
                      LinkedIn
                    </span>
                  </a>
                  <a
                    href={profile.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn-secondary flex flex-col items-center justify-center gap-1.5 py-3 text-text-main"
                  >
                    <GithubPixel className="h-5 w-5 text-mint" />
                    <span className="font-hud text-[9px] uppercase">
                      GitHub
                    </span>
                  </a>
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="pixel-btn-secondary flex flex-col items-center justify-center gap-1.5 py-3 text-text-main"
                  >
                    <MailPixel className="h-5 w-5 text-amber" />
                    <span className="font-hud text-[9px] uppercase">Email</span>
                  </a>
                </div>
              </PixelFrame>
            </div>

            {/* Right Interactive Message Console (7 cols) */}
            <div className="lg:col-span-7">
              <PixelFrame
                variant="accent"
                title="SEND_MESSAGE.SH"
                badge="DIRECT"
                contentClassName="p-6"
              >
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-hud text-[10px] tracking-wider text-brand-glow uppercase"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder="e.g. Hiring Manager"
                        className="w-full border-2 border-[#4E175C] bg-[#0D0614] px-3.5 py-2.5 font-mono text-xs text-text-main placeholder:text-text-dim focus:border-brand-glow focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-hud text-[10px] tracking-wider text-brand-glow uppercase"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder="you@company.com"
                        className="w-full border-2 border-[#4E175C] bg-[#0D0614] px-3.5 py-2.5 font-mono text-xs text-text-main placeholder:text-text-dim focus:border-brand-glow focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-hud text-[10px] tracking-wider text-brand-glow uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, message: e.target.value }))
                      }
                      placeholder="Let's talk about a Data Analyst role, BI dashboard project, or collaboration..."
                      className="w-full resize-none border-2 border-[#4E175C] bg-[#0D0614] px-3.5 py-2.5 font-mono text-xs text-text-main placeholder:text-text-dim focus:border-brand-glow focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="pixel-btn-primary inline-flex cursor-pointer items-center gap-2 px-5 py-2.5 font-hud text-[11px] tracking-wider uppercase"
                    >
                      <span>Send Message</span>
                      <ArrowRightPixel className="h-4 w-4" />
                    </button>
                    <span className="font-mono text-[11px] text-text-dim">
                      {profile.contact.location}
                    </span>
                  </div>

                  {sentStatus && (
                    <div className="border-2 border-mint bg-mint/10 px-4 py-2.5 font-mono text-xs text-mint">
                      {sentStatus}
                    </div>
                  )}
                </form>
              </PixelFrame>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
