import React from "react";
import { useCurrentFrame } from "remotion";
import { colors, fontFamily } from "../back-to-1995/ui";

// Flat SVG props for "rewind your day once".

/** The one-time rewind button. Glows cyan while it still works; dark once used. */
export const RewindButton: React.FC<{ readonly size?: number; readonly used?: boolean }> = ({ size = 260, used = false }) => {
  const frame = useCurrentFrame();
  const pulse = used ? 0 : 0.6 + 0.4 * Math.sin(frame / 10);
  const gradId = `metal-${React.useId().replace(/:/g, "")}`;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
      <defs>
        <radialGradient id={gradId} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor={used ? "#555" : "#f4f6fa"} />
          <stop offset="100%" stopColor={used ? "#222" : "#9aa3b2"} />
        </radialGradient>
      </defs>
      {!used && <circle cx="50" cy="50" r="49" fill="none" stroke={colors.cyan} strokeWidth={5} opacity={pulse} style={{ filter: `drop-shadow(0 0 8px ${colors.cyan})` }} />}
      <circle cx="50" cy="50" r="42" fill={`url(#${gradId})`} stroke={used ? "#333" : "#c9d0dc"} strokeWidth={3} />
      <g fill={used ? "#3a3a3a" : colors.nowMid}>
        <path d="M50 34 L50 66 L28 50 Z" />
        <path d="M72 34 L72 66 L50 50 Z" />
      </g>
    </svg>
  );
};

/** A wrist with the button strapped on like a watch. */
export const Wrist: React.FC<{ readonly size?: number; readonly used?: boolean }> = ({ size = 520, used }) => (
  <div style={{ position: "relative", width: size, height: size * 0.6 }}>
    <svg width={size} height={size * 0.6} viewBox="0 0 200 120" style={{ position: "absolute" }}>
      <path d="M0 40 L200 30 L200 95 L0 100 Z" fill="#c68b5e" />
      <rect x="70" y="22" width="60" height="85" rx="10" fill="#2b2f3a" />
    </svg>
    <div style={{ position: "absolute", left: size * 0.5 - size * 0.16, top: size * 0.6 * 0.5 - size * 0.16 }}>
      <RewindButton size={size * 0.32} used={used} />
    </div>
  </div>
);

export const Note: React.FC<{ readonly lines: string[]; readonly width?: number }> = ({ lines, width = 760 }) => (
  <div
    style={{
      width,
      background: "#fffbe8",
      borderRadius: 10,
      padding: "34px 44px",
      rotate: "-2deg",
      boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
      fontFamily,
      color: colors.ink,
      backgroundImage: "repeating-linear-gradient(transparent 0 54px, #c9dcf2 54px 56px)",
    }}
  >
    {lines.map((l) => (
      <div key={l} style={{ fontSize: 44, fontWeight: 600, lineHeight: "56px" }}>
        {l}
      </div>
    ))}
  </div>
);

export const Ball: React.FC<{ readonly n: number; readonly color?: string; readonly size?: number }> = ({ n, color = colors.white, size = 110 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: `radial-gradient(circle at 35% 30%, #fff 0%, ${color} 55%, rgba(0,0,0,0.35) 100%)`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily,
      fontWeight: 700,
      fontSize: size * 0.42,
      color: colors.ink,
      boxShadow: "0 10px 20px rgba(0,0,0,0.4)",
    }}
  >
    {n}
  </div>
);

export const Tv: React.FC<{ readonly children: React.ReactNode; readonly width?: number }> = ({ children, width = 900 }) => (
  <div style={{ width }}>
    <div
      style={{
        height: width * 0.5,
        background: "#0d1330",
        border: "18px solid #1c1c22",
        borderRadius: 26,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 20,
        boxShadow: `0 0 60px rgba(53,224,255,0.25)`,
      }}
    >
      {children}
    </div>
    <div style={{ width: 200, height: 26, background: "#1c1c22", margin: "0 auto" }} />
    <div style={{ width: 360, height: 16, borderRadius: 8, background: "#1c1c22", margin: "0 auto" }} />
  </div>
);

export const Ticket: React.FC<{ readonly numbers: number[] }> = ({ numbers }) => (
  <div
    style={{
      width: 640,
      background: colors.cream,
      borderRadius: 18,
      border: "4px dashed #c9b48a",
      padding: "26px 34px",
      fontFamily,
      color: colors.ink,
      rotate: "3deg",
      boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
    }}
  >
    <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: 4, color: colors.red }}>LOTTERY</div>
    <div style={{ display: "flex", gap: 16, marginTop: 14 }}>
      {numbers.map((n) => (
        <div key={n} style={{ width: 76, height: 76, borderRadius: "50%", border: `4px solid ${colors.ink}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, fontWeight: 700 }}>
          {n}
        </div>
      ))}
    </div>
  </div>
);

/** A phone with ringing waves. */
export const RingingPhone: React.FC<{ readonly size?: number; readonly color?: string }> = ({ size = 220, color = colors.white }) => {
  const frame = useCurrentFrame();
  const shake = Math.sin(frame * 1.6) * 6;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
      <g style={{ rotate: `${shake}deg`, transformOrigin: "50px 50px" }}>
        <rect x="32" y="14" width="36" height="72" rx="7" fill="#22262f" stroke={color} strokeWidth={3} />
        <rect x="36" y="22" width="28" height="52" rx="3" fill={colors.nowMid} />
      </g>
      {[0, 1].map((i) => (
        <g key={i} stroke={color} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8 - i * 0.3}>
          <path d={`M${22 - i * 9} ${34 - i * 4} q-8 16 0 32`} />
          <path d={`M${78 + i * 9} ${34 - i * 4} q8 16 0 32`} />
        </g>
      ))}
    </svg>
  );
};

export const Car: React.FC<{ readonly size?: number }> = ({ size = 360 }) => (
  <svg width={size} height={size * 0.55} viewBox="0 0 200 110">
    <path d="M20 70 L40 40 Q50 28 70 28 L130 28 Q148 28 158 42 L180 70 Z" fill={colors.red} />
    <rect x="10" y="66" width="180" height="26" rx="10" fill={colors.red} />
    <path d="M52 44 L66 32 L96 32 L96 64 L46 64 Z" fill="#bfe9ff" />
    <path d="M104 32 L132 32 L150 64 L104 64 Z" fill="#bfe9ff" />
    <circle cx="52" cy="94" r="16" fill="#222" stroke="#666" strokeWidth={5} />
    <circle cx="150" cy="94" r="16" fill="#222" stroke="#666" strokeWidth={5} />
  </svg>
);

export const Potion: React.FC<{ readonly size?: number }> = ({ size = 240 }) => {
  const frame = useCurrentFrame();
  const glow = 14 + Math.sin(frame / 8) * 6;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: `drop-shadow(0 0 ${glow}px ${colors.magenta})`, overflow: "visible" }}>
      <rect x="42" y="8" width="16" height="12" rx="2" fill="#8a5a33" />
      <path d="M44 20 L56 20 L56 36 Q80 46 80 68 Q80 92 50 92 Q20 92 20 68 Q20 46 44 36 Z" fill="rgba(255,255,255,0.25)" stroke="#fff" strokeWidth={3} />
      <path d="M23 62 Q50 54 77 62 Q78 88 50 89 Q22 88 23 62 Z" fill={colors.magenta} />
      <circle cx="38" cy="72" r="4" fill="#ffb3dc" />
      <circle cx="58" cy="78" r="3" fill="#ffb3dc" />
    </svg>
  );
};

export const Boss: React.FC<{ readonly size?: number }> = ({ size = 360 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    <path d="M50 60 L35 10 L80 45 Z" fill="#7a1010" />
    <path d="M150 60 L165 10 L120 45 Z" fill="#7a1010" />
    <circle cx="100" cy="110" r="80" fill="#b3202a" />
    <path d="M55 90 L90 104" stroke={colors.ink} strokeWidth={10} strokeLinecap="round" />
    <path d="M145 90 L110 104" stroke={colors.ink} strokeWidth={10} strokeLinecap="round" />
    <circle cx="78" cy="112" r="9" fill={colors.yellow} />
    <circle cx="122" cy="112" r="9" fill={colors.yellow} />
    <path d="M62 150 L80 140 L92 152 L108 140 L120 152 L138 140" stroke={colors.white} strokeWidth={6} fill="none" strokeLinejoin="round" />
  </svg>
);

export const Rings: React.FC<{ readonly size?: number }> = ({ size = 200 }) => (
  <svg width={size} height={size * 0.7} viewBox="0 0 100 70">
    <circle cx="38" cy="40" r="22" fill="none" stroke={colors.yellow} strokeWidth={7} />
    <circle cx="62" cy="40" r="22" fill="none" stroke={colors.yellow} strokeWidth={7} />
    <path d="M58 14 L62 6 L66 14 L62 18 Z" fill={colors.cyan} />
  </svg>
);

export const Baby: React.FC<{ readonly size?: number }> = ({ size = 200 }) => (
  <svg width={size} height={size * 0.7} viewBox="0 0 100 70">
    <path d="M16 46 Q16 24 50 24 Q84 24 84 46 Q84 66 50 66 Q16 66 16 46 Z" fill="#9fd3ff" />
    <circle cx="34" cy="38" r="16" fill="#f1c9a5" />
    <circle cx="30" cy="36" r="2" fill={colors.ink} />
    <circle cx="39" cy="36" r="2" fill={colors.ink} />
    <path d="M30 44 Q34 47 38 44" stroke={colors.ink} strokeWidth={2} fill="none" strokeLinecap="round" />
  </svg>
);

export const Heart: React.FC<{ readonly size?: number; readonly color?: string }> = ({ size = 160, color = colors.magenta }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M50 86 C 10 58, 6 30, 26 20 C 40 13, 50 24, 50 32 C 50 24, 60 13, 74 20 C 94 30, 90 58, 50 86 Z" fill={color} />
  </svg>
);

export const Sunrise: React.FC<{ readonly width?: number; readonly rise?: number }> = ({ width = 900, rise = 1 }) => (
  <svg width={width} height={width * 0.5} viewBox="0 0 200 100">
    <g style={{ translate: `0px ${(1 - rise) * 60}px` }}>
      {Array.from({ length: 9 }).map((_, i) => {
        const a = Math.PI + (i / 8) * Math.PI;
        return (
          <path key={i} d={`M${100 + Math.cos(a) * 48} ${90 + Math.sin(a) * 48} L${100 + Math.cos(a) * 66} ${90 + Math.sin(a) * 66}`} stroke={colors.yellow} strokeWidth={5} strokeLinecap="round" />
        );
      })}
      <circle cx="100" cy="90" r="40" fill={colors.amber} />
    </g>
    <rect x="0" y="88" width="200" height="12" fill={colors.nowDark} />
  </svg>
);
