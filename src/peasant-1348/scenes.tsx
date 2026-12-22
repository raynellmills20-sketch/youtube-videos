import React from "react";
import { AbsoluteFill, Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Blob,
  Card,
  CountUp,
  EraBackground,
  Headline,
  Kicker,
  PopIn,
  Stamp,
  colors,
  fontFamily,
} from "../back-to-1995/ui";
import {
  Castle,
  Clover,
  Flea,
  Germ,
  Hut,
  Microscope,
  Person,
  Pig,
  Pitchfork,
  Pot,
  PrintingPress,
  Rat,
  Scroll,
  Ship,
  Soap,
  Straw,
  Syringe,
  Tractor,
  Villager,
  Waves,
  Potato,
  Wheat,
} from "./props";
import { local } from "./timing";

// Beat times are written as voiceover seconds (from take A's whisperX word timings)
// and converted to scene-local seconds with `local(scene)`.

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const useLocalSec = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

/** Shows its children between two scene-local times, with short fades. */
export const Phase: React.FC<{
  readonly from: number;
  readonly to?: number;
  readonly children: React.ReactNode;
}> = ({ from, to = 1e6, children }) => {
  const s = useLocalSec();
  const opacity = Math.min(
    interpolate(s, [from, from + 0.3], [0, 1], clamp),
    interpolate(s, [to - 0.3, to], [1, 0], clamp),
  );
  if (opacity <= 0) return null;
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

export const At: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly children: React.ReactNode;
  readonly center?: boolean;
}> = ({ x, y, children, center }) =>
  center ? (
    // Centred on x: a full-width row, so long text doesn't wrap early.
    <div style={{ position: "absolute", top: y, left: x - 960, width: 1920, display: "flex", justifyContent: "center" }}>
      {children}
    </div>
  ) : (
    <div style={{ position: "absolute", left: x, top: y }}>{children}</div>
  );

/** Dark, sickly background for the plague scenes. */
const PlagueBackground: React.FC<{ readonly strength?: number }> = ({ strength = 1 }) => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 90) * 6;
  return (
    <>
      <EraBackground era="past" />
      <AbsoluteFill
        style={{
          opacity: strength,
          background: `radial-gradient(circle at ${50 + drift}% 45%, #3f4a2a 0%, #12150c 75%)`,
        }}
      />
    </>
  );
};

export const Label: React.FC<{ readonly children: React.ReactNode; readonly color?: string; readonly size?: number }> = ({
  children,
  color = colors.yellow,
  size = 56,
}) => (
  <div
    style={{
      fontFamily,
      fontWeight: 700,
      fontSize: size,
      color,
      textAlign: "center",
      textShadow: "0 5px 0 rgba(0,0,0,0.4)",
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </div>
);

export const SpeechBubble: React.FC<{ readonly children: React.ReactNode; readonly width?: number; readonly tail?: "left" | "right" }> = ({
  children,
  width = 560,
  tail = "left",
}) => (
  <div style={{ position: "relative", width }}>
    <div
      style={{
        background: colors.white,
        color: colors.ink,
        fontFamily,
        fontWeight: 600,
        fontSize: 52,
        borderRadius: 40,
        padding: "28px 40px",
        textAlign: "center",
        boxShadow: "0 16px 40px rgba(0,0,0,0.4)",
      }}
    >
      {children}
    </div>
    <div
      style={{
        position: "absolute",
        bottom: -34,
        [tail]: 70,
        width: 0,
        height: 0,
        borderLeft: "26px solid transparent",
        borderRight: "26px solid transparent",
        borderTop: `40px solid ${colors.white}`,
      }}
    />
  </div>
);

export const Arrow: React.FC<{ readonly width?: number; readonly color?: string; readonly flip?: boolean }> = ({
  width = 160,
  color = colors.yellow,
  flip,
}) => (
  <svg width={width} height={60} viewBox="0 0 160 60" style={{ scale: flip ? "-1 1" : undefined }}>
    <path d="M10 30 L130 30" stroke={color} strokeWidth={12} strokeLinecap="round" />
    <path d="M110 8 L150 30 L110 52" stroke={color} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CheckRow: React.FC<{ readonly at: number; readonly text: string; readonly kind?: "x" | "check" }> = ({
  at,
  text,
  kind = "check",
}) => (
  <PopIn at={at} from="left">
    <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
      <Stamp at={at + 0.15} kind={kind} size={76} />
      <Label color={colors.white} size={56}>
        {text}
      </Label>
    </div>
  </PopIn>
);

/* 1. Wake up in a hut ------------------------------------------------ */

const WakeInner: React.FC = () => {
  const t = local("wake");
  const s = useLocalSec();
  const dark = interpolate(s, [0.2, 1.6], [1, 0], clamp);
  return (
    <>
      <EraBackground era="past" />
      <At x={0} y={0}>
        <div style={{ width: 1920, height: 1080, background: "radial-gradient(circle at 50% 30%, rgba(242,169,59,0.18), transparent 60%)" }} />
      </At>
      <At x={180} y={120}>
        <PopIn at={t(4.78)} from="up">
          <Label color="#c9c9c9">SMOKE</Label>
        </PopIn>
      </At>
      <At x={810} y={90}>
        <PopIn at={t(5.94)} from="up">
          <Label color={colors.amber}>ANIMALS</Label>
        </PopIn>
      </At>
      <At x={1500} y={120}>
        <PopIn at={t(7.1)} from="up">
          <Label color="#a07850">MUD</Label>
        </PopIn>
      </At>
      <At x={560} y={560}>
        <PopIn at={t(9.02)} from="up">
          <Straw width={800} />
        </PopIn>
      </At>
      <At x={760} y={360}>
        <Blob mood={s < t(11.68) ? "worried" : "shocked"} size={300} />
      </At>
      <At x={1330} y={470}>
        <PopIn at={t(11.68)} from="right">
          <Pig size={380} />
        </PopIn>
      </At>
      <AbsoluteFill style={{ background: `rgba(0,0,0,${dark})` }} />
    </>
  );
};
export const Wake = Interactive.create({ Component: WakeInner, layout: "absolute-fill" });

/* 2. Hook: 1348, a peasant who remembers everything ------------------ */

const YearDial: React.FC = () => {
  const s = useLocalSec();
  const year = Math.round(interpolate(s, [0.2, 2.6], [2026, 1348], { ...clamp, easing: Easing.bezier(0.6, 0, 0.2, 1) }));
  return (
    <Headline size={230} color={colors.yellow}>
      {year}
    </Headline>
  );
};

const HookInner: React.FC = () => {
  const t = local("hook");
  return (
    <>
      <EraBackground era="past" />
      <Phase from={0} to={t(24.0)}>
        <At x={960} y={90} center>
          <YearDial />
        </At>
        <At x={960} y={360} center>
          <PopIn at={t(17.15)}>
            <Kicker>A small village in England</Kicker>
          </PopIn>
        </At>
        <At x={230} y={450}>
          <PopIn at={t(17.15)} from="up">
            <Hut size={460} />
          </PopIn>
        </At>
        <At x={760} y={500}>
          <PopIn at={t(19.41)}>
            <Card accent={colors.amber} style={{ fontSize: 80, fontWeight: 700, padding: "24px 56px" }}>
              PEASANT
            </Card>
          </PopIn>
        </At>
        <At x={1340} y={430}>
          <PopIn at={t(21.23)}>
            <div style={{ position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  inset: -40,
                  borderRadius: "50%",
                  background: `radial-gradient(circle, ${colors.cyan}66, transparent 70%)`,
                }}
              />
              <Blob mood="smug" size={360} />
            </div>
          </PopIn>
        </At>
        <At x={1180} y={800}>
          <PopIn at={t(21.23)}>
            <Label color={colors.cyan} size={48}>
              ...but you remember everything
            </Label>
          </PopIn>
        </At>
      </Phase>
      <Phase from={t(24.0)}>
        <At x={960} y={110} center>
          <PopIn at={t(24.1)}>
            <Kicker>The question</Kicker>
          </PopIn>
        </At>
        <div style={{ position: "absolute", top: 250, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 50 }}>
          {[
            [28.02, "Could you survive?", colors.green],
            [30.26, "Change history?", colors.cyan],
            [32.54, "Or be in danger?", colors.red],
          ].map(([at, text, c]) => (
            <PopIn key={text as string} at={t(at as number)} from="up">
              <Card accent={c as string} style={{ width: 480, height: 260, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontSize: 64, fontWeight: 700 }}>
                {text}
              </Card>
            </PopIn>
          ))}
        </div>
        <At x={960} y={640} center>
          <PopIn at={t(34.81)}>
            <Headline size={120} color={colors.yellow}>
              Let&apos;s find out.
            </Headline>
          </PopIn>
        </At>
      </Phase>
    </>
  );
};
export const Hook = Interactive.create({ Component: HookInner, layout: "absolute-fill" });

/* 3. Problem 1: Middle English ---------------------------------------- */

const LanguageInner: React.FC = () => {
  const t = local("language");
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={70} center>
        <PopIn at={0.1}>
          <Kicker>Problem #1: people</Kicker>
        </PopIn>
      </At>
      <At x={100} y={400}>
        <PopIn at={t(38.67)} from="left">
          <Villager size={300} hood="#8c3b3b" />
        </PopIn>
      </At>
      <At x={60} y={160}>
        <PopIn at={t(39.6)}>
          <SpeechBubble width={640}>&ldquo;Wher hastow ben, felawe?&rdquo;</SpeechBubble>
        </PopIn>
      </At>
      <At x={1440} y={330}>
        <Blob mood="worried" size={300} />
      </At>
      <At x={1520} y={200}>
        <PopIn at={t(40.8)}>
          <Label color={colors.white} size={90}>
            ???
          </Label>
        </PopIn>
      </At>
      <At x={960} y={440} center>
        <PopIn at={t(44.24)}>
          <Card accent={colors.yellow} style={{ fontSize: 60, fontWeight: 700, textAlign: "center" }}>
            MIDDLE ENGLISH
            <div style={{ fontSize: 36, fontWeight: 500, marginTop: 8 }}>(&ldquo;Where have you been, friend?&rdquo;)</div>
          </Card>
        </PopIn>
      </At>
      <At x={960} y={720} center>
        <PopIn at={t(52.63)}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <Stamp at={t(52.9)} kind="x" size={90} />
            <Label color={colors.white} size={58}>
              Most people can&apos;t read or write
            </Label>
          </div>
        </PopIn>
      </At>
    </>
  );
};
export const Language = Interactive.create({ Component: LanguageInner, layout: "absolute-fill" });

/* 4. Problem 2: you're a serf ------------------------------------------ */

const SerfInner: React.FC = () => {
  const t = local("serf");
  return (
    <>
      <EraBackground era="past" />
      <Phase from={0} to={t(69.0)}>
        <At x={960} y={60} center>
          <PopIn at={0.1}>
            <Kicker>Problem #2: the job</Kicker>
          </PopIn>
        </At>
        <div style={{ position: "absolute", top: 170, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 30 }}>
          <PopIn at={t(57.43)}>
            <div style={{ textAlign: "center" }}>
              <Blob mood="worried" size={240} />
              <Label>YOU (serf)</Label>
            </div>
          </PopIn>
          <PopIn at={t(59.44)}>
            <Arrow />
          </PopIn>
          <PopIn at={t(59.44)}>
            <div style={{ textAlign: "center" }}>
              <div style={{ display: "flex", gap: 6 }}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Wheat key={i} height={200} />
                ))}
              </div>
              <Label>THE LAND</Label>
            </div>
          </PopIn>
          <PopIn at={t(61.72)}>
            <Arrow />
          </PopIn>
          <PopIn at={t(61.72)}>
            <div style={{ textAlign: "center" }}>
              <Castle size={240} />
              <Label>THE LORD</Label>
            </div>
          </PopIn>
        </div>
        <div style={{ position: "absolute", top: 600, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 40 }}>
          {[
            [62.9, "Work his fields"],
            [65.18, "Pay him for everything"],
            [67.91, "You can't leave"],
          ].map(([at, text]) => (
            <PopIn key={text as string} at={t(at as number)} from="up">
              <Card accent={colors.red} style={{ fontSize: 46, fontWeight: 700, padding: "26px 36px" }}>
                {text}
              </Card>
            </PopIn>
          ))}
        </div>
      </Phase>
      <Phase from={t(69.0)}>
        <At x={960} y={200} center>
          <PopIn at={t(69.2)}>
            <Kicker>The plan</Kicker>
          </PopIn>
        </At>
        <At x={960} y={300} center>
          <PopIn at={t(70.0)}>
            <Headline size={110}>Use the future</Headline>
          </PopIn>
        </At>
        <At x={960} y={440} center>
          <PopIn at={t(72.88)}>
            <Headline size={110} color={colors.yellow}>
              to get out of here.
            </Headline>
          </PopIn>
        </At>
        <At x={810} y={600}>
          <PopIn at={t(70.0)}>
            <Blob mood="smug" size={280} />
          </PopIn>
        </At>
      </Phase>
    </>
  );
};
export const Serf = Interactive.create({ Component: SerfInner, layout: "absolute-fill" });

/* 5. Modern farming won't help ---------------------------------------- */

const Sack: React.FC = () => (
  <div
    style={{
      width: 230,
      height: 270,
      background: "#d8c49a",
      borderRadius: "40px 40px 30px 30px",
      border: "6px solid #8a7a55",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily,
      fontWeight: 700,
      fontSize: 34,
      color: colors.ink,
      textAlign: "center",
    }}
  >
    FERTI-
    <br />
    LIZER
  </div>
);

const FarmingInner: React.FC = () => {
  const t = local("farming");
  return (
    <>
      <EraBackground era="past" />
      <Phase from={0} to={t(87.3)}>
        <At x={960} y={70} center>
          <PopIn at={0.1}>
            <Kicker>The obvious move: modern farming</Kicker>
          </PopIn>
        </At>
        <div style={{ position: "absolute", top: 260, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 120 }}>
          <PopIn at={t(78.85)}>
            <div style={{ position: "relative" }}>
              <Tractor size={380} />
              <div style={{ position: "absolute", left: 90, top: 20 }}>
                <Stamp at={t(85.21)} kind="x" size={220} />
              </div>
            </div>
          </PopIn>
          <PopIn at={t(79.67)}>
            <div style={{ position: "relative" }}>
              <Sack />
              <div style={{ position: "absolute", left: 10, top: 20 }}>
                <Stamp at={t(86.35)} kind="x" size={220} />
              </div>
            </div>
          </PopIn>
          <PopIn at={t(80.67)}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
              <Wheat height={240} />
              <Potato size={170} />
              <Wheat height={240} />
            </div>
          </PopIn>
        </div>
        <div style={{ position: "absolute", top: 680, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 60 }}>
          <PopIn at={t(85.21)}>
            <Label color={colors.red}>No engines</Label>
          </PopIn>
          <PopIn at={t(86.35)}>
            <Label color={colors.red}>No factories</Label>
          </PopIn>
        </div>
      </Phase>
      <Phase from={t(87.3)}>
        <At x={160} y={330}>
          <PopIn at={t(87.49)}>
            <div style={{ textAlign: "center" }}>
              <Blob mood="worried" size={260} />
              <Label>England</Label>
            </div>
          </PopIn>
        </At>
        <At x={560} y={430}>
          <PopIn at={t(89.0)}>
            <Waves width={800} />
          </PopIn>
        </At>
        <At x={1460} y={330}>
          <PopIn at={t(87.49)}>
            <div style={{ textAlign: "center" }}>
              <Potato size={300} />
              <Label>The Americas</Label>
            </div>
          </PopIn>
        </At>
        <At x={960} y={110} center>
          <PopIn at={t(87.49)}>
            <Headline size={96}>The potato isn&apos;t here yet</Headline>
          </PopIn>
        </At>
        <At x={960} y={680} center>
          <PopIn at={t(93.06)}>
            <Label color={colors.cyan}>...across an ocean nobody here knows about</Label>
          </PopIn>
        </At>
      </Phase>
    </>
  );
};
export const Farming = Interactive.create({ Component: FarmingInner, layout: "absolute-fill" });

/* 6. One real trick: clover -------------------------------------------- */

const CloverInner: React.FC = () => {
  const t = local("clover");
  const s = useLocalSec();
  const grow = interpolate(s, [t(103.08), t(105.5)], [0.55, 1], { ...clamp, easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={70} center>
        <PopIn at={0.1}>
          <Kicker color={colors.green}>One trick that works</Kicker>
        </PopIn>
      </At>
      <At x={260} y={220}>
        <PopIn at={t(98.98)}>
          <div style={{ textAlign: "center" }}>
            <Clover size={380} />
            <Label color={colors.green} size={80}>
              CLOVER
            </Label>
          </div>
        </PopIn>
      </At>
      <At x={760} y={420}>
        <PopIn at={t(103.08)}>
          <Arrow width={200} color={colors.green} />
        </PopIn>
      </At>
      <At x={1080} y={180}>
        <PopIn at={t(103.08)}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 14, scale: String(grow), transformOrigin: "bottom center", height: 460 }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <Wheat key={i} height={400} />
            ))}
          </div>
          <div style={{ width: 600, height: 40, background: "#4a2f1a", borderRadius: 20, marginTop: -10 }} />
          <Label color={colors.white} size={46}>
            richer soil, bigger crops
          </Label>
        </PopIn>
      </At>
      <div style={{ position: "absolute", top: 790, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 50 }}>
        <PopIn at={t(106.86)}>
          <Label color={colors.amber} size={50}>
            Nobody does it yet.
          </Label>
        </PopIn>
        <PopIn at={t(108.72)}>
          <Label color={colors.white} size={50}>
            Small. Slow.
          </Label>
        </PopIn>
        <PopIn at={t(110.8)}>
          <Label color={colors.green} size={50}>
            But real.
          </Label>
        </PopIn>
      </div>
    </>
  );
};
export const CloverScene = Interactive.create({ Component: CloverInner, layout: "absolute-fill" });

/* 7. A sickness arrives: the Black Death ------------------------------- */

const PlagueInner: React.FC = () => {
  const t = local("plague");
  const s = useLocalSec();
  const shipX = interpolate(s, [t(115.37), t(117.5)], [1900, 1180], { ...clamp, easing: Easing.out(Easing.cubic) });
  const darken = interpolate(s, [t(123.4), t(124.2)], [0, 1], clamp);
  return (
    <>
      <EraBackground era="past" />
      <PlagueBackground strength={darken} />
      <Phase from={0} to={t(123.5)}>
        <At x={960} y={70} center>
          <PopIn at={0.1}>
            <Kicker>A rumour...</Kicker>
          </PopIn>
        </At>
        <div style={{ position: "absolute", left: shipX, top: 330 }}>
          <Ship size={420} flag="#3f4a2a" />
        </div>
        <div style={{ position: "absolute", left: 0, width: 1920, top: 660, height: 60, background: "#1f5f8b" }} />
        <At x={1180} y={760}>
          <PopIn at={t(116.0)}>
            <Label color={colors.white} size={44}>
              A port in the south of England
            </Label>
          </PopIn>
        </At>
        <div style={{ position: "absolute", top: 220, left: 140, display: "flex", flexDirection: "column", gap: 30 }}>
          <CheckRow at={t(116.81)} kind="x" text="Fevers" />
          <CheckRow at={t(118.0)} kind="x" text="Painful swellings" />
          <CheckRow at={t(119.25)} kind="x" text="Dead within days" />
        </div>
        <At x={360} y={600}>
          <PopIn at={t(122.15)}>
            <Blob mood="shocked" size={240} />
          </PopIn>
        </At>
      </Phase>
      <Phase from={t(123.5)}>
        <At x={960} y={300} center>
          <PopIn at={t(123.73)}>
            <Headline size={210} color={colors.red}>
              THE BLACK DEATH
            </Headline>
          </PopIn>
        </At>
        {[
          [300, 640, 160],
          [1500, 600, 200],
          [860, 690, 130],
        ].map(([x, y, sz], i) => (
          <At key={x} x={x} y={y}>
            <PopIn at={t(124.2) + i * 0.2}>
              <Germ size={sz} hue="#9acd32" />
            </PopIn>
          </At>
        ))}
      </Phase>
    </>
  );
};
export const Plague = Interactive.create({ Component: PlagueInner, layout: "absolute-fill" });

/* 8. The death toll ---------------------------------------------------- */

const TollInner: React.FC = () => {
  const t = local("toll");
  const s = useLocalSec();
  const cols = 10;
  const total = 30;
  const third = interpolate(s, [t(130.3), t(131.0)], [0, 10], clamp);
  const half = interpolate(s, [t(131.36), t(132.4)], [0, 5], clamp);
  const lost = third + half;
  return (
    <>
      <PlagueBackground />
      <At x={960} y={60} center>
        <PopIn at={0.1}>
          <Kicker color={colors.red}>Over the next few years</Kicker>
        </PopIn>
      </At>
      <div
        style={{
          position: "absolute",
          top: 160,
          left: 0,
          right: 0,
          display: "grid",
          gridTemplateColumns: `repeat(${cols}, 100px)`,
          justifyContent: "center",
          gap: "16px 30px",
        }}
      >
        {Array.from({ length: total }).map((_, i) => {
          const gone = i < lost;
          return (
            <PopIn key={i} at={0.2 + i * 0.03}>
              <Person size={80} color={gone ? "#4a4a44" : colors.cream} style={{ opacity: gone ? 0.5 : 1 }} />
            </PopIn>
          );
        })}
      </div>
      <At x={960} y={560} center>
        <PopIn at={t(130.48)}>
          <Headline size={96} color={colors.white}>
            1 in 3 <span style={{ color: colors.red }}>to</span> 1 in 2
          </Headline>
        </PopIn>
      </At>
      <At x={960} y={690} center>
        <PopIn at={t(131.36)}>
          <Label color={colors.cream} size={52}>
            of all the people in Europe
          </Label>
        </PopIn>
      </At>
      <At x={960} y={780} center>
        <PopIn at={t(134.1)}>
          <Label color={colors.red} size={52}>
            ...and it&apos;s coming to your village
          </Label>
        </PopIn>
      </At>
    </>
  );
};
export const Toll = Interactive.create({ Component: TollInner, layout: "absolute-fill" });

/* 9. Germs: what you know that nobody else does ----------------------- */

const GermsInner: React.FC = () => {
  const t = local("germs");
  return (
    <>
      <EraBackground era="past" />
      <Phase from={0} to={t(151.4)}>
        <At x={960} y={70} center>
          <PopIn at={0.1}>
            <Kicker color={colors.cyan}>Your real advantage</Kicker>
          </PopIn>
        </At>
        <At x={960} y={170} center>
          <PopIn at={t(139.72)}>
            <Headline size={78}>Something nobody alive in 1348 knows:</Headline>
          </PopIn>
        </At>
        <At x={560} y={340}>
          <PopIn at={t(144.75)}>
            <Germ size={360} />
          </PopIn>
        </At>
        <At x={1000} y={400}>
          <PopIn at={t(144.75)}>
            <Headline size={130} color={colors.green} style={{ textAlign: "left" }}>
              GERMS
            </Headline>
          </PopIn>
        </At>
        <At x={1000} y={560}>
          <PopIn at={t(146.27)}>
            <Label color={colors.white} size={50}>
              tiny living things, too small to see
            </Label>
          </PopIn>
        </At>
      </Phase>
      <Phase from={t(151.4)} to={t(156.2)}>
        <At x={960} y={110} center>
          <Kicker>What the doctors think</Kicker>
        </At>
        <div style={{ position: "absolute", top: 260, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 50 }}>
          {[
            [151.63, "Bad air"],
            [152.83, "The stars"],
            [154.83, "Punishment from God"],
          ].map(([at, text]) => (
            <PopIn key={text as string} at={t(at as number)} from="up">
              <Card accent={colors.amber} style={{ width: 460, height: 240, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontSize: 60, fontWeight: 700 }}>
                {text}
              </Card>
            </PopIn>
          ))}
        </div>
      </Phase>
      <Phase from={t(156.2)}>
        <At x={960} y={70} center>
          <Kicker color={colors.cyan}>How it really spreads</Kicker>
        </At>
        <div style={{ position: "absolute", top: 250, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 40 }}>
          <PopIn at={t(158.12)}>
            <div style={{ textAlign: "center" }}>
              <Flea size={170} />
              <Label>fleas</Label>
            </div>
          </PopIn>
          <PopIn at={t(158.6)}>
            <Arrow />
          </PopIn>
          <PopIn at={t(159.18)}>
            <div style={{ textAlign: "center" }}>
              <Rat size={340} />
              <Label>rats</Label>
            </div>
          </PopIn>
          <PopIn at={t(160.62)}>
            <Arrow />
          </PopIn>
          <PopIn at={t(160.62)}>
            <div style={{ textAlign: "center", display: "flex", alignItems: "center", gap: 10 }}>
              <Person size={120} />
              <Germ size={90} hue="#9acd32" />
              <Person size={120} />
            </div>
            <Label>person to person</Label>
          </PopIn>
        </div>
        <At x={960} y={700} center>
          <PopIn at={t(163.64)}>
            <Label color={colors.red} size={56}>
              ...through coughs
            </Label>
          </PopIn>
        </At>
      </Phase>
    </>
  );
};
export const Germs = Interactive.create({ Component: GermsInner, layout: "absolute-fill" });

/* 10. No medicine ----------------------------------------------------- */

const NoMedicineInner: React.FC = () => {
  const t = local("noMedicine");
  const s = useLocalSec();
  const bar = interpolate(s, [t(168.21), t(170.8)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={80} center>
        <PopIn at={t(166.45)}>
          <Headline size={100}>You can&apos;t make medicine</Headline>
        </PopIn>
      </At>
      <div style={{ position: "absolute", top: 380, left: 220, width: 1480 }}>
        <PopIn at={t(168.21)}>
          <div style={{ position: "relative", height: 260 }}>
            <div style={{ position: "absolute", top: 110, left: 0, width: 1480 * bar, height: 16, borderRadius: 8, background: colors.yellow }} />
            <div style={{ position: "absolute", left: -60, top: 0 }}>
              <Label>1348</Label>
            </div>
            <div style={{ position: "absolute", left: 1380, top: 0, opacity: bar > 0.98 ? 1 : 0 }}>
              <Label color={colors.cyan}>1928</Label>
            </div>
            <div style={{ position: "absolute", left: 1270, top: 150, opacity: bar > 0.98 ? 1 : 0, textAlign: "center" }}>
              <Label color={colors.white} size={42}>
                first antibiotic
              </Label>
            </div>
            <div style={{ position: "absolute", left: 540, top: 150 }}>
              <Headline size={90} color={colors.yellow}>
                <CountUp from={0} to={580} startSec={t(168.4)} endSec={t(170.8)} /> years
              </Headline>
            </div>
          </div>
        </PopIn>
      </div>
      <At x={960} y={720} center>
        <PopIn at={t(173.09)}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <Stamp at={t(173.3)} kind="x" size={90} />
            <Label color={colors.white}>And you couldn&apos;t make it here anyway</Label>
          </div>
        </PopIn>
      </At>
    </>
  );
};
export const NoMedicine = Interactive.create({ Component: NoMedicineInner, layout: "absolute-fill" });

/* 11. Simple habits --------------------------------------------------- */

const HabitsInner: React.FC = () => {
  const t = local("habits");
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={60} center>
        <PopIn at={0.1}>
          <Kicker color={colors.green}>Something simpler</Kicker>
        </PopIn>
      </At>
      <div style={{ position: "absolute", top: 170, left: 170, display: "flex", flexDirection: "column", gap: 28 }}>
        <CheckRow at={t(178.36)} text="Keep rats out" />
        <CheckRow at={t(180.24)} text="Burn the old straw" />
        <CheckRow at={t(181.7)} text="Sleep up off the floor" />
        <CheckRow at={t(183.62)} text="Wash with soap" />
        <CheckRow at={t(185.3)} text="Boil your water" />
        <CheckRow at={t(188.36)} text="Stay away from the sick" />
      </div>
      <At x={1220} y={200}>
        <PopIn at={t(178.36)}>
          <div style={{ position: "relative" }}>
            <Rat size={300} />
            <div style={{ position: "absolute", left: 70, top: -30 }}>
              <Stamp at={t(178.6)} kind="x" size={190} />
            </div>
          </div>
        </PopIn>
      </At>
      <At x={1180} y={480}>
        <PopIn at={t(183.62)}>
          <Soap size={220} />
        </PopIn>
      </At>
      <At x={1460} y={430}>
        <PopIn at={t(185.3)}>
          <Pot size={240} />
        </PopIn>
      </At>
    </>
  );
};
export const Habits = Interactive.create({ Component: HabitsInner, layout: "absolute-fill" });

/* 12. Quarantine ------------------------------------------------------- */

const QuarantineInner: React.FC = () => {
  const t = local("quarantine");
  const s = useLocalSec();
  const bob = Math.sin(s * 2) * 8;
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={90} center>
        <PopIn at={t(193.38)}>
          <Headline size={170} color={colors.yellow}>
            QUARANTINE
          </Headline>
        </PopIn>
      </At>
      <At x={180} y={360}>
        <PopIn at={t(198.59)} from="left">
          <div style={{ translate: `0px ${bob}px` }}>
            <Ship size={420} />
          </div>
        </PopIn>
      </At>
      <div style={{ position: "absolute", left: 0, width: 1920, top: 700, height: 50, background: "#1f5f8b" }} />
      <At x={700} y={380}>
        <PopIn at={t(198.59)}>
          <Card accent={colors.cyan} style={{ fontSize: 56, fontWeight: 700, textAlign: "center" }}>
            Ragusa, 1377
            <div style={{ fontSize: 42, fontWeight: 500, marginTop: 6 }}>
              Ships wait <span style={{ color: colors.yellow, fontWeight: 700 }}>a month</span> before anyone lands
            </div>
          </Card>
        </PopIn>
      </At>
      <At x={1630} y={420}>
        <PopIn at={t(203.83)}>
          <Blob mood="smug" size={230} />
        </PopIn>
      </At>
      <At x={1380} y={780}>
        <PopIn at={t(203.83)}>
          <Label color={colors.cyan} size={48}>
            You&apos;d just be early
          </Label>
        </PopIn>
      </At>
    </>
  );
};
export const Quarantine = Interactive.create({ Component: QuarantineInner, layout: "absolute-fill" });

/* 13. Warning the village goes wrong ---------------------------------- */

const WarnInner: React.FC = () => {
  const t = local("warn");
  const s = useLocalSec();
  const look = s > t(230.72) ? 6 : 0;
  const danger = interpolate(s, [t(226.6), t(227.4)], [0, 1], clamp);
  return (
    <>
      <EraBackground era="past" />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 60%, transparent 40%, rgba(160,20,20,${0.45 * danger}) 100%)` }} />
      <At x={960} y={60} center>
        <PopIn at={t(207.43)}>
          <Kicker color={colors.red}>This is where it goes wrong</Kicker>
        </PopIn>
      </At>
      <At x={180} y={420}>
        <Blob mood={s < t(212.05) ? "happy" : "worried"} size={300} />
      </At>
      <At x={110} y={170}>
        <PopIn at={t(210.03)}>
          <SpeechBubble width={600}>&ldquo;Tiny invisible creatures!&rdquo;</SpeechBubble>
        </PopIn>
      </At>
      <div style={{ position: "absolute", left: 820, top: 380, display: "flex", gap: 10 }}>
        {["#7a5a3a", "#5a6a3a", "#8c3b3b", "#6a5a7a", "#7a5a3a"].map((hood, i) => (
          <PopIn key={i} at={t(212.05) + i * 0.12} from="up">
            <Villager size={200} hood={hood} look={-look} />
          </PopIn>
        ))}
      </div>
      <At x={1300} y={130}>
        <PopIn at={t(215.85)}>
          <div style={{ position: "relative" }}>
            <Microscope size={220} />
            <div style={{ position: "absolute", left: 20, top: 10 }}>
              <Stamp at={t(216.1)} kind="x" size={190} />
            </div>
          </div>
        </PopIn>
      </At>
      <At x={1580} y={180}>
        <PopIn at={t(217.35)}>
          <Label color={colors.white} size={42}>
            No proof.
            <br />
            Nobody has
            <br />
            seen a germ.
          </Label>
        </PopIn>
      </At>
      <At x={960} y={790} center>
        <PopIn at={t(226.84)}>
          <Label color={colors.red} size={58}>
            Strange ideas in a plague = REAL danger
          </Label>
        </PopIn>
      </At>
      <At x={1330} y={690} center>
        <PopIn at={t(232.04)}>
          <Label color={colors.amber} size={42}>
            Outsiders. Strangers. Anyone different.
          </Label>
        </PopIn>
      </At>
    </>
  );
};
export const Warn = Interactive.create({ Component: WarnInner, layout: "absolute-fill" });

/* 14. Stay quiet ------------------------------------------------------- */

const QuietInner: React.FC = () => {
  const t = local("quiet");
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={70} center>
        <PopIn at={0.1}>
          <Kicker>The smart move is quiet</Kicker>
        </PopIn>
      </At>
      <At x={1280} y={230}>
        <PopIn at={0.3}>
          <Blob mood="shush" size={400} />
        </PopIn>
      </At>
      <div style={{ position: "absolute", top: 190, left: 170, display: "flex", flexDirection: "column", gap: 30 }}>
        <CheckRow at={t(240.54)} kind="x" text="Don't preach" />
        <CheckRow at={t(241.71)} kind="x" text="Don't claim to see the future" />
        <CheckRow at={t(244.19)} text="Keep your own home clean" />
        <CheckRow at={t(245.73)} text="Keep your family away from the sick" />
      </div>
      <At x={960} y={700} center>
        <PopIn at={t(249.03)}>
          <SpeechBubble width={900} tail="right">
            &ldquo;It&apos;s just an old custom from my grandmother.&rdquo;
          </SpeechBubble>
        </PopIn>
      </At>
    </>
  );
};
export const Quiet = Interactive.create({ Component: QuietInner, layout: "absolute-fill" });

/* 15. After the plague: workers are worth something ------------------- */

const UpArrow: React.FC<{ readonly color: string; readonly down?: boolean }> = ({ color, down }) => (
  <svg width={90} height={110} viewBox="0 0 90 110" style={{ rotate: down ? "180deg" : undefined }}>
    <path d="M45 100 L45 20" stroke={color} strokeWidth={14} strokeLinecap="round" />
    <path d="M12 46 L45 12 L78 46" stroke={color} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const AfterInner: React.FC = () => {
  const t = local("after");
  return (
    <>
      <EraBackground era="past" />
      <Phase from={0} to={t(268.5)}>
        <At x={960} y={70} center>
          <PopIn at={0.2}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <Stamp at={0.4} kind="check" size={70} />
              <Kicker color={colors.green}>You survive</Kicker>
            </div>
          </PopIn>
        </At>
        <At x={960} y={170} center>
          <PopIn at={t(253.59)}>
            <Headline size={80}>Now the part nobody expects</Headline>
          </PopIn>
        </At>
        <div style={{ position: "absolute", top: 330, left: 160, display: "grid", gridTemplateColumns: "repeat(6, 90px)", gap: "10px 20px" }}>
          {Array.from({ length: 18 }).map((_, i) => {
            const alive = i % 3 === 0 || i === 4;
            return (
              <PopIn key={i} at={t(262.78) + i * 0.03}>
                <Person size={70} color={alive ? colors.cream : "#4a3a2a"} style={{ opacity: alive ? 1 : 0.35 }} />
              </PopIn>
            );
          })}
        </div>
        <At x={160} y={720}>
          <PopIn at={t(262.78)}>
            <Label color={colors.white} size={46}>
              Not enough workers
            </Label>
          </PopIn>
        </At>
        <At x={1080} y={360}>
          <PopIn at={t(266.06)}>
            <div style={{ textAlign: "center" }}>
              <Blob mood="happy" size={300} />
              <Label color={colors.yellow} size={60}>
                Suddenly, you&apos;re worth something
              </Label>
            </div>
          </PopIn>
        </At>
      </Phase>
      <Phase from={t(268.5)}>
        <At x={960} y={60} center>
          <PopIn at={t(268.7)}>
            <Kicker>Lords compete for workers</Kicker>
          </PopIn>
        </At>
        <div style={{ position: "absolute", top: 170, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 60 }}>
          <PopIn at={t(271.1)} from="up">
            <Card accent={colors.green} style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 58, fontWeight: 700 }}>
              <UpArrow color={colors.green} /> Wages
            </Card>
          </PopIn>
          <PopIn at={t(273.12)} from="up">
            <Card accent={colors.green} style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 58, fontWeight: 700 }}>
              <UpArrow color={colors.green} down /> Rent for land
            </Card>
          </PopIn>
        </div>
        <At x={960} y={460} center>
          <PopIn at={t(276.24)}>
            <div style={{ position: "relative" }}>
              <Scroll title="Law of 1351" line="Keep wages down!" />
              <div style={{ position: "absolute", right: -150, top: 10 }}>
                <Stamp at={t(280.58)} kind="x" size={200} />
              </div>
            </div>
          </PopIn>
        </At>
        <At x={960} y={760} center>
          <PopIn at={t(280.58)}>
            <Label color={colors.white} size={50}>
              It doesn&apos;t really work.
            </Label>
          </PopIn>
        </At>
      </Phase>
    </>
  );
};
export const After = Interactive.create({ Component: AfterInner, layout: "absolute-fill" });

/* 16. The Peasants' Revolt ------------------------------------------- */

const RevoltInner: React.FC = () => {
  const t = local("revolt");
  const s = useLocalSec();
  const march = interpolate(s, [t(288.6), t(292.0)], [-300, 260], { ...clamp, easing: Easing.out(Easing.quad) });
  const breakT = interpolate(s, [t(292.49), t(293.3)], [0, 1], clamp);
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={60} center>
        <PopIn at={t(284.04)}>
          <Headline size={170} color={colors.yellow}>
            1381
          </Headline>
        </PopIn>
      </At>
      <At x={960} y={250} center>
        <PopIn at={t(285.2)}>
          <Kicker color={colors.white}>The Peasants&apos; Revolt</Kicker>
        </PopIn>
      </At>
      <div style={{ position: "absolute", left: march, top: 380, display: "flex", alignItems: "flex-end", gap: 0 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-end", marginLeft: -30 }}>
            <Villager size={150} hood={["#7a5a3a", "#5a6a3a", "#8c3b3b"][i % 3]} look={4} />
            {i % 2 === 0 && <Pitchfork height={260} />}
          </div>
        ))}
      </div>
      <At x={1440} y={360}>
        <PopIn at={t(288.75)}>
          <div style={{ textAlign: "center" }}>
            <Castle size={260} />
            <Label>LONDON</Label>
          </div>
        </PopIn>
      </At>
      <At x={1350} y={690}>
        <PopIn at={t(290.14)}>
          <Label color={colors.red} size={46}>
            The revolt fails...
          </Label>
        </PopIn>
      </At>
      <At x={960} y={790} center>
        <PopIn at={t(292.49)}>
          <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
            <Label color={colors.white} size={58}>
              ...but serfdom starts to
            </Label>
            <div style={{ display: "flex" }}>
              <Label color={colors.yellow} size={58}>
                <span style={{ display: "inline-block", rotate: `${-12 * breakT}deg`, translate: `${-10 * breakT}px ${14 * breakT}px` }}>fall</span>
                <span style={{ display: "inline-block", rotate: `${14 * breakT}deg`, translate: `${10 * breakT}px ${22 * breakT}px` }}>&nbsp;apart</span>
              </Label>
            </div>
          </div>
        </PopIn>
      </At>
    </>
  );
};
export const Revolt = Interactive.create({ Component: RevoltInner, layout: "absolute-fill" });

/* 17. Verdict ----------------------------------------------------------- */

const VerdictInner: React.FC = () => {
  const t = local("verdict");
  return (
    <>
      <EraBackground era="past" />
      <Phase from={0} to={t(307.4)}>
        <At x={960} y={70} center>
          <PopIn at={0.1}>
            <Headline size={80}>Could you survive 1348?</Headline>
          </PopIn>
        </At>
        <At x={960} y={180} center>
          <PopIn at={t(299.75)}>
            <Headline size={110} color={colors.yellow}>
              Maybe.
            </Headline>
          </PopIn>
        </At>
        <At x={960} y={330} center>
          <PopIn at={t(301.51)}>
            <Label color={colors.white} size={48}>
              But not as a genius inventor
            </Label>
          </PopIn>
        </At>
        <div style={{ position: "absolute", top: 430, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 120 }}>
          {[
            [303.59, <Tractor key="t" size={280} />, "Tractor"],
            [304.53, <Syringe key="s" size={240} />, "Vaccine"],
            [305.69, <PrintingPress key="p" size={240} />, "Printing press"],
          ].map(([at, el, name]) => (
            <PopIn key={name as string} at={t(at as number)}>
              <div style={{ position: "relative", textAlign: "center", height: 330, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center" }}>
                {el as React.ReactNode}
                <Label color={colors.white} size={42}>
                  {name as string}
                </Label>
                <div style={{ position: "absolute", top: 20 }}>
                  <Stamp at={t(at as number) + 0.25} kind="x" size={220} />
                </div>
              </div>
            </PopIn>
          ))}
        </div>
      </Phase>
      <Phase from={t(307.4)} to={t(322.4)}>
        <At x={960} y={80} center>
          <PopIn at={t(307.63)}>
            <Kicker color={colors.cyan}>Your real superpower</Kicker>
          </PopIn>
        </At>
        <div style={{ position: "absolute", top: 220, left: 200, display: "flex", flexDirection: "column", gap: 40 }}>
          <CheckRow at={t(311.45)} text="Which simple habits keep you alive" />
          <CheckRow at={t(314.97)} text="When to keep your mouth shut" />
          <CheckRow at={t(317.5)} text="That if you survive..." />
        </div>
        <At x={960} y={700} center>
          <PopIn at={t(321.17)}>
            <Headline size={84} color={colors.green}>
              ...life is about to get better.
            </Headline>
          </PopIn>
        </At>
      </Phase>
      <Phase from={t(322.4)}>
        <At x={960} y={110} center>
          <PopIn at={t(322.68)}>
            <Label color={colors.white} size={60}>
              The most valuable thing you&apos;d bring back isn&apos;t a machine.
            </Label>
          </PopIn>
        </At>
        <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 80 }}>
          <PopIn at={t(326.92)}>
            <div style={{ textAlign: "center" }}>
              <Soap size={300} />
              <Headline size={120} color={colors.cyan}>
                SOAP
              </Headline>
            </div>
          </PopIn>
          <PopIn at={t(327.6)}>
            <Headline size={120}>+</Headline>
          </PopIn>
          <PopIn at={t(328.1)}>
            <div style={{ textAlign: "center" }}>
              <Blob mood="smug" size={260} />
              <Headline size={120} color={colors.yellow}>
                PATIENCE
              </Headline>
            </div>
          </PopIn>
        </div>
      </Phase>
    </>
  );
};
export const Verdict = Interactive.create({ Component: VerdictInner, layout: "absolute-fill" });

/* 18. Comments & subscribe ------------------------------------------- */

const CtaInner: React.FC = () => {
  const t = local("cta");
  const s = useLocalSec();
  const press = interpolate(s, [t(338.6), t(338.8), t(339.0)], [1, 0.9, 1], clamp);
  const subscribed = s > t(338.8);
  return (
    <>
      <EraBackground era="past" />
      <At x={960} y={110} center>
        <PopIn at={0.3}>
          <Headline size={88}>
            You wake up in <span style={{ color: colors.yellow }}>1348</span> tomorrow.
          </Headline>
        </PopIn>
      </At>
      <At x={960} y={240} center>
        <PopIn at={1.6}>
          <Headline size={88}>What&apos;s the first thing you do?</Headline>
        </PopIn>
      </At>
      <At x={960} y={420} center>
        <PopIn at={t(336.49)}>
          <div
            style={{
              width: 1000,
              background: "rgba(255,255,255,0.1)",
              border: `4px solid ${colors.white}`,
              borderRadius: 24,
              padding: "26px 34px",
              fontFamily,
              fontSize: 48,
              color: "rgba(255,255,255,0.75)",
            }}
          >
            Add a comment...
          </div>
        </PopIn>
      </At>
      <At x={960} y={620} center>
        <PopIn at={t(337.98)}>
          <div
            style={{
              scale: String(press),
              background: subscribed ? "#555" : colors.red,
              color: colors.white,
              fontFamily,
              fontWeight: 700,
              fontSize: 64,
              borderRadius: 60,
              padding: "22px 70px",
            }}
          >
            {subscribed ? "SUBSCRIBED" : "SUBSCRIBE"}
          </div>
        </PopIn>
      </At>
      <At x={960} y={780} center>
        <PopIn at={t(341.56)}>
          <Label color={colors.cyan} size={46}>
            Next: even further back...
          </Label>
        </PopIn>
      </At>
    </>
  );
};
export const Cta = Interactive.create({ Component: CtaInner, layout: "absolute-fill" });
