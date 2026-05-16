import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

import { colors, fonts, fontSizes, animations, styles } from "./Theme";
import { UserIcon, EmailIcon, LockIcon, EyeIcon,
  ArrowRightIcon, SpinnerIcon, AlertIcon, CheckIcon } from "../components/Icons";
import PageBlobs      from "../components/PageBlobs";
import HeartOrb       from "../components/HeartOrb";
import BrandWordmark  from "../components/Brandwordmark";
import FooterNote     from "../components/FooterNote";




/* ════════════════════════════════════════
   TYPES
════════════════════════════════════════ */
interface Role {
  value:       string;
  label:       string;
  description: string;
  icon:        string;
}

interface RegisterFormProps {
  name:        string; setName:       (v: string)  => void;
  email:       string; setEmail:      (v: string)  => void;
  password:    string; setPassword:   (v: string)  => void;
  confirmPw:   string; setConfirmPw:  (v: string)  => void;
  role:        string; setRole:       (v: string)  => void;
  showPw:      boolean; setShowPw:    (v: boolean) => void;
  showCpw:     boolean; setShowCpw:   (v: boolean) => void;
  loading:     boolean;
  error:       string;
  onSubmit:    (e: React.FormEvent) => void;
  roles:       Role[];
}

/* ════════════════════════════════════════
   RoleCard
════════════════════════════════════════ */
function RoleCard({ value, label, description, icon, selected, onClick }: {
  value: string; label: string; description: string; icon: string;
  selected: boolean; onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-start gap-3 w-full text-left rounded-2xl p-4 transition-all duration-200"
      style={{
        background: selected ? colors.bg.pill : "rgba(245,241,255,0.60)",
        border:     selected ? `1.5px solid ${colors.brand[500]}` : `1.5px solid ${colors.border.light}`,
        boxShadow:  selected ? `0 0 0 3px rgba(155,110,200,0.10)` : "none",
        cursor:     "pointer",
      }}
    >
      <span className="text-xl flex-shrink-0 mt-0.5">{icon}</span>
      <div className="flex-1 min-w-0">
        <p style={{ fontSize: fontSizes.base, fontWeight: 600, color: colors.text.heading, fontFamily: fonts.body }}>
          {label}
        </p>
        <p style={{ fontSize: fontSizes.xs, color: colors.text.faint, marginTop: 2, lineHeight: 1.4, fontFamily: fonts.body }}>
          {description}
        </p>
      </div>
      <div
        className="flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5"
        style={{
          borderColor: selected ? colors.brand[500] : colors.border.strong,
          background:  selected ? styles.orb.background : "transparent",
          color:       colors.white,
        }}
      >
        {selected && <CheckIcon />}
      </div>
    </button>
  );
}

/* ════════════════════════════════════════
   Password strength helper
════════════════════════════════════════ */
function getStrength(pw: string): { score: number; label: string; color: string } {
  if (!pw) return { score: 0, label: "", color: "transparent" };
  let score = 0;
  if (pw.length >= 8)            score++;
  if (/[A-Z]/.test(pw))         score++;
  if (/[0-9]/.test(pw))         score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map = [
    { label: "Weak",   color: "#e05080" },
    { label: "Fair",   color: "#e09050" },
    { label: "Good",   color: "#7cc0a0" },
    { label: "Strong", color: "#5aaa80" },
  ];
  return { score, ...map[Math.min(score - 1, 3)] };
}

/* ════════════════════════════════════════
   AccountLink
════════════════════════════════════════ */
function AccountLink() {
  return (
    <p style={{ fontSize: fontSizes.sm, color: colors.text.faint, fontFamily: fonts.body, textAlign: "center" }}>
      Already have an account?{" "}
      <Link to="/login" className="mh-auth-link">Sign in</Link>
    </p>
  );
}

/* ════════════════════════════════════════
   RegisterForm — shared between mobile / desktop
════════════════════════════════════════ */
function RegisterForm({
  name, setName, email, setEmail,
  password, setPassword, confirmPw, setConfirmPw,
  role, setRole, showPw, setShowPw, showCpw, setShowCpw,
  loading, error, onSubmit, roles,
}: RegisterFormProps) {
  const strength = getStrength(password);
  const pwMatch  = confirmPw.length > 0 && confirmPw === password;
  const pwNoMatch = confirmPw.length > 0 && confirmPw !== password;

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">

      {/* Error banner */}
      {error && (
        <div className="mh-error shake">
          <AlertIcon />
          {error}
        </div>
      )}

      {/* Full name */}
      <div className="flex flex-col gap-1.5">
        <label className="mh-label">Full Name</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: colors.text.faint }}>
            <UserIcon />
          </span>
          <input
            type="text"
            className="mh-input"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label className="mh-label">Email</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: colors.text.faint }}>
            <EmailIcon />
          </span>
          <input
            type="email"
            className="mh-input"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
      </div>

      {/* Password */}
      <div className="flex flex-col gap-1.5">
        <label className="mh-label">Password</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: colors.text.faint }}>
            <LockIcon />
          </span>
          <input
            type={showPw ? "text" : "password"}
            className="mh-input"
            style={{ paddingRight: 44 }}
            placeholder="Min. 8 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            onClick={() => setShowPw(!showPw)}
            className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
            style={{ color: colors.text.faint }}
          >
            <EyeIcon open={showPw} />
          </button>
        </div>

        {/* Strength bar */}
        {password && (
          <div className="flex flex-col gap-1.5 mt-1">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="flex-1"
                  style={{
                    height:     3,
                    borderRadius: 99,
                    background:  i <= strength.score ? strength.color : colors.border.light,
                    transition: "background 0.3s",
                  }}
                />
              ))}
            </div>
            <span style={{ fontSize: fontSizes.xs, color: strength.color, fontFamily: fonts.body }}>
              {strength.label} password
            </span>
          </div>
        )}
      </div>

      {/* Confirm password */}
      <div className="flex flex-col gap-1.5">
        <label className="mh-label">Confirm Password</label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: colors.text.faint }}>
            <LockIcon />
          </span>
          <input
            type={showCpw ? "text" : "password"}
            className="mh-input"
            style={{
              paddingRight: 44,
              borderColor:  pwNoMatch ? "rgba(220,100,140,0.60)" : undefined,
            }}
            placeholder="Re-enter your password"
            value={confirmPw}
            onChange={(e) => setConfirmPw(e.target.value)}
            required
          />
          <button
            type="button"
            onClick={() => setShowCpw(!showCpw)}
            className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
            style={{ color: colors.text.faint }}
          >
            <EyeIcon open={showCpw} />
          </button>
        </div>

        {pwNoMatch && (
          <span style={{ fontSize: fontSizes.xs, color: "#c05070", fontFamily: fonts.body }}>
            Passwords don't match
          </span>
        )}
        {pwMatch && (
          <span style={{ fontSize: fontSizes.xs, color: "#5aaa80", fontFamily: fonts.body }}>
            ✓ Passwords match
          </span>
        )}
      </div>

      <div style={styles.dividerH} />

      {/* Submit */}
      <button type="submit" className="mh-btn-primary" disabled={loading}>
        {loading
          ? <><SpinnerIcon /> Creating account…</>
          : <>Create Account <ArrowRightIcon /></>}
      </button>

      {/* Terms */}
      <p className="text-center" style={{ fontSize: fontSizes.xs, color: colors.text.placeholder, fontFamily: fonts.body, lineHeight: 1.6 }}>
        By creating an account, you agree to our{" "}
        <Link to="/terms"   className="mh-auth-link">Terms of Service</Link>
        {" "}and{" "}
        <Link to="/privacy" className="mh-auth-link">Privacy Policy</Link>.
      </p>
    </form>
  );
}

/* ════════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════════ */
export default function RegisterPage() {
  const navigate = useNavigate();

  const [name,      setName]      = useState("");
  const [email,     setEmail]     = useState("");
  const [password,  setPassword]  = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [role,      setRole]      = useState("user");
  const [showPw,    setShowPw]    = useState(false);
  const [showCpw,   setShowCpw]   = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState("");

  const ROLES: Role[] = [
    { value: "user",       label: "Patient",    description: "Track your heart health and book appointments",     icon: "🫀" },
    { value: "specialist", label: "Specialist", description: "Manage patients and provide heart care services",   icon: "🩺" },
  ];

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPw) { setError("Passwords do not match. Please try again."); return; }
    if (password.length < 8)    { setError("Password must be at least 8 characters.");   return; }

    setLoading(true);
    try {
      await axios.post("http://localhost:3000/api/v1/auth/register", { name, email, password, role });
      navigate("/login");
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const formProps: RegisterFormProps = {
    name, setName, email, setEmail,
    password, setPassword, confirmPw, setConfirmPw,
    role, setRole, showPw, setShowPw, showCpw, setShowCpw,
    loading, error, onSubmit: handleRegister, roles: ROLES,
  };

  return (
    <div
      className="font-body min-h-screen w-full flex items-center justify-center relative overflow-hidden"
      style={styles.page}
    >
      <PageBlobs />

      {/* ══════════════════════════════
          MOBILE  (< lg)
      ══════════════════════════════ */}
      <div
        className="lg:hidden relative z-10 flex flex-col w-full px-5 py-10"
        style={{ maxWidth: 420 }}
      >
        {/* Logo
        <div
          className="flex flex-col items-center mb-7"
          style={{ animation: animations.preset.fadeInUp }}
        >
          <div
            className="flex items-center justify-center w-14 h-14 rounded-2xl mb-4"
            style={{ ...styles.orb, animation: animations.preset.float }}
          >
            <HeartOrb size={36} withRings={false} animate={false} />
          </div>
          <BrandWordmark size="sm" tagline="Join the community" />
        </div> */}

        {/* Card */}
        <div style={{ ...styles.card, padding: "32px 28px", animation: animations.preset.fadeInUpD1 }}>
          <h2
            className="font-display font-semibold mb-1"
            style={{ fontSize: fontSizes["3xl"], color: colors.text.heading }}
          >
            Create account
          </h2>
          <p style={{ fontSize: fontSizes.base, color: colors.text.faint, fontFamily: fonts.body, marginBottom: 28 }}>
            Start your heart health journey today
          </p>
          <RegisterForm {...formProps} />
        </div>

        <div className="mt-6">
          <AccountLink />
        </div>
      </div>

      {/* ══════════════════════════════
          DESKTOP  (≥ lg)
      ══════════════════════════════ */}
      <div className="hidden lg:flex w-full min-h-screen relative z-10">

        {/* LEFT — brand panel */}
        <div
          className="flex-1 flex flex-col items-center justify-center gap-10 px-16 py-20 relative"
          style={{ animation: animations.preset.fadeIn }}
        >
          <HeartOrb size={220} />

          <div style={{ animation: animations.preset.fadeInUpD2 }}>
            <BrandWordmark size="lg" />
          </div>

          <FooterNote />
        </div>

        {/* Vertical divider */}
        <div style={styles.dividerV} />

        {/* RIGHT — form panel */}
        <div
          className="flex-1 flex flex-col items-center justify-center px-16 py-16 overflow-y-auto"
          style={{ animation: animations.preset.fadeInUpD2 }}
        >
          {/* Heading above card */}
          <div className="w-full mb-7" style={{ maxWidth: 440 }}>
            <h2
              className="font-display font-semibold"
              style={{ fontSize: fontSizes["5xl"], color: colors.text.heading, lineHeight: 1.1 }}
            >
              Create account
            </h2>
            <p style={{ fontSize: fontSizes.md, color: colors.text.faint, fontFamily: fonts.body, marginTop: 8 }}>
              Start your heart health journey — it only takes a minute.
            </p>
          </div>

          {/* Glass card */}
          <div
            className="w-full"
            style={{ maxWidth: 440, ...styles.card, padding: "36px", animation: animations.preset.fadeInUpD3 }}
          >
            <RegisterForm {...formProps} />
          </div>

          <div className="mt-6">
            <AccountLink />
          </div>
        </div>
      </div>
    </div>
  );
}