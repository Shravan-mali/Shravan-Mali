import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Home,
  Layers,
  Mail,
  User,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { profile } from "../data/profile";

function DockItem({
  label,
  icon: Icon,
  isActive,
  onClick,
  isExternal,
  href,
  desktopOnly,
}) {
  const [hovered, setHovered] = useState(false);

  const inner = (
    <motion.div
      className={`macos-dock-item ${desktopOnly ? "dock-desktop-only" : ""}`}
      whileHover={{ scale: 1.15, y: -4 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      role={isExternal ? undefined : "button"}
      tabIndex={isExternal ? undefined : 0}
      aria-label={label}
      onKeyDown={(e) => {
        if (!isExternal && (e.key === "Enter" || e.key === " ")) {
          onClick?.(e);
        }
      }}
    >
      <Icon
        size={20}
        style={{
          color: isActive ? "var(--accent-blue)" : "currentColor",
          transition: "color 0.2s ease",
          flexShrink: 0,
        }}
      />
      <span
        className="dock-active-dot"
        style={{
          backgroundColor: isActive ? "var(--accent-blue)" : "transparent",
          boxShadow: isActive ? "0 0 6px var(--accent-blue)" : "none",
          flexShrink: 0,
        }}
      />
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.9 }}
            animate={{ opacity: 1, y: -6, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="macos-dock-tooltip"
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className={desktopOnly ? "dock-desktop-only" : undefined}
        style={{ textDecoration: "none", color: "inherit" }}
      >
        {inner}
      </a>
    );
  }

  return inner;
}

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "projects", label: "Projects", icon: Layers },
  { id: "contact", label: "Contact", icon: Mail },
];

export default function FloatingDock() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrollActive, setScrollActive] = useState("home");

  const active =
    location.pathname !== "/"
      ? location.pathname.startsWith("/project")
        ? "projects"
        : ""
      : scrollActive;

  useEffect(() => {
    if (location.pathname !== "/") return undefined;

    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 140
      ) {
        setScrollActive("contact");
        return;
      }
      const ids = ["contact", "projects", "certificates", "experience", "about", "home"];
      const marker = window.scrollY + window.innerHeight * 0.35;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && marker >= el.offsetTop) {
          setScrollActive(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [location.pathname]);

  const scrollToSection = (id, e) => {
    e?.preventDefault();
    const go = () => {
      const el = document.getElementById(id);
      if (el) {
        const top = id === "home" ? 0 : el.offsetTop - 24;
        if (window.__smoothScrollTo) {
          window.__smoothScrollTo(top);
        } else {
          window.scrollTo({ top, behavior: "smooth" });
        }
      }
    };

    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
      return;
    }
    go();
  };

  return (
    <nav className="dock-nav" aria-label="macOS Dock Navigation">
      <div className="macos-dock">
        {navItems.map((item) => (
          <DockItem
            key={item.id}
            label={item.label}
            icon={item.icon}
            isActive={active === item.id}
            onClick={(e) => scrollToSection(item.id, e)}
          />
        ))}

        <div className="dock-divider" />

        <DockItem
          label="GitHub"
          icon={GithubIcon}
          href={profile.githubUrl}
          isExternal
          desktopOnly
        />
        <DockItem
          label="LinkedIn"
          icon={LinkedinIcon}
          href={profile.linkedinUrl}
          isExternal
          desktopOnly
        />
      </div>
    </nav>
  );
}
