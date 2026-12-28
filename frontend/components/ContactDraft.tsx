"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CONTACT_EMAIL, gmailComposeUrl } from "@/lib/utils";

const FIELD =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 text-base text-slate-900 dark:text-white";
const LINK = "inline-flex min-h-11 items-center font-semibold text-indigo-600 dark:text-cyan-400 hover:underline";

export const ContactDraft: React.FC = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const draft = gmailComposeUrl(
    "Portfolio enquiry",
    name ? `${message}\n\nFrom: ${name}` : message,
  );

  return (
    <section id="contact" className="py-14 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row gap-10">
        <div className="lg:w-96 lg:shrink-0 space-y-3">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Let&apos;s Connect &amp; Build Together
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Interested in Full-Stack PERN developer positions, AI/ML engineering roles, or software development opportunities.
          </p>
          <div className="flex flex-col items-start">
            <a href={gmailComposeUrl()} target="_blank" rel="noopener noreferrer" className={`${LINK} break-all`}>
              {CONTACT_EMAIL}
            </a>
            <a href="https://www.linkedin.com/in/bibhav-pokharel-47669a31a/" target="_blank" rel="noopener noreferrer" className={LINK}>
              LinkedIn
            </a>
            <Link href="/contact" className={LINK}>
              No Gmail? Use the contact form
            </Link>
          </div>
        </div>

        <div className="flex-1 min-w-0 space-y-4">
          <label className="block space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
            <span>Your name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={100} className={`${FIELD} min-h-12`} />
          </label>
          <label className="block space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
            <span>Message</span>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} maxLength={1500} className={`${FIELD} py-3`} />
          </label>
          <a
            href={draft}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center rounded-lg px-5 text-sm font-semibold transition-colors bg-indigo-600 dark:bg-cyan-500 text-white dark:text-slate-950 hover:bg-indigo-700 dark:hover:bg-cyan-400"
          >
            Open draft in Gmail
          </a>
        </div>
      </div>
    </section>
  );
};
