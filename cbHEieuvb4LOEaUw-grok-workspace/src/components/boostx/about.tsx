import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./motion";

const PILLARS = [
  { label: "Execution", value: "100% On-Device" },
  { label: "System state", value: "Auto Restored" },
  { label: "Metrics", value: "Zero Fake FPS" },
] as const;

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const quoteY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section ref={sectionRef} className="section section-rule" id="about">
      <div className="about-grid">
        <Reveal>
          <p className="eyebrow">About BOOST X</p>
          <h2 className="title">A companion that puts the phone back.</h2>
          <p className="muted about-copy">
            BOOST X lives directly on your Android device. It detects when a game comes to the
            foreground, applies the profile you saved, and restores your brightness, rotation, and
            Do Not Disturb state the moment you exit.
          </p>
          <p className="muted about-copy">
            Memory, battery, temperature, and ping are read from real system sources. Nothing here
            fabricates a frame rate, and nothing attempts hardware overclocking. Core optimization
            works offline, and every optional permission can be skipped without breaking the rest.
          </p>
        </Reveal>

        <motion.div className="about-statement" style={prefersReduced ? undefined : { y: quoteY }}>
          <Reveal delay={0.1}>
            <blockquote className="pull">
              Silences alerts, frees background memory, and measures real device stats. Never fake
              FPS. Never overclocking.
            </blockquote>
            <dl className="about-metrics">
              {PILLARS.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </motion.div>
      </div>
    </section>
  );
}
