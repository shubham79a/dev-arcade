"use client"

import { Button } from "@/components/ui/button";
import { useUser } from "@clerk/nextjs";
import { ArrowRight, CheckCircle2, Code2, Cpu, Play, Sparkles } from "lucide-react";
import Link from "next/link";

function Hero() {
  const { isSignedIn } = useUser();

  return (
    <section className="relative w-full overflow-hidden border-b border-zinc-800/80 bg-zinc-950">
      {/* Subtle background grid + radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,#000_60%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:py-24">
        {/* Left copy & CTAs */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 text-xs font-medium text-zinc-300">
            <Sparkles className="size-3.5 text-amber-400" />
            <span>Interactive Coding &amp; Interview Prep</span>
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
            Master coding by{" "}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-400 bg-clip-text text-transparent">
              shipping real code
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Move from structured lessons directly into live sandboxes. Build web UIs in your browser
            with instant preview, or run Python, C++, and Java in isolated server sandboxes while
            earning XP.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link href={isSignedIn ? "/dashboard" : "/sign-in"}>
              <Button variant="brand" size="lg" className="h-11 px-6 text-sm">
                {isSignedIn ? "Go to Dashboard" : "Start Learning Free"}
                <ArrowRight className="ml-1 size-4" />
              </Button>
            </Link>
            <Link href="/courses">
              <Button
                variant="outline"
                size="lg"
                className="h-11 border-zinc-800 bg-zinc-900/60 px-6 text-sm text-zinc-200 hover:bg-zinc-900 hover:text-white"
              >
                Explore Courses
              </Button>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <Code2 className="size-4 text-emerald-400" />
              In-browser HTML/CSS/JS/React
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Cpu className="size-4 text-amber-400" />
              Sandboxed Python, C++ &amp; Java
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-sky-400" />
              Automated output checks
            </span>
          </div>
        </div>

        {/* Right visual: Sleek IDE card preview */}
        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/80 shadow-2xl shadow-black/50">
            {/* Window title bar */}
            <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-950/90 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-zinc-700" />
                <span className="size-2.5 rounded-full bg-zinc-700" />
                <span className="size-2.5 rounded-full bg-zinc-700" />
                <span className="ml-2 font-mono text-xs text-zinc-400">main.py</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-400 ring-1 ring-emerald-500/20">
                  +20 XP
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-zinc-800 px-2.5 py-1 text-[11px] font-medium text-zinc-200">
                  <Play className="size-3 fill-current" />
                  Run
                </span>
              </div>
            </div>

            {/* Code snippet */}
            <pre className="overflow-x-auto bg-[#0b1120] p-5 font-mono text-xs leading-6 text-zinc-200 sm:text-sm">
              <code>
                <span className="text-zinc-500"># Chapter 4: Functions &amp; Recursion</span>
                {"\n"}
                <span className="text-sky-400">def</span>{" "}
                <span className="text-amber-300">two_sum</span>(nums, target):
                {"\n"}
                {"    "}seen = {"{}"}
                {"\n"}
                {"    "}
                <span className="text-sky-400">for</span> i, num{" "}
                <span className="text-sky-400">in</span>{" "}
                <span className="text-emerald-300">enumerate</span>(nums):
                {"\n"}
                {"        "}diff = target - num
                {"\n"}
                {"        "}
                <span className="text-sky-400">if</span> diff{" "}
                <span className="text-sky-400">in</span> seen:
                {"\n"}
                {"            "}
                <span className="text-sky-400">return</span> [seen[diff], i]
                {"\n"}
                {"        "}seen[num] = i
                {"\n\n"}
                <span className="text-emerald-300">print</span>(two_sum([
                <span className="text-amber-300">2, 7, 11, 15</span>],{" "}
                <span className="text-amber-300">9</span>))
              </code>
            </pre>

            {/* Terminal output footer */}
            <div className="border-t border-zinc-800 bg-zinc-950/90 px-5 py-3.5 font-mono text-xs">
              <div className="flex items-center justify-between text-zinc-400">
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="size-3.5" />
                  Accepted — Output verified
                </span>
                <span>0.02s • 9.4 MB</span>
              </div>
              <div className="mt-1.5 text-zinc-200">[0, 1]</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
