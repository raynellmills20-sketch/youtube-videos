import React from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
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
  useEnter,
} from "./ui";

// All times below are seconds from the start of each scene,
// measured from the whisperX word timings of the voiceover (take A).

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ------------------------------------------------------------------ */
/* Props used by the 1995 room                                         */
/* ------------------------------------------------------------------ */

export const BeigePC: React.FC = () => (
  <svg width={420} height={380} viewBox="0 0 210 190">
    <rect x="20" y="10" width="170" height="130" rx="12" fill="#d9cba6" stroke="#8a7a55" strokeWidth={4} />
    <rect x="38" y="26" width="134" height="94" rx="6" fill="#1c3a2a" />
    <text x="48" y="54" fontFamily="monospace" fontSize="13" fill="#7dff9a">C:\&gt; _</text>
    <rect x="70" y="140" width="70" height="18" fill="#c8b98f" />
    <rect x="10" y="160" width="190" height="24" rx="6" fill="#e3d6b3" stroke="#8a7a55" strokeWidth={3} />
  </svg>
);

const CordPhone: React.FC = () => (
  <svg width={200} height={300} viewBox="0 0 100 150">
    <rect x="22" y="6" width="56" height="88" rx="10" fill="#e8dcc0" stroke="#8a7a55" strokeWidth={3} />
    <rect x="30" y="2" width="14" height="40" rx="6" fill="#d4c6a1" />
    {[0, 1, 2].map((r) =>
      [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={34 + c * 12} y={48 + r * 12} width="8" height="8" rx="2" fill="#8a7a55" />),
    )}
    <path d="M37 42 C 20 60, 55 70, 30 86 S 55 110, 32 128 S 55 140, 40 148" stroke="#d4c6a1" strokeWidth={4} fill="none" />
  </svg>
);

const Calendar: React.FC<{ readonly month: string; readonly year: string }> = ({ month, year }) => (
  <div
    style={{
      width: 300,
      borderRadius: 20,
      overflow: "hidden",
      background: colors.cream,
      fontFamily,
      boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
      textAlign: "center",
    }}
  >
    <div style={{ background: colors.red, color: colors.white, fontSize: 52, fontWeight: 700, padding: 10 }}>{month}</div>
    <div style={{ color: colors.ink, fontSize: 120, fontWeight: 700, padding: "6px 0 14px" }}>{year}</div>
  </div>
);

/* ------------------------------------------------------------------ */
/* 1. Wake up in 1995                                                  */
/* ------------------------------------------------------------------ */

const WakeUpInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const eyes = interpolate(frame, [0.2 * fps, 1.2 * fps], [0, 1], clamp);
  return (
    <>
      <EraBackground era="past" />
      <AbsoluteFill style={{ opacity: 1 - eyes * 0.0, background: `rgba(0,0,0,${1 - eyes})` }} />
      <div style={{ position: "absolute", left: 140, bottom: 170 }}>
        <PopIn at={4.3}>
          <BeigePC />
        </PopIn>
      </div>
      <div style={{ position: "absolute", left: 640, top: 170 }}>
        <PopIn at={7.3}>
          <CordPhone />
        </PopIn>
      </div>
      <div style={{ position: "absolute", right: 170, top: 150 }}>
        <PopIn at={10.1}>
          <Calendar month="AUGUST" year="1995" />
        </PopIn>
      </div>
      <div style={{ position: "absolute", right: 260, bottom: 150 }}>
        <Blob mood={frame < 10.1 * fps ? "worried" : "shocked"} size={340} />
      </div>
    </>
  );
};
export const WakeUp = Interactive.create({ Component: WakeUpInner, layout: "absolute-fill" });

/* ------------------------------------------------------------------ */
/* 2. Hook: back 30 years, remembering everything                      */
/* ------------------------------------------------------------------ */

const RewindDial: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const year = Math.round(interpolate(frame, [0.2 * fps, 3 * fps], [2026, 1995], { ...clamp, easing: Easing.bezier(0.6, 0, 0.2, 1) }));
  return (
    <Headline size={220} color={colors.yellow}>
      {year}
    </Headline>
  );
};

const MemoryIcon: React.FC<{ readonly label: string; readonly color: string }> = ({ label, color }) => (
  <div
    style={{
      width: 300,
      height: 170,
      borderRadius: 34,
      border: `6px solid ${color}`,
      boxShadow: `0 0 40px ${color}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily,
      fontWeight: 700,
      fontSize: 60,
      color: colors.white,
      background: "rgba(0,0,0,0.35)",
    }}
  >
    {label}
  </div>
);

const HookInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const showQuestion = frame >= 11.3 * fps;
  return (
    <>
      <EraBackground era="split" />
      {!showQuestion ? (
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 110 }}>
          <Kicker>Rewinding…</Kicker>
          <RewindDial />
          <div style={{ display: "flex", gap: 60, marginTop: 40 }}>
            <PopIn at={5.6}>
              <MemoryIcon label="Every app" color={colors.cyan} />
            </PopIn>
            <PopIn at={6.6}>
              <MemoryIcon label="Every gadget" color={colors.magenta} />
            </PopIn>
            <PopIn at={7.9}>
              <MemoryIcon label="Every company" color={colors.yellow} />
            </PopIn>
          </div>
        </AbsoluteFill>
      ) : (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 40 }}>
          <PopIn at={11.4}>
            <Kicker>The question</Kicker>
          </PopIn>
          <PopIn at={11.6}>
            <Headline size={104} style={{ width: 1500 }}>
              Back to 1995, knowing every invention of the next 30 years…
            </Headline>
          </PopIn>
          <div style={{ display: "flex", gap: 50 }}>
            <PopIn at={18.9}>
              <Card accent={colors.green} style={{ fontSize: 68, fontWeight: 700 }}>Get rich?</Card>
            </PopIn>
            <PopIn at={21}>
              <Card accent={colors.cyan} style={{ fontSize: 68, fontWeight: 700 }}>Famous inventor?</Card>
            </PopIn>
          </div>
        </AbsoluteFill>
      )}
      <div style={{ position: "absolute", left: 120, bottom: 130 }}>
        <Blob mood={showQuestion ? "smug" : "shocked"} size={260} />
      </div>
    </>
  );
};
export const Hook = Interactive.create({ Component: HookInner, layout: "absolute-fill" });

/* ------------------------------------------------------------------ */
/* 3. Invent the iPhone early? You can't build it.                     */
/* ------------------------------------------------------------------ */

const PhoneSketch: React.FC<{ readonly at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const draw = interpolate(frame, [at * fps, (at + 3) * fps], [1200, 0], clamp);
  return (
    <svg width={360} height={620} viewBox="0 0 180 310">
      <rect x="20" y="10" width="140" height="290" rx="26" fill="none" stroke={colors.ink} strokeWidth={6} strokeDasharray="1200" strokeDashoffset={draw} />
      <rect x="34" y="40" width="112" height="210" rx="6" fill="none" stroke={colors.ink} strokeWidth={4} strokeDasharray="1200" strokeDashoffset={draw} />
      <circle cx="90" cy="275" r="13" fill="none" stroke={colors.ink} strokeWidth={4} strokeDasharray="200" strokeDashoffset={draw / 6} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} x={46 + c * 32} y={56 + r * 34} width="24" height="24" rx="6" fill={colors.ink} opacity={interpolate(frame, [(at + 2.5 + (r * 3 + c) * 0.08) * fps, (at + 2.7 + (r * 3 + c) * 0.08) * fps], [0, 0.85], clamp)} />
        )),
      )}
    </svg>
  );
};

const Missing: React.FC<{ readonly at: number; readonly label: string }> = ({ at, label }) => (
  <PopIn at={at} from="right">
    <div style={{ display: "flex", alignItems: "center", gap: 24, fontFamily, fontWeight: 700, fontSize: 58, color: colors.white }}>
      <Stamp at={at + 0.1} kind="x" size={80} />
      {label}
    </div>
  </PopIn>
);

const IPhoneInner: React.FC = () => (
  <>
    <EraBackground era="past" />
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 90 }}>
      <PopIn at={0.2}>
        <Headline size={96}>Invent the iPhone… 12 years early?</Headline>
      </PopIn>
    </AbsoluteFill>
    <div style={{ position: "absolute", left: 200, top: 250 }}>
      <PopIn at={8.4} from="up">
        <div style={{ background: colors.cream, borderRadius: 24, padding: "30px 60px", rotate: "-3deg", boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
          <PhoneSketch at={8.6} />
        </div>
      </PopIn>
    </div>
    <div style={{ position: "absolute", left: 860, top: 240, display: "flex", flexDirection: "column", gap: 22 }}>
      <PopIn at={14.3}>
        <Kicker color={colors.red}>Not invented yet</Kicker>
      </PopIn>
      <Missing at={21.6} label="Tiny, fast chips" />
      <Missing at={24.4} label="All-day batteries" />
      <Missing at={26.4} label="Touchscreens & cameras" />
      <Missing at={28.4} label="Fast mobile internet" />
    </div>
    <div style={{ position: "absolute", right: 120, bottom: 150 }}>
      <PopIn at={31.5}>
        <Card accent={colors.cyan} style={{ fontSize: 50, fontWeight: 700, textAlign: "center" }}>
          1995: Windows 95
          <br />
          just came out
        </Card>
      </PopIn>
    </div>
  </>
);
export const IPhone = Interactive.create({ Component: IPhoneInner, layout: "absolute-fill" });

/* ------------------------------------------------------------------ */
/* 4. You can't patent an idea                                         */
/* ------------------------------------------------------------------ */

const PatentInner: React.FC = () => {
  const lesson = useEnter(10.7, 0.5);
  return (
    <>
      <EraBackground era="past" />
      {lesson === 0 ? (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
          <PopIn at={0.3}>
            <div style={{ position: "relative", background: colors.cream, width: 900, padding: "60px 70px", borderRadius: 20, fontFamily, color: colors.ink, boxShadow: "0 30px 70px rgba(0,0,0,0.5)" }}>
              <div style={{ fontSize: 46, fontWeight: 700, letterSpacing: 4 }}>PATENT APPLICATION</div>
              <div style={{ fontSize: 38, marginTop: 20 }}>Invention: “a phone that is also a computer”</div>
              <div style={{ fontSize: 38, marginTop: 10 }}>How to build it: ¯\_(ツ)_/¯</div>
              <div style={{ position: "absolute", right: -40, bottom: -60, rotate: "-12deg" }}>
                <PopIn at={1.9}>
                  <div style={{ border: `10px solid ${colors.red}`, color: colors.red, fontSize: 84, fontWeight: 700, padding: "6px 30px", borderRadius: 16 }}>REJECTED</div>
                </PopIn>
              </div>
            </div>
          </PopIn>
          <PopIn at={7.2} style={{ marginTop: 120 }}>
            <Headline size={72} color={colors.yellow}>An idea alone is worth $0</Headline>
          </PopIn>
        </AbsoluteFill>
      ) : (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 30 }}>
          <PopIn at={10.7}>
            <Kicker>Lesson one</Kicker>
          </PopIn>
          <PopIn at={10.9}>
            <Headline size={110} style={{ width: 1500 }}>
              Knowing the future ≠ being able to build it
            </Headline>
          </PopIn>
        </AbsoluteFill>
      )}
    </>
  );
};
export const Patent = Interactive.create({ Component: PatentInner, layout: "absolute-fill" });

/* ------------------------------------------------------------------ */
/* 5. The tiny 1995 internet                                           */
/* ------------------------------------------------------------------ */

const LoadingBar: React.FC<{ readonly at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(frame, [at * fps, (at + 7) * fps], [0, 0.23], clamp);
  return (
    <div style={{ width: 760, fontFamily, color: colors.cream, fontSize: 40 }}>
      Loading page… {Math.round(p * 100)}%
      <div style={{ marginTop: 14, height: 40, borderRadius: 20, background: "rgba(255,255,255,0.15)", overflow: "hidden" }}>
        <div style={{ width: `${p * 100}%`, height: "100%", background: colors.amber }} />
      </div>
    </div>
  );
};

const InternetInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spin = frame / fps * 20;
  return (
    <>
      <EraBackground era="past" />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 90 }}>
        <PopIn at={0.2}>
          <Headline size={92}>Ideas that work with 1995 tech</Headline>
        </PopIn>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 180, top: 290 }}>
        <PopIn at={6.5}>
          <svg width={460} height={460} viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="44" fill="#1f5f8a" stroke={colors.cream} strokeWidth={2} />
            {[-30, 0, 30].map((d) => (
              <ellipse key={d} cx="50" cy="50" rx={Math.abs(Math.cos(((spin + d) * Math.PI) / 180)) * 44} ry="44" fill="none" stroke={colors.cream} strokeWidth={1} opacity={0.6} />
            ))}
            <path d="M6 50 L94 50 M50 6 L50 94" stroke={colors.cream} strokeWidth={1} opacity={0.6} />
          </svg>
        </PopIn>
      </div>
      <div style={{ position: "absolute", left: 780, top: 330, display: "flex", flexDirection: "column", gap: 40 }}>
        <PopIn at={9.4}>
          <div style={{ fontFamily, color: colors.white }}>
            <CountUp from={0} to={16} startSec={9.5} endSec={11.5} format={(n) => `${Math.round(n)} million`} style={{ fontSize: 120, fontWeight: 700, color: colors.yellow }} />
            <div style={{ fontSize: 50 }}>people online, under 1% of the planet</div>
          </div>
        </PopIn>
        <PopIn at={14.6}>
          <LoadingBar at={14.7} />
        </PopIn>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 150, display: "flex", justifyContent: "center" }}>
        <PopIn at={21.3} from="up">
          <Card accent={colors.cyan} style={{ fontSize: 54, fontWeight: 700 }}>
            Fix: rank pages by how many others link to them
          </Card>
        </PopIn>
      </div>
    </>
  );
};
export const Internet = Interactive.create({ Component: InternetInner, layout: "absolute-fill" });

/* ------------------------------------------------------------------ */
/* 6. Beat the search-engine founders?                                 */
/* ------------------------------------------------------------------ */

const LinkGraph: React.FC = () => {
  const frame = useCurrentFrame();
  const nodes = [
    [200, 220], [420, 120], [460, 340], [250, 450], [640, 240], [700, 430], [120, 340],
  ];
  const edges = [[0, 1], [0, 2], [3, 2], [6, 2], [4, 2], [5, 2], [1, 4], [3, 0]];
  const pulse = 1 + Math.sin(frame / 6) * 0.08;
  return (
    <svg width={820} height={560}>
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={colors.cream} strokeOpacity={0.5} strokeWidth={5} />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 2 ? 60 * pulse : 28} fill={i === 2 ? colors.yellow : colors.amber} />
      ))}
      <text x={460} y={352} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={34} fill={colors.ink}>#1</text>
    </svg>
  );
};

const TimelineDot: React.FC<{ readonly at: number; readonly year: string; readonly label: string }> = ({ at, year, label }) => (
  <PopIn at={at} from="up">
    <div style={{ fontFamily, textAlign: "center", width: 420 }}>
      <div style={{ fontSize: 96, fontWeight: 700, color: colors.yellow }}>{year}</div>
      <div style={{ fontSize: 44, color: colors.white }}>{label}</div>
    </div>
  </PopIn>
);

const SearchInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const showOdds = frame >= 11 * fps;
  return (
    <>
      <EraBackground era="past" />
      {!showOdds ? (
        <>
          <div style={{ position: "absolute", left: 90, top: 200 }}>
            <PopIn at={0.1}>
              <LinkGraph />
            </PopIn>
          </div>
          <div style={{ position: "absolute", right: 100, top: 260, display: "flex", flexDirection: "column", gap: 60 }}>
            <TimelineDot at={2.3} year="1995" label="Its two founders meet at Stanford" />
            <TimelineDot at={7.5} year="1998" label="Google becomes a company" />
          </div>
        </>
      ) : (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 36 }}>
          <PopIn at={11.1}>
            <Kicker>To beat them, you'd need to…</Kicker>
          </PopIn>
          {["Be a brilliant programmer", "Convince investors the internet isn't a fad", "Run it on 1995 computers"].map((t, i) => (
            <PopIn key={t} at={12 + i * 3.4} from="left">
              <Card accent={colors.amber} style={{ fontSize: 56, fontWeight: 700, width: 1200 }}>{t}</Card>
            </PopIn>
          ))}
          <PopIn at={23.9}>
            <Headline size={72} color={colors.red}>You'd probably lose.</Headline>
          </PopIn>
        </AbsoluteFill>
      )}
    </>
  );
};
export const Search = Interactive.create({ Component: SearchInner, layout: "absolute-fill" });

/* ------------------------------------------------------------------ */
/* 7. Own a piece of the future: Amazon & Apple                        */
/* ------------------------------------------------------------------ */

const GrowthLine: React.FC<{ readonly at: number; readonly color: string }> = ({ at, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const draw = interpolate(frame, [at * fps, (at + 2.5) * fps], [900, 0], { ...clamp, easing: Easing.bezier(0.4, 0, 0.2, 1) });
  return (
    <svg width={520} height={260} viewBox="0 0 260 130">
      <path d="M4 124 L50 120 L90 116 L120 108 L150 100 L175 84 L200 60 L225 34 L256 6" stroke={color} strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="900" strokeDashoffset={draw} />
    </svg>
  );
};

const InvestInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const intro = frame < 7.1 * fps;
  return (
    <>
      <EraBackground era="split" />
      {intro ? (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 30 }}>
          <PopIn at={0.1}>
            <Kicker>A smarter move</Kicker>
          </PopIn>
          <PopIn at={2}>
            <Headline size={120} style={{ width: 1500 }}>Don't invent the future. Own a piece of it.</Headline>
          </PopIn>
        </AbsoluteFill>
      ) : (
        <>
          <div style={{ position: "absolute", left: 110, top: 140, width: 760 }}>
            <PopIn at={7.2} from="left">
              <Card accent={colors.amber} style={{ height: 760 }}>
                <div style={{ fontSize: 64, fontWeight: 700 }}>Amazon</div>
                <div style={{ fontSize: 42, color: colors.cream, marginTop: 8 }}>1995: a tiny website selling books</div>
                <PopIn at={11.8}>
                  <div style={{ fontSize: 42, marginTop: 30 }}>May 1997 shares:</div>
                  <div style={{ fontSize: 130, fontWeight: 700, color: colors.yellow }}>$18</div>
                </PopIn>
                <PopIn at={17.1}>
                  <GrowthLine at={17.2} color={colors.green} />
                  <div style={{ fontSize: 46, fontWeight: 700, color: colors.green }}>A few thousand → millions</div>
                </PopIn>
              </Card>
            </PopIn>
          </div>
          <div style={{ position: "absolute", right: 110, top: 140, width: 760 }}>
            <PopIn at={21.9} from="right">
              <Card accent={colors.cyan} style={{ height: 760 }}>
                <div style={{ fontSize: 64, fontWeight: 700 }}>Apple</div>
                <div style={{ fontSize: 42, color: colors.cream, marginTop: 8 }}>1997: losing money, “finished”</div>
                <PopIn at={29}>
                  <div style={{ fontSize: 42, marginTop: 30 }}>Rescue cash from Microsoft:</div>
                  <div style={{ fontSize: 130, fontWeight: 700, color: colors.yellow }}>$150M</div>
                </PopIn>
                <PopIn at={36.6}>
                  <div style={{ fontSize: 46, marginTop: 20 }}>Almost nobody wants the stock…</div>
                </PopIn>
                <PopIn at={43.6}>
                  <div style={{ fontSize: 110, fontWeight: 700, color: colors.green, marginTop: 10 }}>YOU BUY.</div>
                </PopIn>
              </Card>
            </PopIn>
          </div>
        </>
      )}
    </>
  );
};
export const Invest = Interactive.create({ Component: InvestInner, layout: "absolute-fill" });

/* ------------------------------------------------------------------ */
/* 8. The dot-com crash                                                */
/* ------------------------------------------------------------------ */

// Rough shape of the Nasdaq 1995–2003 (illustrative, normalised 0–1).
const nasdaq = [0.16, 0.2, 0.25, 0.3, 0.33, 0.4, 0.5, 0.62, 0.8, 1.0, 0.75, 0.68, 0.5, 0.42, 0.36, 0.3, 0.24, 0.22, 0.28, 0.33];

const CrashInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const W = 1500;
  const H = 560;
  const pts = nasdaq.map((v, i) => [(i / (nasdaq.length - 1)) * W, H - v * H] as const);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  const draw = interpolate(frame, [3.2 * fps, 9 * fps], [3000, 0], clamp);
  const peak = pts[9];
  const bottom = pts[17];
  return (
    <>
      <EraBackground era="now" />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 60 }}>
        <PopIn at={0.1}>
          <Headline size={80}>The one thing nobody else knows</Headline>
        </PopIn>
      </AbsoluteFill>
      <svg width={W} height={H} style={{ position: "absolute", left: 210, top: 260, overflow: "visible" }}>
        <path d={d} stroke={colors.cyan} strokeWidth={10} fill="none" strokeLinejoin="round" strokeDasharray="3000" strokeDashoffset={draw} />
        <text x={0} y={H + 60} fontFamily={fontFamily} fontSize={40} fill={colors.white}>1995</text>
        <text x={W - 90} y={H + 60} fontFamily={fontFamily} fontSize={40} fill={colors.white}>2003</text>
      </svg>
      <div style={{ position: "absolute", left: 210 + peak[0] + 50, top: 260 + peak[1] - 20 }}>
        <PopIn at={3.3}>
          <Card accent={colors.yellow} style={{ fontSize: 44, fontWeight: 700, padding: "14px 30px" }}>March 2000: bubble pops</Card>
        </PopIn>
      </div>
      <div style={{ position: "absolute", left: 1390, top: 400 }}>
        <PopIn at={6.8}>
          <Headline size={130} color={colors.red}>−78%</Headline>
        </PopIn>
      </div>
      <div style={{ position: "absolute", left: 210 + peak[0] - 260, top: 260 + peak[1] + 40 }}>
        <PopIn at={14.8}>
          <Card accent={colors.red} style={{ fontSize: 52, fontWeight: 700, padding: "10px 30px", color: colors.red }}>SELL</Card>
        </PopIn>
      </div>
      <div style={{ position: "absolute", left: 210 + bottom[0] - 70, top: 260 + bottom[1] + 40 }}>
        <PopIn at={18.2}>
          <Card accent={colors.green} style={{ fontSize: 52, fontWeight: 700, padding: "10px 30px", color: colors.green }}>BUY</Card>
        </PopIn>
      </div>
    </>
  );
};
export const Crash = Interactive.create({ Component: CrashInner, layout: "absolute-fill" });

/* ------------------------------------------------------------------ */
/* 9. The problem: you're you, in 1995                                 */
/* ------------------------------------------------------------------ */

const AgeRow: React.FC<{ readonly at: number; readonly now: string; readonly then: string; readonly color: string }> = ({ at, now, then, color }) => (
  <PopIn at={at} from="left">
    <div style={{ display: "flex", alignItems: "center", gap: 30, fontFamily, fontWeight: 700, fontSize: 64, color: colors.white }}>
      <span style={{ width: 520 }}>{now}</span>
      <span style={{ color: colors.cream }}>→ in 1995:</span>
      <span style={{ color }}>{then}</span>
    </div>
  </PopIn>
);

const BrokeInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const second = frame >= 22.3 * fps;
  return (
    <>
      <EraBackground era="past" />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 100 }}>
        <PopIn at={0.1}>
          <Kicker color={colors.red}>The problem</Kicker>
        </PopIn>
        <PopIn at={4.8}>
          <Headline size={120}>You're you. In 1995.</Headline>
        </PopIn>
      </AbsoluteFill>
      {!second ? (
        <div style={{ position: "absolute", left: 200, top: 420, display: "flex", flexDirection: "column", gap: 40 }}>
          <AgeRow at={8.1} now="30 or younger" then="not born yet" color={colors.red} />
          <AgeRow at={11.6} now="35" then="a little kid" color={colors.amber} />
          <PopIn at={14.1}>
            <div style={{ display: "flex", gap: 30, marginTop: 20 }}>
              {["No bank account", "No money", "No one trusts your “feeling”"].map((t) => (
                <Card key={t} accent={colors.red} style={{ fontSize: 44, fontWeight: 700, padding: "20px 32px" }}>{t}</Card>
              ))}
            </div>
          </PopIn>
        </div>
      ) : (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingTop: 160, gap: 30 }}>
          <PopIn at={22.4}>
            <Headline size={70} color={colors.cream}>Even if you're old enough, you start with…</Headline>
          </PopIn>
          <PopIn at={26.4}>
            <Headline size={200} color={colors.yellow}>$300</Headline>
          </PopIn>
          <PopIn at={28}>
            <Headline size={60}>…and grow it slowly, quietly, for years.</Headline>
          </PopIn>
        </AbsoluteFill>
      )}
      <div style={{ position: "absolute", right: 90, top: 380 }}>
        <Blob mood="worried" size={260} />
      </div>
    </>
  );
};
export const Broke = Interactive.create({ Component: BrokeInner, layout: "absolute-fill" });

/* ------------------------------------------------------------------ */
/* 10. Bitcoin: the biggest prize                                      */
/* ------------------------------------------------------------------ */

const Coin: React.FC<{ readonly size?: number }> = ({ size = 360 }) => {
  const frame = useCurrentFrame();
  const flip = Math.abs(Math.cos(frame / 20));
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ scale: `${0.3 + 0.7 * flip} 1` }}>
      <circle cx="50" cy="50" r="46" fill={colors.amber} stroke="#b8741a" strokeWidth={5} />
      <text x="50" y="68" textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={52} fill={colors.white}>₿</text>
    </svg>
  );
};

const Pizza: React.FC = () => (
  <svg width={190} height={190} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="46" fill="#e0a24a" />
    <circle cx="50" cy="50" r="38" fill="#f6c453" />
    {[[35, 35], [62, 32], [40, 62], [66, 60], [52, 48]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="7" fill="#c0392b" />
    ))}
  </svg>
);

const BitcoinInner: React.FC = () => (
  <>
    <EraBackground era="now" />
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 90 }}>
      <PopIn at={0.1}>
        <Headline size={96} color={colors.yellow}>The biggest prize of all</Headline>
      </PopIn>
    </AbsoluteFill>
    <div style={{ position: "absolute", left: 220, top: 300 }}>
      <PopIn at={2.8}>
        <Coin />
      </PopIn>
    </div>
    <div style={{ position: "absolute", left: 760, top: 300, display: "flex", flexDirection: "column", gap: 40 }}>
      <PopIn at={2.9} from="right">
        <Card accent={colors.cyan} style={{ fontSize: 50, fontWeight: 700 }}>
          Oct 2008: “Satoshi Nakamoto” publishes the Bitcoin paper
        </Card>
      </PopIn>
      <PopIn at={11.2} from="right">
        <Card accent={colors.amber} style={{ display: "flex", alignItems: "center", gap: 30, fontSize: 50, fontWeight: 700 }}>
          <Pizza />
          <Pizza />
          <span>
            May 2010:
            <br />
            10,000 BTC for two pizzas
          </span>
        </Card>
      </PopIn>
      <PopIn at={21.8} from="up">
        <Headline size={60} color={colors.magenta} style={{ textAlign: "left" }}>
          Wait 15 years… and don't lose your password
        </Headline>
      </PopIn>
    </div>
  </>
);
export const Bitcoin = Interactive.create({ Component: BitcoinInner, layout: "absolute-fill" });

/* ------------------------------------------------------------------ */
/* 11. The twist: the butterfly effect                                 */
/* ------------------------------------------------------------------ */

const Butterfly: React.FC<{ readonly size?: number }> = ({ size = 300 }) => {
  const frame = useCurrentFrame();
  const flap = 0.35 + 0.65 * Math.abs(Math.sin(frame / 5));
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <g style={{ transformOrigin: "50px 50px", transform: `scaleX(${flap})` }}>
        <path d="M50 50 C 20 10, 0 30, 20 55 C 5 75, 30 90, 50 60" fill={colors.cyan} />
        <path d="M50 50 C 80 10, 100 30, 80 55 C 95 75, 70 90, 50 60" fill={colors.magenta} />
      </g>
      <rect x="47" y="35" width="6" height="35" rx="3" fill={colors.ink} />
    </svg>
  );
};

const BranchingTimeline: React.FC<{ readonly at: number }> = ({ at }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const grow = (k: number) => interpolate(frame, [(at + k * 1.2) * fps, (at + k * 1.2 + 2) * fps], [1400, 0], clamp);
  return (
    <svg width={1400} height={520} viewBox="0 0 1400 520">
      <path d="M0 260 L1400 260" stroke={colors.white} strokeWidth={8} strokeDasharray="1400" strokeDashoffset={grow(0)} opacity={0.9} />
      <path d="M300 260 C 600 260, 700 120, 1400 60" stroke={colors.cyan} strokeWidth={8} fill="none" strokeDasharray="1400" strokeDashoffset={grow(1)} />
      <path d="M520 260 C 800 260, 900 420, 1400 470" stroke={colors.magenta} strokeWidth={8} fill="none" strokeDasharray="1400" strokeDashoffset={grow(2)} />
      <path d="M760 260 C 1000 260, 1100 180, 1400 170" stroke={colors.yellow} strokeWidth={8} fill="none" strokeDasharray="1400" strokeDashoffset={grow(3)} />
      {[300, 520, 760].map((x, i) => (
        <circle key={x} cx={x} cy={260} r={18} fill={[colors.cyan, colors.magenta, colors.yellow][i]} opacity={grow(i + 1) < 1400 ? 1 : 0} />
      ))}
    </svg>
  );
};

const ButterflyInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const phase = frame < 20.1 * fps ? 0 : frame < 39.9 * fps ? 1 : 2;
  const fade = interpolate(frame, [44 * fps, 48 * fps], [1, 0.25], clamp);
  return (
    <>
      <EraBackground era="now" />
      {phase === 0 && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 30 }}>
          <PopIn at={0.1}>
            <Kicker color={colors.magenta}>The twist</Kicker>
          </PopIn>
          <PopIn at={3.4}>
            <Headline size={96} style={{ width: 1500 }}>Every time you use what you know, it becomes less true</Headline>
          </PopIn>
          <PopIn at={10.8}>
            <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
              <Butterfly />
              <Headline size={100} color={colors.cyan}>The butterfly effect</Headline>
            </div>
          </PopIn>
        </AbsoluteFill>
      )}
      {phase === 1 && (
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 110, gap: 30 }}>
          <div style={{ display: "flex", gap: 30 }}>
            <PopIn at={20.2}>
              <Card accent={colors.cyan} style={{ fontSize: 46, fontWeight: 700 }}>You buy Apple</Card>
            </PopIn>
            <PopIn at={26.1}>
              <Card accent={colors.magenta} style={{ fontSize: 46, fontWeight: 700 }}>You tell a friend → a reporter</Card>
            </PopIn>
            <PopIn at={33.9}>
              <Card accent={colors.yellow} style={{ fontSize: 46, fontWeight: 700 }}>You warn about the crash</Card>
            </PopIn>
          </div>
          <BranchingTimeline at={20.4} />
        </AbsoluteFill>
      )}
      {phase === 2 && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 40 }}>
          <PopIn at={40}>
            <div style={{ opacity: fade }}>
              <Card accent={colors.cream} style={{ fontSize: 60, fontWeight: 700, width: 1100, textAlign: "center" }}>
                Your map of the future
                <div style={{ fontSize: 44, fontWeight: 500, marginTop: 16, color: colors.cream }}>1997 Apple ✓ · 2000 crash ✓ · 2008 Bitcoin ✓</div>
              </Card>
            </div>
          </PopIn>
          <PopIn at={44.1}>
            <Headline size={110} color={colors.magenta}>…slowly turns into a guess</Headline>
          </PopIn>
        </AbsoluteFill>
      )}
    </>
  );
};
export const ButterflyEffect = Interactive.create({ Component: ButterflyInner, layout: "absolute-fill" });

/* ------------------------------------------------------------------ */
/* 12. Hide inside history                                             */
/* ------------------------------------------------------------------ */

const HideInner: React.FC = () => (
  <>
    <EraBackground era="past" />
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 40, flexDirection: "row" }}>
      <PopIn at={0.2}>
        <Blob mood="shush" hat="shades" size={460} />
      </PopIn>
      <div style={{ display: "flex", flexDirection: "column", gap: 30, width: 900 }}>
        <PopIn at={0.3}>
          <Kicker>The smartest time traveler</Kicker>
        </PopIn>
        <PopIn at={3.8}>
          <Headline size={110} style={{ textAlign: "left" }}>Hides inside history</Headline>
        </PopIn>
        <PopIn at={5.6}>
          <Headline size={56} color={colors.cream} style={{ textAlign: "left" }}>
            A few quiet moves. Mouth shut. Never famous.
          </Headline>
        </PopIn>
      </div>
    </AbsoluteFill>
  </>
);
export const Hide = Interactive.create({ Component: HideInner, layout: "absolute-fill" });

/* ------------------------------------------------------------------ */
/* 13. The verdict                                                     */
/* ------------------------------------------------------------------ */

const VerdictRow: React.FC<{ readonly at: number; readonly kind: "x" | "check"; readonly text: string; readonly color?: string }> = ({ at, kind, text, color = colors.white }) => (
  <PopIn at={at} from="left">
    <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
      <Stamp at={at + 0.15} kind={kind} size={110} />
      <Headline size={74} color={color} style={{ textAlign: "left" }}>{text}</Headline>
    </div>
  </PopIn>
);

const VerdictInner: React.FC = () => (
  <>
    <EraBackground era="split" />
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 100 }}>
      <PopIn at={0.1}>
        <Kicker>So… could you get rich?</Kicker>
      </PopIn>
      <PopIn at={5.4}>
        <Headline size={100}>Probably. But not how you'd expect.</Headline>
      </PopIn>
    </AbsoluteFill>
    <div style={{ position: "absolute", left: 250, top: 420, display: "flex", flexDirection: "column", gap: 34 }}>
      <VerdictRow at={8.8} kind="x" text="Invent the iPhone early" />
      <VerdictRow at={13} kind="x" text="Beat the Google founders" />
      <VerdictRow at={21.8} kind="check" text="Timing: who survives, when it crashes" color={colors.green} />
    </div>
  </>
);
export const Verdict = Interactive.create({ Component: VerdictInner, layout: "absolute-fill" });

/* ------------------------------------------------------------------ */
/* 14. The hardest part                                                */
/* ------------------------------------------------------------------ */

const HardestInner: React.FC = () => (
  <>
    <EraBackground era="past" />
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 50 }}>
      <PopIn at={0.1}>
        <Kicker color={colors.cream}>The hardest part</Kicker>
      </PopIn>
      <PopIn at={2.7}>
        <Headline size={96} style={{ width: 1500 }}>
          Watching the world make the same mistakes again…
        </Headline>
      </PopIn>
      <PopIn at={6.6}>
        <Headline size={90} color={colors.yellow}>…and saying nothing.</Headline>
      </PopIn>
    </AbsoluteFill>
  </>
);
export const Hardest = Interactive.create({ Component: HardestInner, layout: "absolute-fill" });

/* ------------------------------------------------------------------ */
/* 15. Call to action                                                  */
/* ------------------------------------------------------------------ */

const CtaInner: React.FC = () => (
  <>
    <EraBackground era="now" />
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 50 }}>
      <PopIn at={0.1}>
        <Headline size={96} style={{ width: 1500 }}>
          You wake up in 1995 tomorrow. What's the first thing you do?
        </Headline>
      </PopIn>
      <PopIn at={7.5}>
        <Card accent={colors.cyan} style={{ fontSize: 60, fontWeight: 700 }}>Tell me in the comments ↓</Card>
      </PopIn>
      <PopIn at={12.6}>
        <div style={{ background: colors.red, color: colors.white, fontFamily, fontWeight: 700, fontSize: 70, padding: "22px 70px", borderRadius: 24, boxShadow: `0 0 50px ${colors.red}` }}>
          SUBSCRIBE
        </div>
      </PopIn>
      <PopIn at={14.2}>
        <Headline size={56} color={colors.cream}>Next time: much further back than 30 years</Headline>
      </PopIn>
    </AbsoluteFill>
    <div style={{ position: "absolute", left: 120, bottom: 120 }}>
      <Blob mood="happy" size={240} />
    </div>
  </>
);
export const Cta = Interactive.create({ Component: CtaInner, layout: "absolute-fill" });
