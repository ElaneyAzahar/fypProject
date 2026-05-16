import { useState } from "react";
import axios from "axios";
import AssessmentResult from "./AssessmentResult";

import { colors, fonts, fontSizes, gradients, shadows, animations, styles} from "../Theme";
import { ArrowLeftIcon, ArrowRightIcon, SpinnerIcon, AlertIcon  } from "../../components/Icons";
import PageBlobs      from "../../components/PageBlobs";

/* ════════════════════════════════════════
   TYPES
════════════════════════════════════════ */
interface FormData {
  age:                         string;
  sex:                         "male" | "female" | null;
  smokingStatus:               "never" | "former" | "current" | null;
  cigarettesPerDay:            number;
  secondhandSmokeHoursPerWeek: number | null;
  diabetes:                    boolean | null;
  hypertension:                boolean | null;
  parentalHistory:             boolean | null;
  waistHipRatio:               number | null;
  stress:                      "never" | "some_periods" | "several_periods" | null;
  depression:                  boolean | null;
  saltyFoodDaily:              boolean | null;
  deepFriedThreeTimesWeekly:   boolean | null;
  fruitDaily:                  boolean | null;
  vegetablesDaily:             boolean | null;
  meatTwiceDaily:              boolean | null;
  physicalActivity:            "sedentary" | "moderate" | null;
}

/* ════════════════════════════════════════
   CONSTANTS
════════════════════════════════════════ */
const TOTAL_STEPS = 6;

const INITIAL_FORM: FormData = {
  age:                         "",
  sex:                         null,
  smokingStatus:               null,
  cigarettesPerDay:            2,
  secondhandSmokeHoursPerWeek: null,
  diabetes:                    null,
  hypertension:                null,
  parentalHistory:             null,
  waistHipRatio:               null,
  stress:                      null,
  depression:                  null,
  saltyFoodDaily:              null,
  deepFriedThreeTimesWeekly:   null,
  fruitDaily:                  null,
  vegetablesDaily:             null,
  meatTwiceDaily:              null,
  physicalActivity:            null,
};

/** Diet questions — drives Step 5 via .map() */
const DIET_QUESTIONS: {
  question: string;
  field: keyof FormData;
}[] = [
  { question: "Do you eat salty food or snacks one or more times a day?",                       field: "saltyFoodDaily"            },
  { question: "Do you eat deep fried foods, snacks, or fast foods 3 or more times a week?",     field: "deepFriedThreeTimesWeekly" },
  { question: "Do you eat fruit one or more times daily?",                                      field: "fruitDaily"                },
  { question: "Do you eat vegetables one or more times daily?",                                 field: "vegetablesDaily"           },
  { question: "Do you eat meat and/or poultry 2 or more times daily?",                          field: "meatTwiceDaily"            },
];

/* ════════════════════════════════════════
   VALIDATION
════════════════════════════════════════ */
function validateStep(step: number, f: FormData): string {
  if (step === 1) {
    if (!f.age || Number(f.age) < 1 || Number(f.age) > 120) return "Please enter a valid age.";
    if (!f.sex)                                              return "Please select your biological sex.";
  }
  if (step === 2) {
    if (f.smokingStatus === null)               return "Please select your smoking status.";
    if (f.secondhandSmokeHoursPerWeek === null) return "Please answer the secondhand smoke question.";
  }
  if (step === 3) {
    if (f.diabetes === null)         return "Please answer the diabetes question.";
    if (f.hypertension === null)     return "Please answer the blood pressure question.";
    if (f.parentalHistory === null)  return "Please answer the family history question.";
    if (f.waistHipRatio === null)    return "Please select or enter your waist-to-hip ratio.";
  }
  if (step === 4) {
    if (f.stress === null)           return "Please answer the stress question.";
    if (f.depression === null)       return "Please answer the depression question.";
    if (f.physicalActivity === null) return "Please answer the physical activity question.";
  }
  if (step === 5) {
    for (const { question, field } of DIET_QUESTIONS) {
      if (f[field] === null) return `Please answer: "${question.slice(0, 40)}…"`;
    }
  }
  return "";
}

/* ════════════════════════════════════════
   UI PRIMITIVES
════════════════════════════════════════ */

/** Animated step wrapper */
function StepWrapper({ children }: { children: React.ReactNode }) {
  return <div className="af-step flex flex-col gap-5">{children}</div>;
}

/** Frosted section card with numbered badge */
function Section({ number, title, icon, children }: {
  number: number; title: string; icon: string; children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 rounded-3xl p-6" style={styles.cardSm}>
      <div className="flex items-center gap-3">
        <div
          className="flex items-center justify-center w-8 h-8 rounded-xl text-white font-semibold flex-shrink-0"
          style={{ background: gradients.primary, fontSize: fontSizes.base, fontFamily: fonts.body }}
        >
          {number}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg">{icon}</span>
          <h3 className="font-display font-semibold" style={{ fontSize: fontSizes.xl, color: colors.text.heading }}>
            {title}
          </h3>
        </div>
      </div>
      {children}
    </div>
  );
}

function Divider() {
  return <div style={styles.dividerH} />;
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="mh-label mb-2">{children}</p>;
}

function Question({ children }: { children: React.ReactNode }) {
  return (
    <p className="leading-snug mb-3" style={{ fontSize: fontSizes.md, color: colors.text.body, fontFamily: fonts.body }}>
      {children}
    </p>
  );
}

function FieldError({ show, message }: { show: boolean; message: string }) {
  if (!show) return null;
  return (
    <p className="mt-2 flex items-center gap-1" style={{ fontSize: fontSizes.xs, color: "#c05070", fontFamily: fonts.body }}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3 h-3 flex-shrink-0">
        <circle cx="12" cy="12" r="10" /><path d="M12 8v4m0 4h.01" />
      </svg>
      {message}
    </p>
  );
}

/** Question + YesNo in one — used in diet + medical sections */
function YesNoField({ question, value, onChange, showError, dividerAbove = false }: {
  question:    string;
  value:       boolean | null;
  onChange:    (v: boolean) => void;
  showError:   boolean;
  dividerAbove?: boolean;
}) {
  return (
    <>
      {dividerAbove && <Divider />}
      <div>
        <Question>{question}</Question>
        <YesNo value={value} onChange={onChange} showError={showError} />
      </div>
    </>
  );
}

/** Styled number input */
function NumberInput({ value, onChange, placeholder, step: stepVal, min, max, hasError }: {
  value:        number | string;
  onChange:     (v: string) => void;
  placeholder?: string;
  step?:        string;
  min?:         number;
  max?:         number;
  hasError?:    boolean;
}) {
  return (
    <input
      type="number"
      placeholder={placeholder}
      step={stepVal ?? "1"}
      min={min ?? 0}
      max={max}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width:        "100%",
        background:   hasError ? "rgba(255,240,245,0.90)" : colors.bg.input,
        border:       `1.5px solid ${hasError ? "rgba(220,100,140,0.60)" : colors.border.medium}`,
        borderRadius: "14px",
        padding:      "12px 16px",
        fontSize:     fontSizes.md,
        fontFamily:   fonts.body,
        color:        colors.text.body,
        outline:      "none",
      }}
    />
  );
}

/** Styled select */
function Select({ value, onChange, children }: {
  value: string; onChange: (v: string) => void; children: React.ReactNode;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width:              "100%",
        background:         colors.bg.input,
        border:             `1.5px solid ${colors.border.medium}`,
        borderRadius:       "14px",
        padding:            "12px 16px",
        fontSize:           fontSizes.md,
        fontFamily:         fonts.body,
        color:              colors.text.body,
        outline:            "none",
        appearance:         "none",
        backgroundImage:    `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23b0a0c8' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
        backgroundRepeat:   "no-repeat",
        backgroundPosition: "right 14px center",
        backgroundSize:     "16px",
        cursor:             "pointer",
      }}
    >
      {children}
    </select>
  );
}

/** Yes / No toggle — null = unanswered */
function YesNo({ value, onChange, showError }: {
  value:     boolean | null;
  onChange:  (v: boolean) => void;
  showError: boolean;
}) {
  const opts = [
    { label: "No",  val: false, emoji: "✗", activeGrad: "linear-gradient(135deg,#c06870,#e07090)" },
    { label: "Yes", val: true,  emoji: "✓", activeGrad: gradients.primary },
  ];
  return (
    <div>
      <div className="flex gap-2">
        {opts.map(({ label, val, emoji, activeGrad }) => {
          const active = value === val;
          return (
            <button
              key={label}
              type="button"
              onClick={() => onChange(val)}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl font-medium transition-all duration-200"
              style={{
                fontSize:  fontSizes.md,
                fontFamily: fonts.body,
                background: active ? activeGrad : colors.bg.input,
                color:      active ? colors.white : colors.text.muted,
                border:     showError
                  ? "1.5px solid rgba(220,100,140,0.60)"
                  : active ? "1.5px solid transparent" : `1.5px solid ${colors.border.medium}`,
                boxShadow:  active ? shadows.orbSm : "none",
                cursor:     "pointer",
              }}
            >
              <span>{emoji}</span> {label}
            </button>
          );
        })}
      </div>
      <FieldError show={showError} message="Please select Yes or No" />
    </div>
  );
}

/** Radio-style pill group — null-safe */
function PillGroup<T extends string>({ options, value, onChange, showError }: {
  options:   { label: string; value: T; sub?: string }[];
  value:     T | null;
  onChange:  (v: T) => void;
  showError?: boolean;
}) {
  return (
    <div className="flex flex-col gap-2">
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className="flex items-center gap-3 px-4 py-3 rounded-2xl text-left transition-all duration-200"
            style={{
              fontFamily: fonts.body,
              background: active ? "rgba(155,110,200,0.12)" : colors.bg.pill,
              border:     showError && !value
                ? "1.5px solid rgba(220,100,140,0.50)"
                : active ? `1.5px solid ${colors.brand[500]}`
                : `1.5px solid ${colors.border.light}`,
              boxShadow: active ? "0 0 0 3px rgba(155,110,200,0.10)" : "none",
              cursor:    "pointer",
            }}
          >
            <div
              className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0"
              style={{
                borderColor: active ? colors.brand[500] : colors.border.strong,
                background:  active ? gradients.primary : "transparent",
              }}
            >
              {active && (
                <svg viewBox="0 0 24 24" fill="none" stroke={colors.white} strokeWidth={3} className="w-3 h-3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </div>
            <div>
              <p style={{ fontSize: fontSizes.md, fontWeight: 500, color: colors.text.heading }}>{opt.label}</p>
              {opt.sub && <p style={{ fontSize: fontSizes.xs, color: colors.text.faint, marginTop: 2 }}>{opt.sub}</p>}
            </div>
          </button>
        );
      })}
      {showError && !value && <FieldError show message="Please select an option" />}
    </div>
  );
}

/** Step progress bar */
function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between items-center">
        <span style={{ fontSize: fontSizes.sm, color: colors.text.faint, fontFamily: fonts.body }}>
          Step {current} of {total}
        </span>
        <span style={{ fontSize: fontSizes.sm, fontWeight: 500, color: colors.brand[600], fontFamily: fonts.body }}>
          {pct}%
        </span>
      </div>
      <div className="w-full rounded-full overflow-hidden" style={{ height: 6, background: colors.border.subtle }}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: gradients.progressBar }}
        />
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════════ */
export default function AssessmentForm() {
  const [f, setF]               = useState<FormData>(INITIAL_FORM);
  const [step, setStep]         = useState(1);
  const [attempted, setAttempted] = useState(false);
  const [stepError, setStepError] = useState("");
  const [loading, setLoading]   = useState(false);
  const [result, setResult]     = useState<any>(null);

  const set = (key: keyof FormData, value: any) => {
    setF((prev) => ({ ...prev, [key]: value }));
    setStepError("");
  };

  const tryNext = () => {
    setAttempted(true);
    const err = validateStep(step, f);
    if (err) { setStepError(err); return; }
    setAttempted(false);
    setStepError("");
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    setAttempted(false);
    setStepError("");
    setStep((s) => Math.max(s - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAttempted(true);
    const err = validateStep(step, f);
    if (err) { setStepError(err); return; }

    const token = localStorage.getItem("token");
    if (!token) { setStepError("You must be logged in to submit."); return; }

    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:3000/api/v1/assessments",
        {
          assessmentType: "interheart",
          answers: {
            ...f,
            age:                         Number(f.age),
            secondhandSmokeHoursPerWeek: f.secondhandSmokeHoursPerWeek ?? 0,
            waistHipRatio:               f.waistHipRatio ?? 0.9,
          },
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setResult(response.data.data);
    } catch {
      setStepError("Submission failed. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  if (result) return <AssessmentResult result={result} />;

  const E = attempted; // show field errors only after user tried to proceed

  return (
    <div className="font-body min-h-screen w-full flex items-start justify-center relative overflow-hidden" >

      <div className="relative z-10 w-full max-w-2xl px-4 py-10 lg:py-14">

        {/* ── Header ── */}
        <div className="flex flex-col gap-2 mb-8" style={{ animation: animations.preset.fadeInUp }}>
          <div className="flex items-center gap-2">
            <div
              className="flex items-center justify-center w-9 h-9 rounded-xl"
              style={{ background: gradients.primary, boxShadow: shadows.orbSm }}
            >
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
                <path d="M12 21C12 21 3 14.5 3 8.5C3 5.42 5.42 3 8.5 3C10.07 3 11.5 3.74 12 4.5C12.5 3.74 13.93 3 15.5 3C18.58 3 21 5.42 21 8.5C21 14.5 12 21 12 21Z"
                  fill={colors.white} fillOpacity="0.95" />
                <polyline points="6,10 8.5,10 9.8,7.5 11.5,13 13,9 14.2,10 18,10"
                  stroke={colors.pink[500]} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
            </div>
            <h1 className="font-display font-semibold" style={{ fontSize: fontSizes["4xl"], color: colors.text.heading, letterSpacing: "-0.01em" }}>
              Heart Risk Assessment
            </h1>
          </div>
          <p className="ml-11" style={{ fontSize: fontSizes.base, color: colors.text.faint, fontFamily: fonts.body }}>
            Based on the validated INTERHEART Modifiable Risk Score
          </p>
          <div className="mt-2">
            <ProgressBar current={step} total={TOTAL_STEPS} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          {/* Step error banner */}
          {stepError && (
            <div
              className="shake flex items-center gap-3 px-4 py-3 rounded-2xl"
              style={{
                background: "rgba(255,200,220,0.50)",
                border:     "1px solid rgba(220,100,140,0.35)",
                color:      "#a03060",
                fontSize:   fontSizes.base,
                fontFamily: fonts.body,
              }}
            >
              <AlertIcon />
              {stepError}
            </div>
          )}

          {/* ══ STEP 1 — About You ══ */}
          {step === 1 && (
            <StepWrapper>
              <Section number={1} title="About You" icon="👤">
                <div>
                  <Label>Your age</Label>
                  <NumberInput
                    value={f.age}
                    onChange={(v) => set("age", v)}
                    placeholder="Enter your age"
                    min={1} max={120}
                    hasError={E && (!f.age || Number(f.age) < 1)}
                  />
                  <FieldError show={E && (!f.age || Number(f.age) < 1)} message="Age is required" />
                </div>

                <Divider />

                <div>
                  <Question>What is your biological sex?</Question>
                  <PillGroup
                    value={f.sex}
                    onChange={(v) => set("sex", v)}
                    showError={E && !f.sex}
                    options={[
                      { label: "Male",   value: "male"   },
                      { label: "Female", value: "female" },
                    ]}
                  />
                </div>
              </Section>
            </StepWrapper>
          )}

          {/* ══ STEP 2 — Smoking ══ */}
          {step === 2 && (
            <StepWrapper>
              <Section number={2} title="Smoking" icon="🚬">
                <div>
                  <Question>Pick the description which best matches you:</Question>
                  <PillGroup
                    value={f.smokingStatus}
                    onChange={(v) => set("smokingStatus", v)}
                    showError={E && !f.smokingStatus}
                    options={[
                      { label: "I never smoked",  value: "never"   },
                      { label: "Former smoker",   value: "former",  sub: "Last smoked more than 12 months ago" },
                      { label: "Current smoker",  value: "current", sub: "Currently smoking or smoked in the last 12 months" },
                    ]}
                  />
                </div>

                {f.smokingStatus === "current" && (
                  <div>
                    <Label>How many cigarettes per day?</Label>
                    <Select value={String(f.cigarettesPerDay)} onChange={(v) => set("cigarettesPerDay", Number(v))}>
                      <option value="2">1–5 cigarettes per day</option>
                      <option value="4">6–10 cigarettes per day</option>
                      <option value="6">11–15 cigarettes per day</option>
                      <option value="7">16–20 cigarettes per day</option>
                      <option value="11">More than 20 cigarettes per day</option>
                    </Select>
                  </div>
                )}
              </Section>

              <Section number={3} title="Secondhand Smoke" icon="💨">
                <Question>
                  Over the past 12 months, what has been your typical exposure to other people's tobacco smoke?
                </Question>
                <PillGroup
                  value={f.secondhandSmokeHoursPerWeek === null ? null : f.secondhandSmokeHoursPerWeek > 0 ? "exposed" : "none"}
                  onChange={(v) => set("secondhandSmokeHoursPerWeek", v === "exposed" ? 1 : 0)}
                  showError={E && f.secondhandSmokeHoursPerWeek === null}
                  options={[
                    { label: "Less than 1 hour per week or no exposure",       value: "none"    },
                    { label: "One or more hours of secondhand smoke per week", value: "exposed" },
                  ]}
                />
              </Section>
            </StepWrapper>
          )}

          {/* ══ STEP 3 — Medical & Body ══ */}
          {step === 3 && (
            <StepWrapper>
              <Section number={4} title="Medical Conditions" icon="🏥">
                <YesNoField
                  question="Do you have diabetes mellitus?"
                  value={f.diabetes}
                  onChange={(v) => set("diabetes", v)}
                  showError={E && f.diabetes === null}
                />
                <YesNoField
                  question="Do you have high blood pressure (hypertension)?"
                  value={f.hypertension}
                  onChange={(v) => set("hypertension", v)}
                  showError={E && f.hypertension === null}
                  dividerAbove
                />
                <YesNoField
                  question="Have either or both of your biological parents had a heart attack?"
                  value={f.parentalHistory}
                  onChange={(v) => set("parentalHistory", v)}
                  showError={E && f.parentalHistory === null}
                  dividerAbove
                />
              </Section>

              <Section number={5} title="Body Shape" icon="📏">
                <Question>What is your waist-to-hip ratio?</Question>
                <div className="flex flex-col gap-1 mb-4" style={{ fontSize: fontSizes.sm, color: colors.text.faint, fontFamily: fonts.body }}>
                  <p><span style={{ fontWeight: 500, color: colors.text.muted }}>How to measure:</span></p>
                  <p>1. Measure the narrowest part of your waist (just above the belly button), breathing out gently.</p>
                  <p>2. Measure the widest part of your hips/buttocks.</p>
                  <p>3. Divide: Waist ÷ Hip = Ratio</p>
                </div>
                <PillGroup
                  value={
                    f.waistHipRatio === null ? null
                      : f.waistHipRatio < 0.873  ? "q1"
                      : f.waistHipRatio <= 0.963 ? "q23"
                      : "q4"
                  }
                  onChange={(v) => set("waistHipRatio", v === "q1" ? 0.85 : v === "q23" ? 0.92 : 0.97)}
                  showError={E && f.waistHipRatio === null}
                  options={[
                    { label: "Quartile 1 — Less than 0.873",    value: "q1"  },
                    { label: "Quartile 2 & 3 — 0.873 to 0.963", value: "q23" },
                    { label: "Quartile 4 — 0.964 or greater",   value: "q4"  },
                  ]}
                />
                <div className="mt-4">
                  <Label>Or enter your exact ratio</Label>
                  <NumberInput
                    value={f.waistHipRatio ?? ""}
                    onChange={(v) => set("waistHipRatio", v ? Number(v) : null)}
                    placeholder="e.g. 0.92"
                    step="0.01"
                    min={0} max={2}
                  />
                </div>
              </Section>
            </StepWrapper>
          )}

          {/* ══ STEP 4 — Psychosocial & Activity ══ */}
          {step === 4 && (
            <StepWrapper>
              <Section number={6} title="Stress & Mental Health" icon="🧠">
                <div>
                  <Question>How often have you felt work or home life stress in the last year?</Question>
                  <PillGroup
                    value={f.stress}
                    onChange={(v) => set("stress", v)}
                    showError={E && !f.stress}
                    options={[
                      { label: "Never or some periods of stress", value: "never"           },
                      { label: "Several periods of stress",       value: "some_periods"    },
                      { label: "Permanent / constant stress",     value: "several_periods" },
                    ]}
                  />
                </div>
                <YesNoField
                  question="During the past 12 months, was there ever a time when you felt sad, blue, or depressed for two weeks or more in a row?"
                  value={f.depression}
                  onChange={(v) => set("depression", v)}
                  showError={E && f.depression === null}
                  dividerAbove
                />
              </Section>

              <Section number={7} title="Physical Activity" icon="🏃">
                <Question>How active are you during your leisure time?</Question>
                <PillGroup
                  value={f.physicalActivity}
                  onChange={(v) => set("physicalActivity", v)}
                  showError={E && !f.physicalActivity}
                  options={[
                    { label: "Mainly sedentary or mild exercise",       value: "sedentary", sub: "Minimal effort"   },
                    { label: "Moderate or strenuous physical activity", value: "moderate",  sub: "In leisure time"  },
                  ]}
                />
              </Section>
            </StepWrapper>
          )}

          {/* ══ STEP 5 — Diet ══ */}
          {step === 5 && (
            <StepWrapper>
              <Section number={8} title="Dietary Habits" icon="🥗">
                <p style={{ fontSize: fontSizes.base, color: colors.text.faint, fontFamily: fonts.body, marginTop: -4 }}>
                  Answer every question below before submitting.
                </p>

                {DIET_QUESTIONS.map(({ question, field }, i) => (
                  <YesNoField
                    key={field}
                    question={question}
                    value={f[field] as boolean | null}
                    onChange={(v) => set(field, v)}
                    showError={E && f[field] === null}
                    dividerAbove={i > 0}
                  />
                ))}
              </Section>
            </StepWrapper>
          )}

          {/* ── Navigation ── */}
          <div className="flex gap-3">
            {step > 1 && (
              <button type="button" onClick={goBack} className="mh-btn-nav mh-btn-nav-back">
                <ArrowLeftIcon /> Back
              </button>
            )}

            {step < TOTAL_STEPS ? (
              <button type="button" onClick={tryNext} className="mh-btn-nav mh-btn-nav-continue">
                Continue <ArrowRightIcon />
              </button>
            ) : (
              <button type="submit" className="mh-btn-primary" disabled={loading} style={{ flex: 1 }}>
                {loading
                  ? <><SpinnerIcon /> Calculating your score…</>
                  : <>Submit Assessment <ArrowRightIcon /></>}
              </button>
            )}
          </div>

          {/* Step dot indicators */}
          <div className="flex justify-center gap-2 mt-1">
            {Array.from({ length: TOTAL_STEPS }).map((_, i) => {
              const dotStep  = i + 1;
              const isActive = dotStep === step;
              const isPast   = dotStep < step;
              return (
                <div
                  key={i}
                  onClick={() => {
                    if (!isPast) return;
                    setAttempted(false);
                    setStepError("");
                    setStep(dotStep);
                  }}
                  title={isPast ? `Back to step ${dotStep}` : undefined}
                  style={{
                    width:        isActive ? 20 : 8,
                    height:       8,
                    borderRadius: 99,
                    background:   isActive ? gradients.progressBar : isPast ? "rgba(155,110,200,0.40)" : colors.border.subtle,
                    cursor:       isPast ? "pointer" : "default",
                    opacity:      isActive ? 1 : isPast ? 0.8 : 0.4,
                    transition:   "width 0.3s, background 0.3s",
                  }}
                />
              );
            })}
          </div>

        </form>
      </div>
    </div>
  );
}