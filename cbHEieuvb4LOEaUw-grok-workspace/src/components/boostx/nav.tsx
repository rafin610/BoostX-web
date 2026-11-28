import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine } from "lucide-react";
import { MagneticLink } from "./motion";
import { EASE_CINEMATIC } from "./motion-tokens";

const NAV_LINKS = [
  { href: "#about", id: "about", label: "About" },
  { href: "#features", id: "features", label: "Features" },
  { href: "#showcase", id: "showcase", label: "Showcase" },
  { href: "#why", id: "why", label: "Why BOOST X" },
  { href: "#faq", id: "faq", label: "FAQ" },
] as const;

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <div className="header-inner">
        <a className="brand" href="#top" aria-label="BOOST X Home" onClick={close}>
          <span className="brand-mark-wrap">
            <img src="/brand/boostx.svg" alt="" width="36" height="36" />
          </span>
          <span className="brand-name">BOOST X</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={isActive ? "nav-link is-active" : "nav-link"}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-rail"
                    className="nav-active-rail"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          <MagneticLink href="#download" className="btn btn-primary btn-small" strength={4}>
            <ArrowDownToLine className="btn-icon" aria-hidden="true" />
            <span>Download</span>
          </MagneticLink>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className={open ? "bar bar-1 is-open" : "bar bar-1"} />
            <span className={open ? "bar bar-2 is-open" : "bar bar-2"} />
            <span className={open ? "bar bar-3 is-open" : "bar bar-3"} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            className="mobile-panel"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: EASE_CINEMATIC }}
          >
            <div className="mobile-panel-links">
              {[...NAV_LINKS, { href: "#download", id: "download", label: "Download" }].map(
                (link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={close}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: 0.04 * index,
                      ease: EASE_CINEMATIC,
                    }}
                  >
                    <span className="mobile-panel-index">{String(index + 1).padStart(2, "0")}</span>
                    <span>{link.label}</span>
                  </motion.a>
                ),
              )}
            </div>
            <div className="mobile-panel-foot">
              <p>On-device Android gaming companion</p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
