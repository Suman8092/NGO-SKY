import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { BrandMark } from "@/components/brand-mark";
import { NewsletterForm } from "@/components/newsletter-form";
import { isEditorialContentPublished } from "@/lib/content-config";
import {
  hasManagedSubmissionWorkflow,
  isNewsletterWorkflowEnabled,
} from "@/lib/server/env";

const socialIcons = [
  "M23 7s-.2-2-2-2.5C19 4 12 4 12 4s-7 0-9 .5C1.2 5 1 7 1 7s-.4 2-.4 5 .4 5 .4 5 .2 2 2 2.5C5 20 12 20 12 20s7 0 9-.5c1.8-.5 2-2.5 2-2.5s.4-2 .4-5-.4-5-.4-5ZM10 8l6.5 4-6.5 4Z",
  "M12 1A11 11 0 0 0 2.5 17.5L1 23l5.7-1.5A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.9 16.6l-3.2.85.85-3.2A9 9 0 0 1 12 3ZM8 6.8c-1.1 0-2.3 2-1.4 4.1 1.3 3.2 4.8 6.3 8.4 6.6 2.1.1 3.2-1.7 2.9-2.8l-3.2-1.6-1.45 1.7a9 9 0 0 1-4-3.7l1.23-1.55-1.2-2.75Z",
  "M2 2H22V22H2ZM5 9v10h3V9Zm1.5-5a1.7 1.7 0 1 0 .01 3.4A1.7 1.7 0 0 0 6.5 4ZM10 9v10h3v-5.5c0-2.8 3.5-3 3.5 0V19h3v-6.3c0-4.7-4.6-4.9-6.5-2.6V9Z",
  "M2 2h6.3l5.1 6.9L19.3 2h2.3l-7.1 8.3L22.8 22h-6.3l-5.7-7.9L4 22H1.7l8-9.3ZM5.2 3.6l12.1 16.8h2.3L7.4 3.6Z",
  "M22.9 12A10.9 10.9 0 1 0 10.3 22.8v-7.6H7.6V12h2.7V9.6c0-2.8 1.65-4.3 4.2-4.3l2.5.2v2.8h-1.6c-1.4 0-1.8.8-1.8 1.7v2h3.2l-.5 3.2h-2.7v7.6A10.9 10.9 0 0 0 22.9 12Z",
  "M8 1h8q7 0 7 7v8q0 7-7 7H8q-7 0-7-7V8q0-7 7-7Zm0 2q-5 0-5 5v8q0 5 5 5h8q5 0 5-5V8q0-5-5-5ZM12 6.4a5.6 5.6 0 1 0 .01 11.2A5.6 5.6 0 0 0 12 6.4Zm0 2a3.6 3.6 0 1 0 .01 7.2A3.6 3.6 0 0 0 12 8.4Zm5.8-3.6a1.4 1.4 0 1 0 .01 2.8A1.4 1.4 0 0 0 17.8 4.8Z",
];

const socialLinks = [
  ["YouTube","https://youtube.com/@skymeredianfoundation?si=QibPjo18PyieTLJW"],
  ["WhatsApp","https://whatsapp.com/channel/0029VbCQcdzGE56lIAybus3b"],
  ["LinkedIn","https://www.linkedin.com/company/skymeredianfoundation/"],
  ["X","https://x.com/Skymeredianf"],
  ["Facebook","https://www.facebook.com/share/1Dsn2RBbeC/"],
  ["Instagram","https://www.instagram.com/skymeredianfoundation?jplx=MXQ4NTc0YXg0ZWR1bA=="],
] as const;

const columns = [
  {
    title: "Explore",
    links: [
      ["About", "/about"],
      ["Programs", "/programs"],
      ["Impact", "/impact"],
      ["Stories", "/stories"],
    ],
  },
  {
    title: "Take action",
    links: [
      ["Donate", "/donate"],
      ["Volunteer", "/volunteer"],
      ["Campaigns", "/campaigns"],
      ["Events", "/events"],
    ],
  },
  {
    title: "Trust",
    links: [
      ["Contact", "/contact"],
      ["Privacy", "/privacy"],
      ["Terms", "/terms"],
      ["Accessibility", "/accessibility"],
    ],
  },
] as const;

export function SiteFooter() {
  const editorialContentPublished = isEditorialContentPublished();
  const newsletterAvailable =
    editorialContentPublished && isNewsletterWorkflowEnabled();
  const managedContactAvailable = hasManagedSubmissionWorkflow();
  const visibleColumns = editorialContentPublished
    ? columns
    : [
        {
          title: "Available",
          links: [
            ["Contact", "/contact"],
            ["Donate", "/donate"],
          ],
        },
      ];

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#051326] text-[#edf5ef]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 size-[36rem] rounded-full bg-forest/20 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 size-[28rem] rounded-full bg-ember/10 blur-[120px]"
      />
      <div className="page-shell relative py-16 md:py-24">
        {newsletterAvailable ? (
          <div className="grid gap-12 border-b border-white/10 pb-16 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#91c4ff]">
                Website updates
              </p>
              <h2 className="mt-5 max-w-xl font-display text-4xl font-semibold leading-tight tracking-[-0.045em] md:text-5xl">
                Receive new programme and organisation updates.
              </h2>
            </div>
            <div className="self-end">
              <NewsletterForm compact />
              <p className="mt-3 text-xs leading-5 text-white/45">
                You can unsubscribe whenever you like.
              </p>
            </div>
          </div>
        ) : (
          <div className="border-b border-white/10 pb-12">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#91c4ff]">
              Publication review
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/55">
              {editorialContentPublished
                ? "Newsletter registration is unavailable until its managed production workflow is enabled."
                : "Newsletter registration and policy links will appear after the organisation approves the supporting content and consent terms."}
            </p>
          </div>
        )}

        <div
          className={`grid gap-12 py-16 sm:grid-cols-2 ${
            editorialContentPublished
              ? "lg:grid-cols-[1.5fr_repeat(3,1fr)]"
              : "lg:grid-cols-[1.5fr_1fr]"
          }`}
        >
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark className="brand-on-dark w-60 sm:w-64" />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/55">
              {managedContactAvailable
                ? "Use the managed contact form for programme, partnership, volunteering, or accessibility questions."
                : "Public forms report their availability before collecting any personal details."}
            </p>
            <nav aria-label="Social media" className="mt-5 flex flex-wrap gap-1 text-white">
              {socialLinks.map(([label, href], index) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}
                  className="grid size-10 place-items-center rounded-full border border-white/20 bg-white/5 hover:bg-white/15">
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19">
                    <path fill="currentColor" fillRule="evenodd" d={socialIcons[index]} />
                  </svg>
                </a>
              ))}
            </nav>
          </div>
          {visibleColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/38">
                {column.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="group inline-flex items-center gap-1.5 text-sm text-white/65 transition hover:text-white"
                    >
                      {label}
                      <ArrowUpRight
                        className="size-3 opacity-0 transition group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-5 border-t border-white/10 pt-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Skymeredian Foundation</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {editorialContentPublished ? (
              <>
                <Link href="/privacy" className="hover:text-white">
                  Privacy
                </Link>
                <Link href="/terms" className="hover:text-white">
                  Terms
                </Link>
                <Link href="/accessibility" className="hover:text-white">
                  Accessibility
                </Link>
              </>
            ) : null}
            <span>Information is reviewed before publication</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
