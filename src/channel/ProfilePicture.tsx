import React from "react";
import { AbsoluteFill } from "remotion";
import { Blob, colors } from "../back-to-1995/ui";

// Channel profile picture (800x800). YouTube shows it as a circle, down to ~24px,
// so it is just the host inside a rewind-clock ring, past/present split behind.
export const ProfilePicture: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: `radial-gradient(circle at 30% 60%, ${colors.pastMid} 0%, ${colors.pastDark} 80%)`, clipPath: "inset(0 50% 0 0)" }} />
    <AbsoluteFill style={{ background: `radial-gradient(circle at 70% 60%, ${colors.nowMid} 0%, ${colors.nowDark} 80%)`, clipPath: "inset(0 0 0 50%)" }} />
    <svg width={800} height={800} viewBox="0 0 800 800" style={{ position: "absolute" }}>
      {/* clock ticks */}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={400 + Math.cos(a) * 250}
            y1={400 + Math.sin(a) * 250}
            x2={400 + Math.cos(a) * 275}
            y2={400 + Math.sin(a) * 275}
            stroke={colors.white}
            strokeOpacity={0.55}
            strokeWidth={i % 3 === 0 ? 14 : 7}
            strokeLinecap="round"
          />
        );
      })}
      {/* rewind arrow: a ring running anticlockwise, arrowhead at its end */}
      <g style={{ filter: `drop-shadow(0 0 18px ${colors.amber})` }}>
        <path d="M 715 456 A 320 320 0 1 0 606 645" stroke={colors.yellow} strokeWidth={34} fill="none" strokeLinecap="round" />
        <path d="M 662 598 L 637 690 L 572 606 Z" fill={colors.yellow} stroke={colors.yellow} strokeWidth={10} strokeLinejoin="round" />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 170, top: 150 }}>
      <Blob mood="shocked" size={460} />
    </div>
  </AbsoluteFill>
);
