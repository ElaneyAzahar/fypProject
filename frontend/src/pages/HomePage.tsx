import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { colors, fonts, fontSizes, animations, styles } from "./Theme";
import PageBlobs      from "../components/PageBlobs";
import HeartOrb       from "../components/HeartOrb";
import BrandWordmark  from "../components/Brandwordmark";
import FooterNote     from "../components/FooterNote";

/* ════════════════════════════════════════
   AuthButtons
════════════════════════════════════════ */
function AuthButtons({
  onLogin,
  onRegister,
  size = "md",
}: {
  onLogin:    () => void;
  onRegister: () => void;
  size?:      "md" | "lg";
}) {
  const padding  = size === "lg" ? "16px 0" : "14px 0";
  const fontSize = size === "lg" ? fontSizes.xl : fontSizes.lg;

  return (
    <div className="flex flex-col gap-3 w-full">
      <button onClick={onLogin}    className="mh-btn-primary" style={{ padding, fontSize }}>Log In</button>
      <button onClick={onRegister} className="mh-btn-ghost"   style={{ padding, fontSize }}>Create Account</button>
    </div>
  );
}

/* ════════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════════ */
export default function HomePage() {
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const goLogin    = () => navigate("/login");
  const goRegister = () => navigate("/register");

  const mountedStyle = {
    opacity:    mounted ? 1 : 0,
    transform:  mounted ? "translateY(0)" : "translateY(24px)",
    transition: `opacity ${animations.duration.slower} ease, transform ${animations.duration.slower} ease`,
  };

  return (
    <div
      className="font-body min-h-screen w-full flex items-center justify-center overflow-hidden relative"
      style={styles.page}
    >
      <PageBlobs />

      {/* ══════════════════════════════
          MOBILE  (< lg)
      ══════════════════════════════ */}
      <div
        className="lg:hidden relative z-10 flex flex-col items-center justify-between py-14 px-8"
        style={{
          width:     "min(92vw, 380px)",
          minHeight: "min(680px, 88vh)",
          ...styles.cardLg,
          ...mountedStyle,
        }}
      >
        <div />

        {/* Orb + brand + tagline */}
        <div className="flex flex-col items-center gap-7 w-full">
          <div style={{ animation: animations.preset.floatFadeIn }}>
            <HeartOrb size={168} />
          </div>

          <div style={{ animation: animations.preset.fadeInUpD2 }}>
            <BrandWordmark size="sm" />
          </div>

          <div style={{ width: 40, ...styles.dividerH }} />

          <p
            className="text-center leading-relaxed"
            style={{
              maxWidth:   220,
              fontSize:   fontSizes.base,
              color:      colors.text.faint,
              fontFamily: fonts.body,
              animation:  animations.preset.fadeInUpD3,
            }}
          >
            Monitor, understand, and nurture your heart health — every beat matters.
          </p>
        </div>

        {/* Buttons */}
        <div style={{ animation: animations.preset.fadeInUpD4, width: "100%", marginTop: 24 }}>
          <AuthButtons onLogin={goLogin} onRegister={goRegister} />
        </div>
<br></br>
        <FooterNote absolute={false} />
      </div>

      {/* ══════════════════════════════
          DESKTOP  (≥ lg)
      ══════════════════════════════ */}
      <div
        className="hidden lg:flex w-full min-h-screen relative z-10"
        style={{ opacity: mounted ? 1 : 0, transition: `opacity ${animations.duration.slower} ease` }}
      >
        {/* LEFT — brand panel */}
        <div className="flex-1 flex flex-col items-center justify-center gap-10 px-16 py-20 relative">
          <div style={{ animation: animations.preset.floatFadeIn }}>
            <HeartOrb size={256} />
          </div>

          <div style={{ animation: animations.preset.fadeInUpD2 }}>
            <BrandWordmark size="lg" />
          </div>

          <FooterNote />
        </div>

        {/* Vertical divider */}
        <div style={styles.dividerV} />

        {/* RIGHT — auth card */}
        <div className="flex-1 flex flex-col items-center justify-center gap-8 px-16 py-20">
          <div
            className="w-full flex flex-col gap-8"
            style={{
              maxWidth:  430,
              ...styles.card,
              padding:   "40px",
              animation: animations.preset.fadeInUpD3,
            }}
          >
            {/* Heading */}
            <div className="flex flex-col gap-2">
              <h2
                className="font-display font-semibold"
                style={{ fontSize: fontSizes["5xl"], color: colors.text.heading, lineHeight: 1.1 }}
              >
                Welcome back
              </h2>
              <p style={{ fontSize: fontSizes.md, color: colors.text.faint, fontFamily: fonts.body }}>
                Sign in to your account or create a new one to get started.
              </p>
            </div>

            <div style={styles.dividerH} />

            <AuthButtons onLogin={goLogin} onRegister={goRegister} size="lg" />

            <div style={styles.dividerH} />

            {/* Tagline */}
            <p
              className="text-center"
              style={{ fontSize: fontSizes.sm, color: colors.text.faint, fontFamily: fonts.body, lineHeight: 1.6 }}
            >
              Every heartbeat tells a story.{" "}
              <span style={{ color: colors.brand[500], fontWeight: 500 }}>
                Start tracking yours.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}