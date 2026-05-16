/**
 * FooterNote — "© MyHeart360 2026" copyright line.
 * Used at the bottom of every page.
 *
 * Props:
 *   absolute — position absolute (for desktop panels, default true)
 *
 * Usage:
 *   import FooterNote from "@/components/ui/FooterNote";
 *   <FooterNote />                  // absolute bottom-8 (desktop panels)
 *   <FooterNote absolute={false} /> // inline (mobile cards)
 */

import { colors, fonts, fontSizes } from "../pages/Theme";

export default function FooterNote({ absolute = true }: { absolute?: boolean }) {
  return (
    <p
      className={`tracking-widest uppercase ${absolute ? "absolute bottom-8" : ""}`}
      style={{
        fontSize:   fontSizes.xs,
        color:      colors.text.disabled,
        fontFamily: fonts.body,
      }}
    >
      © MyHeart360 2026
    </p>
  );
}