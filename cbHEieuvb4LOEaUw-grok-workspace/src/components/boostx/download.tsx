import { Download as DownloadIcon, Shield } from "lucide-react";
import { latestRelease } from "@/config/release";
import { MagneticLink, Reveal } from "./motion";

const SPECS = [
  ["Current version", `${latestRelease.versionName} (build ${latestRelease.versionCode})`],
  [
    "APK size",
    `${latestRelease.sizeLabel} (${latestRelease.sizeBytes.toLocaleString("en-US")} bytes)`,
  ],
  ["Minimum Android", `${latestRelease.minAndroidLabel} (API ${latestRelease.minSdk})`],
  ["Target SDK", `API ${latestRelease.targetSdk}`],
  ["Package ID", latestRelease.packageName],
  [
    "Release info",
    latestRelease.releaseDate ?? `Release ${latestRelease.versionName} · No release date stamped`,
  ],
] as const;

const INSTALL_STEPS = [
  "Download the verified APK directly to your Android phone.",
  "Allow installation from your browser or Files app if prompted.",
  "Open BOOST X and grant only the permissions you want.",
] as const;

export function Download() {
  return (
    <section className="section section-rule download" id="download">
      <div className="download-glow" aria-hidden="true" />
      <div className="download-grid">
        <Reveal className="download-copy">
          <p className="eyebrow">Download</p>
          <h2 className="title">Get BOOST X {latestRelease.versionName}.</h2>
          <p className="muted download-lead">
            Official Android APK package. Version, file size, and system requirements below are read
            directly from the release manifest.
          </p>

          <div className="download-cta-row">
            <MagneticLink
              href={latestRelease.apkUrl}
              download={latestRelease.fileName}
              className="btn btn-primary btn-download"
              strength={7}
            >
              <DownloadIcon className="btn-icon" aria-hidden="true" />
              <span>Download BOOST X APK</span>
              <span className="btn-size-tag mono">{latestRelease.sizeLabel}</span>
            </MagneticLink>
          </div>

          <div className="download-trust">
            <Shield className="download-trust-icon" aria-hidden="true" />
            <span>Direct APK · No account · No ads · Opt-out diagnostics</span>
          </div>

          <ol className="install-steps">
            {INSTALL_STEPS.map((text, idx) => (
              <li key={text}>
                <span className="install-step-num mono">0{idx + 1}</span>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.1} className="download-spec-wrap">
          <dl className="spec">
            {SPECS.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd className="mono">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
