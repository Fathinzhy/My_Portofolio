"use client";

import React, { useEffect, useRef, useState } from "react";
import { PixelFrame } from "./PixelFrame";
import { CameraPixel, PixelAnalystAvatar } from "./PixelIcons";

interface ProfilePortraitFrameProps {
  initialPhotoSrc: string | null;
}

export function ProfilePortraitFrame({
  initialPhotoSrc,
}: ProfilePortraitFrameProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showHudOverlay, setShowHudOverlay] = useState(true);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const activePhotoSrc = previewUrl ?? initialPhotoSrc;

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setPreviewUrl(nextUrl);
  };

  const handleResetPreview = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <PixelFrame
      variant="accent"
      title="PORTRAIT // GHAZY_FATHIN"
      badge={activePhotoSrc ? "LOADED" : "PHOTO SLOT"}
      contentClassName="p-4 sm:p-5"
      className="w-full"
    >
      {/* Portrait Viewport (4:5 ratio) */}
      <div className="relative aspect-[4/5] w-full overflow-hidden border-2 border-brand/80 bg-[#0E0616]">
        {activePhotoSrc ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePhotoSrc}
              alt="Ghazy Fathin portrait"
              className="h-full w-full object-cover object-top"
            />
            {showHudOverlay && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 pixel-scanlines opacity-35"
              />
            )}
          </>
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-between p-5 text-center">
            {/* Subtle animated scan bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-brand/20 to-transparent animate-scan-sweep"
            />

            {/* Top inner coordinates */}
            <div className="flex w-full items-center justify-between font-mono text-[10px] text-text-dim">
              <span>FRAME: 4:5</span>
              <span className="text-mint">● READY</span>
            </div>

            {/* Center pixel analyst silhouette + prompt */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="border-2 border-dashed border-brand/70 bg-elevated/70 p-4 shadow-[4px_4px_0_#240428]">
                <PixelAnalystAvatar className="h-28 w-28 sm:h-32 sm:w-32" />
              </div>
              <p className="mt-4 font-hud text-xs tracking-wider text-brand-glow uppercase">
                Your Photo Goes Here
              </p>
              <p className="mt-1.5 max-w-[240px] font-mono text-[11px] leading-relaxed text-text-muted">
                Place <span className="text-mint">public/images/profile.jpg</span>{" "}
                or click below to preview a picture now.
              </p>
            </div>

            {/* Bottom inner metadata */}
            <div className="flex w-full items-center justify-between border-t border-brand/30 pt-2.5 font-mono text-[10px] text-text-dim">
              <span>ID: TELKOM_IT_26</span>
              <span>RES: HD / PIXEL</span>
            </div>
          </div>
        )}

        {/* Corner crosshairs inside image box */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t-2 border-l-2 border-mint"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2 h-3 w-3 border-t-2 border-r-2 border-mint"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b-2 border-l-2 border-mint"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-mint"
        />

        {/* Bottom HUD name strip */}
        {activePhotoSrc && (
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t-2 border-brand bg-[#0B0510]/85 px-3 py-2 backdrop-blur-xs">
            <span className="font-hud text-[11px] text-text-main uppercase">
              Ghazy Fathin
            </span>
            <span className="font-mono text-[10px] text-mint">
              DATA ANALYST
            </span>
          </div>
        )}
      </div>

      {/* Controls Bar below Portrait */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload preview photo"
      />

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="pixel-btn-secondary inline-flex flex-1 cursor-pointer items-center justify-center gap-2 px-3 py-2 font-hud text-[10px] tracking-wider uppercase"
        >
          <CameraPixel className="h-3.5 w-3.5 text-brand-glow" />
          <span>{activePhotoSrc ? "Change Preview" : "Preview Your Photo"}</span>
        </button>

        {activePhotoSrc && (
          <button
            type="button"
            onClick={() => setShowHudOverlay((prev) => !prev)}
            className="cursor-pointer border-2 border-[#4B1657] bg-[#160B21] px-2.5 py-2 font-hud text-[10px] text-text-muted transition-colors hover:border-brand hover:text-text-main uppercase"
          >
            HUD: {showHudOverlay ? "ON" : "OFF"}
          </button>
        )}

        {previewUrl && (
          <button
            type="button"
            onClick={handleResetPreview}
            className="cursor-pointer border-2 border-[#4B1657] bg-[#160B21] px-2.5 py-2 font-hud text-[10px] text-amber transition-colors hover:border-amber uppercase"
          >
            Reset
          </button>
        )}
      </div>
    </PixelFrame>
  );
}
