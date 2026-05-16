import { Link } from "react-router-dom";
import { NAV_LINKS } from "./navConfig";

type Props = {
  isActive: (path: string) => boolean;
};

export default function NavLinks({ isActive }: Props) {
  return (
    <>
      {NAV_LINKS.map(({ to, label, Icon }) => (
        <Link
          key={to}
          to={to}
          className={`nav-link-desktop ${isActive(to) ? "active" : ""}`}
        >
          <Icon filled={isActive(to)} />
          {label}
        </Link>
      ))}
    </>
  );
}