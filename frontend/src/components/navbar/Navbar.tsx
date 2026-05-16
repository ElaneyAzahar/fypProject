import { useLocation, useNavigate } from "react-router-dom";
import NavLogo from "./NavLogo";
import NavLinks from "./NavLinks";
import BottomTabBar from "./BottomTabBar";

/* ── Logout icon ── */
const LogoutIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4">
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (to: string) =>
    to === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(to);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=DM+Sans:opsz,wght@9..40,400;9..40,500&display=swap');

        .nav-link-desktop {
          position: relative;
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 7px 14px;
          border-radius: 12px;
          font-size: 13.5px;
          font-weight: 500;
          color: #7a6a9a;
          transition: color 0.15s, background 0.15s;
          white-space: nowrap;
          text-decoration: none;
          font-family: 'DM Sans', sans-serif;
        }
        .nav-link-desktop:hover {
          color: #5a3a7a;
          background: rgba(180,140,220,0.10);
        }
        .nav-link-desktop.active {
          color: #7c3aed;
          background: rgba(180,140,220,0.15);
        }
        .nav-link-desktop.active::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 50%;
          transform: translateX(-50%);
          width: 18px;
          height: 2px;
          border-radius: 2px;
          background: linear-gradient(90deg, #9b6ec8, #c06ab0);
        }

        .tab-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
          flex: 1;
          padding: 10px 0 8px;
          font-size: 10px;
          font-weight: 500;
          color: #b0a0c8;
          text-decoration: none;
          transition: color 0.15s;
          position: relative;
          font-family: 'DM Sans', sans-serif;
        }
        .tab-item.active { color: #7c3aed; }
        .tab-item.active::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 28px;
          height: 2.5px;
          border-radius: 0 0 4px 4px;
          background: linear-gradient(90deg, #9b6ec8, #c06ab0);
        }

        /* Logout button styles */
        .nav-logout-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 7px 14px;
          border-radius: 12px;
          font-size: 13.5px;
          font-weight: 500;
          font-family: 'DM Sans', sans-serif;
          color: #c06ab0;
          background: transparent;
          border: 1.5px solid rgba(192,106,176,0.25);
          cursor: pointer;
          transition: background 0.15s, color 0.15s, border-color 0.15s, transform 0.12s;
          white-space: nowrap;
        }
        .nav-logout-btn:hover {
          background: rgba(192,106,176,0.10);
          border-color: rgba(192,106,176,0.50);
          color: #a0409a;
          transform: translateY(-1px);
        }
        .nav-logout-btn:active { transform: scale(0.97); }

        /* Mobile logout tab button */
        .tab-logout-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3px;
          flex: 1;
          padding: 10px 0 8px;
          font-size: 10px;
          font-weight: 500;
          font-family: 'DM Sans', sans-serif;
          color: #c06ab0;
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.15s, opacity 0.15s;
        }
        .tab-logout-btn:active { opacity: 0.7; }
      `}</style>

      {/* ── Desktop Navbar ── */}
      <header
        className="hidden lg:flex items-center justify-between px-8 sticky top-0 z-50"
        style={{
          height: 64,
          background: "rgba(250,247,255,0.90)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(196,174,232,0.30)",
          boxShadow: "0 2px 16px rgba(140,100,200,0.07)",
        }}
      >
        <NavLogo />

        <nav className="flex items-center gap-1">
          <NavLinks isActive={isActive} />
        </nav>

        {/* Right side: divider + logout */}
        <div className="flex items-center gap-3">
          {/* Subtle divider */}
          <div style={{ width: 1, height: 28, background: "rgba(196,174,232,0.40)" }} />

          {/* User avatar
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[13px] font-semibold flex-shrink-0"
              style={{ background: "linear-gradient(135deg,#9b6ec8,#c06ab0)" }}
            >
              U
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="text-[12px] font-medium text-[#5a3a7a]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                My Account
              </span>
              <span
                className="text-[10px] text-[#b0a0c8]"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                patient
              </span>
            </div>
          </div> */}

          {/* Logout button */}
          <button onClick={handleLogout} className="nav-logout-btn">
            <LogoutIcon />
            Log out
          </button>
        </div>
      </header>

      {/* ── Mobile Top Bar ── */}
      <header
        className="lg:hidden flex items-center px-4 sticky top-0 z-50"
        style={{
          height: 56,
          background: "rgba(250,247,255,0.92)",
          backdropFilter: "blur(14px)",
          borderBottom: "1px solid rgba(196,174,232,0.25)",
          boxShadow: "0 2px 12px rgba(140,100,200,0.06)",
        }}
      >
        <NavLogo />
      </header>

      {/* ── Mobile Bottom Tab Bar (logout included via prop) ── */}
      <BottomTabBar isActive={isActive} onLogout={handleLogout} />
    </>
  );
}