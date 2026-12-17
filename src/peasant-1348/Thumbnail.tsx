import React from "react";
import { AbsoluteFill } from "remotion";
import { BigText } from "../back-to-1995/Thumbnail";
import { Blob, EraBackground, colors } from "../back-to-1995/ui";
import { Germ, Hut, Rat, Soap } from "./props";

// YouTube thumbnails (1280x720): one host with a big expression, one huge year,
// and the single image that sums up the danger.

/** A: plague-green, shocked host, rat and germs, "1348". */
export const ThumbnailA: React.FC = () => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 65% 55%, #4d5a2e 0%, #12150c 75%)" }} />
    <div style={{ position: "absolute", left: 30, bottom: 10 }}>
      <Rat size={380} />
    </div>
    <div style={{ position: "absolute", right: 120, bottom: 20 }}>
      <Blob mood="shocked" size={440} />
    </div>
    <div style={{ position: "absolute", right: 40, top: 40, rotate: "15deg" }}>
      <Germ size={190} hue="#9acd32" />
    </div>
    <div style={{ position: "absolute", left: 470, bottom: 140 }}>
      <Germ size={130} hue="#9acd32" />
    </div>
    <div style={{ position: "absolute", left: 40, top: 30 }}>
      <BigText size={210}>1348</BigText>
    </div>
    <div style={{ position: "absolute", left: 50, top: 250 }}>
      <BigText size={80} color={colors.red}>
        BLACK DEATH
      </BigText>
    </div>
  </AbsoluteFill>
);

/** B: smug host with glowing soap outside a hut, "SURVIVE 1348?". */
export const ThumbnailB: React.FC = () => (
  <AbsoluteFill>
    <EraBackground era="past" />
    <div style={{ position: "absolute", left: -40, bottom: -30, opacity: 0.9 }}>
      <Hut size={520} />
    </div>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 80% 70%, rgba(53,224,255,0.5) 0%, rgba(53,224,255,0) 40%)" }} />
    <div style={{ position: "absolute", right: 280, bottom: 20 }}>
      <Blob mood="smug" size={400} />
    </div>
    <div style={{ position: "absolute", right: 60, bottom: 120, rotate: "-10deg", filter: `drop-shadow(0 0 30px ${colors.cyan})` }}>
      <Soap size={250} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 24, display: "flex", justifyContent: "center" }}>
      <BigText size={150}>
        SURVIVE <span style={{ color: colors.red }}>1348?</span>
      </BigText>
    </div>
  </AbsoluteFill>
);
