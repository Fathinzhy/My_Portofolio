import React from "react";

/**
 * Pixel-art sunset beach & coastal road backdrop scoped strictly to the Home section.
 * Wide 560x105 viewBox with `xMidYMax slice` keeps the full pixel sun, palm canopies,
 * ocean, beach, and coastal road visible across wide desktop viewports.
 */
export function SunsetBeachRoadBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Top Sunset Pixel Scene Band */}
      <div className="relative h-[220px] w-full sm:h-[250px]">
        <svg
          viewBox="0 0 560 105"
          preserveAspectRatio="xMidYMax slice"
          shapeRendering="crispEdges"
          className="h-full w-full"
        >
          {/* Stepped Pixel Sunset Sky Bands */}
          <rect x="0" y="0" width="560" height="14" fill="#14061E" />
          <rect x="0" y="14" width="560" height="14" fill="#320C47" />
          <rect x="0" y="28" width="560" height="12" fill="#68167A" />
          <rect x="0" y="40" width="560" height="10" fill="#8E1EA2" />
          <rect x="0" y="50" width="560" height="9" fill="#C93B8A" />
          <rect x="0" y="59" width="560" height="7" fill="#F26A63" />
          <rect x="0" y="66" width="560" height="5" fill="#FF9E57" />

          {/* Tiny Pixel Stars in Upper Sky */}
          <rect x="44" y="8" width="2" height="2" fill="#FAF5FF" opacity="0.7" />
          <rect x="112" y="15" width="2" height="2" fill="#EA7EFF" opacity="0.8" />
          <rect x="195" y="7" width="2" height="2" fill="#FAF5FF" opacity="0.6" />
          <rect x="355" y="10" width="2" height="2" fill="#FAF5FF" opacity="0.8" />
          <rect x="430" y="18" width="2" height="2" fill="#EA7EFF" opacity="0.7" />
          <rect x="510" y="8" width="2" height="2" fill="#FAF5FF" opacity="0.7" />

          {/* Pixel Clouds */}
          <g fill="#5B146B" opacity="0.65">
            <rect x="130" y="28" width="36" height="3" />
            <rect x="138" y="25" width="20" height="3" />
            <rect x="380" y="24" width="40" height="3" />
            <rect x="390" y="21" width="20" height="3" />
          </g>

          {/* Centered Pixel Sunset Sun with Retro Cutouts (center x=280) */}
          <rect x="268" y="31" width="24" height="4" fill="#FFD166" />
          <rect x="262" y="35" width="36" height="6" fill="#FFD166" />
          <rect x="258" y="41" width="44" height="6" fill="#FFB84D" />
          <rect x="258" y="48" width="44" height="5" fill="#FF9E57" />
          <rect x="260" y="54" width="40" height="4" fill="#FF7B54" />
          <rect x="264" y="59" width="32" height="3" fill="#F25C69" />
          <rect x="268" y="63" width="24" height="3" fill="#E04379" />
          {/* Horizontal scan cutouts inside sun */}
          <rect x="258" y="47" width="44" height="1" fill="#C93B8A" />
          <rect x="258" y="53" width="44" height="1" fill="#C93B8A" />
          <rect x="262" y="58" width="36" height="1" fill="#F26A63" />

          {/* Ocean Horizon & Shimmering Sunset Reflection */}
          <rect x="0" y="71" width="560" height="12" fill="#2A0E45" />
          <rect x="0" y="71" width="560" height="2" fill="#5A1C6B" />
          {/* Water reflection path */}
          <rect x="266" y="72" width="28" height="2" fill="#FFB84D" />
          <rect x="269" y="75" width="22" height="2" fill="#FF7B54" />
          <rect x="272" y="78" width="16" height="2" fill="#EA7EFF" />
          <rect x="275" y="81" width="10" height="1" fill="#CE4BE8" />
          {/* Subtle ocean wave highlights */}
          <rect x="64" y="76" width="14" height="1" fill="#8E1EA2" />
          <rect x="168" y="79" width="16" height="1" fill="#8E1EA2" />
          <rect x="372" y="75" width="16" height="1" fill="#8E1EA2" />
          <rect x="468" y="78" width="14" height="1" fill="#8E1EA2" />

          {/* Beach Sand Strip */}
          <rect x="0" y="83" width="560" height="6" fill="#6E3E62" />
          <rect x="0" y="83" width="560" height="1" fill="#B5728A" />

          {/* Coastal Road Guardrail Line */}
          <rect x="0" y="88" width="560" height="1" fill="#461B54" />

          {/* Coastal Road */}
          <rect x="0" y="89" width="560" height="13" fill="#180D24" />
          <rect x="0" y="89" width="560" height="1" fill="#8E1EA2" />
          <rect x="0" y="101" width="560" height="1" fill="#4A1756" />
          {/* Dashed Road Center Line */}
          <rect x="10" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />
          <rect x="44" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />
          <rect x="78" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />
          <rect x="112" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />
          <rect x="146" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />
          <rect x="180" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />
          <rect x="214" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />
          <rect x="248" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />
          <rect x="282" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />
          <rect x="316" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />
          <rect x="350" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />
          <rect x="384" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />
          <rect x="418" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />
          <rect x="452" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />
          <rect x="486" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />
          <rect x="520" y="95" width="16" height="1" fill="#FFB84D" opacity="0.85" />

          {/* Foreground Dark Shoulder */}
          <rect x="0" y="102" width="560" height="3" fill="#0B0510" />

          {/* Left Pixel Palm Tree Silhouette */}
          <g fill="#12051C">
            <rect x="78" y="54" width="3" height="34" />
            <rect x="79" y="38" width="3" height="16" />
            <rect x="68" y="34" width="12" height="3" />
            <rect x="63" y="37" width="7" height="3" />
            <rect x="81" y="32" width="13" height="3" />
            <rect x="92" y="35" width="7" height="3" />
            <rect x="71" y="29" width="10" height="3" />
            <rect x="82" y="38" width="10" height="2" />
          </g>

          {/* Right Pixel Palm Tree Silhouette */}
          <g fill="#12051C">
            <rect x="478" y="52" width="3" height="36" />
            <rect x="476" y="36" width="3" height="16" />
            <rect x="464" y="32" width="13" height="3" />
            <rect x="458" y="35" width="7" height="3" />
            <rect x="478" y="30" width="13" height="3" />
            <rect x="489" y="33" width="7" height="3" />
            <rect x="472" y="27" width="10" height="3" />
            <rect x="466" y="37" width="10" height="2" />
          </g>
        </svg>

        {/* Animated Pixel Car Cruising Across the Coastal Road */}
        <div className="absolute inset-x-0 bottom-[10px] sm:bottom-[11px] h-8 overflow-hidden">
          <div className="animate-car-cruise w-full">
            <svg
              viewBox="0 0 32 16"
              shapeRendering="crispEdges"
              className="h-7 w-14 sm:h-8 sm:w-16 drop-shadow-[0_2px_6px_rgba(234,126,255,0.55)]"
            >
              {/* Car roof & cabin */}
              <rect x="8" y="4" width="12" height="4" fill="#CE4BE8" />
              <rect x="10" y="5" width="4" height="3" fill="#2EE59D" />
              <rect x="15" y="5" width="4" height="3" fill="#2EE59D" />
              {/* Car body */}
              <rect x="3" y="8" width="24" height="4" fill="#8E1EA2" />
              <rect x="4" y="8" width="22" height="1" fill="#EA7EFF" />
              {/* Taillight & Headlight beam */}
              <rect x="2" y="9" width="2" height="2" fill="#FF4D6D" />
              <rect x="26" y="9" width="2" height="2" fill="#FFD166" />
              <rect x="28" y="9" width="4" height="2" fill="#FFD166" opacity="0.4" />
              {/* Wheels */}
              <rect x="6" y="11" width="4" height="3" fill="#0B0510" />
              <rect x="7" y="12" width="2" height="1" fill="#C2ADD4" />
              <rect x="20" y="11" width="4" height="3" fill="#0B0510" />
              <rect x="21" y="12" width="2" height="1" fill="#C2ADD4" />
            </svg>
          </div>
        </div>
      </div>

      {/* Smooth Readability Gradient below the Coastal Road */}
      <div
        className="absolute inset-x-0 top-[215px] bottom-0 sm:top-[245px]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(11,5,16,0.75) 0%, rgba(11,5,16,0.95) 18%, #0B0510 50%)",
        }}
      />
    </div>
  );
}
