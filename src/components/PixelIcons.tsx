import React from "react";

interface IconProps {
  className?: string;
}

/** 16x16 stepped pixel bar chart logo */
export function LogoChartPixel({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="10" width="3" height="4" fill="#B535CC" />
      <rect x="6" y="7" width="3" height="7" fill="#CE4BE8" />
      <rect x="10" y="3" width="3" height="11" fill="#2EE59D" />
      <rect x="1" y="14" width="14" height="1" fill="#8E1EA2" />
      <rect x="11" y="1" width="1" height="1" fill="#EA7EFF" />
      <rect x="13" y="2" width="1" height="1" fill="#EA7EFF" />
    </svg>
  );
}

/** Pixel Python / Pandas sprite */
export function PythonPixel({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="4" y="2" width="6" height="3" fill="#2EE59D" />
      <rect x="3" y="5" width="7" height="3" fill="#2EE59D" />
      <rect x="5" y="3" width="1" height="1" fill="#0B0510" />
      <rect x="6" y="8" width="7" height="3" fill="#FFB84D" />
      <rect x="6" y="11" width="6" height="3" fill="#FFB84D" />
      <rect x="10" y="12" width="1" height="1" fill="#0B0510" />
      <rect x="2" y="6" width="2" height="4" fill="#2EE59D" />
      <rect x="12" y="6" width="2" height="4" fill="#FFB84D" />
    </svg>
  );
}

/** Pixel SQL database cylinder */
export function SqlPixel({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="3" y="2" width="10" height="3" fill="#CE4BE8" />
      <rect x="4" y="3" width="8" height="1" fill="#EA7EFF" />
      <rect x="3" y="6" width="10" height="3" fill="#8E1EA2" />
      <rect x="3" y="10" width="10" height="4" fill="#6D1480" />
      <rect x="4" y="7" width="2" height="1" fill="#2EE59D" />
      <rect x="4" y="11" width="2" height="1" fill="#2EE59D" />
    </svg>
  );
}

/** Pixel Power BI rising bars */
export function PowerBiPixel({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="9" width="3" height="5" fill="#D98218" />
      <rect x="6" y="6" width="3" height="8" fill="#FFB84D" />
      <rect x="10" y="2" width="4" height="12" fill="#FFE082" />
      <rect x="10" y="2" width="4" height="2" fill="#FFF3C4" />
    </svg>
  );
}

/** Pixel Tableau crosshair sparkles */
export function TableauPixel({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="7" y="2" width="2" height="12" fill="#CE4BE8" />
      <rect x="2" y="7" width="12" height="2" fill="#CE4BE8" />
      <rect x="3" y="2" width="1" height="3" fill="#2EE59D" />
      <rect x="2" y="3" width="3" height="1" fill="#2EE59D" />
      <rect x="12" y="2" width="1" height="3" fill="#FFB84D" />
      <rect x="11" y="3" width="3" height="1" fill="#FFB84D" />
      <rect x="3" y="11" width="1" height="3" fill="#FFB84D" />
      <rect x="2" y="12" width="3" height="1" fill="#FFB84D" />
      <rect x="12" y="11" width="1" height="3" fill="#2EE59D" />
      <rect x="11" y="12" width="3" height="1" fill="#2EE59D" />
    </svg>
  );
}

/** Pixel Data Cleaning funnel / filter */
export function CleaningPixel({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="2" width="12" height="2" fill="#EA7EFF" />
      <rect x="3" y="4" width="10" height="2" fill="#CE4BE8" />
      <rect x="5" y="6" width="6" height="2" fill="#8E1EA2" />
      <rect x="7" y="8" width="2" height="4" fill="#8E1EA2" />
      <rect x="7" y="13" width="2" height="2" fill="#2EE59D" />
      <rect x="11" y="10" width="1" height="1" fill="#2EE59D" />
      <rect x="4" y="11" width="1" height="1" fill="#2EE59D" />
    </svg>
  );
}

/** Pixel EDA magnifying glass */
export function EdaPixel({ className = "w-7 h-7" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="4" y="2" width="5" height="1" fill="#2EE59D" />
      <rect x="3" y="3" width="1" height="5" fill="#2EE59D" />
      <rect x="9" y="3" width="1" height="5" fill="#2EE59D" />
      <rect x="4" y="8" width="5" height="1" fill="#2EE59D" />
      <rect x="5" y="4" width="3" height="3" fill="#8E1EA2" />
      <rect x="9" y="9" width="2" height="2" fill="#CE4BE8" />
      <rect x="11" y="11" width="2" height="2" fill="#CE4BE8" />
      <rect x="13" y="13" width="1" height="1" fill="#EA7EFF" />
    </svg>
  );
}

/** Pixel Graduation Cap */
export function GradCapPixel({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="6" y="3" width="4" height="1" fill="#EA7EFF" />
      <rect x="3" y="4" width="10" height="2" fill="#CE4BE8" />
      <rect x="1" y="5" width="14" height="1" fill="#8E1EA2" />
      <rect x="4" y="7" width="8" height="3" fill="#8E1EA2" />
      <rect x="5" y="10" width="6" height="1" fill="#6D1480" />
      <rect x="13" y="6" width="1" height="5" fill="#FFB84D" />
      <rect x="12" y="11" width="3" height="2" fill="#FFB84D" />
    </svg>
  );
}

/** Pixel Avatar Silhouette for Empty Photo Slot */
export function PixelAnalystAvatar({ className = "w-36 h-36" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {/* Hair & head outline */}
      <rect x="8" y="3" width="8" height="2" fill="#CE4BE8" />
      <rect x="7" y="5" width="10" height="2" fill="#8E1EA2" />
      {/* Face */}
      <rect x="8" y="7" width="8" height="6" fill="#2A143D" />
      <rect x="8" y="7" width="1" height="6" fill="#CE4BE8" />
      <rect x="15" y="7" width="1" height="6" fill="#CE4BE8" />
      {/* Pixel glasses */}
      <rect x="8" y="9" width="3" height="2" fill="#2EE59D" />
      <rect x="13" y="9" width="3" height="2" fill="#2EE59D" />
      <rect x="11" y="9" width="2" height="1" fill="#EA7EFF" />
      {/* Shoulders / hoodie */}
      <rect x="5" y="14" width="14" height="2" fill="#8E1EA2" />
      <rect x="4" y="16" width="16" height="6" fill="#5D106B" />
      <rect x="9" y="14" width="6" height="2" fill="#CE4BE8" />
      {/* Mini chest data bar badge */}
      <rect x="14" y="18" width="1" height="2" fill="#2EE59D" />
      <rect x="16" y="17" width="1" height="3" fill="#EA7EFF" />
    </svg>
  );
}

export function DownloadPixel({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="7" y="2" width="2" height="7" fill="currentColor" />
      <rect x="5" y="7" width="6" height="1" fill="currentColor" />
      <rect x="6" y="8" width="4" height="1" fill="currentColor" />
      <rect x="7" y="9" width="2" height="1" fill="currentColor" />
      <rect x="2" y="12" width="12" height="2" fill="currentColor" />
      <rect x="2" y="10" width="2" height="2" fill="currentColor" />
      <rect x="12" y="10" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function MailPixel({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="3" width="12" height="10" stroke="currentColor" strokeWidth="2" />
      <rect x="4" y="5" width="2" height="2" fill="currentColor" />
      <rect x="10" y="5" width="2" height="2" fill="currentColor" />
      <rect x="6" y="7" width="4" height="2" fill="currentColor" />
    </svg>
  );
}

export function ArrowRightPixel({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="7" width="9" height="2" fill="currentColor" />
      <rect x="9" y="5" width="2" height="2" fill="currentColor" />
      <rect x="11" y="7" width="2" height="2" fill="currentColor" />
      <rect x="9" y="9" width="2" height="2" fill="currentColor" />
      <rect x="7" y="3" width="2" height="2" fill="currentColor" />
      <rect x="7" y="11" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function CameraPixel({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="5" y="2" width="6" height="2" fill="currentColor" />
      <rect x="2" y="4" width="12" height="9" fill="currentColor" />
      <rect x="6" y="6" width="4" height="5" fill="#0B0510" />
      <rect x="7" y="7" width="2" height="3" fill="#2EE59D" />
    </svg>
  );
}

export function GithubPixel({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="4" y="2" width="2" height="2" fill="currentColor" />
      <rect x="10" y="2" width="2" height="2" fill="currentColor" />
      <rect x="3" y="4" width="10" height="6" fill="currentColor" />
      <rect x="5" y="6" width="2" height="2" fill="#0B0510" />
      <rect x="9" y="6" width="2" height="2" fill="#0B0510" />
      <rect x="5" y="10" width="6" height="4" fill="currentColor" />
      <rect x="2" y="11" width="3" height="2" fill="currentColor" />
    </svg>
  );
}

export function LinkedinPixel({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="2" width="3" height="3" fill="currentColor" />
      <rect x="2" y="6" width="3" height="8" fill="currentColor" />
      <rect x="7" y="6" width="3" height="8" fill="currentColor" />
      <rect x="10" y="6" width="3" height="2" fill="currentColor" />
      <rect x="12" y="8" width="2" height="6" fill="currentColor" />
    </svg>
  );
}

export function SparkPixel({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="7" y="1" width="2" height="14" fill="currentColor" />
      <rect x="1" y="7" width="14" height="2" fill="currentColor" />
      <rect x="5" y="5" width="6" height="6" fill="currentColor" />
    </svg>
  );
}
