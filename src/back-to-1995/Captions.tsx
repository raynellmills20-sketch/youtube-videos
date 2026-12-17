import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamily } from "./ui";

/** Word-by-word captions: a few words at a time, the spoken word highlighted. */
export const Captions: React.FC<{ readonly captions: Caption[] }> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { pages } = useMemo(
    () => createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: 900 }),
    [captions],
  );
  const ms = (frame / fps) * 1000;
  const page = pages.find((p) => ms >= p.startMs && ms < p.startMs + p.durationMs + 150);
  if (!page) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 34 }}>
      <div
        style={{
          fontFamily,
          fontWeight: 700,
          fontSize: 58,
          color: colors.white,
          background: "rgba(0,0,0,0.62)",
          borderRadius: 22,
          padding: "10px 30px",
          whiteSpace: "pre",
          maxWidth: 1700,
        }}
      >
        {page.tokens.map((t) => {
          const active = ms >= t.fromMs && ms < t.toMs + 120;
          return (
            <span key={t.fromMs} style={{ color: active ? colors.yellow : colors.white }}>
              {t.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
