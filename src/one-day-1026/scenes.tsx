import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate } from "remotion";
import { Blob, Card, CountUp, EraBackground, Headline, Kicker, PopIn, Stamp, colors, fontFamily } from "../back-to-1995/ui";
import { At, CheckRow, Label, Phase, SpeechBubble, useLocalSec } from "../peasant-1348/scenes";
import { Hut, Pig, Potato, Straw, Villager, Wheat, Person, Ship } from "../peasant-1348/props";
import { Sunrise } from "../rewind-your-day/props";
import {
  Bell,
  Book,
  Bowl,
  Bread,
  Candle,
  Church,
  Coin,
  Crown,
  Cup,
  Hand,
  Honey,
  HotIron,
  Smoke,
  SkyArc,
  Stars,
  VikingHelmet,
} from "./props";
import { local } from "./timing";

// Beat times are written as voiceover seconds (take A's whisperX word timings)
// and converted to scene-local seconds with `local(scene)`.

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Dark night sky with stars, fading in by `strength`. */
const NightBackground: React.FC<{ readonly strength?: number }> = ({ strength = 1 }) => (
  <>
    <EraBackground era="past" />
    <AbsoluteFill style={{ opacity: strength, background: "radial-gradient(circle at 50% 30%, #1a2140 0%, #05060d 75%)" }} />
  </>
);

/** A row of simple food or object icons, each with a caption. */
const IconCard: React.FC<{ readonly children: React.ReactNode; readonly text: string; readonly accent?: string; readonly width?: number }> = ({
  children,
  text,
  accent = colors.amber,
  width = 360,
}) => (
  <Card accent={accent} style={{ width, height: 300, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
    {children}
    <div style={{ fontSize: 46, fontWeight: 700, textAlign: "center" }}>{text}</div>
  </Card>
);

/* 1. Wake up in a smoky house ------------------------------------------ */

const WakeInner: React.FC = () => {
  const t = local("wake");
  const s = useLocalSec();
  const dark = interpolate(s, [0.1, 1.6], [1, 0], clamp);
  return (
    <>
      <EraBackground era="past" />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 70%, rgba(242,169,59,0.25), transparent 55%)" }} />
      <At x={820} y={290}>
        <PopIn at={t(3.29)} from="up">
          <Smoke size={300} />
        </PopIn>
      </At>
      <At x={120} y={610}>
        <PopIn at={t(5.6)} from="left">
          <Straw width={600} />
        </PopIn>
      </At>
      <At x={230} y={380}>
        <Blob mood={s < t(3.29) ? "happy" : "shocked"} size={280} />
      </At>
      <At x={1420} y={250} center>
        <PopIn at={t(12.31)}>
          <Card accent={colors.red} style={{ fontSize: 56, fontWeight: 700 }}>
            No chimney
          </Card>
        </PopIn>
      </At>
      <At x={1420} y={420} center>
        <PopIn at={t(14.25)}>
          <Label color={colors.white} size={46}>
            The smoke finds its own way out
          </Label>
        </PopIn>
      </At>
      <AbsoluteFill style={{ background: `rgba(0,0,0,${dark})` }} />
    </>
  );
};
export const Wake = Interactive.create({ Component: WakeInner, layout: "absolute-fill" });

/* 2. The year 1026, one day only --------------------------------------- */

const YearInner: React.FC = () => {
  const t = local("year");
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={70} center>
        <PopIn at={0.1}>
          <Kicker color={colors.amber}>Exactly 1,000 years ago</Kicker>
        </PopIn>
      </At>
      <At x={960} y={150} center>
        <PopIn at={0.3}>
          <Headline size={260} color={colors.yellow}>
            1026
          </Headline>
        </PopIn>
      </At>
      <At x={960} y={480} center>
        <PopIn at={t(23.46)}>
          <Label color={colors.white} size={56}>
            A small village in England
          </Label>
        </PopIn>
      </At>
      <At x={960} y={590} center>
        <PopIn at={t(27.04)}>
          <Card accent={colors.cyan} style={{ fontSize: 56, fontWeight: 700 }}>
            Survive ONE day. Home at midnight.
          </Card>
        </PopIn>
      </At>
      <At x={960} y={780} center>
        <PopIn at={t(30.45)}>
          <Headline size={70} color={colors.magenta}>
            How hard can it be?
          </Headline>
        </PopIn>
      </At>
    </>
  );
};
export const Year = Interactive.create({ Component: YearInner, layout: "absolute-fill" });

/* 3. Old English ----------------------------------------------------- */

const LanguageInner: React.FC = () => {
  const t = local("language");
  const s = useLocalSec();
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={60} center>
        <PopIn at={t(42.95)}>
          <Kicker color={colors.amber}>Old English</Kicker>
        </PopIn>
      </At>
      <At x={200} y={340}>
        <PopIn at={0.2} from="left">
          <Villager size={300} hood="#8a4a5a" look={4} />
        </PopIn>
      </At>
      <At x={180} y={160}>
        <PopIn at={t(37.31)}>
          <SpeechBubble width={520}>{s >= t(47.71) ? "Wes hāl!" : "??? ??????"}</SpeechBubble>
        </PopIn>
      </At>
      <At x={1380} y={360}>
        <Blob mood={s < t(51.02) ? "worried" : "shocked"} size={300} />
      </At>
      <At x={760} y={250}>
        <PopIn at={t(51.02)}>
          <Card accent={colors.yellow} style={{ width: 580, textAlign: "center", whiteSpace: "nowrap" }}>
            <div style={{ fontSize: 40, fontWeight: 600 }}>It means</div>
            <div style={{ fontSize: 64, fontWeight: 700, color: colors.yellow }}>&ldquo;Be healthy&rdquo;</div>
          </Card>
        </PopIn>
      </At>
      <At x={960} y={720} center>
        <PopIn at={t(53.36)}>
          <Label color={colors.white} size={54}>
            You&apos;d understand maybe 1 word in 10
          </Label>
        </PopIn>
      </At>
    </>
  );
};
export const Language = Interactive.create({ Component: LanguageInner, layout: "absolute-fill" });

/* 4. The village ------------------------------------------------------- */

const VillageInner: React.FC = () => {
  const t = local("village");
  return (
    <>
      <EraBackground era="past" />
      <Phase from={0} to={t(66.4)}>
        <At x={960} y={60} center>
          <PopIn at={t(57.6)}>
            <Kicker color={colors.amber}>No road. Just mud.</Kicker>
          </PopIn>
        </At>
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 40 }}>
          <PopIn at={t(59.7)} from="up">
            <Hut size={330} />
          </PopIn>
          <PopIn at={t(63.16)} from="up">
            <Church size={330} />
          </PopIn>
          <PopIn at={t(60.3)} from="up">
            <Hut size={280} />
          </PopIn>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", gap: 10 }}>
          {Array.from({ length: 9 }).map((_, i) => (
            <PopIn key={i} at={t(64.64) + i * 0.06} from="up">
              <Wheat height={170} />
            </PopIn>
          ))}
        </div>
      </Phase>
      <Phase from={t(66.4)}>
        <At x={960} y={70} center>
          <Kicker color={colors.amber}>People in England</Kicker>
        </At>
        <div style={{ position: "absolute", top: 190, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 120 }}>
          <PopIn at={t(66.58)}>
            <Card accent={colors.amber} style={{ width: 620, textAlign: "center" }}>
              <div style={{ fontSize: 44, fontWeight: 600, color: colors.amber }}>1026</div>
              <div style={{ fontSize: 96, fontWeight: 700, whiteSpace: "nowrap" }}>~2 million</div>
            </Card>
          </PopIn>
          <PopIn at={t(70.01)}>
            <Card accent={colors.cyan} style={{ width: 620, textAlign: "center" }}>
              <div style={{ fontSize: 44, fontWeight: 600, color: colors.cyan }}>Today</div>
              <div style={{ fontSize: 96, fontWeight: 700, whiteSpace: "nowrap" }}>
                <CountUp from={2} to={50} startSec={t(70.3)} endSec={t(71.8)} />+ million
              </div>
            </Card>
          </PopIn>
        </div>
        <At x={960} y={540} center>
          <PopIn at={t(72.79)}>
            <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
              {Array.from({ length: 9 }).map((_, i) => (
                <Person key={i} size={70} color={i === 8 ? colors.cyan : colors.cream} />
              ))}
            </div>
          </PopIn>
        </At>
        <At x={960} y={700} center>
          <PopIn at={t(72.79)}>
            <Label color={colors.white} size={56}>
              Almost everyone is a farmer. <span style={{ color: colors.cyan }}>Including you.</span>
            </Label>
          </PopIn>
        </At>
      </Phase>
    </>
  );
};
export const Village = Interactive.create({ Component: VillageInner, layout: "absolute-fill" });

/* 5. No clocks ---------------------------------------------------------- */

const ClockInner: React.FC = () => {
  const t = local("clock");
  const s = useLocalSec();
  const arc = interpolate(s, [t(83.72), t(89.5)], [0.12, 0.75], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <>
      <EraBackground era="past" />
      <SkyArc t={arc} />
      <At x={960} y={110} center>
        <PopIn at={0.1}>
          <Headline size={100}>What time is it?</Headline>
        </PopIn>
      </At>
      <At x={960} y={260} center>
        <PopIn at={t(81.5)}>
          <div style={{ position: "relative", width: 220, height: 220, borderRadius: "50%", background: colors.white, border: `10px solid ${colors.ink}` }}>
            <div style={{ position: "absolute", left: 100, top: 40, width: 10, height: 70, background: colors.ink }} />
            <div style={{ position: "absolute", left: 100, top: 105, width: 60, height: 10, background: colors.ink }} />
            <div style={{ position: "absolute", inset: -30 }}>
              <Stamp at={t(81.8)} kind="x" size={280} />
            </div>
          </div>
        </PopIn>
      </At>
      <At x={1400} y={520}>
        <PopIn at={t(85.14)}>
          <div style={{ textAlign: "center" }}>
            <Bell size={200} />
            <Label color={colors.amber} size={46}>
              The church bell
            </Label>
          </div>
        </PopIn>
      </At>
      <At x={200} y={560}>
        <PopIn at={t(86.28)} from="left">
          <Label color={colors.yellow} size={54}>
            Light = work
          </Label>
        </PopIn>
      </At>
      <At x={200} y={650}>
        <PopIn at={t(88.26)} from="left">
          <Label color="#9aa" size={54}>
            Dark = stop
          </Label>
        </PopIn>
      </At>
    </>
  );
};
export const Clock = Interactive.create({ Component: ClockInner, layout: "absolute-fill" });

/* 6. Work in the field --------------------------------------------------- */

const WorkInner: React.FC = () => {
  const t = local("work");
  const s = useLocalSec();
  const bob = Math.abs(Math.sin(s * 3)) * 20;
  return (
    <>
      <EraBackground era="past" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", gap: 6 }}>
        {Array.from({ length: 14 }).map((_, i) => (
          <Wheat key={i} height={200} />
        ))}
      </div>
      <At x={760} y={260}>
        <div style={{ translate: `0px ${bob}px` }}>
          <Blob mood="worried" size={320} />
        </div>
      </At>
      <At x={250} y={320}>
        <PopIn at={0.3}>
          <Villager size={220} look={3} />
        </PopIn>
      </At>
      <At x={1440} y={320}>
        <PopIn at={0.5}>
          <Villager size={220} hood="#5a6a3a" look={-3} />
        </PopIn>
      </At>
      <At x={960} y={70} center>
        <PopIn at={t(93.7)}>
          <Headline size={100} color={colors.yellow}>
            For hours.
          </Headline>
        </PopIn>
      </At>
      <At x={960} y={200} center>
        <PopIn at={t(94.98)}>
          <Label color={colors.white} size={56}>
            Cutting, carrying, digging. All by hand.
          </Label>
        </PopIn>
      </At>
    </>
  );
};
export const Work = Interactive.create({ Component: WorkInner, layout: "absolute-fill" });

/* 7. Lunch ---------------------------------------------------------------- */

const LunchInner: React.FC = () => {
  const t = local("lunch");
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={70} center>
        <PopIn at={t(102.03)}>
          <Headline size={100}>What&apos;s for lunch?</Headline>
        </PopIn>
      </At>
      <div style={{ position: "absolute", top: 260, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 60 }}>
        <PopIn at={t(103.39)} from="up">
          <IconCard text="Dark bread">
            <Bread size={220} />
          </IconCard>
        </PopIn>
        <PopIn at={t(107.71)} from="up">
          <IconCard text="Pottage" accent={colors.green}>
            <Bowl size={220} />
          </IconCard>
        </PopIn>
        <PopIn at={t(114.47)} from="up">
          <IconCard text="Weak ale" accent={colors.yellow}>
            <Cup size={150} />
          </IconCard>
        </PopIn>
      </div>
      <At x={960} y={640} center>
        <PopIn at={t(109.19)}>
          <Label color={colors.white} size={48}>
            Pottage = a thick soup of beans, peas, cabbage &amp; onions
          </Label>
        </PopIn>
      </At>
    </>
  );
};
export const Lunch = Interactive.create({ Component: LunchInner, layout: "absolute-fill" });

/* 8. What's missing ------------------------------------------------------- */

const MissingInner: React.FC = () => {
  const t = local("missing");
  const items: [number, string][] = [
    [119.54, "Potatoes"],
    [120.7, "Tomatoes"],
    [121.78, "Chocolate"],
    [122.74, "Coffee"],
    [123.64, "Tea"],
    [124.9, "Sugar (almost)"],
  ];
  return (
    <>
      <EraBackground era="split" />
      <At x={960} y={60} center>
        <PopIn at={0.1}>
          <Kicker color={colors.red}>What&apos;s missing</Kicker>
        </PopIn>
      </At>
      <div style={{ position: "absolute", top: 170, left: 160, display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 120, rowGap: 34 }}>
        {items.map(([at, text]) => (
          <CheckRow key={text} at={t(at)} kind="x" text={text} />
        ))}
      </div>
      <At x={1440} y={170}>
        <PopIn at={t(119.54)}>
          <Potato size={180} />
        </PopIn>
      </At>
      <At x={960} y={560} center>
        <PopIn at={t(126.66)}>
          <Label color={colors.white} size={52}>
            Not in England for hundreds of years
          </Label>
        </PopIn>
      </At>
      <At x={960} y={660} center>
        <PopIn at={t(130.42)}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <Honey size={150} />
            <Headline size={80} color={colors.amber}>
              Want sweet? Find honey.
            </Headline>
          </div>
        </PopIn>
      </At>
    </>
  );
};
export const Missing = Interactive.create({ Component: MissingInner, layout: "absolute-fill" });

/* 9. Not everyone is free ------------------------------------------------ */

const EnslavedInner: React.FC = () => {
  const t = local("enslaved");
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={70} center>
        <PopIn at={t(135.29)}>
          <Headline size={96}>Not everyone here is free</Headline>
        </PopIn>
      </At>
      <At x={960} y={260} center>
        <PopIn at={t(137.93)}>
          <Card accent={colors.amber} style={{ fontSize: 44, fontWeight: 600 }}>
            England&apos;s great survey, 60 years later (1086)
          </Card>
        </PopIn>
      </At>
      <At x={960} y={440} center>
        <PopIn at={t(141.15)}>
          <div style={{ display: "flex", gap: 34 }}>
            {Array.from({ length: 10 }).map((_, i) => (
              <Person key={i} size={90} color={i === 9 ? colors.red : colors.cream} />
            ))}
          </div>
        </PopIn>
      </At>
      <At x={960} y={620} center>
        <PopIn at={t(141.6)}>
          <Label color={colors.red} size={60}>
            About 1 in 10: enslaved
          </Label>
        </PopIn>
      </At>
      <At x={960} y={720} center>
        <PopIn at={t(144.85)}>
          <Label color={colors.white} size={48}>
            They could be bought and sold
          </Label>
        </PopIn>
      </At>
    </>
  );
};
export const Enslaved = Interactive.create({ Component: EnslavedInner, layout: "absolute-fill" });

/* 10. A Viking king ------------------------------------------------------ */

const KingInner: React.FC = () => {
  const t = local("king");
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={70} center>
        <PopIn at={0.1}>
          <Kicker color={colors.yellow}>And the king?</Kicker>
        </PopIn>
      </At>
      <At x={700} y={170}>
        <PopIn at={t(147.62)}>
          <div style={{ position: "relative", width: 500, height: 520 }}>
            <div style={{ position: "absolute", left: 140, top: 0 }}>
              <Crown size={220} />
            </div>
            <div style={{ position: "absolute", left: 90, top: 140 }}>
              <Blob mood="smug" size={320} />
            </div>
          </div>
        </PopIn>
      </At>
      <At x={180} y={260}>
        <PopIn at={t(147.62)} from="left">
          <Headline size={120} color={colors.yellow} style={{ textAlign: "left" }}>
            CNUT
          </Headline>
        </PopIn>
      </At>
      <At x={180} y={420}>
        <PopIn at={t(149.48)} from="left">
          <Label color={colors.red} size={58}>
            ...from Denmark
          </Label>
        </PopIn>
      </At>
      <At x={1300} y={230}>
        <PopIn at={t(151.16)}>
          <Ship size={360} flag={colors.red} />
        </PopIn>
      </At>
      <At x={1380} y={540}>
        <PopIn at={t(151.16)}>
          <VikingHelmet size={200} />
        </PopIn>
      </At>
      <At x={960} y={760} center>
        <PopIn at={t(154.48)}>
          <Headline size={80} color={colors.white}>
            A Viking is the king.
          </Headline>
        </PopIn>
      </At>
    </>
  );
};
export const King = Interactive.create({ Component: KingInner, layout: "absolute-fill" });

/* 11. Getting hurt and medicine books --------------------------------- */

const MedicineInner: React.FC = () => {
  const t = local("medicine");
  return (
    <>
      <EraBackground era="past" />
      <Phase from={0} to={t(166.2)}>
        <At x={960} y={70} center>
          <PopIn at={t(158.93)}>
            <Headline size={96} color={colors.red}>
              You cut your hand badly
            </Headline>
          </PopIn>
        </At>
        <At x={420} y={290}>
          <PopIn at={t(160.33)}>
            <Hand size={300} />
          </PopIn>
        </At>
        <div style={{ position: "absolute", left: 900, top: 300, display: "flex", flexDirection: "column", gap: 34 }}>
          <CheckRow at={t(162.07)} kind="x" text="No hospital" />
          <CheckRow at={t(163.49)} kind="x" text="No antibiotics" />
          <CheckRow at={t(164.93)} text="But there are books..." />
        </div>
      </Phase>
      <Phase from={t(166.2)}>
        <At x={960} y={60} center>
          <PopIn at={t(166.39)}>
            <Kicker color={colors.amber}>A real medical recipe</Kicker>
          </PopIn>
        </At>
        <At x={180} y={170}>
          <PopIn at={t(166.39)}>
            <Book size={480} />
          </PopIn>
        </At>
        <div style={{ position: "absolute", left: 800, top: 180, display: "flex", flexDirection: "column", gap: 26 }}>
          {[
            [174.3, "Garlic"],
            [174.9, "Onion"],
            [175.4, "Wine"],
            [176.0, "Bile from a cow"],
            [178.42, "9 days in a brass pot"],
          ].map(([at, text]) => (
            <CheckRow key={text as string} at={t(at as number)} text={text as string} />
          ))}
        </div>
        <At x={960} y={760} center>
          <PopIn at={t(172.06)}>
            <Label color={colors.white} size={46}>
              For an eye infection
            </Label>
          </PopIn>
        </At>
      </Phase>
    </>
  );
};
export const Medicine = Interactive.create({ Component: MedicineInner, layout: "absolute-fill" });

/* 12. It killed MRSA ------------------------------------------------------ */

const MrsaInner: React.FC = () => {
  const t = local("mrsa");
  return (
    <>
      <EraBackground era="split" />
      <At x={960} y={70} center>
        <PopIn at={0.1}>
          <Headline size={90}>Sounds disgusting...</Headline>
        </PopIn>
      </At>
      <At x={480} y={230} center>
        <PopIn at={t(182.75)}>
          <Card accent={colors.cyan} style={{ width: 620, textAlign: "center" }}>
            <div style={{ fontSize: 46, fontWeight: 600, color: colors.cyan }}>2015 · Nottingham</div>
            <div style={{ fontSize: 56, fontWeight: 700 }}>Scientists made it</div>
          </Card>
        </PopIn>
      </At>
      <At x={1440} y={210} center>
        <PopIn at={t(187.61)}>
          <div style={{ position: "relative", width: 340, height: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 240, height: 240, borderRadius: "50%", background: "#3a7a2a", boxShadow: "inset 0 0 0 10px #2a5a1a" }} />
            <div style={{ position: "absolute", inset: 0 }}>
              <Stamp at={t(188.0)} kind="x" size={300} />
            </div>
          </div>
        </PopIn>
      </At>
      <At x={1440} y={540} center>
        <PopIn at={t(187.61)}>
          <Label color={colors.green} size={52}>
            Killed the superbug MRSA
          </Label>
        </PopIn>
      </At>
      <At x={960} y={700} center>
        <PopIn at={t(191.37)}>
          <Headline size={78} color={colors.yellow}>
            Some of it actually worked.
          </Headline>
        </PopIn>
      </At>
    </>
  );
};
export const Mrsa = Interactive.create({ Component: MrsaInner, layout: "absolute-fill" });

/* 13. Trial by ordeal ---------------------------------------------------- */

const OrdealInner: React.FC = () => {
  const t = local("ordeal");
  const s = useLocalSec();
  const walk = interpolate(s, [t(208.9), t(210.5)], [0, 340], clamp);
  return (
    <>
      <EraBackground era="past" />
      <Phase from={0} to={t(202.0)}>
        <At x={960} y={110} center>
          <PopIn at={t(196.6)}>
            <Headline size={100}>Accused of stealing?</Headline>
          </PopIn>
        </At>
        <At x={810} y={300}>
          <Blob mood="shocked" size={300} />
        </At>
        <At x={960} y={680} center>
          <PopIn at={t(198.54)}>
            <Label color={colors.white} size={56}>
              No evidence at all
            </Label>
          </PopIn>
        </At>
      </Phase>
      <Phase from={t(202.0)}>
        <At x={960} y={60} center>
          <PopIn at={t(204.34)}>
            <Kicker color={colors.red}>Trial by ordeal</Kicker>
          </PopIn>
        </At>
        <At x={960} y={130} center>
          <PopIn at={t(202.08)}>
            <Label color={colors.white} size={52}>
              Let God decide
            </Label>
          </PopIn>
        </At>
        <At x={420 + walk} y={300}>
          <PopIn at={t(207.28)}>
            <div style={{ position: "relative" }}>
              <Blob mood="worried" size={240} />
              <div style={{ position: "absolute", left: 150, top: 150 }}>
                <HotIron size={220} />
              </div>
            </div>
          </PopIn>
        </At>
        <At x={420} y={600}>
          <PopIn at={t(208.88)}>
            <div style={{ width: 780, borderTop: `6px dashed ${colors.amber}`, paddingTop: 10 }}>
              <Label color={colors.amber} size={44}>
                About 9 feet
              </Label>
            </div>
          </PopIn>
        </At>
        <div style={{ position: "absolute", left: 1350, top: 220, display: "flex", flexDirection: "column", gap: 28 }}>
          <PopIn at={t(210.61)}>
            <Hand size={180} wrapped />
          </PopIn>
          <PopIn at={t(211.85)}>
            <Label color={colors.white} size={44}>
              3 days later...
            </Label>
          </PopIn>
          <CheckRow at={t(214.03)} text="Healing: innocent" />
          <CheckRow at={t(216.07)} kind="x" text="Not: guilty" />
        </div>
      </Phase>
    </>
  );
};
export const Ordeal = Interactive.create({ Component: OrdealInner, layout: "absolute-fill" });

/* 14. Wergild: everyone has a price ------------------------------------ */

const WergildInner: React.FC = () => {
  const t = local("wergild");
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={60} center>
        <PopIn at={0.1}>
          <Headline size={96}>Everyone has a price</Headline>
        </PopIn>
      </At>
      <At x={960} y={200} center>
        <PopIn at={t(225.42)}>
          <Card accent={colors.yellow} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 64, fontWeight: 700, color: colors.yellow }}>WERGILD</div>
            <div style={{ fontSize: 40, fontWeight: 600 }}>&ldquo;man price&rdquo;: paid to the family</div>
          </Card>
        </PopIn>
      </At>
      <div style={{ position: "absolute", top: 450, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 200 }}>
        <PopIn at={t(221.11)}>
          <div style={{ textAlign: "center" }}>
            <Blob mood="worried" size={200} />
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Coin size={90} label="1" />
            </div>
            <Label color={colors.white} size={44}>
              Free farmer (you)
            </Label>
          </div>
        </PopIn>
        <PopIn at={t(229.2)}>
          <div style={{ textAlign: "center" }}>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Crown size={110} />
            </div>
            <Blob mood="smug" size={200} />
            <div style={{ display: "flex", justifyContent: "center", gap: 4 }}>
              {Array.from({ length: 6 }).map((_, i) => (
                <Coin key={i} size={70} label="1" />
              ))}
            </div>
            <Label color={colors.yellow} size={44}>
              Nobleman: ×6
            </Label>
          </div>
        </PopIn>
      </div>
    </>
  );
};
export const Wergild = Interactive.create({ Component: WergildInner, layout: "absolute-fill" });

/* 15. Night ---------------------------------------------------------------- */

const NightInner: React.FC = () => {
  const t = local("night");
  const s = useLocalSec();
  const dusk = interpolate(s, [0, t(243.4)], [0, 1], clamp);
  const sun = interpolate(s, [0, t(237.0)], [0.8, 1.05], clamp);
  const stars = interpolate(s, [t(244.97), t(246.4)], [0, 1], clamp);
  return (
    <>
      <NightBackground strength={dusk} />
      <Stars opacity={stars} />
      {s < t(238.5) && <SkyArc t={sun} />}
      <At x={960} y={90} center>
        <PopIn at={t(238.38)}>
          <Label color={colors.white} size={56}>
            No street lights. No lamps.
          </Label>
        </PopIn>
      </At>
      <At x={560} y={320}>
        <PopIn at={t(239.32)}>
          <Hut size={420} />
        </PopIn>
      </At>
      <At x={1180} y={480}>
        <PopIn at={t(239.9)}>
          <Candle size={150} />
        </PopIn>
      </At>
      <At x={960} y={760} center>
        <PopIn at={t(246.37)}>
          <Headline size={72} color={colors.yellow}>
            More stars than you&apos;ve ever seen
          </Headline>
        </PopIn>
      </At>
      <Phase from={t(249.3)}>
        <AbsoluteFill style={{ background: "rgba(5,6,13,0.94)" }} />
        <At x={960} y={380} center>
          <PopIn at={t(249.47)}>
            <Headline size={96}>Everyone&apos;s in bed early</Headline>
          </PopIn>
        </At>
        <At x={960} y={540} center>
          <PopIn at={t(251.29)}>
            <Label color={colors.cyan} size={54}>
              ...because there&apos;s nothing else to do
            </Label>
          </PopIn>
        </At>
      </Phase>
    </>
  );
};
export const Night = Interactive.create({ Component: NightInner, layout: "absolute-fill" });

/* 16. Verdict ---------------------------------------------------------- */

const Meter: React.FC<{ readonly at: number; readonly label: string; readonly verdict: string; readonly fill: number; readonly color: string }> = ({
  at,
  label,
  verdict,
  fill,
  color,
}) => {
  const s = useLocalSec();
  const w = interpolate(s, [at, at + 0.8], [0, fill], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <PopIn at={at} from="left">
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ width: 260 }}>
          <Label color={colors.white} size={54}>
            {label}
          </Label>
        </div>
        <div style={{ width: 800, height: 56, borderRadius: 28, background: "rgba(255,255,255,0.12)", overflow: "hidden" }}>
          <div style={{ width: `${w * 100}%`, height: "100%", background: color, borderRadius: 28 }} />
        </div>
        <div style={{ width: 360 }}>
          <Label color={color} size={50}>
            {verdict}
          </Label>
        </div>
      </div>
    </PopIn>
  );
};

const VerdictInner: React.FC = () => {
  const t = local("verdict");
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={70} center>
        <PopIn at={0.1}>
          <Headline size={96}>Could you survive?</Headline>
        </PopIn>
      </At>
      <div style={{ position: "absolute", top: 260, left: 140, display: "flex", flexDirection: "column", gap: 60 }}>
        <Meter at={t(258.71)} label="1 day" verdict="Probably!" fill={0.85} color={colors.green} />
        <Meter at={t(265.82)} label="1 week" verdict="Harder..." fill={0.5} color={colors.yellow} />
        <Meter at={t(267.9)} label="1 year" verdict="Good luck" fill={0.2} color={colors.red} />
      </div>
      <At x={960} y={720} center>
        <PopIn at={t(261.41)}>
          <Label color={colors.white} size={48}>
            Cold. Confused. Tired. Hungry.
          </Label>
        </PopIn>
      </At>
    </>
  );
};
export const Verdict = Interactive.create({ Component: VerdictInner, layout: "absolute-fill" });

/* 17. 1066 is coming ----------------------------------------------------- */

const ConquestInner: React.FC = () => {
  const t = local("conquest");
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={60} center>
        <PopIn at={0.1}>
          <Kicker color={colors.red}>The craziest part</Kicker>
        </PopIn>
      </At>
      <At x={960} y={150} center>
        <PopIn at={t(277.0)}>
          <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
            <Headline size={150} color={colors.yellow}>
              1026
            </Headline>
            <Headline size={100} color={colors.white}>
              →
            </Headline>
            <Headline size={150} color={colors.red}>
              1066
            </Headline>
          </div>
        </PopIn>
      </At>
      <div style={{ position: "absolute", top: 420, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 40 }}>
        {[0, 1, 2].map((i) => (
          <PopIn key={i} at={t(281.87) + i * 0.25} from="right">
            <Ship size={300} flag={colors.yellow} />
          </PopIn>
        ))}
      </div>
      <At x={960} y={700} center>
        <PopIn at={t(281.87)}>
          <Label color={colors.white} size={52}>
            William, a duke from Normandy, invades
          </Label>
        </PopIn>
      </At>
      <At x={960} y={790} center>
        <PopIn at={t(286.59)}>
          <Label color={colors.red} size={52}>
            ...and this world is gone forever
          </Label>
        </PopIn>
      </At>
    </>
  );
};
export const Conquest = Interactive.create({ Component: ConquestInner, layout: "absolute-fill" });

/* 18. Comments & subscribe ---------------------------------------------- */

const CtaInner: React.FC = () => {
  const t = local("cta");
  const s = useLocalSec();
  const press = interpolate(s, [t(295.4), t(295.6), t(295.8)], [1, 0.9, 1], clamp);
  const subscribed = s > t(295.6);
  return (
    <>
      <EraBackground era="split" />
      <At x={960} y={110} center>
        <PopIn at={0.3}>
          <Headline size={84}>What would you miss most</Headline>
        </PopIn>
      </At>
      <At x={960} y={220} center>
        <PopIn at={1.2}>
          <Headline size={84} color={colors.yellow}>
            on one day in 1026?
          </Headline>
        </PopIn>
      </At>
      <At x={960} y={400} center>
        <PopIn at={t(293.5)}>
          <div style={{ width: 1000, background: "rgba(255,255,255,0.1)", border: `4px solid ${colors.white}`, borderRadius: 24, padding: "26px 34px", fontFamily, fontSize: 48, color: "rgba(255,255,255,0.75)" }}>
            Add a comment...
          </div>
        </PopIn>
      </At>
      <At x={960} y={600} center>
        <PopIn at={t(294.74)}>
          <div style={{ scale: String(press), background: subscribed ? "#555" : colors.red, color: colors.white, fontFamily, fontWeight: 700, fontSize: 64, borderRadius: 60, padding: "22px 70px" }}>
            {subscribed ? "SUBSCRIBED" : "SUBSCRIBE"}
          </div>
        </PopIn>
      </At>
      <At x={960} y={770} center>
        <PopIn at={t(297.0)}>
          <Label color={colors.cyan} size={46}>
            Next time: somewhere even stranger...
          </Label>
        </PopIn>
      </At>
      <At x={120} y={560}>
        <PopIn at={t(296.0)}>
          <Sunrise width={360} rise={1} />
        </PopIn>
      </At>
      <At x={1560} y={560}>
        <PopIn at={t(296.0)}>
          <Pig size={240} />
        </PopIn>
      </At>
    </>
  );
};
export const Cta = Interactive.create({ Component: CtaInner, layout: "absolute-fill" });
