import React from "react";
import { useCurrentFrame } from "remotion";
import { colors, fontFamily } from "../back-to-1995/ui";

// Simple flat SVG props for the 1348 village.

export const Hut: React.FC<{ readonly size?: number }> = ({ size = 520 }) => (
  <svg width={size} height={size * 0.85} viewBox="0 0 200 170">
    <rect x="30" y="70" width="140" height="95" fill="#8a5a33" stroke="#3b2414" strokeWidth={4} />
    {[90, 110, 130, 150].map((y) => (
      <path key={y} d={`M30 ${y} L170 ${y}`} stroke="#6e4524" strokeWidth={3} />
    ))}
    <path d="M10 78 L100 8 L190 78 Z" fill="#d9a441" stroke="#7a5418" strokeWidth={4} />
    {[30, 50, 70].map((y) => (
      <path key={y} d={`M${100 - (y - 8) * 1.25} ${y} L${100 + (y - 8) * 1.25} ${y}`} stroke="#b07f28" strokeWidth={3} />
    ))}
    <rect x="85" y="105" width="34" height="60" rx="4" fill="#3b2414" />
    <rect x="45" y="95" width="26" height="22" fill="#2a1b10" stroke="#3b2414" strokeWidth={3} />
  </svg>
);

export const Pig: React.FC<{ readonly size?: number }> = ({ size = 300 }) => {
  const frame = useCurrentFrame();
  const blink = frame % 90 > 85 ? 0.15 : 1;
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 200 150">
      {[50, 80, 120, 150].map((x) => (
        <rect key={x} x={x} y="105" width="14" height="35" rx="5" fill="#e38b9a" />
      ))}
      <ellipse cx="100" cy="85" rx="80" ry="45" fill="#f4a6b4" />
      <circle cx="160" cy="70" r="36" fill="#f4a6b4" />
      <path d="M150 36 L160 18 L172 40 Z" fill="#e38b9a" />
      <ellipse cx="188" cy="76" rx="16" ry="13" fill="#e38b9a" />
      <circle cx="184" cy="76" r="3" fill="#7a3b46" />
      <circle cx="193" cy="76" r="3" fill="#7a3b46" />
      <ellipse cx="160" cy="62" rx="6" ry={7 * blink} fill={colors.ink} />
      <path d="M22 78 q-14 -6 -8 -18" stroke="#e38b9a" strokeWidth={5} fill="none" strokeLinecap="round" />
    </svg>
  );
};

export const Straw: React.FC<{ readonly width?: number }> = ({ width = 600 }) => (
  <svg width={width} height={width * 0.25} viewBox="0 0 240 60">
    <ellipse cx="120" cy="45" rx="118" ry="16" fill="#c99a3c" />
    {Array.from({ length: 26 }).map((_, i) => {
      const x = 10 + i * 8.6;
      const tilt = ((i * 37) % 11) - 5;
      return <path key={i} d={`M${x} 52 L${x + tilt} ${22 + ((i * 13) % 12)}`} stroke="#e8c160" strokeWidth={3} strokeLinecap="round" />;
    })}
  </svg>
);

export const Castle: React.FC<{ readonly size?: number }> = ({ size = 360 }) => (
  <svg width={size} height={size} viewBox="0 0 200 200">
    <rect x="40" y="80" width="120" height="110" fill="#8f8f9a" stroke="#4a4a55" strokeWidth={4} />
    {[20, 140].map((x) => (
      <g key={x}>
        <rect x={x} y="50" width="40" height="140" fill="#a3a3ad" stroke="#4a4a55" strokeWidth={4} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={x + i * 14} y="38" width="10" height="14" fill="#a3a3ad" stroke="#4a4a55" strokeWidth={3} />
        ))}
      </g>
    ))}
    <path d="M85 190 L85 140 Q100 120 115 140 L115 190 Z" fill="#3b2414" />
    <path d="M40 50 L40 18" stroke="#4a4a55" strokeWidth={4} />
    <path d="M40 18 L68 26 L40 34 Z" fill={colors.red} />
  </svg>
);

export const Tractor: React.FC<{ readonly size?: number }> = ({ size = 300 }) => (
  <svg width={size} height={size * 0.75} viewBox="0 0 200 150">
    <rect x="70" y="40" width="60" height="50" rx="6" fill="#3ddc84" stroke="#14532d" strokeWidth={4} />
    <rect x="80" y="48" width="40" height="30" fill="#bfe9ff" />
    <rect x="20" y="70" width="140" height="35" rx="8" fill="#3ddc84" stroke="#14532d" strokeWidth={4} />
    <rect x="30" y="50" width="10" height="22" fill="#4a4a55" />
    <circle cx="55" cy="115" r="30" fill="#222" stroke="#555" strokeWidth={6} />
    <circle cx="150" cy="120" r="22" fill="#222" stroke="#555" strokeWidth={6} />
  </svg>
);

export const Potato: React.FC<{ readonly size?: number }> = ({ size = 200 }) => (
  <svg width={size} height={size * 0.75} viewBox="0 0 120 90">
    <path d="M15 50 C 10 20, 50 8, 80 14 C 112 20, 118 55, 95 72 C 70 90, 20 82, 15 50 Z" fill="#c69a5b" stroke="#7a5418" strokeWidth={4} />
    {[
      [40, 35],
      [70, 30],
      [85, 55],
      [50, 62],
    ].map(([x, y]) => (
      <circle key={`${x}${y}`} cx={x} cy={y} r="3.5" fill="#7a5418" />
    ))}
  </svg>
);

export const Waves: React.FC<{ readonly width?: number }> = ({ width = 700 }) => {
  const frame = useCurrentFrame();
  const line = (y: number, phase: number) =>
    Array.from({ length: Math.ceil(width / 8) + 1 })
      .map((_, i) => `${i === 0 ? "M" : "L"}${i * 8} ${y + Math.sin(i * 8 / 28 + frame / 10 + phase) * 7}`)
      .join(" ");
  return (
    <svg width={width} height={120} viewBox={`0 0 ${width} 120`}>
      <rect width={width} height={120} rx="30" fill="#1f5f8b" />
      {[30, 62, 94].map((y, r) => (
        <path key={y} d={line(y, r * 1.7)} stroke="#7fc8f8" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
      ))}
    </svg>
  );
};

export const Clover: React.FC<{ readonly size?: number }> = ({ size = 260 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path d="M50 52 Q52 75 46 96" stroke="#2f8f4e" strokeWidth={5} fill="none" strokeLinecap="round" />
    {[
      [50, 28],
      [30, 52],
      [70, 52],
    ].map(([x, y]) => (
      <g key={`${x}${y}`}>
        <circle cx={x - 7} cy={y} r="13" fill="#3ddc84" />
        <circle cx={x + 7} cy={y} r="13" fill="#3ddc84" />
        <circle cx={x} cy={y + 8} r="12" fill="#3ddc84" />
      </g>
    ))}
    <circle cx="50" cy="46" r="5" fill="#2f8f4e" />
  </svg>
);

export const Wheat: React.FC<{ readonly height?: number }> = ({ height = 220 }) => (
  <svg width={height * 0.4} height={height} viewBox="0 0 40 100">
    <path d="M20 100 L20 30" stroke="#c99a3c" strokeWidth={3} />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <ellipse cx="14" cy={12 + i * 9} rx="5" ry="8" fill="#f2c14e" transform={`rotate(-25 14 ${12 + i * 9})`} />
        <ellipse cx="26" cy={12 + i * 9} rx="5" ry="8" fill="#f2c14e" transform={`rotate(25 26 ${12 + i * 9})`} />
      </g>
    ))}
  </svg>
);

export const Ship: React.FC<{ readonly size?: number; readonly flag?: string }> = ({ size = 340, flag = colors.red }) => (
  <svg width={size} height={size * 0.8} viewBox="0 0 200 160">
    <path d="M100 20 L100 110" stroke="#5c3d22" strokeWidth={6} />
    <path d="M104 26 L160 96 L104 96 Z" fill={colors.cream} stroke="#8a7a55" strokeWidth={3} />
    <path d="M96 34 L52 96 L96 96 Z" fill={colors.cream} stroke="#8a7a55" strokeWidth={3} />
    <path d="M100 20 L126 28 L100 36 Z" fill={flag} />
    <path d="M20 110 L180 110 L160 145 L40 145 Z" fill="#8a5a33" stroke="#3b2414" strokeWidth={4} />
  </svg>
);

/** A simple person icon. `state` greys them out or tints them red. */
export const Person: React.FC<{
  readonly size?: number;
  readonly color?: string;
  readonly style?: React.CSSProperties;
}> = ({ size = 70, color = colors.cream, style }) => (
  <svg width={size} height={size * 1.4} viewBox="0 0 50 70" style={style}>
    <circle cx="25" cy="15" r="12" fill={color} />
    <path d="M5 68 Q5 32 25 32 Q45 32 45 68 Z" fill={color} />
  </svg>
);

/** A hooded villager with eyes, for crowd shots. */
export const Villager: React.FC<{ readonly size?: number; readonly hood?: string; readonly look?: number }> = ({
  size = 180,
  hood = "#7a5a3a",
  look = 0,
}) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 100 130">
    <path d="M10 128 Q10 60 50 60 Q90 60 90 128 Z" fill={hood} />
    <path d="M18 70 Q18 8 50 8 Q82 8 82 70 Z" fill={hood} />
    <ellipse cx="50" cy="48" rx="24" ry="26" fill="#e7c39c" />
    <circle cx={41 + look} cy="46" r="4.5" fill={colors.ink} />
    <circle cx={59 + look} cy="46" r="4.5" fill={colors.ink} />
    <path d="M42 62 L58 62" stroke="#7a4a2a" strokeWidth={3} strokeLinecap="round" />
  </svg>
);

export const Rat: React.FC<{ readonly size?: number }> = ({ size = 280 }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 200 120">
    <path d="M20 90 Q-10 60 30 40" stroke="#c98b9a" strokeWidth={5} fill="none" strokeLinecap="round" />
    <ellipse cx="95" cy="80" rx="65" ry="35" fill="#7d7d88" />
    <path d="M150 62 L190 82 L150 96 Z" fill="#7d7d88" />
    <circle cx="190" cy="82" r="5" fill="#e38b9a" />
    <circle cx="140" cy="52" r="16" fill="#9a9aa5" />
    <circle cx="140" cy="52" r="9" fill="#e38b9a" />
    <circle cx="165" cy="74" r="4" fill={colors.ink} />
    {[70, 120].map((x) => (
      <path key={x} d={`M${x} 110 L${x - 6} 118`} stroke="#c98b9a" strokeWidth={4} strokeLinecap="round" />
    ))}
  </svg>
);

export const Flea: React.FC<{ readonly size?: number }> = ({ size = 90 }) => (
  <svg width={size} height={size} viewBox="0 0 60 60">
    <ellipse cx="30" cy="30" rx="16" ry="12" fill="#5a2e14" />
    <circle cx="46" cy="24" r="6" fill="#5a2e14" />
    {[18, 28, 38].map((x) => (
      <path key={x} d={`M${x} 40 L${x - 6} 54`} stroke="#5a2e14" strokeWidth={3} strokeLinecap="round" />
    ))}
  </svg>
);

/** A cartoon germ: wobbly green blob with spikes and a face. */
export const Germ: React.FC<{ readonly size?: number; readonly hue?: string }> = ({ size = 220, hue = "#7bd23f" }) => {
  const frame = useCurrentFrame();
  const wob = Math.sin(frame / 6) * 3;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ rotate: `${wob}deg` }}>
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return (
          <g key={i}>
            <path d={`M${50 + Math.cos(a) * 28} ${50 + Math.sin(a) * 28} L${50 + Math.cos(a) * 44} ${50 + Math.sin(a) * 44}`} stroke={hue} strokeWidth={5} strokeLinecap="round" />
            <circle cx={50 + Math.cos(a) * 45} cy={50 + Math.sin(a) * 45} r="4.5" fill={hue} />
          </g>
        );
      })}
      <circle cx="50" cy="50" r="31" fill={hue} />
      <circle cx="41" cy="45" r="6" fill={colors.white} />
      <circle cx="59" cy="45" r="6" fill={colors.white} />
      <circle cx="42" cy="46" r="3" fill={colors.ink} />
      <circle cx="60" cy="46" r="3" fill={colors.ink} />
      <path d="M40 60 Q50 54 60 60" stroke={colors.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
    </svg>
  );
};

export const Microscope: React.FC<{ readonly size?: number }> = ({ size = 260 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect x="20" y="86" width="60" height="10" rx="3" fill="#4a4a55" />
    <path d="M60 86 Q80 60 58 40" stroke="#4a4a55" strokeWidth={8} fill="none" />
    <rect x="34" y="10" width="16" height="50" rx="4" fill="#8f8f9a" transform="rotate(-20 42 35)" />
    <rect x="30" y="62" width="34" height="6" fill="#4a4a55" />
  </svg>
);

export const Soap: React.FC<{ readonly size?: number }> = ({ size = 200 }) => (
  <svg width={size} height={size * 0.8} viewBox="0 0 100 80">
    <rect x="12" y="34" width="76" height="40" rx="12" fill="#f6e7c8" stroke="#c9b48a" strokeWidth={4} />
    {[
      [30, 20, 9],
      [52, 12, 7],
      [70, 22, 10],
    ].map(([x, y, r]) => (
      <circle key={`${x}`} cx={x} cy={y} r={r} fill="rgba(160,220,255,0.5)" stroke="#bfe9ff" strokeWidth={2} />
    ))}
  </svg>
);

export const Pot: React.FC<{ readonly size?: number }> = ({ size = 220 }) => {
  const frame = useCurrentFrame();
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {[35, 50, 65].map((x, i) => (
        <path
          key={x}
          d={`M${x} 40 q6 -8 0 -16 q-6 -8 0 -16`}
          stroke="rgba(255,255,255,0.6)"
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
          style={{ translate: `0px ${-((frame + i * 10) % 30) / 3}px` }}
        />
      ))}
      <path d="M14 44 L86 44 L80 86 Q50 98 20 86 Z" fill="#3a3a44" stroke="#22222a" strokeWidth={4} />
      <rect x="10" y="40" width="80" height="8" rx="4" fill="#55555f" />
      {[25, 45, 65].map((x) => (
        <path key={x} d={`M${x} 98 q5 -10 10 0`} fill={colors.amber} />
      ))}
    </svg>
  );
};

export const Scroll: React.FC<{ readonly title: string; readonly line: string; readonly width?: number }> = ({
  title,
  line,
  width = 480,
}) => (
  <div
    style={{
      width,
      background: colors.cream,
      borderRadius: 18,
      border: "6px solid #c9b48a",
      boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
      padding: "28px 34px",
      fontFamily,
      color: colors.ink,
      textAlign: "center",
    }}
  >
    <div style={{ fontSize: 50, fontWeight: 700 }}>{title}</div>
    <div style={{ fontSize: 38, fontWeight: 500, marginTop: 10 }}>{line}</div>
  </div>
);

export const Pitchfork: React.FC<{ readonly height?: number }> = ({ height = 320 }) => (
  <svg width={height * 0.3} height={height} viewBox="0 0 30 100">
    <path d="M15 100 L15 22" stroke="#8a5a33" strokeWidth={4} />
    <path d="M5 24 L25 24 M5 24 L5 4 M15 24 L15 2 M25 24 L25 4" stroke="#b8b8c2" strokeWidth={3} strokeLinecap="round" />
  </svg>
);

export const PrintingPress: React.FC<{ readonly size?: number }> = ({ size = 260 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <rect x="15" y="10" width="10" height="85" fill="#8a5a33" />
    <rect x="75" y="10" width="10" height="85" fill="#8a5a33" />
    <rect x="15" y="10" width="70" height="10" fill="#6e4524" />
    <rect x="45" y="20" width="10" height="30" fill="#4a4a55" />
    <rect x="28" y="50" width="44" height="10" fill="#4a4a55" />
    <rect x="20" y="66" width="60" height="10" fill="#6e4524" />
    <path d="M55 30 L88 24" stroke="#4a4a55" strokeWidth={4} strokeLinecap="round" />
  </svg>
);

export const Syringe: React.FC<{ readonly size?: number }> = ({ size = 260 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <g transform="rotate(-40 50 50)">
      <rect x="30" y="40" width="44" height="20" rx="4" fill="#bfe9ff" stroke="#4a4a55" strokeWidth={3} />
      <rect x="34" y="44" width="22" height="12" fill={colors.cyan} />
      <path d="M74 50 L96 50" stroke="#4a4a55" strokeWidth={3} />
      <path d="M30 50 L12 50 M12 40 L12 60" stroke="#4a4a55" strokeWidth={5} />
    </g>
  </svg>
);
