import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import React from "react";
import { AbsoluteFill, Track, staticFile } from "remotion";
import captionData from "../../videos/03-rewind-your-day/take-a.captions.json";
import { Captions } from "../back-to-1995/Captions";
import {
  Cost,
  Cta,
  Emergency,
  Erased,
  Lottery,
  NoteScene,
  PotionScene,
  Press,
  Question,
  Rules,
  Science,
  Strange,
  TicketScene,
  Tomorrow,
  Unused,
  Verdict,
  Wait,
  Wake,
} from "./scenes";
import { SCENE_FROM as F, TOTAL_FRAMES } from "./timing";

export const RewindYourDay: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Track name="Scenes">
        <Wake name="1 The button on your wrist" from={F.wake} durationInFrames={F.note - F.wake} />
        <NoteScene name="2 The note" from={F.note} durationInFrames={F.question - F.note} />
        <Question name="3 The question" from={F.question} durationInFrames={F.rules - F.question} />
        <Rules name="4 The rules" from={F.rules} durationInFrames={F.lottery - F.rules} />
        <Lottery name="5 Lottery night" from={F.lottery} durationInFrames={F.ticket - F.lottery} />
        <TicketScene name="6 Buy the ticket" from={F.ticket} durationInFrames={F.cost - F.ticket} />
        <Cost name="7 The cost" from={F.cost} durationInFrames={F.emergency - F.cost} />
        <Emergency name="8 Save it for an emergency" from={F.emergency} durationInFrames={F.wait - F.emergency} />
        <Wait name="9 Waiting changes you" from={F.wait} durationInFrames={F.potion - F.wait} />
        <PotionScene name="10 The saved potion" from={F.potion} durationInFrames={F.science - F.potion} />
        <Science name="11 Regret research" from={F.science} durationInFrames={F.unused - F.science} />
        <Unused name="12 Unused rewind" from={F.unused} durationInFrames={F.press - F.unused} />
        <Press name="13 You press it" from={F.press} durationInFrames={F.strange - F.press} />
        <Strange name="14 Two versions of the day" from={F.strange} durationInFrames={F.erased - F.strange} />
        <Erased name="15 The good parts erased" from={F.erased} durationInFrames={F.verdict - F.erased} />
        <Verdict name="16 Verdict" from={F.verdict} durationInFrames={F.tomorrow - F.verdict} />
        <Tomorrow name="17 Tomorrow" from={F.tomorrow} durationInFrames={F.cta - F.tomorrow} />
        <Cta name="18 Comments & subscribe" from={F.cta} durationInFrames={TOTAL_FRAMES - F.cta} />
      </Track>
      <Captions captions={captionData as Caption[]} />
      <Audio name="Voiceover (take A)" src={staticFile("rewind-your-day/voiceover.mp3")} />
    </AbsoluteFill>
  );
};
