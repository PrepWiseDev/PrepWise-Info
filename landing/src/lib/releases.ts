// Helpers for /whats-new. The notes themselves are data: content/releases.ts.

import { RELEASES, type Release } from "@content/releases";

// Checked at module load, which under `output: "export"` means a bad entry
// fails the build instead of shipping out of order or with a clashing anchor.
const seen = new Set<string>();
RELEASES.forEach((release, index) => {
  const { version, date } = release;
  if (!/^\d+\.\d+(\.\d+)?$/.test(version)) {
    throw new Error(`releases: "${version}" is not a version number`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`releases: ${version} has date "${date}", expected YYYY-MM-DD`);
  }
  if (seen.has(version)) throw new Error(`releases: ${version} is listed twice`);
  seen.add(version);
  if (index > 0 && date > RELEASES[index - 1].date) {
    throw new Error(`releases: ${version} is out of order, newest goes first`);
  }
  if (!release.summary && !release.groups?.length) {
    throw new Error(`releases: ${version} has neither a summary nor notes`);
  }
});

export function getAllReleases(): readonly Release[] {
  return RELEASES;
}

/** The page's anchor for a release: /whats-new#v1-7-0 */
export function releaseAnchor(version: string): string {
  return `v${version.replaceAll(".", "-")}`;
}

/** A content date for the sitemap and the schema, never the build date. */
export const LATEST_RELEASE_DATE: string = RELEASES[0].date;
