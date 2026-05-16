import { Link } from "react-router-dom";

/* ── Icons ── */
const HomeIcon = ({ filled }: { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
    {filled
      ? <path d="M3 12L12 3l9 9v9a1 1 0 01-1 1H5a1 1 0 01-1-1v-9z" fill="currentColor" stroke="none" />
      : <path d="M3 12L12 3l9 9v9a1 1 0 01-1 1H5a1 1 0 01-1-1v-9z" />}
  </svg>
);
const SpecialistIcon = ({ filled }: { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
    {filled
      ? <><circle cx="12" cy="8" r="4" fill="currentColor" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill="currentColor" /></>
      : <><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></>}
  </svg>
);
const AssessmentIcon = ({ filled }: { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
    <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
      fill={filled ? "none" : "none"} stroke="currentColor" strokeWidth={1.8} />
  </svg>
);
const EducationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
    <path d="M12 3L2 8l10 5 10-5-10-5zM2 13l10 5 10-5M2 18l10 5 10-5" />
  </svg>
);
// const DashboardIcon = ({ filled }: { filled?: boolean }) => (
//   <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5">
//     {filled
//       ? <><rect x="3" y="3" width="7" height="7" rx="1" fill="currentColor" /><rect x="14" y="3" width="7" height="7" rx="1" fill="currentColor" /><rect x="3" y="14" width="7" height="7" rx="1" fill="currentColor" /><rect x="14" y="14" width="7" height="7" rx="1" fill="currentColor" /></>
//       : <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>}
//   </svg>
// );
const LogoutIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

const NAV_LINKS = [
  { to: "/",            label: "Home",        Icon: HomeIcon },
  { to: "/specialists", label: "Specialists", Icon: SpecialistIcon },
  { to: "/assessment",  label: "Assessment",  Icon: AssessmentIcon },
  { to: "/education",   label: "Education",   Icon: EducationIcon },
//   { to: "/dashboard",   label: "Dashboard",   Icon: DashboardIcon },
];

interface BottomTabBarProps {
  isActive: (to: string) => boolean;
  onLogout?: () => void;
}

export default function BottomTabBar({ isActive, onLogout }: BottomTabBarProps) {
  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 flex"
      style={{
        background: "rgba(250,247,255,0.96)",
        backdropFilter: "blur(16px)",
        borderTop: "1px solid rgba(196,174,232,0.30)",
        boxShadow: "0 -4px 20px rgba(140,100,200,0.08)",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      {NAV_LINKS.map(({ to, label, Icon }) => (
        <Link
          key={to}
          to={to}
          className={`tab-item${isActive(to) ? " active" : ""}`}
        >
          <Icon filled={isActive(to)} />
          <span>{label}</span>
        </Link>
      ))}

      {/* Logout tab */}
      <button className="tab-logout-btn" onClick={onLogout}>
        <LogoutIcon />
        <span>Log out</span>
      </button>
    </nav>
  );
}