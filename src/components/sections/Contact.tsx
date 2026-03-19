"use client";

import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-space">
      <Container>
        <div className="grid gap-8 rounded-2xl border border-border bg-gradient-to-r from-[#0f1a2d] to-[#071525] p-6 md:grid-cols-[1fr_1.2fr] md:p-10">
          <div className="space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-text-secondary">Contact</p>
            <h2 className="font-heading text-4xl text-text-primary">
              Got a project?
              <br />
              <span className="text-lime-300">Lets Talk!</span>
            </h2>
            <p className="text-sm text-text-secondary">Share your goals, timeline, and project context. I will respond quickly.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border border-white/10 bg-[#06101d] p-5">
            <input
              required
              placeholder="Your Name"
              className="h-11 w-full rounded border border-border bg-transparent px-3 text-sm text-text-primary outline-none focus:border-accent"
            />
            <input
              required
              type="email"
              placeholder="Email"
              className="h-11 w-full rounded border border-border bg-transparent px-3 text-sm text-text-primary outline-none focus:border-accent"
            />
            <input
              placeholder="Subject"
              className="h-11 w-full rounded border border-border bg-transparent px-3 text-sm text-text-primary outline-none focus:border-accent"
            />
            <textarea
              required
              rows={4}
              placeholder="Message"
              className="w-full rounded border border-border bg-transparent px-3 py-2 text-sm text-text-primary outline-none focus:border-accent"
            />

            <div className="flex items-center justify-between">
              <p className="text-xs text-text-secondary" aria-live="polite">
                {submitted ? "Message captured in this UI demo." : "Frontend-only form in this version."}
              </p>
              <Button type="submit" size="sm">
                Send Message
              </Button>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}
