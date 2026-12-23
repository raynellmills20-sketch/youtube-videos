import { Composition, Folder, Still } from "remotion";
import { BackTo1995 } from "./back-to-1995/BackTo1995";
import { ThumbnailA, ThumbnailB } from "./back-to-1995/Thumbnail";
import { ProfilePicture } from "./channel/ProfilePicture";
import { RewindYourDay } from "./rewind-your-day/RewindYourDay";
import { OneDay1026 } from "./one-day-1026/OneDay1026";
import { ThumbnailA as Day1026ThumbA, ThumbnailB as Day1026ThumbB } from "./one-day-1026/Thumbnail";
import { TOTAL_FRAMES as DAY1026_FRAMES } from "./one-day-1026/timing";
import { ThumbnailA as RewindThumbA, ThumbnailB as RewindThumbB } from "./rewind-your-day/Thumbnail";
import { TOTAL_FRAMES as REWIND_FRAMES } from "./rewind-your-day/timing";
import { Peasant1348 } from "./peasant-1348/Peasant1348";
import { ThumbnailA as PeasantThumbA, ThumbnailB as PeasantThumbB } from "./peasant-1348/Thumbnail";
import { TOTAL_FRAMES as PEASANT_FRAMES } from "./peasant-1348/timing";

export const RemotionRoot: React.FC = () => {
  return (
    <>
    <Folder name="Videos">
      <Composition
        id="BackTo1995"
        component={BackTo1995}
        durationInFrames={11706}
        fps={30}
        width={1920}
        height={1080}
      />
      <Still id="BackTo1995-ThumbnailA" component={ThumbnailA} width={1280} height={720} />
      <Still id="BackTo1995-ThumbnailB" component={ThumbnailB} width={1280} height={720} />
      <Composition id="Peasant1348" component={Peasant1348} durationInFrames={PEASANT_FRAMES} fps={30} width={1920} height={1080} />
      <Still id="Peasant1348-ThumbnailA" component={PeasantThumbA} width={1280} height={720} />
      <Still id="Peasant1348-ThumbnailB" component={PeasantThumbB} width={1280} height={720} />
      <Composition id="RewindYourDay" component={RewindYourDay} durationInFrames={REWIND_FRAMES} fps={30} width={1920} height={1080} />
      <Still id="RewindYourDay-ThumbnailA" component={RewindThumbA} width={1280} height={720} />
      <Still id="RewindYourDay-ThumbnailB" component={RewindThumbB} width={1280} height={720} />
      <Composition id="OneDay1026" component={OneDay1026} durationInFrames={DAY1026_FRAMES} fps={30} width={1920} height={1080} />
      <Still id="OneDay1026-ThumbnailA" component={Day1026ThumbA} width={1280} height={720} />
      <Still id="OneDay1026-ThumbnailB" component={Day1026ThumbB} width={1280} height={720} />
    </Folder>
    <Still id="Channel-ProfilePicture" component={ProfilePicture} width={800} height={800} />
    </>
  );
};
