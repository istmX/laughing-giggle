"use client";

import { useState, type FormEvent } from "react";
import { EditorialNavbar } from "@/components/EditorialNavbar";
import { TitleScribbleUnderline } from "@/components/EditorialMarks";
import { DynamicFooter } from "@/components/editorial-footer";
import { Button } from "@/components/ui/button";

export default function SponsorPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [project, setProject] = useState("");

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`ISTM sponsorship inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject or company: ${project || "Not provided"}`);
    window.location.href = `mailto:xparyan68@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <EditorialNavbar />
      <div className="mx-auto w-full max-w-[700px] px-5 pt-8 pb-12 sm:px-8 sm:pt-12">
        <header className="border-border border-b pb-6">
          <p className="text-muted font-mono text-[11px] font-medium tracking-[0.14em] uppercase">Support the project</p>
          <h1 className="font-display text-foreground relative mt-2 inline-block text-2xl font-semibold tracking-tight sm:text-3xl">
            <span>Sponsor ISTMX Skills</span><TitleScribbleUnderline />
          </h1>
          <p className="text-muted font-secondary mt-3 max-w-[58ch] text-sm italic sm:text-base">
            Help keep ISTMX Skills open source. Sponsors are featured on the front page after we confirm the details together.
          </p>
        </header>

        <section className="border-border relative scroll-mt-10 border-b py-7">
          <h2 className="text-muted font-mono text-[11px] font-medium tracking-[0.14em] uppercase">Current sponsors</h2>
          <p className="text-foreground/90 mt-3 text-sm leading-relaxed sm:text-[15px]">
            The sponsor spot is open. Be the first supporter featured on the ISTMX Skills home page.
          </p>
        </section>

        <section className="py-7">
          <h2 className="font-display text-foreground text-base font-semibold tracking-tight sm:text-lg">Start a conversation</h2>
          <p className="text-muted mt-2 text-sm leading-relaxed">Share your details and we’ll coordinate placement and sponsorship terms by email.</p>
          <form onSubmit={submitInquiry} className="mt-5 space-y-4">
            <label className="block">
              <span className="text-muted mb-1.5 block font-mono text-xs">Name</span>
              <input required value={name} onChange={(event) => setName(event.target.value)} className="border-border bg-surface/50 focus:border-accent focus-visible:outline-accent w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2" autoComplete="name" />
            </label>
            <label className="block">
              <span className="text-muted mb-1.5 block font-mono text-xs">Email</span>
              <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="border-border bg-surface/50 focus:border-accent focus-visible:outline-accent w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2" autoComplete="email" />
            </label>
            <label className="block">
              <span className="text-muted mb-1.5 block font-mono text-xs">Project or company <span className="text-muted/70">(optional)</span></span>
              <input value={project} onChange={(event) => setProject(event.target.value)} className="border-border bg-surface/50 focus:border-accent focus-visible:outline-accent w-full rounded-lg border px-3 py-2.5 text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2" autoComplete="organization" />
            </label>
            <Button type="submit" variant="primary" size="md" className="font-mono text-xs">
              Email sponsorship inquiry →
            </Button>
          </form>
        </section>
      </div>
      <DynamicFooter />
    </main>
  );
}
