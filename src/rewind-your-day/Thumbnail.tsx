import React from "react";
import { AbsoluteFill } from "remotion";
import { BigText } from "../back-to-1995/Thumbnail";
import { Blob, EraBackground, colors } from "../back-to-1995/ui";
import { RewindButton } from "./props";

// YouTube thumbnails (1280x720): one host, one glowing button, 1–2 huge words.

/** A: shocked host next to a huge glowing rewind button, "ONLY ONCE". */
export const ThumbnailA: React.FC = () => (
  <AbsoluteFill>
    <EraBackground era="now" />
    <AbsoluteFill style={{ background: "radial-gradient(circle at 72% 58%, rgba(53,224,255,0.45) 0%, rgba(53,224,255,0) 42%)" }} />
    <div style={{ position: "absolute", left: 40, bottom: 20 }}>
      <Blob mood="shocked" size={440} />
    </div>
    <div style={{ position: "absolute", right: 60, bottom: 40 }}>
      <RewindButton size={470} />
    </div>
    <div style={{ position: "absolute", left: 40, top: 26 }}>
      <BigText size={150}>
        ONLY <span style={{ color: colors.red }}>ONCE</span>
      </BigText>
    </div>
  </AbsoluteFill>
);

/** B: used (dark) vs unused button, worried host, "REWIND YOUR DAY?". */
export const ThumbnailB: React.FC = () => (
  <AbsoluteFill>
    <EraBackground era="now" />
    <div style={{ position: "absolute", left: 0, right: 0, top: 24, display: "flex", justifyContent: "center" }}>
      <BigText size={120} color={colors.cyan}>
        ◀◀ REWIND 1 DAY?
      </BigText>
    </div>
    <div style={{ position: "absolute", left: 470, bottom: 10 }}>
      <Blob mood="worried" size={380} />
    </div>
    <div style={{ position: "absolute", left: 60, bottom: 110 }}>
      <RewindButton size={330} />
    </div>
    <div style={{ position: "absolute", right: 60, bottom: 110 }}>
      <RewindButton size={330} used />
    </div>
    <div style={{ position: "absolute", left: 90, bottom: 40 }}>
      <BigText size={56} color={colors.green}>
        UNUSED
      </BigText>
    </div>
    <div style={{ position: "absolute", right: 120, bottom: 40 }}>
      <BigText size={56} color="#9aa">
        GONE
      </BigText>
    </div>
  </AbsoluteFill>
);
