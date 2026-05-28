"use client";

import { Github, Instagram, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import { CommandButton } from "@/components/ui/CommandButton";
import { CyberWindow } from "@/components/ui/CyberWindow";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TerminalBox } from "@/components/ui/TerminalBox";
import { assets } from "@/lib/assets";

const projectTypes = ["Website", "AI assistant", "Automation system", "Product prototype", "Portfolio/brand website", "Other"];
const budgets = ["Under Rs 10k", "Rs 10k-Rs 25k", "Rs 25k-Rs 50k", "Rs 50k+", "Not sure yet"];

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="min-h-screen bg-base pt-28">
      <section className="relative overflow-hidden border-b border-dust/12 px-4 py-20 sm:px-6 lg:px-8">
        <div className="image-fallback absolute inset-0 opacity-36" style={{ backgroundImage: `url(${assets.contact.commandRoom})` }} aria-hidden />
        <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionLabel>[request] command terminal</SectionLabel>
            <h1 className="mt-5 font-heading text-5xl text-dust sm:text-7xl">Open a project request.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              For serious builds, prototypes, websites, automation systems, and AI product ideas.
            </p>
          </div>
          <CyberWindow title="new_request" status="active">
            <div className="p-5">
              <TerminalBox lines={['new_request --type project', 'attach_context --problem "real business or product friction"', "send_to gurtej"]} />
            </div>
          </CyberWindow>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <CyberWindow title="project_context_form" status={sent ? "active" : "standby"}>
          <form
            className="grid gap-4 p-5"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Name
                <input required className="border border-dust/14 bg-base px-3 py-3 text-sm normal-case tracking-normal text-dust outline-none focus:border-green/45" />
              </label>
              <label className="grid gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Email
                <input type="email" required className="border border-dust/14 bg-base px-3 py-3 text-sm normal-case tracking-normal text-dust outline-none focus:border-green/45" />
              </label>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <label className="grid gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Project type
                <select className="border border-dust/14 bg-base px-3 py-3 text-sm normal-case tracking-normal text-dust outline-none focus:border-green/45">
                  {projectTypes.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Budget range
                <select className="border border-dust/14 bg-base px-3 py-3 text-sm normal-case tracking-normal text-dust outline-none focus:border-green/45">
                  {budgets.map((budget) => (
                    <option key={budget}>{budget}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Timeline
                <input className="border border-dust/14 bg-base px-3 py-3 text-sm normal-case tracking-normal text-dust outline-none focus:border-green/45" />
              </label>
            </div>
            <label className="grid gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Problem description
              <textarea required rows={5} className="resize-none border border-dust/14 bg-base px-3 py-3 text-sm normal-case tracking-normal text-dust outline-none focus:border-green/45" />
            </label>
            <label className="grid gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Links / references
              <input className="border border-dust/14 bg-base px-3 py-3 text-sm normal-case tracking-normal text-dust outline-none focus:border-green/45" />
            </label>
            <CommandButton type="submit">Execute Request</CommandButton>
            {sent ? <p className="font-mono text-xs uppercase tracking-[0.14em] text-green">request_received: true / next_action: review_context</p> : null}
          </form>
        </CyberWindow>
        <div className="grid gap-4">
          {[
            ["Email", Mail],
            ["GitHub", Github],
            ["LinkedIn", Linkedin],
            ["Instagram / Portfolio", Instagram],
          ].map(([label, Icon]) => (
            <div key={label as string} className="border border-dust/14 bg-panel/72 p-5">
              <Icon className="mb-8 h-5 w-5 text-green" />
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-dust">{label as string}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
