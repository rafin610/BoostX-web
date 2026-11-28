import { useCallback, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { latestRelease } from "@/config/release";
import { MagneticLink } from "./motion";
import { EASE_CINEMATIC } from "./motion-tokens";

const HEADLINE_LINES = [
  { text: "YOUR DEVICE.", accent: false },
  { text: "YOUR GAME.", accent: false },
  { text: "YOUR ADVANTAGE.", accent: true },
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backdropY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const sculptureY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-1, 1], [-7, 7]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(pointerY, [-1, 1], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (prefersReduced || event.pointerType !== "mouse") return;
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointerX.set(nx);
      pointerY.set(ny);
    },
    [pointerX, pointerY, prefersReduced],
  );

  const handlePointerLeave = useCallback(() => {
    pointerX.set(0);
    pointerY.set(0);
  }, [pointerX, pointerY]);

  return (
    <section
      ref={sectionRef}
      className="hero"
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Atmospheric animated purple background & subtle grid horizon */}
      <motion.div
        className="hero-backdrop"
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: backdropY }}
      >
        <div className="hero-aurora-primary" />
        <div className="hero-aurora-secondary" />
        <div className="hero-grid-horizon" />
        <div className="hero-noise" />
      </motion.div>

      <div className="hero-inner">
        <motion.div className="hero-copy" style={prefersReduced ? undefined : { y: copyY }}>
          <motion.div
            className="hero-kicker"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_CINEMATIC }}
          >
            <span className="kicker-dot" aria-hidden="true" />
            <span>
              Version {latestRelease.versionName} · {latestRelease.minAndroidLabel}+
            </span>
          </motion.div>

          <h1 className="display">
            {HEADLINE_LINES.map((line, index) => (
              <span key={line.text} className="display-mask">
                <motion.span
                  className={line.accent ? "display-line display-accent" : "display-line"}
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.68,
                    delay: 0.1 + index * 0.09,
                    ease: EASE_CINEMATIC,
                  }}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="lede"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: EASE_CINEMATIC }}
          >
            Meet BOOST X — your smarter companion for a cleaner, more controlled gaming experience.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.45, ease: EASE_CINEMATIC }}
          >
            <MagneticLink
              href={latestRelease.apkUrl}
              download={latestRelease.fileName}
              className="btn btn-primary btn-hero"
              strength={7}
            >
              <Download className="btn-icon" aria-hidden="true" />
              <span>Download APK</span>
            </MagneticLink>

            <MagneticLink href="#features" className="btn btn-ghost btn-hero" strength={5}>
              <span>Explore Features</span>
              <ArrowDownRight className="btn-icon" aria-hidden="true" />
            </MagneticLink>
          </motion.div>

          <motion.ul
            className="hero-meta"
            aria-label="Release highlights"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.58, ease: EASE_CINEMATIC }}
          >
            <li>{latestRelease.sizeLabel} APK</li>
            <li>On-Device Profiles</li>
            <li>No Fake FPS</li>
          </motion.ul>
        </motion.div>

        {/* Sculptural 3D-inspired BOOST X Core Emblem Stage */}
        <motion.div
          className="hero-stage"
          aria-hidden="true"
          style={prefersReduced ? undefined : { y: sculptureY }}
        >
          <motion.div
            className="hero-emblem-rig"
            initial={{ opacity: 0, scale: 0.84 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.14, ease: EASE_CINEMATIC }}
            style={
              prefersReduced
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    transformPerspective: 1000,
                  }
            }
          >
            {/* Volumetric ambient glow */}
            <div className="emblem-halo" />

            {/* Orbital kinetic hairline rings */}
            <div className="emblem-ring emblem-ring-outer" />
            <div className="emblem-ring emblem-ring-inner" />

            {/* Floating translucent 3D-inspired prism shards */}
            <div className="prism-shard prism-top-right" />
            <div className="prism-shard prism-bottom-left" />

            {/* Official BOOST X emblem framed in sculpted obsidian bezel */}
            <div className="emblem-core">
              <div className="emblem-sheen" />
              <img
                src="/brand/boostx.svg"
                alt=""
                width="240"
                height="240"
                decoding="async"
                fetchPriority="high"
              />
            </div>

            {/* Subtle grounded shadow */}
            <div className="emblem-floor-shadow" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
