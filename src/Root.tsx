import { Composition, Folder, Still } from "remotion";
import { BackTo1995 } from "./back-to-1995/BackTo1995";
import { ThumbnailA, ThumbnailB } from "./back-to-1995/Thumbnail";

export const RemotionRoot: React.FC = () => {
  return (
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
    </Folder>
  );
};
