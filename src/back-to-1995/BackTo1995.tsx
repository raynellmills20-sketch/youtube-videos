import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import React from "react";
import { AbsoluteFill, Track, staticFile } from "remotion";
import captionData from "../../videos/01-back-to-1995/take-a.captions.json";
import { Captions } from "./Captions";
import {
  Bitcoin,
  Broke,
  ButterflyEffect,
  Crash,
  Cta,
  Hardest,
  Hide,
  Hook,
  IPhone,
  Internet,
  Invest,
  Patent,
  Search,
  Verdict,
  WakeUp,
} from "./scenes";

// Scene start frames come from the whisperX word timings of the voiceover (30 fps):
// each scene starts on the first word of its section of the script.
export const BackTo1995: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Track name="Scenes">
        <WakeUp name="1 Wake up in 1995" from={0} durationInFrames={422} />
        <Hook name="2 Hook" from={422} durationInFrames={819} />
        <IPhone name="3 Invent the iPhone?" from={1241} durationInFrames={1146} />
        <Patent name="4 Can't patent an idea" from={2387} durationInFrames={488} />
        <Internet name="5 The 1995 internet" from={2875} durationInFrames={773} />
        <Search name="6 Beat the founders?" from={3648} durationInFrames={830} />
        <Invest name="7 Amazon & Apple" from={4478} durationInFrames={1339} />
        <Crash name="8 Dot-com crash" from={5817} durationInFrames={611} />
        <Broke name="9 You're you, in 1995" from={6428} durationInFrames={1010} />
        <Bitcoin name="10 Bitcoin" from={7438} durationInFrames={712} />
        <ButterflyEffect name="11 Butterfly effect" from={8150} durationInFrames={1449} />
        <Hide name="12 Hide inside history" from={9599} durationInFrames={395} />
        <Verdict name="13 Verdict" from={9994} durationInFrames={874} />
        <Hardest name="14 The hardest part" from={10868} durationInFrames={271} />
        <Cta name="15 Comments & subscribe" from={11139} durationInFrames={567} />
      </Track>
      <Captions captions={captionData as Caption[]} />
      <Audio name="Voiceover (take A)" src={staticFile("back-to-1995/voiceover.mp3")} />
    </AbsoluteFill>
  );
};
