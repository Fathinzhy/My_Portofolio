import React from "react";

interface PixelFrameProps {
  children: React.ReactNode;
  variant?: "default" | "accent";
  title?: string;
  badge?: string;
  className?: string;
  contentClassName?: string;
}

/**
 * Hard-edged pixel-art container with stepped corner pixels and optional HUD header bar.
 */
export function PixelFrame({
  children,
  variant = "default",
  title,
  badge,
  className = "",
  contentClassName = "p-6",
}: PixelFrameProps) {
  const frameClass =
    variant === "accent" ? "pixel-panel-accent" : "pixel-panel";
  const cornerColor =
    variant === "accent" ? "bg-brand-glow" : "bg-brand-bright";

  return (
    <div className={`${frameClass} ${className}`}>
      {/* Stepped pixel corner accents */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-[2px] -left-[2px] h-2 w-2 ${cornerColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-[2px] -right-[2px] h-2 w-2 ${cornerColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-[2px] -left-[2px] h-2 w-2 ${cornerColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-[2px] -right-[2px] h-2 w-2 ${cornerColor}`}
      />

      {title && (
        <div className="flex items-center justify-between border-b-2 border-[#3A1144] bg-[#1A0D27] px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2.5 w-2.5 bg-brand" />
              <span className="h-2.5 w-2.5 bg-brand-bright" />
              <span className="h-2.5 w-2.5 bg-mint" />
            </span>
            <span className="font-hud text-[11px] tracking-wider text-text-main uppercase">
              {title}
            </span>
          </div>
          {badge && (
            <span className="border border-brand bg-brand/20 px-2 py-0.5 font-hud text-[10px] tracking-wider text-brand-glow uppercase">
              {badge}
            </span>
          )}
        </div>
      )}

      <div className={contentClassName}>{children}</div>
    </div>
  );
}
