import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

import { colors, fonts, fontSizes, shadows, animations, styles } from "./Theme";
import { EmailIcon, LockIcon, EyeIcon, ArrowRightIcon, SpinnerIcon, AlertIcon } from "../components/Icons";
import PageBlobs      from "../components/PageBlobs";
import HeartOrb       from "../components/HeartOrb";
import BrandWordmark  from "../components/Brandwordmark";
import FooterNote     from "../components/FooterNote";

/* ════════════════════════════════════════
   AccountLink
════════════════════════════════════════ */
function AccountLink() {
  return (
    <p style={{ fontSize: fontSizes.sm, color: colors.text.faint, fontFamily: fonts.body, textAlign: "center" }}>
      Don't have an account?{" "}
      <Link to="/register" className="mh-auth-link">Create one</Link>
    </p>
  );
}

/* ════════════════════════════════════════
   LoginForm — shared between mobile / desktop
════════════════════════════════════════ */
interface LoginFormProps {
  email:       string;  setEmail:    (v: string)  => void;
  password:    string;  setPassword: (v: string)  => void;
  showPw:      boolean; setShowPw:   (v: boolean) => void;
  loading:     boolean;
  error:       string;
  onSubmit:    (e: React.FormEvent) => void;
}

function LoginForm({ email, setEmail, password, setPassword, showPw, setShowPw, loading, error, onSubmit }: LoginFormProps) {
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">

      {/* Error banner */}
      {error && (
        <div className="mh-error shake">
          <AlertIcon />
          {error}
        </div>
      )}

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
            placeholder="••••••••"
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
      </div>

      {/* Divider */}
      <div style={styles.dividerH} />

      {/* Submit */}
      <button type="submit" className="mh-btn-primary" disabled={loading}>
        {loading
          ? <><SpinnerIcon /> Signing in…</>
          : <>Sign In <ArrowRightIcon /></>}
      </button>

    </form>
  );
}

/* ════════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════════ */
export default function LoginPage() {
  const navigate = useNavigate();

  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPw,   setShowPw]   = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data: loginData } = await axios.post(
        "http://localhost:3000/api/v1/auth/login",
        { email, password }
      );
      const token = loginData.data.token;
      localStorage.setItem("token", token);

      const { data: meData } = await axios.get(
        "http://localhost:3000/api/v1/auth/me",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const user = meData.data;
      localStorage.setItem("user", JSON.stringify(user));

      const routes: Record<string, string> = {
        user:       "/dashboard/user",
        specialist: "/dashboard/specialist",
        admin:      "/dashboard/admin",
      };
      navigate(routes[user.role] ?? "/");
    } catch {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const formProps: LoginFormProps = {
    email, setEmail, password, setPassword,
    showPw, setShowPw, loading, error,
    onSubmit: handleLogin,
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
        {/* Floating logo
        <div
          className="flex flex-col items-center mb-8"
          style={{ animation: animations.preset.fadeInUp }}
        >
          <div
            className="flex items-center justify-center w-14 h-14 rounded-2xl mb-4"
            style={{
              ...styles.orb,
              boxShadow: shadows.orb,
              animation: animations.preset.float,
            }}
          > */}
            {/* Small inline orb (no rings) for the logo icon
            <HeartOrb size={36} withRings={false} animate={false} />
          </div> */}
          {/* <BrandWordmark size="sm" tagline="Welcome back" />
        </div> */}

        {/* Card */}
        <div style={{ ...styles.card, padding: "32px 28px", animation: animations.preset.fadeInUpD1 }}>
          <h2
            className="font-display font-semibold mb-1"
            style={{ fontSize: fontSizes["3xl"], color: colors.text.heading }}
          >
            Sign in
          </h2>
          <p style={{ fontSize: fontSizes.base, color: colors.text.faint, fontFamily: fonts.body, marginBottom: 28 }}>
            Access your heart health dashboard
          </p>
          <LoginForm {...formProps} />
          <div className="mt-6">
          <AccountLink />
        </div>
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
          className="flex-1 flex flex-col items-center justify-center px-16 py-20"
          style={{ animation: animations.preset.fadeInUpD2 }}
        >
          {/* Heading above card */}
          <div className="w-full mb-8" style={{ maxWidth: 420 }}>
            <h2
              className="font-display font-semibold"
              style={{ fontSize: fontSizes["5xl"], color: colors.text.heading, lineHeight: 1.1 }}
            >
              Welcome back
            </h2>
            <p style={{ fontSize: fontSizes.md, color: colors.text.faint, fontFamily: fonts.body, marginTop: 8 }}>
              Sign in to your MyHeart360 account to continue.
            </p>
          </div>

          {/* Glass card */}
          <div
            className="w-full"
            style={{ maxWidth: 420, ...styles.card, padding: "36px", animation: animations.preset.fadeInUpD3 }}
          >
            <LoginForm {...formProps} />
          </div>

          <div className="mt-6">
            <AccountLink />
          </div>
        </div>
      </div>
    </div>
  );
}