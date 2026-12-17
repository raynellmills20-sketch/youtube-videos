import React from "react";
import { AbsoluteFill } from "remotion";
import { BeigePC } from "./scenes";
import { Blob, EraBackground, colors, fontFamily } from "./ui";

// YouTube thumbnails: 1280x720. Pattern from the top outliers: one character with
// an extreme expression, past and present in one frame, 1–3 huge words with a year.

export const BigText: React.FC<{
  readonly children: React.ReactNode;
  readonly size: number;
  readonly color?: string;
  readonly style?: React.CSSProperties;
}> = ({ children, size, color = colors.yellow, style }) => (
  <div
    style={{
      fontFamily,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1,
      color,
      WebkitTextStroke: `${Math.round(size / 14)}px ${colors.ink}`,
      paintOrder: "stroke fill",
      textShadow: `0 ${Math.round(size / 18)}px 0 rgba(0,0,0,0.6)`,
      ...style,
    }}
  >
    {children}
  </div>
);

/** A modern smartphone, glowing, the thing that doesn't belong in 1995. */
const Smartphone: React.FC<{ readonly height: number; readonly style?: React.CSSProperties }> = ({ height, style }) => {
  const width = height * 0.5;
  return (
    <div
      style={{
        width,
        height,
        borderRadius: width * 0.16,
        background: colors.ink,
        border: `${width * 0.035}px solid #3a3a3a`,
        padding: width * 0.06,
        boxShadow: `0 0 ${height * 0.25}px ${height * 0.06}px ${colors.cyan}`,
        ...style,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: width * 0.1,
          background: `linear-gradient(160deg, ${colors.cyan} 0%, #3b5bff 50%, ${colors.magenta} 100%)`,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          alignContent: "start",
          gap: width * 0.07,
          padding: width * 0.09,
        }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            style={{
              aspectRatio: "1",
              borderRadius: width * 0.06,
              background: ["#ffffff", colors.yellow, colors.green, "#ff8a3d"][i % 4],
              opacity: 0.92,
            }}
          />
        ))}
      </div>
    </div>
  );
};

/** Version A: smug host in a 1995 room, holding a glowing smartphone. */
export const ThumbnailA: React.FC = () => (
  <AbsoluteFill>
    <EraBackground era="past" />
    {/* the room */}
    <div style={{ position: "absolute", left: -20, bottom: -10, scale: "0.95", transformOrigin: "bottom left", opacity: 0.95 }}>
      <BeigePC />
    </div>
    {/* cyan light spilling from the phone */}
    <AbsoluteFill style={{ background: `radial-gradient(circle at 80% 55%, rgba(53,224,255,0.45) 0%, rgba(53,224,255,0) 45%)` }} />
    <div style={{ position: "absolute", right: 300, bottom: 30 }}>
      <Blob mood="smug" size={430} />
    </div>
    <Smartphone height={330} style={{ position: "absolute", right: 70, top: 230, rotate: "12deg" }} />
    <div style={{ position: "absolute", left: 40, top: 26 }}>
      <BigText size={200}>◀◀ 1995</BigText>
    </div>
  </AbsoluteFill>
);

/** Version B: past vs present split, shocked host on the line, "1995 ← 2026". */
export const ThumbnailB: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 25% 60%, ${colors.pastMid} 0%, ${colors.pastDark} 75%)`, clipPath: "inset(0 50% 0 0)" }} />
    <AbsoluteFill style={{ background: `radial-gradient(circle at 75% 60%, ${colors.nowMid} 0%, ${colors.nowDark} 75%)`, clipPath: "inset(0 0 0 50%)" }} />
    <AbsoluteFill style={{ left: 637, width: 6, background: colors.cyan, boxShadow: `0 0 40px 10px ${colors.cyan}` }} />
    {/* past: beige PC */}
    <div style={{ position: "absolute", left: 30, bottom: 20, scale: "0.95", transformOrigin: "bottom left" }}>
      <BeigePC />
    </div>
    {/* present: glowing smartphone */}
    <Smartphone height={380} style={{ position: "absolute", right: 90, bottom: 60, rotate: "8deg" }} />
    {/* host on the line */}
    <div style={{ position: "absolute", left: 440, bottom: 10 }}>
      <Blob mood="shocked" size={400} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 28, display: "flex", justifyContent: "center" }}>
      <BigText size={150}>
        1995 <span style={{ color: colors.white }}>←</span> 2026
      </BigText>
    </div>
  </AbsoluteFill>
);
