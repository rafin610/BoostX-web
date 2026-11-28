/**
 * BOOST X release catalog. Edit this file for the next build.
 * Set VITE_BOOSTX_APK_URL to a GitHub Release or Supabase object URL
 * when the APK should not be served from this site. Never invent a URL —
 * an empty variable keeps the file that shipped with this release.
 */
export type Release = {
  versionName: string;
  versionCode: number;
  packageName: string;
  sizeBytes: number;
  sizeLabel: string;
  minSdk: number;
  minAndroidLabel: string;
  targetSdk: number;
  /** Null when the package does not embed a release date. */
  releaseDate: string | null;
  fileName: string;
  apkUrl: string;
};

const configuredUrl = import.meta.env.VITE_BOOSTX_APK_URL;
const apkUrl =
  typeof configuredUrl === "string" && configuredUrl.trim().length > 0
    ? configuredUrl.trim()
    : "/releases/BoostX-1.0.0.apk";

export const releases: readonly Release[] = [
  {
    versionName: "1.0.0",
    versionCode: 1,
    packageName: "com.boostx.app",
    sizeBytes: 2_220_331,
    sizeLabel: "2.22 MB",
    minSdk: 26,
    minAndroidLabel: "Android 8.0",
    targetSdk: 36,
    releaseDate: null,
    fileName: "BoostX-1.0.0.apk",
    apkUrl,
  },
];

export const latestRelease = releases[0];
