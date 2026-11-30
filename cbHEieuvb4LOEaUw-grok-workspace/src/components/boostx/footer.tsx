import { latestRelease } from "@/config/release";

const FOOTER_LINKS = [
  { href: "#about", label: "About" },
  { href: "#features", label: "Features" },
  { href: "#showcase", label: "Showcase" },
  { href: "#why", label: "Why BOOST X" },
  { href: "#download", label: "Download" },
  { href: "#faq", label: "FAQ" },
  { href: "#privacy", label: "Privacy" },
  { href: "#contact", label: "Build Info" },
] as const;

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-disclosures">
        <div id="privacy" className="disclosure-block">
          <p className="eyebrow">Privacy & Permissions</p>
          <h2>Everything stays on your phone.</h2>
          <p className="muted">
            BOOST X {latestRelease.versionName} requires no account. Games, profiles, play sessions,
            and memory cleanups remain in a local database on your device. If granted, permissions
            are used strictly on-device for:
          </p>
          <ul>
            <li>Usage access — detect foreground games and read per-game storage.</li>
            <li>Display over other apps — render the optional floating stats pill.</li>
            <li>Modify system settings — temporarily lock brightness and rotation.</li>
            <li>Do Not Disturb access — silence calls and notifications during play.</li>
            <li>
              Notifications &amp; foreground service — keep active session restoration reliable.
            </li>
            <li>Screen capture — triggered only when you tap screenshot or screen record.</li>
          </ul>
          <p className="muted">
            Network checks ping only the server host you choose, and Shizuku integration is
            optional. Optional anonymous usage &amp; error diagnostics can be turned off anytime in
            Tools and never log installed apps or personal data. This website serves the APK
            directly and embeds no analytics or tracking backend.
          </p>
        </div>

        <div id="contact" className="disclosure-block">
          <p className="eyebrow">Release Identity</p>
          <h2>Build {latestRelease.versionName}.</h2>
          <p className="muted">
            Version {latestRelease.versionName} does not expose a public support inbox.
            Installation, compatibility, and upgrade behavior are covered in the FAQ above.
          </p>
          <dl className="footer-meta-list">
            <div>
              <dt>Package</dt>
              <dd className="mono">{latestRelease.packageName}</dd>
            </div>
            <div>
              <dt>Compatibility</dt>
              <dd className="mono">
                {latestRelease.minAndroidLabel}+ (API {latestRelease.minSdk}–
                {latestRelease.targetSdk})
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-inner">
          <a className="footer-brand" href="#top">
            <img src="/brand/boostx.svg" alt="" width="32" height="32" />
            <span>BOOST X</span>
          </a>

          <nav className="footer-links" aria-label="Footer">
            {FOOTER_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <p className="copyright">© 2026 BOOST X. On-device companion for Android.</p>
        </div>
      </div>
    </footer>
  );
}
