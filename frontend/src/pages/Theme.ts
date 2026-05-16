/**
 * MyHeart360 — Design System Theme
 * Single source of truth for colours, gradients, fonts, shadows, radii, and animations.
 *
 * Usage:
 *   import { colors, gradients, shadows, styles } from "@/theme";
 *   import { globalCss } from "@/theme";   // inject once in App.tsx only
 */

import type React from "react";

/* ════════════════════════════════════════
   COLOURS
════════════════════════════════════════ */
export const colors = {
  brand: {
    50:  "#f6f1fd",
    100: "#ede6f8",
    200: "#d8c4f0",
    300: "#c4aee8",
    400: "#b099d8",
    500: "#9b6ec8",  // primary purple
    600: "#7c3aed",  // active / accent
    700: "#5a3a7a",  // subheadings
    800: "#4a3568",  // headings
    900: "#2e1f4a",
  },
  pink: {
    300: "#e8c4ec",
    400: "#d4b8f0",
    500: "#c06ab0",  // primary pink
    600: "#b06ab3",  // logo accent
    700: "#a0409a",
  },
  text: {
    heading:     "#4a3568",
    subheading:  "#5a3a7a",
    body:        "#5a4a7a",
    muted:       "#7a6a9a",
    placeholder: "#b8aad0",
    faint:       "#b0a0c8",
    disabled:    "#c4aee8",
  },
  bg: {
    page:       "#ede6f8",
    card:       "rgba(250,247,255,0.85)",
    cardSolid:  "#f6f1fd",
    input:      "rgba(245,241,255,0.80)",
    inputFocus: "rgba(255,255,255,0.95)",
    overlay:    "rgba(250,247,255,0.92)",
    pill:       "rgba(245,241,255,0.60)",
    pillHover:  "rgba(255,255,255,0.85)",
  },
  border: {
    subtle: "rgba(196,174,232,0.25)",
    light:  "rgba(196,174,232,0.35)",
    medium: "rgba(196,174,232,0.45)",
    strong: "rgba(196,174,232,0.60)",
    white:  "rgba(255,255,255,0.70)",
  },
  risk: {
    low:      { base: "#4caf86", light: "rgba(76,175,134,0.12)",  border: "rgba(76,175,134,0.35)",  glow: "rgba(76,175,134,0.30)",  gradient: "linear-gradient(135deg,#4caf86,#2d9e6e)" },
    moderate: { base: "#e09a2e", light: "rgba(224,154,46,0.12)",  border: "rgba(224,154,46,0.35)",  glow: "rgba(224,154,46,0.30)",  gradient: "linear-gradient(135deg,#e09a2e,#c97d10)" },
    high:     { base: "#d94f70", light: "rgba(217,79,112,0.12)",  border: "rgba(217,79,112,0.35)",  glow: "rgba(217,79,112,0.30)",  gradient: "linear-gradient(135deg,#d94f70,#b03058)" },
  },
  white: "#ffffff",
} as const;


/* ════════════════════════════════════════
   GRADIENTS
════════════════════════════════════════ */
export const gradients = {
  primary:       "linear-gradient(135deg, #9b6ec8 0%, #c06ab0 100%)",
  orb:           "linear-gradient(135deg, #d4b8f0 0%, #f0b0d4 60%, #e8c4ec 100%)",
  dividerH:      "linear-gradient(90deg, transparent, rgba(196,174,232,0.50), transparent)",
  dividerV:      "linear-gradient(to bottom, transparent, rgba(196,174,232,0.50), transparent)",
  progressBar:   "linear-gradient(90deg, #9b6ec8, #c06ab0)",
  riskTrackLow:  "linear-gradient(90deg, #4caf86, #81d4a8)",
  riskTrackMid:  "linear-gradient(90deg, #e0c040, #e09a2e)",
  riskTrackHigh: "linear-gradient(90deg, #e07060, #d94f70)",
} as const;


/* ════════════════════════════════════════
   TYPOGRAPHY
════════════════════════════════════════ */
export const fonts = {
  display:      "'Cormorant Garamond', Georgia, serif",
  body:         "'DM Sans', sans-serif",
  googleImport: `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');`,
} as const;

export const fontSizes = {
  xs:   "11px",
  sm:   "12px",
  base: "13px",
  md:   "14px",
  lg:   "15px",
  xl:   "16px",
  "2xl": "18px",
  "3xl": "24px",
  "4xl": "30px",
  "5xl": "38px",
  "6xl": "52px",
  "7xl": "58px",
} as const;


/* ════════════════════════════════════════
   SHADOWS
════════════════════════════════════════ */
export const shadows = {
  card:       "0 20px 60px rgba(140,100,200,0.14), 0 2px 8px rgba(180,140,220,0.08)",
  cardSm:     "0 4px 24px rgba(140,100,200,0.08)",
  cardLg:     "0 30px 80px rgba(140,100,200,0.20), 0 2px 8px rgba(180,140,220,0.10)",
  nav:        "0 2px 16px rgba(140,100,200,0.07)",
  navMobile:  "0 2px 12px rgba(140,100,200,0.06)",
  tabBar:     "0 -4px 20px rgba(140,100,200,0.08)",
  btnPrimary: "0 6px 22px rgba(160,100,200,0.36)",
  btnHover:   "0 10px 28px rgba(160,100,200,0.44)",
  orb:        "0 8px 32px rgba(180,110,220,0.35)",
  orbSm:      "0 4px 14px rgba(155,110,200,0.30)",
  inputFocus: "0 0 0 3px rgba(176,106,179,0.12)",
} as const;


/* ════════════════════════════════════════
   BORDER RADIUS
════════════════════════════════════════ */
export const radius = {
  sm:   "10px",
  md:   "14px",
  lg:   "16px",
  xl:   "20px",
  "2xl": "24px",
  "3xl": "28px",
  "4xl": "32px",
  "5xl": "38px",
  pill: "99px",
  full: "50%",
} as const;


/* ════════════════════════════════════════
   SPACING
════════════════════════════════════════ */
export const spacing = {
  1: "4px",  2: "8px",  3: "12px", 4: "16px",
  5: "20px", 6: "24px", 7: "28px", 8: "32px",
  10: "40px", 12: "48px", 14: "56px", 16: "64px",
} as const;


/* ════════════════════════════════════════
   ANIMATIONS
════════════════════════════════════════ */
export const animations = {
  keyframes: `
    @keyframes fadeInUp  { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn    { from { opacity:0; } to { opacity:1; } }
    @keyframes floatY    { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-10px); } }
    @keyframes ringPulse { 0%,100% { transform:translate(-50%,-50%) scale(1); opacity:0.22; } 50% { transform:translate(-50%,-50%) scale(1.06); opacity:0.11; } }
    @keyframes pulseRing { 0% { transform:scale(1); opacity:0.6; } 100% { transform:scale(1.18); opacity:0; } }
    @keyframes shake     { 0%,100% { transform:translateX(0); } 20%,60% { transform:translateX(-6px); } 40%,80% { transform:translateX(6px); } }
    @keyframes spin      { to { transform:rotate(360deg); } }
  `,
  /** Ready-to-use animation strings for the style prop */
  preset: {
    float:      "floatY 4.2s ease-in-out infinite",
    fadeIn:     "fadeIn 0.8s ease both",
    fadeInUp:   "fadeInUp 0.7s ease both",
    fadeInUpD1: "fadeInUp 0.7s ease 0.1s both",
    fadeInUpD2: "fadeInUp 0.7s ease 0.2s both",
    fadeInUpD3: "fadeInUp 0.7s ease 0.35s both",
    fadeInUpD4: "fadeInUp 0.7s ease 0.5s both",
    floatFadeIn:"floatY 4.2s ease-in-out infinite, fadeIn 0.8s ease both",
    spin:       "spin 0.8s linear infinite",
    shake:      "shake 0.4s ease",
  },
  duration: {
    fast:   "0.15s",
    normal: "0.22s",
    medium: "0.35s",
    slow:   "0.5s",
    slower: "0.7s",
  },
} as const;


/* ════════════════════════════════════════
   REUSABLE STYLE OBJECTS
════════════════════════════════════════ */
export const styles = {
  /** Full-page background */
  page: {
    background: colors.bg.page,
    minHeight:  "100vh",
    width:      "100%",
  } as React.CSSProperties,

  /** Frosted glass card */
  card: {
    background:     colors.bg.card,
    backdropFilter: "blur(20px)",
    border:         `1px solid ${colors.border.white}`,
    boxShadow:      shadows.card,
    borderRadius:   radius["4xl"],
  } as React.CSSProperties,

  /** Smaller frosted card (sections, info banners, reference cards) */
  cardSm: {
    background:     colors.bg.card,
    backdropFilter: "blur(16px)",
    border:         `1px solid ${colors.border.white}`,
    boxShadow:      shadows.cardSm,
    borderRadius:   radius["3xl"],
  } as React.CSSProperties,

  /** Larger frosted card (e.g. mobile pill card) */
  cardLg: {
    background:     `linear-gradient(175deg, ${colors.brand[50]} 0%, #f1ebfa 50%, #ede5f8 100%)`,
    border:         `1px solid ${colors.border.white}`,
    boxShadow:      shadows.cardLg,
    borderRadius:   radius["5xl"],
  } as React.CSSProperties,

  /** Sticky nav bar */
  navbar: {
    height:         64,
    background:     colors.bg.overlay,
    backdropFilter: "blur(16px)",
    borderBottom:   `1px solid ${colors.border.subtle}`,
    boxShadow:      shadows.nav,
  } as React.CSSProperties,

  /** Brand logo orb container */
  orb: {
    background:     gradients.primary,
    boxShadow:      shadows.orbSm,
    borderRadius:   radius.xl,
    display:        "flex",
    alignItems:     "center",
    justifyContent: "center",
  } as React.CSSProperties,

  /** Horizontal rule */
  dividerH: {
    height:     1,
    background: gradients.dividerH,
  } as React.CSSProperties,

  /** Vertical rule (for split layouts) */
  dividerV: {
    width:      1,
    margin:     "64px 0",
    alignSelf:  "stretch",
    background: gradients.dividerV,
  } as React.CSSProperties,

  /**
   * Background blob — supports all four positions.
   * Pass only the sides you need; omit the rest.
   */
  blob: (
    color:   string,
    size:    number,
    pos:     { top?: number | string; bottom?: number | string; left?: number | string; right?: number | string },
    opacity  = 0.65,
    blur     = 70,
  ): React.CSSProperties => ({
    position:      "absolute",
    width:         size,
    height:        size,
    borderRadius:  "50%",
    background:    color,
    opacity,
    filter:        `blur(${blur}px)`,
    pointerEvents: "none",
    ...pos,
  }),
};


/* ════════════════════════════════════════
   GLOBAL CSS
   Inject ONCE in App.tsx:  <style>{globalCss}</style>
════════════════════════════════════════ */
export const globalCss = `
  ${fonts.googleImport}
  ${animations.keyframes}

  *, *::before, *::after { box-sizing: border-box; }

  .font-display { font-family: ${fonts.display}; }
  .font-body    { font-family: ${fonts.body}; }

  /* ── Inputs ── */
  .mh-input {
    width: 100%;
    background: ${colors.bg.input};
    border: 1.5px solid ${colors.border.medium};
    border-radius: ${radius.md};
    padding: 13px 14px 13px 42px;
    font-size: ${fontSizes.md};
    font-family: ${fonts.body};
    color: ${colors.text.body};
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
  }
  .mh-input::placeholder { color: ${colors.text.placeholder}; }
  .mh-input:focus {
    border-color: ${colors.pink[600]};
    background: ${colors.bg.inputFocus};
    box-shadow: ${shadows.inputFocus};
  }

  /* ── Buttons ── */
  .mh-btn-primary {
    background: ${gradients.primary};
    box-shadow: ${shadows.btnPrimary};
    color: ${colors.white};
    border: none;
    border-radius: ${radius.lg};
    cursor: pointer;
    font-family: ${fonts.body};
    font-size: ${fontSizes.lg};
    font-weight: 500;
    padding: 14px 0;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s;
  }
  .mh-btn-primary:hover:not(:disabled)  { transform: translateY(-2px); box-shadow: ${shadows.btnHover}; }
  .mh-btn-primary:active:not(:disabled) { transform: scale(0.97); }
  .mh-btn-primary:disabled              { opacity: 0.75; cursor: not-allowed; }

  .mh-btn-ghost {
    background: rgba(255,255,255,0.60);
    backdrop-filter: blur(8px);
    border: 1.5px solid ${colors.border.strong};
    color: ${colors.brand[500]};
    border-radius: ${radius.lg};
    cursor: pointer;
    font-family: ${fonts.body};
    font-size: ${fontSizes.lg};
    font-weight: 500;
    padding: 14px 0;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: transform 0.15s, background 0.15s;
  }
  .mh-btn-ghost:hover  { background: rgba(255,255,255,0.88); transform: translateY(-2px); }
  .mh-btn-ghost:active { transform: scale(0.97); }

  /* ── Card ── */
  .mh-card {
    background: ${colors.bg.card};
    backdrop-filter: blur(20px);
    border: 1px solid ${colors.border.white};
    box-shadow: ${shadows.card};
    border-radius: ${radius["4xl"]};
  }

  /* ── Nav ── */
  .nav-link-desktop {
    position: relative;
    display: flex; align-items: center; gap: 7px;
    padding: 7px 14px;
    border-radius: ${radius.sm};
    font-size: 13.5px; font-weight: 500;
    font-family: ${fonts.body};
    color: ${colors.text.muted};
    text-decoration: none; white-space: nowrap;
    transition: color 0.15s, background 0.15s;
  }
  .nav-link-desktop:hover  { color: ${colors.text.subheading}; background: rgba(180,140,220,0.10); }
  .nav-link-desktop.active { color: ${colors.brand[600]}; background: rgba(180,140,220,0.15); }
  .nav-link-desktop.active::after {
    content: ''; position: absolute;
    bottom: 2px; left: 50%; transform: translateX(-50%);
    width: 18px; height: 2px; border-radius: 2px;
    background: ${gradients.progressBar};
  }

  .tab-item {
    display: flex; flex-direction: column; align-items: center; gap: 3px;
    flex: 1; padding: 10px 0 8px;
    font-size: 10px; font-weight: 500; font-family: ${fonts.body};
    color: ${colors.text.faint};
    text-decoration: none;
    transition: color 0.15s; position: relative;
  }
  .tab-item.active { color: ${colors.brand[600]}; }
  .tab-item.active::before {
    content: ''; position: absolute;
    top: 0; left: 50%; transform: translateX(-50%);
    width: 28px; height: 2.5px; border-radius: 0 0 4px 4px;
    background: ${gradients.progressBar};
  }

  /* ── Form label ── */
  .mh-label {
    font-size: ${fontSizes.sm};
    font-weight: 500;
    font-family: ${fonts.body};
    color: ${colors.text.muted};
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  /* ── Error banner ── */
  .mh-error {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
    border-radius: ${radius.md};
    font-size: ${fontSizes.base};
    font-family: ${fonts.body};
    background: rgba(255,200,220,0.45);
    border: 1px solid rgba(220,100,140,0.30);
    color: #a03060;
  }

  /* ── Ring (concentric decoration) ── */
  .mh-ring {
    position: absolute;
    border-radius: 50%;
    border: 1px solid ${colors.brand[300]};
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
    animation: ringPulse 3.5s ease-in-out infinite;
  }

  /* ── Auth link ── */
  .mh-auth-link {
    color: #8060b8;
    font-weight: 500;
    text-decoration: none;
    font-family: ${fonts.body};
    transition: opacity 0.15s;
  }
  .mh-auth-link:hover { opacity: 0.75; }

  /* ── Assessment step animation ── */
  .af-step { animation: fadeInUp 0.3s ease both; }

  /* ── Assessment nav buttons ── */
  .mh-btn-nav {
    flex: 1;
    padding: 13px;
    border-radius: ${radius.md};
    font-family: ${fonts.body};
    font-size: ${fontSizes.md};
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    cursor: pointer;
    transition: transform 0.12s, box-shadow 0.15s;
  }
  .mh-btn-nav:active { transform: scale(0.97); }

  .mh-btn-nav-back {
    background: ${colors.bg.input};
    border: 1.5px solid ${colors.border.medium};
    color: ${colors.text.muted};
  }
  .mh-btn-nav-back:hover { background: ${colors.bg.pillHover}; }

  .mh-btn-nav-continue {
    background: ${gradients.primary};
    border: none;
    color: ${colors.white};
    box-shadow: ${shadows.btnPrimary};
  }
  .mh-btn-nav-continue:hover { box-shadow: ${shadows.btnHover}; transform: translateY(-1px); }

  /* ── Result page action buttons (flex:1, custom padding) ── */
  .mh-btn-result {
    flex: 1;
    padding: 14px 24px;
    width: auto;
  }

  /* ── Utilities ── */
  .shake        { animation: ${animations.preset.shake}; }
  .animate-spin { animation: ${animations.preset.spin}; }
  .animate-float{ animation: ${animations.preset.float}; }

  select {
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23b0a0c8' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 14px center;
    background-size: 16px;
  }
`;

/* ── Default export for convenience ── */
const theme = { colors, gradients, fonts, fontSizes, shadows, radius, spacing, animations, styles, globalCss };
export default theme;