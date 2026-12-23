import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import React from "react";
import { AbsoluteFill, Track, staticFile } from "remotion";
import captionData from "../../videos/04-one-day-1026/take-a.captions.json";
import { Captions } from "../back-to-1995/Captions";
import {
  Clock,
  Conquest,
  Cta,
  Enslaved,
  King,
  Language,
  Lunch,
  Medicine,
  Missing,
  Mrsa,
  Night,
  Ordeal,
  Verdict,
  Village,
  Wake,
  Wergild,
  Work,
  Year,
} from "./scenes";
import { SCENE_FROM as F, TOTAL_FRAMES } from "./timing";

export const OneDay1026: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Track name="Scenes">
        <Wake name="1 Smoky house" from={F.wake} durationInFrames={F.year - F.wake} />
        <Year name="2 The year 1026" from={F.year} durationInFrames={F.language - F.year} />
        <Language name="3 Old English" from={F.language} durationInFrames={F.village - F.language} />
        <Village name="4 The village" from={F.village} durationInFrames={F.clock - F.village} />
        <Clock name="5 No clocks" from={F.clock} durationInFrames={F.work - F.clock} />
        <Work name="6 Field work" from={F.work} durationInFrames={F.lunch - F.work} />
        <Lunch name="7 Lunch" from={F.lunch} durationInFrames={F.missing - F.lunch} />
        <Missing name="8 What's missing" from={F.missing} durationInFrames={F.enslaved - F.missing} />
        <Enslaved name="9 Not everyone is free" from={F.enslaved} durationInFrames={F.king - F.enslaved} />
        <King name="10 A Viking king" from={F.king} durationInFrames={F.medicine - F.king} />
        <Medicine name="11 Getting hurt" from={F.medicine} durationInFrames={F.mrsa - F.medicine} />
        <Mrsa name="12 It killed MRSA" from={F.mrsa} durationInFrames={F.ordeal - F.mrsa} />
        <Ordeal name="13 Trial by ordeal" from={F.ordeal} durationInFrames={F.wergild - F.ordeal} />
        <Wergild name="14 Wergild" from={F.wergild} durationInFrames={F.night - F.wergild} />
        <Night name="15 Night" from={F.night} durationInFrames={F.verdict - F.night} />
        <Verdict name="16 Could you survive?" from={F.verdict} durationInFrames={F.conquest - F.verdict} />
        <Conquest name="17 1066 is coming" from={F.conquest} durationInFrames={F.cta - F.conquest} />
        <Cta name="18 Comments & subscribe" from={F.cta} durationInFrames={TOTAL_FRAMES - F.cta} />
      </Track>
      <Captions captions={captionData as Caption[]} />
      <Audio name="Voiceover (take A)" src={staticFile("one-day-1026/voiceover.mp3")} />
    </AbsoluteFill>
  );
};
