import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { Blob, Card, CountUp, EraBackground, Headline, Kicker, PopIn, Stamp, colors, fontFamily } from "../back-to-1995/ui";
import { Arrow, At, CheckRow, Label, Phase, SpeechBubble, useLocalSec } from "../peasant-1348/scenes";
import {
  Ball,
  Baby,
  Boss,
  Car,
  Heart,
  Note,
  Potion,
  RewindButton,
  RingingPhone,
  Rings,
  Sunrise,
  Ticket,
  Tv,
  Wrist,
} from "./props";
import { local } from "./timing";

// Beat times are written as voiceover seconds (take A's whisperX word timings)
// and converted to scene-local seconds with `local(scene)`.

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const NUMBERS = [7, 19, 23, 41, 56];

/** VHS-style rewind lines across the screen while `on` is 0→1→0. */
const RewindFlash: React.FC<{ readonly at: number }> = ({ at }) => {
  const s = useLocalSec();
  const o = interpolate(s, [at, at + 0.15, at + 0.9, at + 1.2], [0, 1, 1, 0], clamp);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ opacity: o, pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "rgba(53,224,255,0.12)" }} />
      <AbsoluteFill
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0 2px, transparent 2px 9px)",
          translate: `0px ${(s * 900) % 90}px`,
        }}
      />
      <div style={{ position: "absolute", left: 70, top: 60 }}>
        <Headline size={110} color={colors.white} style={{ textAlign: "left" }}>
          ◀◀ REWIND
        </Headline>
      </div>
    </AbsoluteFill>
  );
};

/* 1. Wake up with a button on your wrist ------------------------------ */

const WakeInner: React.FC = () => {
  const t = local("wake");
  const s = useLocalSec();
  const dark = interpolate(s, [0.1, 1.4], [1, 0], clamp);
  return (
    <>
      <EraBackground era="now" />
      <At x={160} y={300}>
        <Blob mood={s < t(2.5) ? "happy" : "shocked"} size={340} />
      </At>
      <At x={620} y={250}>
        <PopIn at={t(2.51)} from="right">
          <Wrist size={620} />
        </PopIn>
      </At>
      <At x={960} y={110} center>
        <PopIn at={t(4.66)}>
          <Label color={colors.cyan} size={60}>
            A small silver button
          </Label>
        </PopIn>
      </At>
      <At x={1380} y={640}>
        <PopIn at={t(6.18)} from="up">
          <div style={{ width: 300, height: 200, background: "#fffbe8", rotate: "6deg", borderRadius: 8, boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }} />
        </PopIn>
      </At>
      <AbsoluteFill style={{ background: `rgba(0,0,0,${dark})` }} />
    </>
  );
};
export const Wake = Interactive.create({ Component: WakeInner, layout: "absolute-fill" });

/* 2. The note ----------------------------------------------------------- */

const NoteInner: React.FC = () => {
  const t = local("note");
  const lines: [number, string][] = [
    [9.4, "You can rewind ONE day of your life."],
    [11.94, "Press the button: the day restarts"],
    [13.48, "from the moment you woke up."],
    [16.27, "You keep every memory."],
    [18.07, "Everyone else forgets."],
  ];
  const s = useLocalSec();
  const shown = lines.filter(([at]) => s >= t(at)).map(([, l]) => l);
  return (
    <>
      <EraBackground era="now" />
      <At x={120} y={120}>
        <PopIn at={0.1} from="up">
          <Note lines={shown.length ? shown : [" "]} width={900} />
        </PopIn>
      </At>
      <At x={1180} y={200}>
        <PopIn at={t(11.94)}>
          <RewindButton size={420} />
        </PopIn>
      </At>
      <At x={960} y={720} center>
        <PopIn at={t(20.59)}>
          <Headline size={110} color={colors.yellow}>
            Only once. <span style={{ color: colors.red }}>Ever.</span>
          </Headline>
        </PopIn>
      </At>
    </>
  );
};
export const NoteScene = Interactive.create({ Component: NoteInner, layout: "absolute-fill" });

/* 3. The question --------------------------------------------------------- */

const QuestionInner: React.FC = () => {
  const t = local("question");
  return (
    <>
      <EraBackground era="now" />
      <At x={960} y={110} center>
        <PopIn at={0.1}>
          <Kicker color={colors.cyan}>The question</Kicker>
        </PopIn>
      </At>
      <At x={960} y={220} center>
        <PopIn at={t(25.11)}>
          <Headline size={110}>What would you use it on?</Headline>
        </PopIn>
      </At>
      <At x={960} y={380} center>
        <PopIn at={t(27.23)}>
          <Headline size={80} color={colors.magenta}>
            ...would you even use it at all?
          </Headline>
        </PopIn>
      </At>
      <At x={810} y={540}>
        <PopIn at={t(29.05)}>
          <RewindButton size={300} />
        </PopIn>
      </At>
    </>
  );
};
export const Question = Interactive.create({ Component: QuestionInner, layout: "absolute-fill" });

/* 4. The rules ------------------------------------------------------------ */

const RulesInner: React.FC = () => {
  const t = local("rules");
  const s = useLocalSec();
  return (
    <>
      <EraBackground era="now" />
      <At x={960} y={70} center>
        <PopIn at={0.1}>
          <Kicker>The rules</Kicker>
        </PopIn>
      </At>
      <div style={{ position: "absolute", top: 200, left: 170, display: "flex", flexDirection: "column", gap: 36 }}>
        <CheckRow at={t(34.0)} text="Back to the start of the same day" />
        <CheckRow at={t(36.42)} kind="x" text="Can't jump back years" />
        <CheckRow at={t(38.26)} kind="x" text="Can't fix your whole life" />
        <CheckRow at={t(40.48)} text="One do-over of one single day" />
      </div>
      <At x={1380} y={260}>
        <PopIn at={t(40.48)}>
          <div style={{ textAlign: "center" }}>
            <RewindButton size={320} used={s > t(44.26)} />
            <Label color={s > t(44.26) ? "#888" : colors.cyan} size={46}>
              {s > t(44.26) ? "...then it goes dark" : "1 use left"}
            </Label>
          </div>
        </PopIn>
      </At>
    </>
  );
};
export const Rules = Interactive.create({ Component: RulesInner, layout: "absolute-fill" });

/* 5. Lottery night ------------------------------------------------------- */

const LotteryInner: React.FC = () => {
  const t = local("lottery");
  return (
    <>
      <EraBackground era="now" />
      <At x={960} y={60} center>
        <PopIn at={t(49.07)}>
          <Headline size={110} color={colors.green}>
            $ MONEY $
          </Headline>
        </PopIn>
      </At>
      <At x={180} y={230}>
        <PopIn at={t(49.97)}>
          <Tv width={900}>
            {NUMBERS.map((n, i) => (
              <PopIn key={n} at={t(52.53) + i * 0.3}>
                <Ball n={n} color={[colors.yellow, colors.cyan, colors.magenta, colors.green, colors.red][i]} size={130} />
              </PopIn>
            ))}
          </Tv>
        </PopIn>
      </At>
      <At x={1180} y={250}>
        <PopIn at={t(54.67)}>
          <div style={{ width: 520 }}>
            <SpeechBubble width={520}>Writing them all down...</SpeechBubble>
          </div>
        </PopIn>
      </At>
      <At x={1330} y={540}>
        <PopIn at={t(57.85)}>
          <RewindButton size={260} />
        </PopIn>
      </At>
      <RewindFlash at={t(58.2)} />
    </>
  );
};
export const Lottery = Interactive.create({ Component: LotteryInner, layout: "absolute-fill" });

/* 6. Buy the ticket ------------------------------------------------------ */

const TicketInner: React.FC = () => {
  const t = local("ticket");
  const s = useLocalSec();
  const sure = s > t(70.46);
  return (
    <>
      <EraBackground era="now" />
      <At x={960} y={60} center>
        <PopIn at={0.1}>
          <Kicker color={colors.amber}>It&apos;s morning again</Kicker>
        </PopIn>
      </At>
      <At x={180} y={220}>
        <PopIn at={t(61.73)} from="left">
          <Ticket numbers={NUMBERS} />
        </PopIn>
      </At>
      <At x={1000} y={210}>
        <PopIn at={t(65.44)}>
          <Card accent={sure ? colors.green : colors.red} style={{ width: 720, textAlign: "center" }}>
            <div style={{ fontSize: 46, fontWeight: 600 }}>{sure ? "Your odds" : "Odds of the jackpot"}</div>
            <div style={{ fontSize: 110, fontWeight: 700, color: sure ? colors.green : colors.red }}>
              {sure ? "1 in 1" : (
                <>
                  1 in <CountUp from={0} to={300} startSec={t(68.0)} endSec={t(69.5)} />M
                </>
              )}
            </div>
          </Card>
        </PopIn>
      </At>
      <At x={1220} y={560}>
        <PopIn at={t(70.46)}>
          <Blob mood="smug" hat="shades" size={300} />
        </PopIn>
      </At>
    </>
  );
};
export const TicketScene = Interactive.create({ Component: TicketInner, layout: "absolute-fill" });

/* 7. The cost of spending it on money ----------------------------------- */

const CostInner: React.FC = () => {
  const t = local("cost");
  return (
    <>
      <EraBackground era="now" />
      <Phase from={0} to={t(85.4)}>
        <At x={960} y={120} center>
          <PopIn at={t(73.0)}>
            <Headline size={100}>It sounds perfect...</Headline>
          </PopIn>
        </At>
        <At x={960} y={300} center>
          <PopIn at={t(77.82)}>
            <Headline size={84} color={colors.magenta}>
              ...but you spent your only rewind. On money.
            </Headline>
          </PopIn>
        </At>
        <At x={960} y={460} center>
          <PopIn at={t(83.59)}>
            <Card accent={colors.yellow} style={{ fontSize: 58, fontWeight: 700 }}>
              Some big winners must go public
            </Card>
          </PopIn>
        </At>
      </Phase>
      <Phase from={t(85.4)} to={t(92.2)}>
        <At x={960} y={60} center>
          <Headline size={100} color={colors.yellow}>
            EVERYONE KNOWS YOUR NAME
          </Headline>
        </At>
        <At x={810} y={320}>
          <Blob mood="worried" size={300} />
        </At>
        {[
          [87.29, 200, 260, "Old friends call"],
          [88.53, 1330, 260, "Strangers ask for help"],
          [90.41, 760, 680, "Your quiet life is over"],
        ].map(([at, x, y, text]) => (
          <At key={text as string} x={x as number} y={y as number}>
            <PopIn at={t(at as number)}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <RingingPhone size={150} />
                <Label color={colors.white} size={44}>
                  {text as string}
                </Label>
              </div>
            </PopIn>
          </At>
        ))}
      </Phase>
      <Phase from={t(92.2)}>
        <At x={810} y={180}>
          <PopIn at={t(92.47)}>
            <RewindButton size={300} used />
          </PopIn>
        </At>
        <At x={960} y={540} center>
          <PopIn at={t(92.6)}>
            <Headline size={90} color="#9aa">
              The button is dark.
            </Headline>
          </PopIn>
        </At>
        <At x={960} y={680} center>
          <PopIn at={t(95.77)}>
            <Label color={colors.red} size={56}>
              Something terrible next year? No undo.
            </Label>
          </PopIn>
        </At>
      </Phase>
    </>
  );
};
export const Cost = Interactive.create({ Component: CostInner, layout: "absolute-fill" });

/* 8. Save it for an emergency ------------------------------------------- */

const EmergencyInner: React.FC = () => {
  const t = local("emergency");
  return (
    <>
      <EraBackground era="now" />
      <At x={960} y={70} center>
        <PopIn at={t(101.58)}>
          <Kicker color={colors.red}>Save it for an emergency?</Kicker>
        </PopIn>
      </At>
      <div style={{ position: "absolute", top: 190, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 50 }}>
        <PopIn at={t(103.3)} from="up">
          <Card accent={colors.red} style={{ width: 400, height: 330, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <Car size={300} />
            <div style={{ fontSize: 50, fontWeight: 700 }}>A crash</div>
          </Card>
        </PopIn>
        <PopIn at={t(104.38)} from="up">
          <Card accent={colors.red} style={{ width: 400, height: 330, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <svg width={200} height={170} viewBox="0 0 100 85">
              <path d="M10 80 L90 80" stroke={colors.white} strokeWidth={5} strokeLinecap="round" />
              <path d="M30 70 L50 50 L70 70" stroke={colors.red} strokeWidth={8} fill="none" strokeLinecap="round" />
              <circle cx="50" cy="28" r="12" fill={colors.white} />
            </svg>
            <div style={{ fontSize: 50, fontWeight: 700 }}>A fall</div>
          </Card>
        </PopIn>
        <PopIn at={t(105.44)} from="up">
          <Card accent={colors.red} style={{ width: 400, height: 330, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <RingingPhone size={180} color={colors.red} />
            <div style={{ fontSize: 50, fontWeight: 700 }}>A terrible call</div>
          </Card>
        </PopIn>
      </div>
      <At x={960} y={620} center>
        <PopIn at={t(107.44)}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Heart size={110} color={colors.red} />
            <Label color={colors.white} size={58}>
              The day someone you love gets hurt
            </Label>
          </div>
        </PopIn>
      </At>
    </>
  );
};
export const Emergency = Interactive.create({ Component: EmergencyInner, layout: "absolute-fill" });

/* 9. Waiting changes you ------------------------------------------------- */

const WaitInner: React.FC = () => {
  const t = local("wait");
  return (
    <>
      <EraBackground era="now" />
      <At x={960} y={70} center>
        <PopIn at={t(117.24)}>
          <Kicker color={colors.magenta}>The rewind starts to change you</Kicker>
        </PopIn>
      </At>
      <At x={170} y={260}>
        <Blob mood="worried" size={320} />
      </At>
      <At x={250} y={600}>
        <PopIn at={t(118.38)}>
          <RewindButton size={200} />
        </PopIn>
      </At>
      <div style={{ position: "absolute", left: 640, top: 200, display: "flex", flexDirection: "column", gap: 70 }}>
        {[
          [121.67, "Failed a test... bad enough?"],
          [123.59, "Big argument... bad enough?"],
          [125.47, "Is THIS the day?"],
        ].map(([at, text]) => (
          <PopIn key={text as string} at={t(at as number)} from="right">
            <SpeechBubble width={900}>{text}</SpeechBubble>
          </PopIn>
        ))}
      </div>
      <At x={960} y={790} center>
        <PopIn at={t(128.27)}>
          <Label color={colors.red} size={52}>
            ...or wait for something worse?
          </Label>
        </PopIn>
      </At>
    </>
  );
};
export const Wait = Interactive.create({ Component: WaitInner, layout: "absolute-fill" });

/* 10. The saved potion ---------------------------------------------------- */

const PotionInner: React.FC = () => {
  const t = local("potion");
  return (
    <>
      <EraBackground era="now" />
      <At x={960} y={70} center>
        <PopIn at={0.1}>
          <Kicker color={colors.magenta}>Gamers know this feeling</Kicker>
        </PopIn>
      </At>
      <At x={260} y={260}>
        <PopIn at={t(132.19)}>
          <div style={{ textAlign: "center" }}>
            <Potion size={320} />
            <Label color={colors.magenta}>Best potion</Label>
          </div>
        </PopIn>
      </At>
      <At x={760} y={380}>
        <PopIn at={t(135.0)}>
          <Arrow width={260} color={colors.white} />
        </PopIn>
      </At>
      <At x={1180} y={200}>
        <PopIn at={t(135.0)}>
          <div style={{ textAlign: "center" }}>
            <Boss size={380} />
            <Label color={colors.red}>Final boss</Label>
          </div>
        </PopIn>
      </At>
      <At x={960} y={720} center>
        <PopIn at={t(139.28)}>
          <Headline size={80} color={colors.yellow}>
            ...and you never used it.
          </Headline>
        </PopIn>
      </At>
    </>
  );
};
export const PotionScene = Interactive.create({ Component: PotionInner, layout: "absolute-fill" });

/* 11. Regret research ------------------------------------------------------ */

const ScienceInner: React.FC = () => {
  const t = local("science");
  return (
    <>
      <EraBackground era="now" />
      <At x={960} y={60} center>
        <PopIn at={0.1}>
          <Kicker color={colors.cyan}>Real science</Kicker>
        </PopIn>
      </At>
      <At x={960} y={150} center>
        <PopIn at={t(146.14)}>
          <Card accent={colors.cyan} style={{ fontSize: 50, fontWeight: 700, textAlign: "center" }}>
            Gilovich &amp; Medvec, 1990s
            <div style={{ fontSize: 36, fontWeight: 500, marginTop: 6 }}>What do people regret most?</div>
          </Card>
        </PopIn>
      </At>
      <div style={{ position: "absolute", top: 420, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 80 }}>
        <PopIn at={t(152.37)} from="up">
          <Card accent={colors.amber} style={{ width: 640, textAlign: "center" }}>
            <div style={{ fontSize: 40, fontWeight: 600, color: colors.amber }}>SHORT TERM</div>
            <div style={{ fontSize: 58, fontWeight: 700 }}>Things they DID</div>
          </Card>
        </PopIn>
        <PopIn at={t(154.87)} from="up">
          <Card accent={colors.magenta} style={{ width: 640, textAlign: "center", scale: "1.08" }}>
            <div style={{ fontSize: 40, fontWeight: 600, color: colors.magenta }}>A WHOLE LIFETIME</div>
            <div style={{ fontSize: 58, fontWeight: 700 }}>Things they DIDN&apos;T do</div>
          </Card>
        </PopIn>
      </div>
    </>
  );
};
export const Science = Interactive.create({ Component: ScienceInner, layout: "absolute-fill" });

/* 12. Dying with it unused --------------------------------------------------- */

const UnusedInner: React.FC = () => {
  const t = local("unused");
  return (
    <>
      <EraBackground era="now" />
      <At x={810} y={150}>
        <PopIn at={0.2}>
          <RewindButton size={300} />
        </PopIn>
      </At>
      <At x={960} y={520} center>
        <PopIn at={t(161.47)}>
          <Headline size={96}>An unused rewind.</Headline>
        </PopIn>
      </At>
      <At x={960} y={660} center>
        <PopIn at={t(164.17)}>
          <Label color={colors.magenta} size={60}>
            A superpower you were too scared to spend.
          </Label>
        </PopIn>
      </At>
    </>
  );
};
export const Unused = Interactive.create({ Component: UnusedInner, layout: "absolute-fill" });

/* 13. You finally press it --------------------------------------------------- */

const PressInner: React.FC = () => {
  const t = local("press");
  const s = useLocalSec();
  const pressed = s > t(171.6);
  return (
    <>
      <EraBackground era="now" />
      <Phase from={0} to={t(172.6)}>
        <At x={960} y={90} center>
          <PopIn at={t(169.77)}>
            <Headline size={100} color={colors.red}>
              Something goes horribly wrong.
            </Headline>
          </PopIn>
        </At>
        <At x={760} y={320}>
          <PopIn at={t(171.0)}>
            <div style={{ scale: pressed ? "0.9" : "1" }}>
              <RewindButton size={400} used={pressed} />
            </div>
          </PopIn>
        </At>
      </Phase>
      <RewindFlash at={t(171.7)} />
      <Phase from={t(172.6)}>
        <At x={960} y={100} center>
          <PopIn at={t(172.88)}>
            <Kicker color={colors.amber}>That morning, again</Kicker>
          </PopIn>
        </At>
        <div style={{ position: "absolute", top: 260, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
          <CheckRow at={t(174.42)} text="It works" />
          <CheckRow at={t(175.42)} text="You stop it" />
          <CheckRow at={t(176.8)} text="Everyone is safe" />
        </div>
        <At x={1440} y={330}>
          <PopIn at={t(176.8)}>
            <Blob mood="happy" size={300} />
          </PopIn>
        </At>
      </Phase>
    </>
  );
};
export const Press = Interactive.create({ Component: PressInner, layout: "absolute-fill" });

/* 14. Two versions of the day -------------------------------------------- */

const DayTrack: React.FC<{ readonly label: string; readonly color: string; readonly faded?: boolean }> = ({ label, color, faded }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 30, opacity: faded ? 0.55 : 1 }}>
    <div style={{ width: 360 }}>
      <Label color={color} size={46}>
        {label}
      </Label>
    </div>
    <div style={{ width: 1100, height: 40, borderRadius: 20, background: color, boxShadow: `0 0 30px ${color}` }} />
  </div>
);

const StrangeInner: React.FC = () => {
  const t = local("strange");
  return (
    <>
      <EraBackground era="split" />
      <At x={960} y={60} center>
        <PopIn at={0.1}>
          <Kicker color={colors.yellow}>The strange part</Kicker>
        </PopIn>
      </At>
      <div style={{ position: "absolute", top: 200, left: 120, display: "flex", flexDirection: "column", gap: 60 }}>
        <PopIn at={t(182.24)} from="left">
          <DayTrack label="Version 1" color={colors.red} faded />
        </PopIn>
        <PopIn at={t(182.9)} from="left">
          <DayTrack label="Version 2" color={colors.green} />
        </PopIn>
      </div>
      <div style={{ position: "absolute", top: 470, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 120 }}>
        <PopIn at={t(186.56)}>
          <div style={{ textAlign: "center" }}>
            <Blob mood="worried" size={240} />
            <Label color={colors.white} size={44}>
              You remember both
            </Label>
          </div>
        </PopIn>
        <PopIn at={t(193.84)}>
          <div style={{ textAlign: "center" }}>
            <div style={{ display: "flex" }}>
              <Blob mood="happy" size={170} />
              <Blob mood="happy" size={170} />
            </div>
            <Label color={colors.white} size={44}>
              Nobody else does
            </Label>
          </div>
        </PopIn>
      </div>
      <At x={960} y={800} center>
        <PopIn at={t(198.66)}>
          <Label color={colors.yellow} size={50}>
            A day that, for everyone else, never existed
          </Label>
        </PopIn>
      </At>
    </>
  );
};
export const Strange = Interactive.create({ Component: StrangeInner, layout: "absolute-fill" });

/* 15. The good parts get erased too ------------------------------------- */

const ErasedInner: React.FC = () => {
  const t = local("erased");
  const s = useLocalSec();
  const fade = interpolate(s, [t(209.22), t(210.5)], [1, 0.15], clamp);
  return (
    <>
      <EraBackground era="now" />
      <At x={960} y={70} center>
        <PopIn at={0.1}>
          <Kicker color={colors.magenta}>It&apos;s not just the bad parts</Kicker>
        </PopIn>
      </At>
      <div style={{ position: "absolute", top: 220, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 60, opacity: fade }}>
        <PopIn at={t(203.3)} from="up">
          <SpeechBubble width={640}>&ldquo;I need to tell you something...&rdquo;</SpeechBubble>
        </PopIn>
        <PopIn at={t(206.82)} from="up">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Heart size={130} />
            <SpeechBubble width={460}>&ldquo;I love you.&rdquo;</SpeechBubble>
          </div>
        </PopIn>
      </div>
      <At x={960} y={520} center>
        <PopIn at={t(209.22)}>
          <Label color={colors.white} size={52}>
            In the new day, it might never be said
          </Label>
        </PopIn>
      </At>
      <At x={960} y={680} center>
        <PopIn at={t(217.1)}>
          <Headline size={84} color={colors.red}>
            The rewind erases everything else too.
          </Headline>
        </PopIn>
      </At>
    </>
  );
};
export const Erased = Interactive.create({ Component: ErasedInner, layout: "absolute-fill" });

/* 16. Verdict: the smartest use ------------------------------------------- */

const VerdictInner: React.FC = () => {
  const t = local("verdict");
  return (
    <>
      <EraBackground era="now" />
      <Phase from={0} to={t(231.0)}>
        <At x={960} y={80} center>
          <PopIn at={0.1}>
            <Headline size={90}>The smartest way to use it?</Headline>
          </PopIn>
        </At>
        <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 120 }}>
          <PopIn at={t(226.65)}>
            <div style={{ position: "relative", textAlign: "center" }}>
              <Headline size={160} color={colors.green}>
                $
              </Headline>
              <Label color={colors.white} size={46}>
                Money
              </Label>
              <div style={{ position: "absolute", top: 0, left: -20 }}>
                <Stamp at={t(227.0)} kind="x" size={200} />
              </div>
            </div>
          </PopIn>
          <PopIn at={t(228.11)}>
            <div style={{ position: "relative", textAlign: "center" }}>
              <Car size={300} />
              <Label color={colors.white} size={46}>
                Emergency
              </Label>
              <div style={{ position: "absolute", top: 0, left: 50 }}>
                <Stamp at={t(228.5)} kind="x" size={200} />
              </div>
            </div>
          </PopIn>
        </div>
      </Phase>
      <Phase from={t(231.0)}>
        <At x={960} y={80} center>
          <PopIn at={t(231.19)}>
            <Kicker color={colors.yellow}>The one nobody expects</Kicker>
          </PopIn>
        </At>
        <At x={960} y={170} center>
          <PopIn at={t(235.91)}>
            <Headline size={90}>Wait for a perfect day</Headline>
          </PopIn>
        </At>
        <div style={{ position: "absolute", top: 340, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 60 }}>
          <PopIn at={t(237.11)} from="up">
            <Card accent={colors.yellow} style={{ width: 360, height: 250, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <Rings size={170} />
              <div style={{ fontSize: 48, fontWeight: 700 }}>A wedding</div>
            </Card>
          </PopIn>
          <PopIn at={t(238.03)} from="up">
            <Card accent={colors.cyan} style={{ width: 360, height: 250, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <Baby size={170} />
              <div style={{ fontSize: 48, fontWeight: 700 }}>A birth</div>
            </Card>
          </PopIn>
          <PopIn at={t(239.9)} from="up">
            <Card accent={colors.magenta} style={{ width: 360, height: 250, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <Heart size={130} />
              <div style={{ fontSize: 48, fontWeight: 700 }}>Everything right</div>
            </Card>
          </PopIn>
        </div>
        <At x={960} y={700} center>
          <PopIn at={t(243.7)}>
            <Headline size={80} color={colors.green}>
              ...and live it all over again.
            </Headline>
          </PopIn>
        </At>
      </Phase>
      <RewindFlash at={t(242.4)} />
    </>
  );
};
export const Verdict = Interactive.create({ Component: VerdictInner, layout: "absolute-fill" });

/* 17. Tomorrow ------------------------------------------------------------- */

const TomorrowInner: React.FC = () => {
  const t = local("tomorrow");
  const s = useLocalSec();
  const rise = interpolate(s, [t(251.0), t(254.0)], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <>
      <EraBackground era="now" />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 85%, rgba(242,169,59,${0.45 * rise}), transparent 60%)` }} />
      <At x={960} y={90} center>
        <PopIn at={t(248.24)}>
          <Label color={colors.white} size={60}>
            You already get something like a rewind.
          </Label>
        </PopIn>
      </At>
      <At x={960} y={200} center>
        <PopIn at={t(251.29)}>
          <Headline size={170} color={colors.yellow}>
            TOMORROW
          </Headline>
        </PopIn>
      </At>
      <At x={510} y={430}>
        <Sunrise width={900} rise={rise} />
      </At>
    </>
  );
};
export const Tomorrow = Interactive.create({ Component: TomorrowInner, layout: "absolute-fill" });

/* 18. Comments & subscribe ---------------------------------------------- */

const CtaInner: React.FC = () => {
  const t = local("cta");
  const s = useLocalSec();
  const press = interpolate(s, [t(267.0), t(267.2), t(267.4)], [1, 0.9, 1], clamp);
  const subscribed = s > t(267.2);
  return (
    <>
      <EraBackground era="now" />
      <At x={960} y={110} center>
        <PopIn at={0.3}>
          <Headline size={88}>You have ONE rewind.</Headline>
        </PopIn>
      </At>
      <At x={960} y={230} center>
        <PopIn at={1.6}>
          <Headline size={88} color={colors.cyan}>
            What day do you use it on?
          </Headline>
        </PopIn>
      </At>
      <At x={960} y={420} center>
        <PopIn at={t(264.9)}>
          <div style={{ width: 1000, background: "rgba(255,255,255,0.1)", border: `4px solid ${colors.white}`, borderRadius: 24, padding: "26px 34px", fontFamily, fontSize: 48, color: "rgba(255,255,255,0.75)" }}>
            Add a comment...
          </div>
        </PopIn>
      </At>
      <At x={960} y={620} center>
        <PopIn at={t(266.3)}>
          <div style={{ scale: String(press), background: subscribed ? "#555" : colors.red, color: colors.white, fontFamily, fontWeight: 700, fontSize: 64, borderRadius: 60, padding: "22px 70px" }}>
            {subscribed ? "SUBSCRIBED" : "SUBSCRIBE"}
          </div>
        </PopIn>
      </At>
      <At x={960} y={780} center>
        <PopIn at={t(270.61)}>
          <Label color={colors.cyan} size={46}>
            Next: a lot further back than one day...
          </Label>
        </PopIn>
      </At>
    </>
  );
};
export const Cta = Interactive.create({ Component: CtaInner, layout: "absolute-fill" });
