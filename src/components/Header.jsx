import { Link, useLocation } from "react-router-dom";
import { profile } from "../data/profile";

export default function Header() {
  const location = useLocation();

  const handleHomeClick = (e) => {
    if (location.pathname === "/") {
      e.preventDefault();
      if (window.__smoothScrollTo) {
        window.__smoothScrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <header className="top-header">
      <div className="top-header-inner">
        <Link to="/" onClick={handleHomeClick} className="glass-pill brand-pill">
          <span className="dot-blue" />
          <span>{profile.name}</span>
        </Link>

        <div className="glass-pill status-pill">
          <span className="dot-green pulse" />
          <span>{profile.status}</span>
        </div>
      </div>
    </header>
  );
}
