import { useCallback, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "./motion";
import { EASE_CINEMATIC, SPRING_TACTILE } from "./motion-tokens";

type ScreenSpec = {
  id: string;
  tab: string;
  title: string;
  tag: string;
  caption: string;
  src: string;
  alt: string;
};

const SCREENS: readonly ScreenSpec[] = [
  {
    id: "library",
    tab: "Library",
    title: "Library & Boost",
    tag: "Primary Hub",
    caption:
      "Live Memory, Battery temperature, and Ping at a glance — paired with one-tap Boost and play.",
    src: "/screenshots/library.webp",
    alt: "BOOST X Library screen showing live memory 4.6 GB, battery 56% at 35.9°C, ping 80 ms, Continue playing Call of Duty with Boost and play button, and game search.",
  },
  {
    id: "profiles",
    tab: "Profiles",
    title: "Game Profiles",
    tag: "Per-Title Control",
    caption:
      "Toggle Do Not Disturb, Free up memory cleanup strength, and protect essential Keep Running apps.",
    src: "/screenshots/profiles.webp",
    alt: "BOOST X Profiles screen showing Default profile, Do not disturb toggle, Free up memory toggle, Light Balanced Strong cleanup selector, and 10 protected apps.",
  },
  {
    id: "stats",
    tab: "Stats",
    title: "Session Stats",
    tag: "Real Measurements",
    caption:
      "Review weekly play time, total sessions, average temperature, battery delta, and memory freed.",
    src: "/screenshots/stats.webp",
    alt: "BOOST X Stats screen showing 3 sessions, 37.4°C average temperature, 9 MB average freed, weekly play time chart, and Call of Duty recent session metrics.",
  },
  {
    id: "tools",
    tab: "Tools",
    title: "Device Tools",
    tag: "Network & Capture",
    caption:
      "Access Smart Memory Manager, live ping & jitter Network Check, capture shortcuts, and game cache tools.",
    src: "/screenshots/tools.webp",
    alt: "BOOST X Tools screen showing Smart Memory Manager, live Wi-Fi ping and jitter Network check, Take screenshot and Record screen shortcuts, and Storage by game.",
  },
];

const DESKTOP_SLOTS: Record<
  number,
  { x: number; y: number; scale: number; rotateY: number; opacity: number; zIndex: number }
> = {
  0: { x: -106, y: 0, scale: 1, rotateY: 0, opacity: 1, zIndex: 30 },
  1: { x: 179, y: 22, scale: 0.82, rotateY: -9, opacity: 0.92, zIndex: 20 },
  2: { x: 409, y: 46, scale: 0.73, rotateY: -15, opacity: 0.8, zIndex: 10 },
  3: { x: -400, y: 34, scale: 0.78, rotateY: 13, opacity: 0.88, zIndex: 15 },
};

const FLOAT_OFFSETS = [
  { duration: 6.4, delay: 0 },
  { duration: 7.2, delay: 0.8 },
  { duration: 6.8, delay: 1.5 },
  { duration: 7.6, delay: 0.4 },
];

interface PhoneMockupProps {
  screen: ScreenSpec;
  dominant?: boolean;
  priority?: boolean;
}

function PhoneMockup({ screen, dominant = false, priority = false }: PhoneMockupProps) {
  return (
    <div className={`phone-chassis${dominant ? " is-dominant" : ""}`}>
      <div className="phone-side-buttons" aria-hidden="true">
        <span className="side-btn side-btn-vol" />
        <span className="side-btn side-btn-pwr" />
      </div>

      <div className="phone-bezel">
        <div className="phone-top-bezel" aria-hidden="true">
          <span className="phone-speaker" />
          <span className="phone-lens" />
        </div>

        <div className="phone-viewport">
          <img
            src={screen.src}
            alt={screen.alt}
            width={460}
            height={1024}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
          />
          <div className="phone-glass-glare" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

const SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    x: dir > 0 ? 72 : -72,
    opacity: 0,
    scale: 0.94,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -72 : 72,
    opacity: 0,
    scale: 0.94,
  }),
};

export function Showcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReduced = useReducedMotion();

  const selectScreen = useCallback(
    (nextIndex: number) => {
      if (nextIndex === activeIndex) return;
      const forwardDist = (nextIndex - activeIndex + SCREENS.length) % SCREENS.length;
      setDirection(forwardDist <= 2 ? 1 : -1);
      setActiveIndex(nextIndex);
    },
    [activeIndex],
  );

  const step = useCallback((delta: number) => {
    setDirection(delta);
    setActiveIndex((prev) => (prev + delta + SCREENS.length) % SCREENS.length);
  }, []);

  const handleDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (info.offset.x < -45 || info.velocity.x < -300) {
        step(1);
      } else if (info.offset.x > 45 || info.velocity.x > 300) {
        step(-1);
      }
    },
    [step],
  );

  const activeScreen = SCREENS[activeIndex] ?? SCREENS[0];

  return (
    <section className="section section-rule showcase-section" id="showcase">
      <div className="showcase-ambient" aria-hidden="true" />

      <Reveal className="showcase-header">
        <div>
          <p className="eyebrow">Inside the app</p>
          <h2 className="title">BUILT FOR YOUR GAME.</h2>
          <p className="showcase-sub">Everything you need. One smarter gaming companion.</p>
        </div>

        <div className="showcase-tabs" role="tablist" aria-label="BOOST X app screens">
          {SCREENS.map((screen, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                id={`showcase-tab-${screen.id}`}
                aria-selected={selected}
                aria-controls="showcase-caption-panel"
                className={selected ? "showcase-tab is-active" : "showcase-tab"}
                onClick={() => selectScreen(index)}
              >
                {selected && (
                  <motion.span
                    layoutId="showcase-tab-pill"
                    className="showcase-tab-pill"
                    transition={SPRING_TACTILE}
                  />
                )}
                <span className="showcase-tab-num">0{index + 1}</span>
                <span className="showcase-tab-label">{screen.tab}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Desktop Multi-Device Artistic Showcase (1 dominant + 3 supporting) */}
      <Reveal delay={0.08} className="showcase-desktop-wrap">
        <div className="showcase-desktop-stage" role="group" aria-label="BOOST X screens preview">
          <div className="showcase-stage-glow" aria-hidden="true" />
          <div className="showcase-stage-floor" aria-hidden="true" />

          <div className="showcase-orbit-canvas">
            {SCREENS.map((screen, index) => {
              const rel = (index - activeIndex + SCREENS.length) % SCREENS.length;
              const slot = DESKTOP_SLOTS[rel] ?? DESKTOP_SLOTS[0];
              const isDominant = rel === 0;
              const floatSpec = FLOAT_OFFSETS[index] ?? FLOAT_OFFSETS[0];

              return (
                <motion.button
                  key={screen.id}
                  type="button"
                  onClick={() => selectScreen(index)}
                  aria-label={`Focus ${screen.title} screen`}
                  aria-pressed={isDominant}
                  className={`showcase-device-slot${isDominant ? " is-dominant" : ""}`}
                  style={{ zIndex: slot.zIndex }}
                  initial={false}
                  animate={{
                    x: slot.x,
                    y: slot.y,
                    scale: slot.scale,
                    rotateY: slot.rotateY,
                    opacity: slot.opacity,
                  }}
                  whileHover={
                    prefersReduced
                      ? undefined
                      : isDominant
                        ? { y: slot.y - 4 }
                        : { y: slot.y - 12, scale: slot.scale + 0.035, opacity: 1 }
                  }
                  transition={{ type: "spring", stiffness: 250, damping: 28, mass: 0.95 }}
                >
                  <motion.div
                    className="showcase-float-inner"
                    animate={prefersReduced ? undefined : { y: [0, isDominant ? -7 : -5, 0] }}
                    transition={
                      prefersReduced
                        ? undefined
                        : {
                            duration: floatSpec.duration,
                            delay: floatSpec.delay,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
                    }
                  >
                    <PhoneMockup screen={screen} dominant={isDominant} priority={index === 0} />
                  </motion.div>

                  <span className="showcase-device-tag">{screen.tab}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Mobile & Tablet Swipeable Carousel */}
      <div className="showcase-mobile-wrap">
        <div
          className="showcase-carousel-stage"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") step(1);
            if (event.key === "ArrowLeft") step(-1);
          }}
        >
          <div className="showcase-mobile-glow" aria-hidden="true" />

          <AnimatePresence initial={false} mode="popLayout" custom={direction}>
            <motion.div
              key={activeScreen.id}
              custom={direction}
              variants={SLIDE_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.34, ease: EASE_CINEMATIC }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={handleDragEnd}
              className="showcase-swipe-slide"
              style={{ touchAction: "pan-y" }}
            >
              <PhoneMockup screen={activeScreen} dominant priority />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="showcase-carousel-controls">
          <button
            type="button"
            className="carousel-arrow"
            onClick={() => step(-1)}
            aria-label="Previous screenshot"
          >
            <ChevronLeft className="carousel-arrow-icon" aria-hidden="true" />
          </button>

          <div className="carousel-dots" role="group" aria-label="Screenshot slide indicators">
            {SCREENS.map((screen, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={screen.id}
                  type="button"
                  aria-label={`View ${screen.title}`}
                  aria-current={selected ? "true" : undefined}
                  className={selected ? "carousel-dot is-active" : "carousel-dot"}
                  onClick={() => selectScreen(index)}
                />
              );
            })}
          </div>

          <button
            type="button"
            className="carousel-arrow"
            onClick={() => step(1)}
            aria-label="Next screenshot"
          >
            <ChevronRight className="carousel-arrow-icon" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Active Screen Readout */}
      <div
        id="showcase-caption-panel"
        role="tabpanel"
        aria-labelledby={`showcase-tab-${activeScreen.id}`}
        className="showcase-caption-bar"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScreen.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_CINEMATIC }}
            className="showcase-caption-content"
          >
            <div className="showcase-caption-meta">
              <span className="showcase-counter mono">
                0{activeIndex + 1} / 0{SCREENS.length}
              </span>
              <span className="showcase-badge">{activeScreen.tag}</span>
              <h3>{activeScreen.title}</h3>
            </div>
            <p className="muted">{activeScreen.caption}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
