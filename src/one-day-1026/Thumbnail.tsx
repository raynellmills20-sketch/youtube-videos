import React from "react";
import { AbsoluteFill } from "remotion";
import { BigText } from "../back-to-1995/Thumbnail";
import { Blob, EraBackground, colors } from "../back-to-1995/ui";
import { Hut } from "../peasant-1348/props";
import { HotIron, Smoke } from "./props";

// YouTube thumbnails (1280x720): one host, one prop, 1–2 huge words.

/** A: huge "1026", shocked host in front of a smoky hut. */
export const ThumbnailA: React.FC = () => (
  <AbsoluteFill>
    <EraBackground era="past" />
    <AbsoluteFill style={{ background: "radial-gradient(circle at 70% 60%, rgba(242,169,59,0.35) 0%, transparent 45%)" }} />
    <div style={{ position: "absolute", right: 40, bottom: 20 }}>
      <Hut size={560} />
    </div>
    <div style={{ position: "absolute", right: 220, top: 30 }}>
      <Smoke size={200} hearth={false} />
    </div>
    <div style={{ position: "absolute", left: 60, bottom: 0 }}>
      <Blob mood="shocked" size={370} />
    </div>
    <div style={{ position: "absolute", left: 40, top: 20 }}>
      <BigText size={210} color={colors.yellow}>
        1026
      </BigText>
    </div>
    <div style={{ position: "absolute", left: 50, top: 250 }}>
      <BigText size={70} color={colors.white}>
        FOR ONE DAY
      </BigText>
    </div>
  </AbsoluteFill>
);

/** B: worried host holding a red-hot iron, "SURVIVE 1 DAY?". */
export const ThumbnailB: React.FC = () => (
  <AbsoluteFill>
    <EraBackground era="past" />
    <div style={{ position: "absolute", left: 0, right: 0, top: 24, display: "flex", justifyContent: "center" }}>
      <BigText size={120} color={colors.yellow}>
        SURVIVE <span style={{ color: colors.red }}>1 DAY?</span>
      </BigText>
    </div>
    <div style={{ position: "absolute", left: 160, bottom: 20 }}>
      <Blob mood="worried" size={420} />
    </div>
    <div style={{ position: "absolute", left: 520, top: 380 }}>
      <HotIron size={560} />
    </div>
    <div style={{ position: "absolute", right: 60, top: 200 }}>
      <BigText size={110} color={colors.white}>
        1026
      </BigText>
    </div>
  </AbsoluteFill>
);
