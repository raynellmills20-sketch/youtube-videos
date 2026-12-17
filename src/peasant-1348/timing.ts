// Scene start frames (30 fps), taken from the whisperX word timings of take A:
// each scene starts 4 frames before the first word of its section of the script.
export const FPS = 30;
export const SCENE_FROM = {
  wake: 0,
  hook: 418,
  language: 1084,
  serf: 1649,
  farming: 2223,
  clover: 2887,
  plague: 3362,
  toll: 3827,
  germs: 4078,
  noMedicine: 4935,
  habits: 5266,
  quarantine: 5727,
  warn: 6157,
  quiet: 7100,
  after: 7528,
  revolt: 8454,
  verdict: 8862,
  cta: 9865,
} as const;
export const TOTAL_FRAMES = 10330;

export type SceneKey = keyof typeof SCENE_FROM;

/** Converts a time in the voiceover (seconds) to seconds from the start of a scene. */
export const local = (scene: SceneKey) => (voiceoverSec: number) =>
  voiceoverSec - SCENE_FROM[scene] / FPS;
