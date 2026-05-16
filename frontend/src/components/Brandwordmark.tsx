/**
 * BrandWordmark — "MyHeart360" logo text + tagline.
 * "360" renders in heart red. Everything else is brand blue/navy.
 */

import { colors, fonts, fontSizes } from "../pages/Theme";

interface BrandWordmarkProps {
  size?:     "sm" | "lg";
  tagline?:  string;
  centered?: boolean;
}

export default function BrandWordmark({
  size     = "sm",
  tagline  = "Your gentle heart companion",
  centered = true,
}: BrandWordmarkProps) {
  const titleSize    = size === "lg" ? fontSizes["6xl"] : fontSizes["4xl"];
  const subtitleSize = size === "lg" ? fontSizes["2xl"] : fontSizes.md;

  return (
    <div className={`flex flex-col gap-2 ${centered ? "items-center" : ""}`}>
      <h1
        className="font-display font-semibold"
        style={{
          fontSize:      titleSize,
          color:         colors.text.heading,
          letterSpacing: "-0.02em",
          lineHeight:    1,
        }}
      >
        MyHeart<span style={{ color: colors.pink[500] }}>360</span>
      </h1>

      {tagline && (
        <p
          className="font-display"
          style={{
            fontSize:   subtitleSize,
            color:      colors.text.faint,
            fontStyle:  "italic",
            fontFamily: fonts.display,
          }}
        >
          {tagline}
        </p>
      )}
    </div>
  );
}