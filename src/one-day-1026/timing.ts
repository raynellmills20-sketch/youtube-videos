// Scene start frames (30 fps), taken from the whisperX word timings of take A:
// each scene starts 4 frames before the first word of its section of the script.
export const FPS = 30;
export const SCENE_FROM = {
  wake: 0,
  year: 526,
  language: 1010,
  village: 1683,
  clock: 2324,
  work: 2710,
  lunch: 2960,
  missing: 3514,
  enslaved: 3990,
  king: 4393,
  medicine: 4690,
  mrsa: 5409,
  ordeal: 5821,
  wergild: 6546,
  night: 7025,
  verdict: 7645,
  conquest: 8242,
  cta: 8633,
} as const;
export const TOTAL_FRAMES = 8990;

export type SceneKey = keyof typeof SCENE_FROM;

/** Converts a time in the voiceover (seconds) to seconds from the start of a scene. */
export const local = (scene: SceneKey) => (voiceoverSec: number) =>
  voiceoverSec - SCENE_FROM[scene] / FPS;
