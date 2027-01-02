import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import AppStoreCta from "@/components/AppStoreCta";
import JsonLd from "@/components/JsonLd";
import { formatDate } from "@/lib/blog";
import { getAllReleases, releaseAnchor, LATEST_RELEASE_DATE } from "@/lib/releases";
import {
  APP_ID,
  WEBSITE_ID,
  breadcrumbList,
  siteGraph,
  type Crumb,
} from "@/lib/schema";
import { OG_IMAGE, SITE_URL } from "@/lib/constants";

// Title 50-60 and description 150-160 characters, measured decoded.
const TITLE = "PrepWise What's New: iPhone app updates and patch notes";
const DESCRIPTION =
  "See what changed in each PrepWise update for iPhone: patch notes by version and date, from the AI assistant and Cooking Mode to the pantry and shopping list.";

const PAGE_CT = "whats-new";
const URL = `${SITE_URL}/whats-new`;

const CRUMBS: Crumb[] = [
  { name: "Home", path: "/" },
  { name: "What's New", path: "/whats-new" },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/whats-new" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "/whats-new",
    siteName: "PrepWise",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const releases = getAllReleases();

const jsonLd = siteGraph(PAGE_CT, [
  {
    "@type": "WebPage",
    "@id": `${URL}#webpage`,
    url: URL,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: "en-US",
    dateModified: LATEST_RELEASE_DATE,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": APP_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: releases.map((release, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `PrepWise ${release.version}`,
        url: `${URL}#${releaseAnchor(release.version)}`,
      })),
    },
  },
  breadcrumbList(CRUMBS),
]);

const linkClass =
  "text-pw-link underline underline-offset-2 hover:text-pw-accent transition-colors";

export default function WhatsNewPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar pageCt={PAGE_CT} />
      <main className="relative pt-28 pb-24 px-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-pw-brand/8 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-3xl">
          <Breadcrumbs crumbs={CRUMBS} />

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            What&apos;s new in PrepWise
          </h1>
          <p className="text-pw-text-subtle leading-relaxed mb-4">
            Patch notes for the iPhone app, newest first. Each entry says what
            changed in that version, so some screens may look different today.
          </p>
          <p className="text-pw-text-muted text-sm leading-relaxed mb-8">
            Some features need PrepWise Pro. The{" "}
            <a href="/faq" className={linkClass}>
              PrepWise FAQ
            </a>{" "}
            says what you get for free.
          </p>

          <nav aria-label="Versions" className="mb-12">
            <ul className="flex flex-wrap gap-2 text-sm">
              {releases.map((release) => (
                <li key={release.version}>
                  <a
                    href={`#${releaseAnchor(release.version)}`}
                    className="inline-block rounded-full border border-pw-border-soft px-3 py-1 text-pw-text-subtle hover:border-pw-border-light hover:text-pw-text transition-colors"
                  >
                    {release.version}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-8">
            {releases.map((release) => (
              <article
                key={release.version}
                id={releaseAnchor(release.version)}
                className="scroll-mt-28 rounded-2xl border border-pw-border-soft bg-pw-bg-card/60 p-6"
              >
                <h2 className="text-xl font-semibold text-pw-text mb-1">
                  Version {release.version}
                  {release.title && `: ${release.title}`}
                </h2>
                <p className="text-pw-text-muted text-xs">
                  <time dateTime={release.date}>{formatDate(release.date)}</time>
                </p>
                {release.summary && (
                  <p className="text-pw-text-subtle leading-relaxed mt-3">
                    {release.summary}
                  </p>
                )}
                {release.groups?.map((group) => (
                  <section key={group.heading} className="mt-6">
                    <h3 className="font-semibold text-pw-text mb-2">{group.heading}</h3>
                    <ul className="list-disc pl-5 space-y-1 text-pw-text-subtle leading-relaxed marker:text-pw-text-muted">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {group.links && (
                      <p className="text-sm text-pw-text-muted mt-2">
                        Related:{" "}
                        {group.links.map((link, index) => (
                          <span key={link.href}>
                            {index > 0 && ", "}
                            <a href={link.href} className={linkClass}>
                              {link.label}
                            </a>
                          </span>
                        ))}
                      </p>
                    )}
                  </section>
                ))}
              </article>
            ))}
          </div>

          <div className="mt-16">
            <AppStoreCta
              pageCt={PAGE_CT}
              placement="whats_new_footer"
              heading="Try the current version"
              body="PrepWise plans meals from the food in your pantry and writes the shopping list for the gap."
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
