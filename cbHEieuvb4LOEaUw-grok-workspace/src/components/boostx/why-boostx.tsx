import { Cpu, Gauge, RotateCcw, ShieldCheck } from "lucide-react";
import { Reveal } from "./motion";

const REASONS = [
  {
    num: "01",
    icon: Gauge,
    title: "Real readings, zero fake FPS",
    body: "Memory, battery temperature, battery level, and network ping are read directly from Android. BOOST X never displays fabricated FPS numbers or claims hardware overclocking.",
  },
  {
    num: "02",
    icon: RotateCcw,
    title: "Restores your phone automatically",
    body: "Before launching your match, BOOST X records brightness, screen rotation, and Do Not Disturb settings — and puts every setting back when your game closes.",
  },
  {
    num: "03",
    icon: ShieldCheck,
    title: "Essential apps stay protected",
    body: "System tools like your launcher, keyboard, phone, SMS, and clock — alongside any apps you add to Keep Running — are always excluded from background memory cleanup.",
  },
  {
    num: "04",
    icon: Cpu,
    title: "Offline-first & permission-light",
    body: "No account sign-in and no ads. Games, profiles, and play sessions stay stored locally on your device, optional anonymous diagnostics can be turned off anytime in Tools, and any permission you skip only turns off that single tool.",
  },
] as const;

export function WhyBoostX() {
  return (
    <section className="section section-rule" id="why">
      <Reveal className="why-header">
        <p className="eyebrow">Why BOOST X</p>
        <h2 className="title">No hype. Full control.</h2>
        <p className="muted why-lead">
          Built to respect how Android actually works — giving players cleaner launches and
          dependable session telemetry without bloat.
        </p>
      </Reveal>

      <div className="why-grid">
        {REASONS.map((reason, index) => {
          const Icon = reason.icon;
          return (
            <Reveal key={reason.num} delay={index * 0.06} y={18} className="why-cell">
              <div className="why-cell-head">
                <span className="why-num mono">{reason.num}</span>
                <span className="why-icon-wrap" aria-hidden="true">
                  <Icon className="why-icon" />
                </span>
              </div>
              <h3>{reason.title}</h3>
              <p className="muted">{reason.body}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
