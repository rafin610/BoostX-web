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
    : "/releases/BoostX-1.1.0.apk";

export const releases: readonly Release[] = [
  {
    versionName: "1.1.0",
    versionCode: 2,
    packageName: "com.boostx.app",
    sizeBytes: 4_765_204,
    sizeLabel: "4.77 MB",
    minSdk: 29,
    minAndroidLabel: "Android 10",
    targetSdk: 36,
    releaseDate: null,
    fileName: "BoostX-1.1.0.apk",
    apkUrl,
  },
];

export const latestRelease = releases[0];
