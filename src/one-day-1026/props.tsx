import React from "react";
import { useCurrentFrame } from "remotion";
import { colors } from "../back-to-1995/ui";

// Flat SVG props for one day in 1026 (most others are reused from the 1348 video).

/** Wisps of smoke rising from a central hearth. */
export const Smoke: React.FC<{ readonly size?: number; readonly hearth?: boolean }> = ({ size = 300, hearth = true }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 100 140" style={{ overflow: "visible" }}>
      {[0, 1, 2].map((i) => {
        const t = ((frame / 60 + i / 3) % 1) * 120;
        return (
          <circle key={i} cx={50 + Math.sin((frame + i * 40) / 25) * 12} cy={120 - t} r={12 + t / 6} fill="#9aa0a8" opacity={0.5 * (1 - t / 120)} />
        );
      })}
      {hearth && (
        <>
          <path d="M30 130 L50 100 L70 130 Z" fill={colors.amber} />
          <path d="M40 130 L50 112 L60 130 Z" fill={colors.yellow} />
          <rect x="20" y="128" width="60" height="8" rx="3" fill="#5c3d22" />
        </>
      )}
    </svg>
  );
};

export const Church: React.FC<{ readonly size?: number }> = ({ size = 260 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect x="18" y="50" width="64" height="46" fill="#a39a8c" stroke="#5c5448" strokeWidth={3} />
    <path d="M12 52 L50 26 L88 52 Z" fill="#6e4524" />
    <rect x="40" y="10" width="20" height="40" fill="#b8ae9f" stroke="#5c5448" strokeWidth={3} />
    <path d="M50 0 L50 10 M45 4 L55 4" stroke={colors.yellow} strokeWidth={3} />
    <path d="M44 96 L44 74 Q50 66 56 74 L56 96 Z" fill="#3b2414" />
  </svg>
);

export const Bell: React.FC<{ readonly size?: number }> = ({ size = 200 }) => {
  const frame = useCurrentFrame();
  const swing = Math.sin(frame / 6) * 14;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
      <g style={{ rotate: `${swing}deg`, transformOrigin: "50px 10px" }}>
        <path d="M50 10 Q28 14 26 50 L20 72 L80 72 L74 50 Q72 14 50 10 Z" fill={colors.amber} stroke="#8a5a10" strokeWidth={3} />
        <circle cx="50" cy="78" r="7" fill="#8a5a10" />
      </g>
    </svg>
  );
};

export const Bread: React.FC<{ readonly size?: number }> = ({ size = 220 }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 100 60">
    <path d="M6 48 Q6 10 50 10 Q94 10 94 48 Z" fill="#6b4225" />
    {[30, 50, 70].map((x) => (
      <path key={x} d={`M${x - 6} 22 L${x + 6} 34`} stroke="#3d2412" strokeWidth={3} strokeLinecap="round" />
    ))}
    <rect x="4" y="46" width="92" height="8" rx="4" fill="#4d2f19" />
  </svg>
);

export const Bowl: React.FC<{ readonly size?: number }> = ({ size = 220 }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 100 60">
    <ellipse cx="50" cy="20" rx="44" ry="10" fill="#7a8a3a" />
    {[30, 46, 62, 72].map((x, i) => (
      <circle key={x} cx={x} cy={19 + (i % 2) * 2} r={3.5} fill={i % 2 ? "#b3c060" : "#c9a050"} />
    ))}
    <path d="M6 20 Q10 56 50 56 Q90 56 94 20 Z" fill="#8a5a33" stroke="#3b2414" strokeWidth={3} />
  </svg>
);

export const Cup: React.FC<{ readonly size?: number }> = ({ size = 140 }) => (
  <svg width={size} height={size} viewBox="0 0 60 60">
    <path d="M12 10 L48 10 L44 54 L16 54 Z" fill="#8a5a33" stroke="#3b2414" strokeWidth={3} />
    <ellipse cx="30" cy="12" rx="17" ry="4" fill="#d9b26a" />
  </svg>
);

export const Honey: React.FC<{ readonly size?: number }> = ({ size = 160 }) => (
  <svg width={size} height={size} viewBox="0 0 60 60">
    <path d="M14 18 L46 18 Q52 40 46 54 L14 54 Q8 40 14 18 Z" fill={colors.amber} stroke="#8a5a10" strokeWidth={3} />
    <rect x="12" y="10" width="36" height="9" rx="3" fill="#c9b48a" />
    <path d="M20 18 Q22 30 26 26 Q28 34 32 28" stroke="#ffd36a" strokeWidth={3} fill="none" />
  </svg>
);

export const Crown: React.FC<{ readonly size?: number }> = ({ size = 220 }) => (
  <svg width={size} height={size * 0.7} viewBox="0 0 100 70">
    <path d="M8 62 L14 16 L32 38 L50 8 L68 38 L86 16 L92 62 Z" fill={colors.yellow} stroke="#9a7a10" strokeWidth={3} strokeLinejoin="round" />
    {[14, 50, 86].map((x, i) => (
      <circle key={x} cx={x} cy={[16, 8, 16][i]} r={5} fill={colors.red} />
    ))}
    <rect x="8" y="56" width="84" height="10" fill="#d9b21a" />
  </svg>
);

export const VikingHelmet: React.FC<{ readonly size?: number }> = ({ size = 200 }) => (
  <svg width={size} height={size * 0.8} viewBox="0 0 100 80">
    <path d="M18 60 Q18 10 50 10 Q82 10 82 60 Z" fill="#9aa3b2" stroke="#4a5160" strokeWidth={3} />
    <rect x="46" y="30" width="8" height="40" fill="#7d8696" />
    <rect x="14" y="56" width="72" height="10" rx="4" fill="#6e4524" />
  </svg>
);

/** A glowing red-hot iron bar. */
export const HotIron: React.FC<{ readonly size?: number }> = ({ size = 300 }) => {
  const frame = useCurrentFrame();
  const glow = 18 + Math.sin(frame / 5) * 8;
  return (
    <svg width={size} height={size * 0.3} viewBox="0 0 100 30" style={{ overflow: "visible", filter: `drop-shadow(0 0 ${glow}px ${colors.red})` }}>
      <rect x="4" y="8" width="92" height="14" rx="4" fill="#ff5a1f" />
      <rect x="4" y="11" width="92" height="5" rx="2" fill="#ffc04a" />
    </svg>
  );
};

/** A silver coin labelled with a value. */
export const Coin: React.FC<{ readonly size?: number; readonly label?: string }> = ({ size = 120, label = "" }) => (
  <svg width={size} height={size} viewBox="0 0 60 60">
    <circle cx="30" cy="30" r="27" fill="#c9d0dc" stroke="#7d8696" strokeWidth={4} />
    <circle cx="30" cy="30" r="19" fill="none" stroke="#9aa3b2" strokeWidth={2} />
    <text x="30" y="36" textAnchor="middle" fontSize="16" fontWeight={700} fill="#4a5160">
      {label}
    </text>
  </svg>
);

export const Candle: React.FC<{ readonly size?: number }> = ({ size = 160 }) => {
  const frame = useCurrentFrame();
  const flick = 1 + Math.sin(frame / 3) * 0.08;
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 60 80" style={{ overflow: "visible" }}>
      <ellipse cx="30" cy="16" rx={7 * flick} ry={12 * flick} fill={colors.yellow} style={{ filter: `drop-shadow(0 0 14px ${colors.amber})` }} />
      <rect x="20" y="28" width="20" height="46" fill={colors.cream} />
      <rect x="12" y="72" width="36" height="6" rx="3" fill="#8a5a33" />
    </svg>
  );
};

/** A night sky full of twinkling stars. */
export const Stars: React.FC<{ readonly count?: number; readonly opacity?: number }> = ({ count = 160, opacity = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, opacity }}>
      {Array.from({ length: count }).map((_, i) => {
        const x = (i * 733) % 1920;
        const y = (i * 397) % 760;
        const r = 1 + ((i * 7) % 3);
        const tw = 0.5 + 0.5 * Math.sin(frame / 12 + i);
        return <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.35 + 0.65 * tw} />;
      })}
    </svg>
  );
};

/** A simple hand, wrapped in a bandage when `wrapped`. */
export const Hand: React.FC<{ readonly size?: number; readonly wrapped?: boolean }> = ({ size = 200, wrapped }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    {[24, 38, 52, 66].map((x, i) => (
      <rect key={x} x={x} y={10 + (i === 0 || i === 3 ? 8 : 0)} width="12" height="44" rx="6" fill="#e7c39c" />
    ))}
    <rect x="8" y="46" width="14" height="30" rx="7" fill="#e7c39c" style={{ rotate: "-30deg", transformOrigin: "15px 60px" }} />
    <rect x="22" y="42" width="58" height="46" rx="14" fill="#e7c39c" />
    {wrapped && (
      <g>
        <rect x="18" y="38" width="66" height="54" rx="14" fill="#f4efe2" />
        {[50, 62, 74].map((y) => (
          <path key={y} d={`M20 ${y} L82 ${y - 6}`} stroke="#d6cfbd" strokeWidth={3} />
        ))}
      </g>
    )}
  </svg>
);

export const Book: React.FC<{ readonly size?: number }> = ({ size = 260 }) => (
  <svg width={size} height={size * 0.7} viewBox="0 0 100 70">
    <path d="M50 10 Q30 2 6 8 L6 62 Q30 56 50 64 Z" fill={colors.cream} stroke="#8a7a55" strokeWidth={3} />
    <path d="M50 10 Q70 2 94 8 L94 62 Q70 56 50 64 Z" fill={colors.cream} stroke="#8a7a55" strokeWidth={3} />
    {[18, 26, 34, 42].map((y) => (
      <g key={y}>
        <path d={`M14 ${y} L42 ${y + 2}`} stroke="#6e5a3a" strokeWidth={2} />
        <path d={`M58 ${y + 2} L86 ${y}`} stroke="#6e5a3a" strokeWidth={2} />
      </g>
    ))}
    <circle cx="20" cy="18" r="5" fill={colors.red} />
  </svg>
);

/** A cartoon sun or moon on an arc across the sky; t goes 0 (rise) → 1 (set). */
export const SkyArc: React.FC<{ readonly t: number; readonly night?: boolean }> = ({ t, night }) => {
  const x = 160 + t * 1600;
  const y = 700 - Math.sin(t * Math.PI) * 560;
  return (
    <div style={{ position: "absolute", left: x - 70, top: y - 70 }}>
      <svg width={140} height={140} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
        {night ? (
          <path d="M60 10 A40 40 0 1 0 90 70 A32 32 0 1 1 60 10 Z" fill="#f1efe0" />
        ) : (
          <circle cx="50" cy="50" r="40" fill={colors.amber} style={{ filter: `drop-shadow(0 0 20px ${colors.yellow})` }} />
        )}
      </svg>
    </div>
  );
};
