"use client";

import React, { useEffect, useState } from "react";
import {
  Mail,
  Send,
  MapPin,
  Github,
  Linkedin,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
} from "lucide-react";
import api from "@/lib/axios";
import { CONTACT_EMAIL, gmailComposeUrl } from "@/lib/utils";
import { CopyEmailButton } from "@/components/CopyEmailButton";

interface ContactProps {
  isPageTitle?: boolean;
  cvUrl?: string;
}

interface ContactError {
  message: string;
  originalError: {
    response?: { data?: { errors?: { msg: string }[] } };
  };
}

export const Contact: React.FC<ContactProps> = ({ isPageTitle = false, cvUrl }) => {
  const Title = isPageTitle ? "h1" : "h2";
  const PanelTitle = isPageTitle ? "h2" : "h3";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // A Gmail draft of the visitor's message, offered when it could not be emailed for them
  const [draftUrl, setDraftUrl] = useState<string | null>(null);

  // The free-tier API sleeps when idle; wake it while the visitor is typing
  useEffect(() => {
    api.get("/health").catch((err: unknown) => console.warn("API wake-up failed", err));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    setDraftUrl(null);
    const draft = gmailComposeUrl(
      formData.subject,
      `${formData.message}\n\nFrom: ${formData.name} (${formData.email})`,
    );

    try {
      const res = await api.post("/contact", formData);
      if (res.data?.success) {
        setSuccess(true);
        if (res.data.data?.emailSent === false) setDraftUrl(draft);
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setError(
          res.data?.message || "Failed to send message. Please try again.",
        );
      }
    } catch (err: unknown) {
      setDraftUrl(draft);
      // lib/axios rejects with { message, originalError }
      const { message, originalError } = err as ContactError;
      setError(
        originalError.response
          ? originalError.response.data?.errors?.[0]?.msg || message
          : "Unable to connect to the backend server. You can also contact me directly via email or LinkedIn below.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-mono font-medium tracking-wider uppercase">
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>
          <Title className={`${isPageTitle ? 'heading-page' : 'heading-section'} text-fg`}>
            Let&apos;s Connect & Build Together
          </Title>
          <p className="text-fg-muted text-base sm:text-lg">
            Interested in MERN Stack and junior full-stack positions, or software development opportunities. Feel free to send a
            message!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 p-8 rounded-3xl border border-line/80 bg-card/80 space-y-8 shadow-sm">
            <div>
              <PanelTitle className="text-xl font-bold text-fg mb-2">
                Contact Information
              </PanelTitle>
              <p className="text-sm text-fg-muted leading-relaxed">
                I am actively seeking software development and engineering
                opportunities. Reach out directly or connect through
                professional networks.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-fg-muted uppercase tracking-wider">
                    Email
                  </div>
                  <a
                    href={gmailComposeUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center break-all text-sm font-medium text-fg hover:text-accent transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <CopyEmailButton />
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-fg-muted uppercase tracking-wider">
                    Location
                  </div>
                  <span className="text-sm font-medium text-fg">
                    Kathmandu, Nepal
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-6 border-t border-line">
              <div className="text-xs font-mono text-fg-muted uppercase tracking-wider mb-4">
                Professional Networks
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/bob2056"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-xl border border-line bg-subtle text-xs font-semibold text-fg-muted hover:text-fg hover:border-line-strong transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 text-fg-muted" />
                </a>

                <a
                  href="https://www.linkedin.com/in/bibhav-pokharel-47669a31a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-11 px-4 rounded-xl border border-blue-500/30 bg-blue-500/10 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:bg-blue-500/20 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </div>
              {cvUrl && !cvUrl.startsWith("[ADD") && (
                <a href={cvUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">
                  Download resume
                </a>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl border border-line/80 bg-card/80 shadow-sm">
            <PanelTitle className="heading-sub text-fg mb-6">
              Send a Message
            </PanelTitle>

            {draftUrl && (
              <p role="status" className="mb-4 text-sm text-fg-muted">
                {success && "Your message was saved, but the email notification did not go out. "}
                <a
                  href={draftUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center font-semibold text-accent underline"
                >
                  Send it with Gmail instead
                </a>
              </p>
            )}

            {success ? (
              <div role="status" className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="text-lg font-bold text-fg">
                  Message Received!
                </p>
                <p className="text-sm text-fg-muted">
                  Your message has been sent. I will get back to you as soon as
                  possible.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="inline-flex items-center px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div role="alert" className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-danger text-sm flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-mono font-medium text-fg-muted mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      autoComplete="name"
                      maxLength={100}
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Jane Doe"
                      className="w-full px-4 py-3 rounded-xl border border-line bg-background text-fg placeholder:text-fg-muted focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-mono font-medium text-fg-muted mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-line bg-background text-fg placeholder:text-fg-muted focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-mono font-medium text-fg-muted mb-2"
                  >
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    maxLength={200}
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Junior Developer Opportunity / Inquiry"
                    className="w-full px-4 py-3 rounded-xl border border-line bg-background text-fg placeholder:text-fg-muted focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-mono font-medium text-fg-muted mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    minLength={10}
                    maxLength={5000}
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message or inquiry here..."
                    className="w-full px-4 py-3 rounded-xl border border-line bg-background text-fg placeholder:text-fg-muted focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-accent text-accent-contrast hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Transmitting Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
