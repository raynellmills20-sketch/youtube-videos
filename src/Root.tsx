import { Composition, Folder } from "remotion";
import { BackTo1995 } from "./back-to-1995/BackTo1995";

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
    </Folder>
  );
};
