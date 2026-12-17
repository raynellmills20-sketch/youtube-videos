import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import React from "react";
import { AbsoluteFill, Track, staticFile } from "remotion";
import captionData from "../../videos/02-peasant-1348/take-a.captions.json";
import { Captions } from "../back-to-1995/Captions";
import {
  After,
  CloverScene,
  Cta,
  Farming,
  Germs,
  Habits,
  Hook,
  Language,
  NoMedicine,
  Plague,
  Quarantine,
  Quiet,
  Revolt,
  Serf,
  Toll,
  Verdict,
  Wake,
  Warn,
} from "./scenes";
import { SCENE_FROM as F, TOTAL_FRAMES } from "./timing";

export const Peasant1348: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Track name="Scenes">
        <Wake name="1 Wake up in a hut" from={F.wake} durationInFrames={F.hook - F.wake} />
        <Hook name="2 Hook" from={F.hook} durationInFrames={F.language - F.hook} />
        <Language name="3 Middle English" from={F.language} durationInFrames={F.serf - F.language} />
        <Serf name="4 You're a serf" from={F.serf} durationInFrames={F.farming - F.serf} />
        <Farming name="5 Modern farming?" from={F.farming} durationInFrames={F.clover - F.farming} />
        <CloverScene name="6 Clover" from={F.clover} durationInFrames={F.plague - F.clover} />
        <Plague name="7 The Black Death arrives" from={F.plague} durationInFrames={F.toll - F.plague} />
        <Toll name="8 Death toll" from={F.toll} durationInFrames={F.germs - F.toll} />
        <Germs name="9 Germs" from={F.germs} durationInFrames={F.noMedicine - F.germs} />
        <NoMedicine name="10 No medicine" from={F.noMedicine} durationInFrames={F.habits - F.noMedicine} />
        <Habits name="11 Simple habits" from={F.habits} durationInFrames={F.quarantine - F.habits} />
        <Quarantine name="12 Quarantine" from={F.quarantine} durationInFrames={F.warn - F.quarantine} />
        <Warn name="13 Warning the village" from={F.warn} durationInFrames={F.quiet - F.warn} />
        <Quiet name="14 Stay quiet" from={F.quiet} durationInFrames={F.after - F.quiet} />
        <After name="15 After the plague" from={F.after} durationInFrames={F.revolt - F.after} />
        <Revolt name="16 Peasants' Revolt" from={F.revolt} durationInFrames={F.verdict - F.revolt} />
        <Verdict name="17 Verdict" from={F.verdict} durationInFrames={F.cta - F.verdict} />
        <Cta name="18 Comments & subscribe" from={F.cta} durationInFrames={TOTAL_FRAMES - F.cta} />
      </Track>
      <Captions captions={captionData as Caption[]} />
      <Audio name="Voiceover (take A)" src={staticFile("peasant-1348/voiceover.mp3")} />
    </AbsoluteFill>
  );
};
