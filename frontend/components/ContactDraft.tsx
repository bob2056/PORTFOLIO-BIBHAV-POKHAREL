"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CONTACT_EMAIL, gmailComposeUrl } from "@/lib/utils";

const FIELD =
  "w-full rounded-lg border border-line-strong bg-card px-3.5 text-base text-fg";
const LINK = "inline-flex min-h-11 items-center font-semibold text-accent hover:underline";

export const ContactDraft: React.FC<{ cvUrl?: string }> = ({ cvUrl }) => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const draft = gmailComposeUrl(
    "Portfolio enquiry",
    name ? `${message}\n\nFrom: ${name}` : message,
  );

  return (
    <section id="contact" className="py-14 border-t border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row gap-10">
        <div className="lg:w-96 lg:shrink-0 space-y-3">
          <h2 className="heading-section text-fg">
            Let&apos;s Connect &amp; Build Together
          </h2>
          <p className="text-fg-muted">
            Interested in MERN Stack and junior full-stack positions, or software development opportunities.
          </p>
          <div className="flex flex-col items-start">
            <a href={gmailComposeUrl()} target="_blank" rel="noopener noreferrer" className={`${LINK} break-all`}>
              {CONTACT_EMAIL}
            </a>
            <a href="https://www.linkedin.com/in/bibhav-pokharel-47669a31a/" target="_blank" rel="noopener noreferrer" className={LINK}>
              LinkedIn
            </a>
            <a href="https://github.com/bob2056" target="_blank" rel="noopener noreferrer" className={LINK}>
              GitHub
            </a>
            {cvUrl && !cvUrl.startsWith("[ADD") && (
              <a href={cvUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
                Download resume
              </a>
            )}
            <Link href="/contact" className={LINK}>
              No Gmail? Use the contact form
            </Link>
          </div>
        </div>

        <div className="flex-1 min-w-0 space-y-4">
          <label className="block space-y-1.5 text-sm text-fg-muted">
            <span>Your name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={100} className={`${FIELD} min-h-12`} />
          </label>
          <label className="block space-y-1.5 text-sm text-fg-muted">
            <span>Message</span>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} maxLength={1500} className={`${FIELD} py-3`} />
          </label>
          <a
            href={draft}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-lg px-5 text-sm font-semibold transition-colors bg-accent text-accent-contrast hover:bg-accent-hover"
          >
            Open draft in Gmail
          </a>
        </div>
      </div>
    </section>
  );
};
