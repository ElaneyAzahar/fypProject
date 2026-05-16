import AssessmentForm from "./AssessmentForm";

import { colors, fonts, fontSizes, gradients, shadows, animations, styles} from "../Theme";
import { InfoIcon } from "../../components/Icons";
import PageBlobs      from "../../components/PageBlobs";


/* ════════════════════════════════════════
   TYPES
════════════════════════════════════════ */
interface Reference {
  authors: string;
  title:   string;
  journal: string;
  detail:  string;
  doi:     string;
}

/* ════════════════════════════════════════
   InfoChip
════════════════════════════════════════ */
function InfoChip({ icon, text }: { icon: string; text: string }) {
  return (
    <div
      className="flex items-center gap-2 px-4 py-2.5 rounded-2xl"
      style={{
        background:     "rgba(255,255,255,0.55)",
        border:         `1px solid ${colors.border.light}`,
        color:          colors.text.muted,
        fontFamily:     fonts.body,
        fontSize:       fontSizes.base,
        backdropFilter: "blur(8px)",
      }}
    >
      <span>{icon}</span>
      <span>{text}</span>
    </div>
  );
}

/* ════════════════════════════════════════
   NumberBadge — gradient circle with number
════════════════════════════════════════ */
function NumberBadge({ n }: { n: number }) {
  return (
    <div
      className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-white mt-0.5"
      style={{ background: gradients.primary, fontSize: fontSizes.xs, fontWeight: 600 }}
    >
      {n}
    </div>
  );
}

/* ════════════════════════════════════════
   ReferenceCard
════════════════════════════════════════ */
const REFERENCES: Reference[] = [
  {
    authors: "McGorrian C, Yusuf S, Islam S, et al.",
    title:   "Estimating modifiable coronary heart disease risk in multiple regions of the world: the INTERHEART Modifiable Risk Score.",
    journal: "Eur Heart J.",
    detail:  "2011 Mar;32(5):581–9.",
    doi:     "https://doi.org/10.1093/eurheartj/ehq448",
  },
  {
    authors: "Azzani M, et al.",
    title:   "Non-laboratory based INTERHEART Modifiable Risk Score — Supplementary Table.",
    journal: "BMJ Open.",
    detail:  "2024;14:e084454.",
    doi:     "https://doi.org/10.1136/bmjopen-2024-084454",
  },
  {
    authors: "Nansseu JR, Assah F, Petnga SJ, et al.",
    title:   "Assessing the global risk of cardiovascular disease among a group of university students: population-based cross-sectional study in Yaoundé, Cameroon.",
    journal: "BMJ Open.",
    detail:  "2019;9(9):e030594.",
    doi:     "https://doi.org/10.1136/bmjopen-2019-030594",
  },
];

function ReferenceCard() {
  return (
    <div style={{ ...styles.cardSm, padding: "20px" }} className="flex flex-col gap-3 rounded-3xl">

      {/* Header */}
      <div className="flex items-center gap-2">
        <div
          className="flex items-center justify-center w-7 h-7 rounded-lg flex-shrink-0"
          style={{ ...styles.orb, width: 28, height: 28, borderRadius: 8 }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke={colors.white} strokeWidth={2} className="w-3.5 h-3.5">
            <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
        </div>
        <span
          className="uppercase tracking-widest font-semibold"
          style={{ fontSize: fontSizes.sm, color: colors.text.muted, fontFamily: fonts.body }}
        >
          Scientific References
        </span>
      </div>

      <div style={styles.dividerH} />

      {/* Reference list */}
      <div className="flex flex-col gap-3">
        {REFERENCES.map((ref, i) => (
          <div key={i} className="flex gap-3">
            <NumberBadge n={i + 1} />
            <div className="flex flex-col gap-0.5">
              <p
                className="leading-relaxed"
                style={{ fontSize: fontSizes.sm, color: colors.text.body, fontFamily: fonts.body }}
              >
                <span className="font-medium">{ref.authors}</span>{" "}
                {ref.title}{" "}
                <span className="italic">{ref.journal}</span>{" "}
                {ref.detail}
              </p>
              <a
                href={ref.doi}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors"
                style={{ fontSize: fontSizes.xs, color: colors.brand[500], textDecoration: "none" }}
              >
                {ref.doi}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div
        className="flex items-start gap-2 px-4 py-3 rounded-2xl mt-1"
        style={{
          background: `rgba(196,174,232,0.15)`,
          border:     `1px solid ${colors.border.subtle}`,
        }}
      >
        <span style={{ color: colors.text.faint, marginTop: 2 }}>
          <InfoIcon />
        </span>
        <p
          className="leading-relaxed"
          style={{ fontSize: fontSizes.xs, color: colors.text.faint, fontFamily: fonts.body }}
        >
          This assessment is for informational purposes only and does not constitute medical advice.
          Please consult a qualified healthcare professional for clinical evaluation and diagnosis.
        </p>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   HowItWorksBanner
════════════════════════════════════════ */
function HowItWorksBanner() {
  return (
    <div
      className="flex items-start gap-3 px-5 py-4 rounded-2xl"
      style={styles.cardSm}
    >
      <span className="text-xl flex-shrink-0">💡</span>
      <div>
        <p
          className="font-semibold mb-1"
          style={{ fontSize: fontSizes.base, color: colors.text.subheading, fontFamily: fonts.body }}
        >
          How it works
        </p>
        <p
          className="leading-relaxed"
          style={{ fontSize: fontSizes.sm, color: colors.text.faint, fontFamily: fonts.body }}
        >
          Answer questions across 5 sections covering your demographics, smoking habits,
          medical history, psychosocial factors, and diet. Each answer is scored using the
          published INTERHEART risk table to produce your personalised cardiovascular risk score.
        </p>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   PageHeader — icon + title + subtitle
════════════════════════════════════════ */
function PageHeader() {
  return (
    <div className="flex flex-col gap-5 mb-8" style={{ animation: animations.preset.fadeInUp }}>

      {/* Title row */}
      <div className="flex items-start gap-4">
        <div
          className="flex items-center justify-center flex-shrink-0 mt-1 rounded-2xl"
          style={{
            width:      48,
            height:     48,
            background: gradients.primary,
            boxShadow:  shadows.orbSm,
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
            <path
              d="M12 21C12 21 3 14.5 3 8.5C3 5.42 5.42 3 8.5 3C10.07 3 11.5 3.74 12 4.5C12.5 3.74 13.93 3 15.5 3C18.58 3 21 5.42 21 8.5C21 14.5 12 21 12 21Z"
              fill={colors.white} fillOpacity="0.95"
            />
            <polyline
              points="6,10 8.5,10 9.8,7.5 11.5,13 13,9 14.2,10 18,10"
              stroke={colors.pink[500]} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"
            />
          </svg>
        </div>

        <div>
          <h1
            className="font-display font-semibold"
            style={{
              fontSize:      fontSizes["4xl"],
              color:         colors.text.heading,
              letterSpacing: "-0.02em",
              lineHeight:    1.1,
            }}
          >
            INTERHEART Cardiovascular<br />Risk Assessment
          </h1>
          <p
            className="mt-2 leading-relaxed"
            style={{ fontSize: fontSizes.md, color: colors.text.faint, fontFamily: fonts.body }}
          >
            A validated, non-laboratory screening tool to estimate your modifiable heart disease risk.
          </p>
        </div>
      </div>

      {/* Info chips */}
      <div className="flex flex-wrap gap-2">
        <InfoChip icon="📋" text="17 questions"          />
        <InfoChip icon="⏱️" text="~5 minutes"            />
        <InfoChip icon="🔬" text="INTERHEART validated"  />
      </div>

      <HowItWorksBanner />
    </div>
  );
}

/* ════════════════════════════════════════
   MAIN PAGE
════════════════════════════════════════ */
export default function AssessmentPage() {
  return (
    <div
      className="font-body min-h-screen w-full relative overflow-x-hidden"
      style={styles.page}
    >
      <PageBlobs />

      <div className="relative z-10 w-full max-w-2xl mx-auto px-4 py-10 lg:py-14 pb-24 lg:pb-14">

        <PageHeader />

        <div style={{ animation: animations.preset.fadeInUpD1 }}>
          <AssessmentForm />
        </div>

        <div className="mt-8" style={{ animation: animations.preset.fadeInUpD2 }}>
          <ReferenceCard />
        </div>

      </div>
    </div>
  );
}