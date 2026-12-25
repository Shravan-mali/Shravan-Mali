import { useEffect, useRef, useState } from "react";
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import SmoothScroll from "./components/SmoothScroll";
import Preloader from "./components/Preloader";
import Header from "./components/Header";
import PageTransition from "./components/PageTransition";
import FooterContact from "./components/FooterContact";
import FloatingDock from "./components/FloatingDock";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";

function forceScrollTop() {
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  if (window.__smoothScrollTo) {
    window.__smoothScrollTo(0, true);
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }
}

function scrollToElement(targetId, instant = false) {
  const el = document.getElementById(targetId);
  if (!el) return false;
  const top = targetId === "home" ? 0 : Math.max(0, el.offsetTop - 24);
  if (window.__smoothScrollTo) {
    window.__smoothScrollTo(top, instant);
  } else {
    window.scrollTo({ top, left: 0, behavior: instant ? "instant" : "smooth" });
  }
  return true;
}

function ScrollManager({ isLoading }) {
  const { pathname, hash, state } = useLocation();
  const navigate = useNavigate();
  const initialMountRef = useRef(true);
  const skipNextTopResetRef = useRef(false);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    // On the very first load, always land at the Home section (top)
    if (initialMountRef.current) {
      initialMountRef.current = false;
      forceScrollTop();
      return undefined;
    }

    if (isLoading) {
      forceScrollTop();
      return undefined;
    }

    const targetId = state?.scrollTo || (hash ? hash.replace("#", "") : "");

    if (targetId) {
      skipNextTopResetRef.current = true;
      // Jump straight to target section (so it sits cleanly under the lifting transition curtain)
      const tryScroll = () => scrollToElement(targetId, true);
      const t1 = setTimeout(tryScroll, 30);
      const t2 = setTimeout(tryScroll, 280);
      const t3 = setTimeout(() => {
        tryScroll();
        if (pathname === "/" && (hash || state?.scrollTo)) {
          navigate("/", { replace: true, state: null });
        }
      }, 450);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }

    if (skipNextTopResetRef.current) {
      skipNextTopResetRef.current = false;
      return undefined;
    }

    forceScrollTop();
    return undefined;
  }, [pathname, hash, state, isLoading, navigate]);

  return null;
}

export default function App() {
  const [loading, setLoading] = useState(true);

  const handlePreloaderComplete = () => {
    setLoading(false);
    forceScrollTop();
    requestAnimationFrame(() => forceScrollTop());
    setTimeout(() => forceScrollTop(), 60);
  };

  return (
    <SmoothScroll>
      <HashRouter>
        <Preloader load={loading} onComplete={handlePreloaderComplete} />

        <div className="app-shell">
          <Header />
          <ScrollManager isLoading={loading} />

          <main className="app-main">
            <PageTransition isInitialLoading={loading}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<Navigate to="/" replace state={{ scrollTo: "about" }} />} />
                <Route
                  path="/experience"
                  element={<Navigate to="/" replace state={{ scrollTo: "experience" }} />}
                />
                <Route
                  path="/certificates"
                  element={<Navigate to="/" replace state={{ scrollTo: "certificates" }} />}
                />
                <Route path="/project" element={<Navigate to="/" replace state={{ scrollTo: "projects" }} />} />
                <Route path="/project/:id" element={<ProjectDetail />} />
                <Route path="/contact" element={<Navigate to="/" replace state={{ scrollTo: "contact" }} />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </PageTransition>
          </main>

          <FooterContact />
          <FloatingDock />
        </div>
      </HashRouter>
    </SmoothScroll>
  );
}
