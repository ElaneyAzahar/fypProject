/**
 * HeartOrb — animated concentric rings with a floating gradient heart orb.
 * Used on HomePage, LoginPage, RegisterPage, and AssessmentPage.
 *
 * Props:
 *   size      — diameter in px (default 180)
 *   withRings — show the 4 animated concentric rings (default true)
 *   animate   — float animation on the orb (default true)
 *
 * Usage:
 *   import HeartOrb from "@/components/ui/HeartOrb";
 *   <HeartOrb size={256} />
 *   <HeartOrb size={72} withRings={false} />   // plain orb, no rings
 */

import { colors, gradients, shadows, animations } from "../pages/Theme";

interface HeartOrbProps {
  size?:      number;
  withRings?: boolean;
  animate?:   boolean;
}

/* ── Single concentric ring ── */
function Ring({ size, opacity, delay }: { size: number; opacity: number; delay: string }) {
  return (
    <div
      className="mh-ring"
      style={{ width: size, height: size, opacity, animationDelay: delay }}
    />
  );
}

export default function HeartOrb({ size = 180, withRings = true, animate = true }: HeartOrbProps) {
  const orbSize = size * 0.32;

  return (
    <div
      className="relative flex items-center justify-center flex-shrink-0"
      style={{ width: size, height: size }}
    >
      {/* Concentric rings */}
      {withRings && (
        <>
          <div
            className="absolute rounded-full"
            style={{ width: size,        height: size,        border: `1px solid rgba(180,140,220,0.18)` }}
          />
          <div
            className="absolute rounded-full"
            style={{ width: size * 0.8,  height: size * 0.8,  border: `1px solid rgba(180,140,220,0.28)` }}
          />
          <div
            className="absolute rounded-full"
            style={{ width: size * 0.62, height: size * 0.62, border: `1px solid rgba(180,140,220,0.38)` }}
          />
          <div
            className="absolute rounded-full"
            style={{ width: size * 0.455,height: size * 0.455,border: `1px solid rgba(180,140,220,0.48)` }}
          />

          {/* Pulse ring */}
          <div
            className="absolute rounded-full animate-ping"
            style={{
              width:  size * 0.455,
              height: size * 0.455,
              border: `1px solid ${colors.brand[300]}`,
              animationDuration: "2.6s",
              opacity: 0.45,
            }}
          />
        </>
      )}

      {/* Animated rings (for desktop login/register panel) */}
      {withRings === false && (
        <>
          <Ring size={size}        opacity={0.18} delay="0s"   />
          <Ring size={size * 0.8}  opacity={0.26} delay="0.4s" />
          <Ring size={size * 0.62} opacity={0.35} delay="0.8s" />
          <Ring size={size * 0.455}opacity={0.45} delay="1.2s" />
        </>
      )}

      {/* Centre orb */}
      <div
        className="relative z-10 rounded-full flex items-center justify-center"
        style={{
          width:      orbSize,
          height:     orbSize,
          background: gradients.orb,
          boxShadow:  shadows.orb,
          animation:  animate ? animations.preset.float : undefined,
        }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          style={{ width: orbSize * 0.52, height: orbSize * 0.52 }}
        >
          <path
            d="M12 21C12 21 3 14.5 3 8.5C3 5.42 5.42 3 8.5 3C10.07 3 11.5 3.74 12 4.5C12.5 3.74 13.93 3 15.5 3C18.58 3 21 5.42 21 8.5C21 14.5 12 21 12 21Z"
            fill={colors.white}
            fillOpacity="0.96"
          />
          <polyline
            points="6,10 8,10 9.5,7.5 11,12 12.5,9 14,10 18,10"
            stroke={colors.pink[500]}
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );
}