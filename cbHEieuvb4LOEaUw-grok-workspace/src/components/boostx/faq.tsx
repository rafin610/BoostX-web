import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { latestRelease } from "@/config/release";
import { Reveal } from "./motion";
import { EASE_CINEMATIC } from "./motion-tokens";

const QUESTIONS = [
  {
    q: "What is BOOST X?",
    a: "An Android gaming companion that prepares your phone before a match, displays real device telemetry, and restores your original system settings when you finish playing. It is not an overclocking tool and never fabricates frame rates.",
  },
  {
    q: "How do I install BOOST X?",
    a: "Download the APK from the section above, open the downloaded file on your Android device, and allow installation from your browser or Files app if Android asks. Once installed, open BOOST X and allow only the permissions you want — any permission can be skipped.",
  },
  {
    q: "Which Android versions are supported?",
    a: `This build requires ${latestRelease.minAndroidLabel} or newer (API ${latestRelease.minSdk}) and targets API ${latestRelease.targetSdk}.`,
  },
  {
    q: "How do I update the application?",
    a: `When a newer release is published, download the updated APK here and install it over the existing app. Because the package ID remains ${latestRelease.packageName}, Android updates in place and keeps your saved profiles and session history on the device.`,
  },
  {
    q: "Is BOOST X free?",
    a: `Version ${latestRelease.versionName} ships with no store billing, account sign-in, ads, or subscription flow. You download the APK and use it directly.`,
  },
] as const;

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section section-rule" id="faq">
      <div className="faq-layout">
        <Reveal className="faq-intro">
          <p className="eyebrow">FAQ</p>
          <h2 className="title">Before you install.</h2>
          <p className="muted faq-lead">
            Straight answers about compatibility, permissions, updates, and what runs on your phone.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="faq-list">
          {QUESTIONS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-trigger-${index}`;

            return (
              <div key={item.q} className={`faq-item${isOpen ? " is-open" : ""}`}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="faq-trigger"
                    onClick={() => setOpenIndex((prev) => (prev === index ? null : index))}
                  >
                    <span>{item.q}</span>
                    <span className="faq-plus" aria-hidden="true">
                      <Plus className="faq-plus-icon" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: EASE_CINEMATIC }}
                      className="faq-answer-wrap"
                    >
                      <p className="faq-answer">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
