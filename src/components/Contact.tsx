"use client";

import { useState } from "react";
import { Loader2, Mail, MapPin, Send } from "lucide-react";
import Reveal from "./Reveal";
import { FacebookIcon, InstagramIcon, LinkedinIcon, WhatsAppIcon } from "./Icons";
import { profile } from "@/data/profile";
import { socialLinks, whatsappLink } from "@/data/social-links";

const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ?? "";
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;
type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real visitors never fill this hidden field.
    if (data.get("_gotcha")) return;

    const v = (k: string) => String(data.get(k) ?? "").trim();
    const next: Errors = {};
    if (!v("name")) next.name = "Please enter your name.";
    if (!v("email")) next.email = "Please enter your email.";
    else if (!emailRe.test(v("email"))) next.email = "Please enter a valid email address.";
    if (!v("subject")) next.subject = "Please enter a subject.";
    if (v("message").length < 10) next.message = "Please write at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;

    if (!endpoint) {
      setStatus("error");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body: data });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const field = "mt-1.5 w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none";
  const social = [
    { href: socialLinks.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: socialLinks.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: socialLinks.instagram, label: "Instagram", Icon: InstagramIcon },
  ].filter((s) => s.href);

  return (
    <section id="contact" className="section bg-surface">
      <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="h2">Let&apos;s work together</h2>
          <p className="mt-4 text-lg text-muted">Have a project in mind? Send a message or reach me directly.</p>
          <ul className="mt-8 space-y-4">
            <li><a href={socialLinks.email} className="flex items-center gap-3 hover:text-accent"><Mail className="text-accent" size={20} />{profile.email}</a></li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-accent"><WhatsAppIcon className="h-5 w-5 text-accent" />WhatsApp: {profile.whatsappDisplay}</a></li>
            <li className="flex items-center gap-3"><MapPin className="text-accent" size={20} />{profile.location}</li>
          </ul>
          <ul className="mt-6 flex gap-3">
            {social.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-bg text-muted hover:border-accent hover:text-accent">
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={onSubmit} noValidate className="card bg-bg" aria-describedby="form-status">
            {/* Honeypot */}
            <div className="hidden" aria-hidden="true">
              <label>Leave this empty<input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></label>
            </div>

            {!endpoint && (
              <p className="mb-5 rounded-xl border border-line bg-surface p-3 text-sm text-muted">
                The message form is not connected yet. Please use email or WhatsApp to reach me.
              </p>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-sm font-medium">Name</label>
                <input id="name" name="name" type="text" autoComplete="name" required aria-invalid={!!errors.name} className={field} placeholder="Your name" />
                {errors.name && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} className={field} placeholder="you@example.com" />
                {errors.email && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.email}</p>}
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="subject" className="text-sm font-medium">Subject</label>
              <input id="subject" name="subject" type="text" required aria-invalid={!!errors.subject} className={field} placeholder="How can I help?" />
              {errors.subject && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.subject}</p>}
            </div>
            <div className="mt-5">
              <label htmlFor="message" className="text-sm font-medium">Message</label>
              <textarea id="message" name="message" rows={5} required aria-invalid={!!errors.message} className={field} placeholder="Tell me about your project" />
              {errors.message && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.message}</p>}
            </div>

            <button type="submit" disabled={status === "loading"} className="btn-primary mt-6 disabled:opacity-60">
              {status === "loading" ? <><Loader2 className="animate-spin" size={16} /> Sending…</> : <><Send size={16} /> Send Message</>}
            </button>

            <div id="form-status" role="status" aria-live="polite" className="mt-4 text-sm">
              {status === "success" && <p className="text-green-700 dark:text-green-400">Thank you! Your message has been sent. I will reply as soon as possible.</p>}
              {status === "error" && (
                <p className="text-red-600 dark:text-red-400">
                  {endpoint ? "Sorry, your message could not be sent. Please try again, or contact me by email or WhatsApp." : "Messages cannot be sent from this form yet. Please contact me by email or WhatsApp instead."}
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
