// Scene start frames (30 fps), taken from the whisperX word timings of take A:
// each scene starts 4 frames before the first word of its section of the script.
export const FPS = 30;
export const SCENE_FROM = {
  wake: 0,
  note: 237,
  question: 698,
  rules: 906,
  lottery: 1386,
  ticket: 1768,
  cost: 2186,
  emergency: 2945,
  wait: 3383,
  potion: 3886,
  science: 4222,
  unused: 4775,
  press: 4979,
  strange: 5346,
  erased: 5998,
  verdict: 6671,
  tomorrow: 7366,
  cta: 7766,
} as const;
export const TOTAL_FRAMES = 8190;

export type SceneKey = keyof typeof SCENE_FROM;

/** Converts a time in the voiceover (seconds) to seconds from the start of a scene. */
export const local = (scene: SceneKey) => (voiceoverSec: number) =>
  voiceoverSec - SCENE_FROM[scene] / FPS;
