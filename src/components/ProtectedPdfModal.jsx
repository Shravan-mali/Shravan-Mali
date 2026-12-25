import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldAlert, X } from "lucide-react";
import * as pdfjsLib from "pdfjs-dist";
import { profile } from "../data/profile";

pdfjsLib.GlobalWorkerOptions.workerSrc = `${import.meta.env.BASE_URL}pdf.worker.min.mjs`;

function PdfCanvasViewer({ url, onContextMenu }) {
  const wrapRef = useRef(null);
  const pagesRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;

    const updateWidth = () => {
      const next = Math.max(240, el.clientWidth - 24);
      setContainerWidth((prev) => (Math.abs(prev - next) > 8 ? next : prev));
    };
    updateWidth();

    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!url || !containerWidth || !pagesRef.current) return undefined;
    let cancelled = false;
    const renderTasks = [];

    const renderPdf = async () => {
      setLoading(true);
      setError("");

      try {
        const absoluteUrl = new URL(url, document.baseURI).href;
        const res = await fetch(absoluteUrl);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buffer = await res.arrayBuffer();
        if (cancelled) return;

        const loadingTask = pdfjsLib.getDocument({
          data: new Uint8Array(buffer),
          isEvalSupported: false,
        });
        const pdf = await loadingTask.promise;
        if (cancelled || !pagesRef.current) return;

        const container = pagesRef.current;
        container.innerHTML = "";
        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const page = await pdf.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const targetWidth = Math.min(containerWidth, 920);
          const displayScale = targetWidth / baseViewport.width;
          const viewport = page.getViewport({ scale: displayScale * dpr });

          const pageWrap = document.createElement("div");
          pageWrap.className = "cert-canvas-page";
          pageWrap.style.width = `${targetWidth}px`;
          pageWrap.style.maxWidth = "100%";

          const canvas = document.createElement("canvas");
          canvas.width = Math.floor(viewport.width);
          canvas.height = Math.floor(viewport.height);
          canvas.style.width = "100%";
          canvas.style.height = "auto";
          canvas.style.display = "block";
          canvas.oncontextmenu = (e) => e.preventDefault();

          pageWrap.appendChild(canvas);
          container.appendChild(pageWrap);

          const task = page.render({ canvas, viewport });
          renderTasks.push(task);
          await task.promise;
        }

        if (!cancelled) setLoading(false);
      } catch (err) {
        if (cancelled || err?.name === "RenderingCancelledException") return;
        console.error("PDF render error:", err);
        setError(`Could not load certificate (${err?.message || "unknown error"}).`);
        setLoading(false);
      }
    };

    renderPdf();

    return () => {
      cancelled = true;
      renderTasks.forEach((task) => {
        try {
          task.cancel();
        } catch {
          // ignore cancelled render
        }
      });
    };
  }, [url, containerWidth]);

  return (
    <div ref={wrapRef} className="cert-canvas-scroll" onContextMenu={onContextMenu}>
      {loading && (
        <div className="cert-loading-state text-mono">
          <span className="dot-blue ping" />
          <span>Loading certificate…</span>
        </div>
      )}
      {error && (
        <div className="cert-loading-state text-mono" style={{ color: "#f87171" }}>
          <span>{error}</span>
        </div>
      )}
      <div
        ref={pagesRef}
        className="cert-canvas-pages"
        style={{ opacity: loading || error ? 0 : 1 }}
      />
    </div>
  );
}

export default function ProtectedPdfModal({ item, onClose }) {
  const [blurred, setBlurred] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!item) return undefined;

    const triggerProtect = (msg) => {
      setBlurred(true);
      if (msg) setNotice(msg);
      setTimeout(() => setNotice(""), 2400);
    };

    const onKeyDown = (e) => {
      const key = e.key?.toLowerCase();
      if (key === "escape") {
        onClose();
        return;
      }
      if (
        key === "printscreen" ||
        ((e.ctrlKey || e.metaKey) && (key === "s" || key === "p" || key === "u")) ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && key === "s")
      ) {
        e.preventDefault();
        navigator.clipboard?.writeText?.("").catch(() => {});
        triggerProtect("Saving, printing, and screenshots are restricted.");
      }
    };

    const onBlur = () => setBlurred(true);
    const onFocus = () => setBlurred(false);
    const onVisibility = () => setBlurred(document.hidden);

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [item, onClose]);

  const handleClose = () => {
    setBlurred(false);
    setNotice("");
    onClose();
  };

  const pdfUrl = item ? `${import.meta.env.BASE_URL}${item.pdfFile}` : "";

  return (
    <AnimatePresence>
      {item && (
        <div
          className="cert-modal-overlay"
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-backdrop"
            onClick={handleClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: "spring", stiffness: 340, damping: 26 }}
            className="cert-modal-panel"
          >
            <div className="cert-modal-header">
              <div style={{ minWidth: 0 }}>
                <p className="cert-modal-title">{item.title}</p>
                <p className="text-mono cert-modal-meta">{item.meta}</p>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="cert-modal-close"
                aria-label="Close certificate preview"
              >
                <X size={20} />
              </button>
            </div>

            {notice && (
              <div className="cert-protect-toast" role="alert">
                <ShieldAlert size={15} />
                <span>{notice}</span>
              </div>
            )}

            <div
              className={`cert-viewer-stage ${blurred ? "is-blurred" : ""}`}
              onContextMenu={(e) => e.preventDefault()}
            >
              <PdfCanvasViewer
                url={pdfUrl}
                onContextMenu={(e) => e.preventDefault()}
              />

              <div className="cert-shield" aria-hidden="true">
                <div className="cert-watermark-grid">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <span key={i}>{profile.name}</span>
                  ))}
                </div>
              </div>

              {blurred && (
                <div className="cert-blur-banner">
                  <ShieldAlert size={22} />
                  <span>Preview hidden while window is unfocused</span>
                  <button
                    type="button"
                    onClick={() => setBlurred(false)}
                    className="cert-view-btn"
                  >
                    Resume view
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
