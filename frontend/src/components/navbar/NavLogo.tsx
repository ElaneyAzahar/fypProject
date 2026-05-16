import { Link } from "react-router-dom";
import { HeartIcon } from "./icons";

export default function NavLogo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2 flex-shrink-0 no-underline"
    >
      <div
        className="flex items-center justify-center w-8 h-8 rounded-xl"
        style={{
          background: "linear-gradient(135deg,#9b6ec8,#c06ab0)",
          boxShadow: "0 3px 12px rgba(160,100,200,0.30)",
        }}
      >
        <HeartIcon />
      </div>

      <span
        className="font-semibold text-[#4a3568]"
        style={{
          fontSize: 20,
          letterSpacing: "-0.01em",
          fontFamily: "'Cormorant Garamond', Georgia, serif",
        }}
      >
        MyHeart<span style={{ color: "#b06ab3" }}>360</span>
      </span>
    </Link>
  );
}