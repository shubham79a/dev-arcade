import React from "react";
import Link from "next/link";
import { CheckCircle2, Code2, Cpu, Sparkles, Terminal } from "lucide-react";

type AuthShellProps = {
  mode: "sign-in" | "sign-up";
  children: React.ReactNode;
};

const FEATURES = [
  {
    icon: Code2,
    text: "Instant browser sandboxes for HTML, CSS, JavaScript & React",
  },
  {
    icon: Cpu,
    text: "Isolated Judge0 execution for Python, C++, and Java",
  },
  {
    icon: CheckCircle2,
    text: "Automated output verification, hints, and XP tracking",
  },
];

function AuthShell({ mode, children }: AuthShellProps) {
  const isSignIn = mode === "sign-in";

  return (
    <section className="relative flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden bg-zinc-950 py-12">
      {/* Subtle background grid + glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-15 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_50%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left Context Column (hidden on small screens to keep auth immediate) */}
        <div className="hidden lg:col-span-6 lg:block">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 text-xs font-medium text-zinc-300">
            <Sparkles className="size-3.5 text-amber-400" />
            <span>DevArcade Workspace</span>
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-50">
            {isSignIn
              ? "Welcome back to your coding workspace"
              : "Start mastering code with hands-on practice"}
          </h1>

          <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-400">
            {isSignIn
              ? "Sign in to continue your enrolled courses, track XP, and solve interactive exercises."
              : "Create a free account to enroll in structured tracks and unlock the first 2 chapters of every course."}
          </p>

          <ul className="mt-8 space-y-4">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.text} className="flex items-start gap-3 text-sm text-zinc-300">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-amber-400">
                    <Icon className="size-3.5" />
                  </span>
                  <span>{item.text}</span>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 inline-flex items-center gap-2 rounded-xl border border-zinc-800/80 bg-zinc-900/40 px-4 py-3 text-xs text-zinc-400">
            <Terminal className="size-4 text-emerald-400" />
            <span>
              Want to browse first?{" "}
              <Link href="/courses" className="font-medium text-amber-400 hover:text-amber-300">
                Explore all courses →
              </Link>
            </span>
          </div>
        </div>

        {/* Right Auth Card */}
        <div className="flex flex-col items-center justify-center lg:col-span-6">
          {children}
        </div>
      </div>
    </section>
  );
}

export default AuthShell;
