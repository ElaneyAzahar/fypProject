import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { colors, fonts, fontSizes, gradients, shadows, animations, styles } from "../Theme";
import { InfoIcon, RetakeIcon, SpecialistIcon } from "../../components/Icons";
import PageBlobs      from "../../components/PageBlobs";

/* ════════════════════════════════════════
   TYPES
════════════════════════════════════════ */
type AssessmentResultProps = {
  result: { score: number; risk_level: string };
};

type RiskKey = "low" | "moderate" | "high";

interface RiskConfig {
  label:      string;
  emoji:      string;
  tagline:    string;
  scoreRange: string;
  tips:       { icon: string; text: string }[];
}

/* ════════════════════════════════════════
   RISK CONFIG
   Visual colours are derived from colors.risk.* at runtime — no duplication.
════════════════════════════════════════ */
const RISK_CONFIG: Record<RiskKey, RiskConfig> = {
  low: {
    label:      "Low Risk",
    emoji:      "💚",
    tagline:    "Your heart health looks great. Keep up the good work!",
    scoreRange: "A score below 9 indicates low modifiable cardiovascular risk. Your lifestyle choices are protecting your heart. Continue monitoring regularly.",
    tips: [
      { icon: "🥗", text: "Maintain your balanced diet with plenty of fruit & vegetables" },
      { icon: "🏃", text: "Continue regular physical activity — at least 150 min/week" },
      { icon: "😴", text: "Prioritise quality sleep (7–9 hours each night)" },
      { icon: "📅", text: "Schedule an annual heart health check-up" },
    ],
  },
  moderate: {
    label:      "Moderate Risk",
    emoji:      "🟡",
    tagline:    "Some risk factors are present. Small changes can make a big difference.",
    scoreRange: "A score of 10–15 indicates moderate cardiovascular risk. You have some risk factors that, if addressed, can significantly reduce your chance of heart disease.",
    tips: [
      { icon: "🩺", text: "Book an appointment with a specialist for a full review" },
      { icon: "🥦", text: "Reduce salty and deep-fried foods in your daily diet" },
      { icon: "🚭", text: "If you smoke, talk to your doctor about quitting support" },
      { icon: "🧘", text: "Manage stress through relaxation, meditation, or exercise" },
    ],
  },
  high: {
    label:      "High Risk",
    emoji:      "❤️‍🔥",
    tagline:    "Your results indicate elevated risk. Please consult a specialist soon.",
    scoreRange: "A score of 16 or above indicates high cardiovascular risk. It is strongly recommended you speak with a healthcare professional or heart specialist promptly.",
    tips: [
      { icon: "🚨", text: "See a cardiologist or heart specialist as soon as possible" },
      { icon: "💊", text: "Review any existing medications with your doctor" },
      { icon: "🩸", text: "Get a full blood panel including cholesterol and glucose" },
      { icon: "📵", text: "Eliminate smoking and significantly reduce alcohol intake" },
    ],
  },
};

/** Derive visual colour tokens from theme — single source of truth */
function riskColors(key: RiskKey) {
  return colors.risk[key];
}

/* ════════════════════════════════════════
   ScoreRing — animated SVG arc
════════════════════════════════════════ */
const RING_SIZE  = 180;
const RING_STROKE = 12;
const MAX_SCORE  = 48;

/** Pulse ring scales and stagger delays */
const PULSE_RINGS = [
  { scale: 1.0, delay: "0s"   },
  { scale: 1.4, delay: "0.6s" },
  { scale: 1.8, delay: "1.2s" },
];

function ScoreRing({ score, config, colorKey }: {
  score:    number;
  config:   RiskConfig;
  colorKey: RiskKey;
}) {
  const [progress, setProgress] = useState(0);

  const r    = (RING_SIZE - RING_STROKE) / 2;
  const circ = 2 * Math.PI * r;
  const pct  = Math.min(score / MAX_SCORE, 1);
  const dash = circ * progress;
  const rc   = riskColors(colorKey);

  useEffect(() => {
    const timer = setTimeout(() => setProgress(pct), 120);
    return () => clearTimeout(timer);
  }, [pct]);

  return (
    <div className="relative flex items-center justify-center" style={{ width: RING_SIZE, height: RING_SIZE }}>
      {/* Pulse rings */}
      {PULSE_RINGS.map(({ scale, delay }, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width:     RING_SIZE * scale * 0.55,
            height:    RING_SIZE * scale * 0.55,
            border:    `1.5px solid ${rc.base}`,
            opacity:   0,
            animation: `pulseRing 2.4s ease-out ${delay} infinite`,
          }}
        />
      ))}

      {/* Glow */}
      <div
        className="absolute rounded-full"
        style={{
          width:      RING_SIZE * 0.72,
          height:     RING_SIZE * 0.72,
          background: rc.light,
          filter:     "blur(18px)",
          boxShadow:  `0 0 40px ${rc.glow}`,
        }}
      />

      {/* SVG arc */}
      <svg
        width={RING_SIZE} height={RING_SIZE}
        style={{ position: "absolute", top: 0, left: 0, transform: "rotate(-90deg)" }}
      >
        <circle cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={r}
          fill="none" stroke={colors.border.subtle} strokeWidth={RING_STROKE} />
        <circle cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={r}
          fill="none" stroke="url(#ringGrad)" strokeWidth={RING_STROKE} strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          style={{ transition: "stroke-dasharray 1.2s cubic-bezier(.22,.68,0,1.1)" }}
        />
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stopColor={rc.base} />
            <stop offset="100%" stopColor={rc.base} stopOpacity="0.7" />
          </linearGradient>
        </defs>
      </svg>

      {/* Score label */}
      <div className="relative z-10 flex flex-col items-center gap-0.5">
        <span style={{ fontSize: "42px", fontWeight: 700, lineHeight: 1, fontFamily: fonts.body, color: rc.base }}>
          {score}
        </span>
        <span className="uppercase tracking-widest" style={{ fontSize: fontSizes.xs, fontFamily: fonts.body, color: colors.text.faint }}>
          / {MAX_SCORE} pts
        </span>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   TipCard
════════════════════════════════════════ */
function TipCard({ icon, text, delay }: { icon: string; text: string; delay: string }) {
  return (
    <div
      className="flex items-start gap-3 rounded-2xl px-4 py-3"
      style={{
        background: colors.bg.input,
        border:     `1px solid ${colors.border.light}`,
        animation:  `fadeInUp 0.5s ease ${delay} both`,
      }}
    >
      <span className="text-lg flex-shrink-0 mt-0.5">{icon}</span>
      <p style={{ fontSize: fontSizes.base, color: colors.text.body, fontFamily: fonts.body, lineHeight: 1.5 }}>
        {text}
      </p>
    </div>
  );
}

/* ════════════════════════════════════════
   RiskLevelPills
════════════════════════════════════════ */
const RISK_KEYS: RiskKey[] = ["low", "moderate", "high"];

function RiskLevelPills({ activeKey }: { activeKey: RiskKey }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {RISK_KEYS.map((lvl) => {
        const rc     = riskColors(lvl);
        const active = lvl === activeKey;
        return (
          <div
            key={lvl}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full font-medium"
            style={{
              fontSize:   fontSizes.sm,
              fontFamily: fonts.body,
              background: active ? rc.light  : colors.bg.pill,
              border:     `1.5px solid ${active ? rc.border : colors.border.subtle}`,
              color:      active ? rc.base   : colors.text.faint,
            }}
          >
            <div className="w-2 h-2 rounded-full" style={{ background: rc.base }} />
            {RISK_CONFIG[lvl].label}
            {active && " ← you"}
          </div>
        );
      })}
    </div>
  );
}

/* ════════════════════════════════════════
   SectionCard
════════════════════════════════════════ */
function SectionCard({ children, delay }: { children: React.ReactNode; delay?: string }) {
  return (
    <div
      className="flex flex-col gap-4"
      style={{
        ...styles.card,
        padding:   "24px",
        animation: delay ? `fadeInUp 0.5s ease ${delay} both` : animations.preset.fadeInUp,
      }}
    >
      {children}
    </div>
  );
}

/* ════════════════════════════════════════
   SectionHeading
════════════════════════════════════════ */
function SectionHeading({ emoji, title }: { emoji: string; title: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-lg">{emoji}</span>
      <h2 className="font-display font-semibold" style={{ fontSize: fontSizes["2xl"], color: colors.text.heading }}>
        {title}
      </h2>
    </div>
  );
}

/* ════════════════════════════════════════
   PageHeader — icon + title + subtitle
════════════════════════════════════════ */
function PageHeader() {
  return (
    <div className="flex flex-col gap-1" style={{ animation: animations.preset.fadeInUp }}>
      <div className="flex items-center gap-2">
        <div
          className="flex items-center justify-center w-9 h-9 rounded-xl"
          style={{ background: gradients.primary, boxShadow: shadows.orbSm }}
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
            <path
              d="M12 21C12 21 3 14.5 3 8.5C3 5.42 5.42 3 8.5 3C10.07 3 11.5 3.74 12 4.5C12.5 3.74 13.93 3 15.5 3C18.58 3 21 5.42 21 8.5C21 14.5 12 21 12 21Z"
              fill={colors.white} fillOpacity="0.95"
            />
            <polyline
              points="6,10 8.5,10 9.8,7.5 11.5,13 13,9 14.2,10 18,10"
              stroke={colors.pink[500]} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none"
            />
          </svg>
        </div>
        <h1 className="font-display font-semibold" style={{ fontSize: fontSizes["3xl"], color: colors.text.heading }}>
          Your Assessment Result
        </h1>
      </div>
      <p className="ml-11" style={{ fontSize: fontSizes.base, color: colors.text.faint, fontFamily: fonts.body }}>
        INTERHEART Modifiable Risk Score
      </p>
    </div>
  );
}

/* ════════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════════ */
export default function AssessmentResult({ result }: AssessmentResultProps) {
  const navigate = useNavigate();
  const riskKey  = (result.risk_level?.toLowerCase() ?? "moderate") as RiskKey;
  const config   = RISK_CONFIG[riskKey] ?? RISK_CONFIG.moderate;
  const rc       = riskColors(riskKey);

  return (
    <div
      className="font-body min-h-screen w-full flex items-start justify-center relative overflow-hidden"
      style={styles.page}
    >
      <PageBlobs />

      <div className="relative z-10 w-full max-w-xl px-4 py-10 lg:py-14 flex flex-col gap-5">

        <PageHeader />

        {/* ── Score card ── */}
        <SectionCard>
          <div className="flex flex-col items-center gap-6">
            <ScoreRing score={result.score} config={config} colorKey={riskKey} />

            {/* Risk badge */}
            <div
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full font-semibold"
              style={{
                fontSize:   fontSizes.lg,
                fontFamily: fonts.body,
                background: rc.light,
                border:     `1.5px solid ${rc.border}`,
                color:      rc.base,
                animation:  animations.preset.fadeInUpD1,
              }}
            >
              <span className="text-lg">{config.emoji}</span>
              {config.label}
            </div>

            {/* Tagline */}
            <p
              className="text-center leading-relaxed"
              style={{
                fontSize:  fontSizes.lg,
                color:     colors.text.body,
                fontFamily: fonts.body,
                maxWidth:  360,
                animation: animations.preset.fadeInUpD2,
              }}
            >
              {config.tagline}
            </p>
          </div>
        </SectionCard>

        {/* ── What this means ── */}
        <SectionCard delay="0.35s">
          <SectionHeading emoji="💡" title="What this means" />
          <RiskLevelPills activeKey={riskKey} />
          <p style={{ fontSize: fontSizes.base, color: colors.text.muted, fontFamily: fonts.body, lineHeight: 1.6 }}>
            {config.scoreRange}
          </p>
        </SectionCard>

        {/* ── Recommended next steps ──
        <SectionCard delay="0.45s">
          <SectionHeading emoji="🎯" title="Recommended next steps" />
          <div className="flex flex-col gap-2">
            {config.tips.map((tip, i) => (
              <TipCard key={i} icon={tip.icon} text={tip.text} delay={`${0.5 + i * 0.08}s`} />
            ))}
          </div>
        </SectionCard> */}

        {/* ── Disclaimer ── */}
        <div
          className="flex items-start gap-3 px-4 py-3 rounded-2xl"
          style={{
            background: colors.bg.pill,
            border:     `1px solid ${colors.border.subtle}`,
            animation:  animations.preset.fadeInUpD3,
          }}
        >
          <span className="flex-shrink-0 mt-0.5" style={{ color: colors.text.faint }}>
            <InfoIcon />
          </span>
          <p style={{ fontSize: fontSizes.xs, color: colors.text.faint, fontFamily: fonts.body, lineHeight: 1.6 }}>
            This assessment is based on the validated INTERHEART Modifiable Risk Score and is for
            informational purposes only. It does not replace professional medical advice. Please consult
            a qualified healthcare provider for a comprehensive evaluation.
          </p>
        </div>

        {/* ── Actions ── */}
        <div className="flex gap-3" style={{ animation: animations.preset.fadeInUpD4 }}>
          <button className="mh-btn-ghost mh-btn-result" onClick={() => window.location.reload()}>
            <RetakeIcon /> Retake
          </button>
          <button className="mh-btn-primary mh-btn-result" onClick={() => navigate("/specialists")}>
            <SpecialistIcon /> Find a Specialist
          </button>
        </div>

      </div>
    </div>
  );
}