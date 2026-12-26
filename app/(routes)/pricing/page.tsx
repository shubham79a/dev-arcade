import { PricingTable } from "@clerk/nextjs";
import { BookOpen, Cpu, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import React from "react";

const HIGHLIGHTS = [
  {
    icon: BookOpen,
    title: "Chapters 1–2 Always Free",
    desc: "Preview the first two chapters of every course before upgrading.",
  },
  {
    icon: Cpu,
    title: "Full Sandbox Access",
    desc: "Practice HTML, CSS, JavaScript, React, Python, C++, and Java.",
  },
  {
    icon: ShieldCheck,
    title: "Cancel Anytime",
    desc: "Manage or cancel your Pro membership anytime with zero lock-in.",
  },
];

function Pricing() {
  return (
    <section className="relative overflow-hidden bg-zinc-950">
      {/* Subtle background grid + glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-15 [mask-image:radial-gradient(ellipse_70%_50%_at_50%_10%,#000_50%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
            <Sparkles className="size-3.5" />
            Unlimited Pro Access
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
            Simple, transparent pricing
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Start learning for free with the first 2 chapters of every course. Upgrade to
            Unlimited to unlock every chapter, exercise, and upcoming track.
          </p>
        </div>

        {/* Clerk Pricing Table */}
        <div className="mt-12 rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-4 sm:p-6">
          <PricingTable />
        </div>

        {/* Highlights row */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5"
              >
                <span className="inline-flex size-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-amber-400">
                  <Icon className="size-4" />
                </span>
                <h2 className="mt-3 text-sm font-semibold text-zinc-100">
                  {item.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-zinc-500">
          Questions about team access or billing?{" "}
          <Link href="/contact-us" className="text-amber-400 hover:text-amber-300">
            Contact support →
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Pricing;
