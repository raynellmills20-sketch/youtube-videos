import { loadFont } from "@remotion/fonts";
import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Fredoka (SIL Open Font License), kept in public/ so renders work offline.
export const fontFamily = "Fredoka";
loadFont({ family: fontFamily, url: staticFile("fonts/Fredoka.woff2"), weight: "500 700" });

export const colors = {
  // The past: warm, faded sepia
  pastDark: "#2a1b10",
  pastMid: "#5c3d22",
  cream: "#f6e7c8",
  amber: "#f2a93b",
  // The present: neon night
  nowDark: "#070b22",
  nowMid: "#16205a",
  cyan: "#35e0ff",
  magenta: "#ff3ea5",
  // Shared
  yellow: "#ffd23f",
  red: "#ff4d4d",
  green: "#3ddc84",
  white: "#ffffff",
  ink: "#0d0d0d",
};

const pop = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Frame (scene-local) at `sec` seconds. */
export const useSec = () => {
  const { fps } = useVideoConfig();
  return (sec: number) => Math.round(sec * fps);
};

/** 0 → 1 spring-ish entrance starting at `atSec` (scene-local). */
export const useEnter = (atSec: number, durSec = 0.5) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return interpolate(frame, [atSec * fps, (atSec + durSec) * fps], [0, 1], {
    ...pop,
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });
};

/** Wraps children: pops in (scale + fade) at `at` seconds into the scene. */
export const PopIn: React.FC<{
  readonly at: number;
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
  readonly from?: "scale" | "up" | "left" | "right";
}> = ({ at, children, style, from = "scale" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = interpolate(frame, [at * fps, (at + 0.45) * fps], [0, 1], {
    ...pop,
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });
  const opacity = interpolate(frame, [at * fps, (at + 0.2) * fps], [0, 1], pop);
  const offset = (1 - t) * 120;
  return (
    <div
      style={{
        opacity,
        scale: from === "scale" ? String(0.4 + 0.6 * t) : undefined,
        translate:
          from === "up"
            ? `0px ${offset}px`
            : from === "left"
              ? `${-offset}px 0px`
              : from === "right"
                ? `${offset}px 0px`
                : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Background for an era, with a slow drifting glow so the frame never feels frozen. */
export const EraBackground: React.FC<{ readonly era: "past" | "now" | "split" }> = ({
  era,
}) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 90) * 6;
  const past = `radial-gradient(circle at ${50 + drift}% 40%, ${colors.pastMid} 0%, ${colors.pastDark} 70%)`;
  const now = `radial-gradient(circle at ${50 - drift}% 40%, ${colors.nowMid} 0%, ${colors.nowDark} 70%)`;
  if (era === "split") {
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ background: past, clipPath: "inset(0 50% 0 0)" }} />
        <AbsoluteFill style={{ background: now, clipPath: "inset(0 0 0 50%)" }} />
        <AbsoluteFill
          style={{
            left: 958,
            width: 4,
            background: colors.cyan,
            opacity: 0.35,
            boxShadow: `0 0 30px 6px ${colors.cyan}`,
          }}
        />
      </AbsoluteFill>
    );
  }
  return <AbsoluteFill style={{ background: era === "past" ? past : now }} />;
};

export const Headline: React.FC<{
  readonly children: React.ReactNode;
  readonly size?: number;
  readonly color?: string;
  readonly style?: React.CSSProperties;
}> = ({ children, size = 110, color = colors.white, style }) => (
  <div
    style={{
      fontFamily,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 1.05,
      color,
      textAlign: "center",
      textShadow: `0 8px 0 rgba(0,0,0,0.35)`,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Kicker: React.FC<{ readonly children: React.ReactNode; readonly color?: string }> = ({
  children,
  color = colors.yellow,
}) => (
  <div
    style={{
      fontFamily,
      fontWeight: 700,
      fontSize: 44,
      letterSpacing: 6,
      textTransform: "uppercase",
      color,
    }}
  >
    {children}
  </div>
);

export const Card: React.FC<{
  readonly children: React.ReactNode;
  readonly accent?: string;
  readonly style?: React.CSSProperties;
}> = ({ children, accent = colors.yellow, style }) => (
  <div
    style={{
      fontFamily,
      background: "rgba(255,255,255,0.08)",
      border: `5px solid ${accent}`,
      borderRadius: 36,
      padding: "36px 48px",
      color: colors.white,
      boxShadow: `0 20px 60px rgba(0,0,0,0.45)`,
      ...style,
    }}
  >
    {children}
  </div>
);

export type Mood = "shocked" | "smug" | "happy" | "worried" | "shush";

/** The channel's host: a simple black blob with big eyes (the style the top outliers use). */
export const Blob: React.FC<{
  readonly mood?: Mood;
  readonly size?: number;
  readonly hat?: "none" | "shades";
  readonly style?: React.CSSProperties;
}> = ({ mood = "happy", size = 380, hat = "none", style }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame / 8) * 6;
  const blinkCycle = frame % 110;
  const blink = blinkCycle > 104 ? 0.1 : 1;
  const eyeY = mood === "worried" ? 0.43 : 0.4;
  const pupilShift = mood === "smug" ? 6 : 0;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      style={{ overflow: "visible", translate: `0px ${bob}px`, ...style }}
    >
      <ellipse cx="100" cy="190" rx="70" ry="10" fill="rgba(0,0,0,0.3)" />
      <circle cx="100" cy="100" r="84" fill={colors.ink} stroke={colors.white} strokeOpacity={0.15} strokeWidth={4} />
      {/* eyes */}
      {[70, 130].map((x) => (
        <g key={x}>
          <ellipse
            cx={x}
            cy={200 * eyeY}
            rx={mood === "shocked" ? 22 : 19}
            ry={(mood === "smug" ? 11 : mood === "shocked" ? 25 : 21) * blink}
            fill={colors.white}
          />
          <circle cx={x + pupilShift} cy={200 * eyeY + 2} r={mood === "shocked" ? 6 : 8} fill={colors.ink} />
        </g>
      ))}
      {mood === "smug" &&
        [70, 130].map((x) => (
          <rect key={x} x={x - 24} y={200 * eyeY - 16} width={48} height={12} fill={colors.ink} />
        ))}
      {/* brows for worried */}
      {mood === "worried" && (
        <>
          <path d="M50 58 L88 66" stroke={colors.white} strokeWidth={6} strokeLinecap="round" />
          <path d="M150 58 L112 66" stroke={colors.white} strokeWidth={6} strokeLinecap="round" />
        </>
      )}
      {/* mouth */}
      {mood === "shocked" && <ellipse cx="100" cy="135" rx="18" ry="22" fill="#ff6b8a" />}
      {mood === "happy" && (
        <path d="M70 125 Q100 160 130 125" stroke={colors.white} strokeWidth={8} fill="none" strokeLinecap="round" />
      )}
      {mood === "smug" && (
        <path d="M78 132 Q110 148 132 122" stroke={colors.white} strokeWidth={8} fill="none" strokeLinecap="round" />
      )}
      {mood === "worried" && (
        <path d="M74 140 Q100 124 126 140" stroke={colors.white} strokeWidth={8} fill="none" strokeLinecap="round" />
      )}
      {mood === "shush" && (
        <g stroke={colors.white} strokeWidth={6} strokeLinecap="round">
          {/* zipped lips */}
          <path d="M70 134 L130 134" />
          {[78, 90, 102, 114, 126].map((x) => (
            <path key={x} d={`M${x} 127 L${x} 141`} strokeWidth={4} />
          ))}
        </g>
      )}
      {mood === "shocked" && (
        <path d="M168 40 q8 14 0 22 q-8 -8 0 -22z" fill={colors.cyan} />
      )}
      {hat === "shades" && (
        <g>
          <rect x="44" y="64" width="50" height="30" rx="10" fill={colors.ink} stroke={colors.white} strokeWidth={4} />
          <rect x="106" y="64" width="50" height="30" rx="10" fill={colors.ink} stroke={colors.white} strokeWidth={4} />
          <path d="M94 76 L106 76" stroke={colors.white} strokeWidth={4} />
        </g>
      )}
    </svg>
  );
};

/** A big X or check stamped over something. */
export const Stamp: React.FC<{ readonly at: number; readonly kind: "x" | "check"; readonly size?: number }> = ({
  at,
  kind,
  size = 160,
}) => {
  const t = useEnter(at, 0.35);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={{ opacity: t > 0 ? 1 : 0, scale: String(0.3 + 0.7 * t), rotate: `${(1 - t) * -30}deg` }}
    >
      {kind === "x" ? (
        <g stroke={colors.red} strokeWidth={16} strokeLinecap="round">
          <path d="M18 18 L82 82" />
          <path d="M82 18 L18 82" />
        </g>
      ) : (
        <path d="M14 54 L40 78 L88 22" stroke={colors.green} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
};

/** Counts up from 0 to `to` between two scene-local times. */
export const CountUp: React.FC<{
  readonly from: number;
  readonly to: number;
  readonly startSec: number;
  readonly endSec: number;
  readonly format?: (n: number) => string;
  readonly style?: React.CSSProperties;
}> = ({ from, to, startSec, endSec, format = (n) => Math.round(n).toLocaleString("en-US"), style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const v = interpolate(frame, [startSec * fps, endSec * fps], [from, to], {
    ...pop,
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  return <span style={style}>{format(v)}</span>;
};
