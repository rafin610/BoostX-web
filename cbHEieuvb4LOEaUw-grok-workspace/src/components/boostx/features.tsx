import { latestRelease } from "@/config/release";
import { Reveal } from "./motion";

const FEATURES = [
  {
    surface: "Library",
    title: "Boost and play",
    body: "Launch any game from Continue Playing or your Library with one tap. BOOST X backs up brightness, rotation, and Do Not Disturb before applying your profile, then restores them when you leave.",
  },
  {
    surface: "Memory",
    title: "Smart Memory Manager",
    body: "Inspect live RAM pressure and clear eligible background apps using Light, Balanced, or Strong cleanup. Essential apps — launcher, keyboard, phone, SMS, clock, and your Keep Running list — stay protected.",
  },
  {
    surface: "Profiles",
    title: "A profile for every game",
    body: "Scan for installed games or add any app manually. Share one Default profile or customize per title: Do Not Disturb, memory cleanup, keep screen on, brightness & rotation locks, overheat & low-battery alerts, and ping host.",
  },
  {
    surface: "Overlay",
    title: "Floating stats pill",
    body: "A lightweight in-game pill displays live memory, battery, device temperature, and network ping. It stays completely off until you allow overlay access, while the rest of your profile runs without it.",
  },
  {
    surface: "Stats",
    title: "Sessions you can trust",
    body: "Track weekly play time, total sessions, average device temperature, battery delta, and average memory freed per game and per recent match — real measurements, never a synthetic FPS counter.",
  },
  {
    surface: "Tools",
    title: "Utilities on the device",
    body: "Run a live ping and jitter Network Check against your chosen host, trigger screenshot or screen-record capture shortcuts, clear per-game cache, open Android game settings, or inspect processes with optional Shizuku support.",
  },
] as const;

export function Features() {
  return (
    <section className="section section-rule" id="features">
      <div className="feature-layout">
        <Reveal className="feature-intro">
          <p className="eyebrow">Features</p>
          <h2 className="title">What {latestRelease.versionName} actually does.</h2>
          <p className="muted feature-lead">
            Every control built into the shipping Android companion — transparent, reversible, and
            grounded in real system tools.
          </p>
          <a className="feature-jump" href="#showcase">
            <span>See all 4 screens in action</span>
            <span aria-hidden="true">→</span>
          </a>
        </Reveal>

        <ol className="feature-list">
          {FEATURES.map((feature, index) => (
            <li key={feature.title}>
              <Reveal delay={Math.min(index * 0.05, 0.25)} y={16} className="feature-row-inner">
                <div className="feature-rail">
                  <span className="feature-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="feature-surface">{feature.surface}</span>
                </div>
                <div className="feature-copy">
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
