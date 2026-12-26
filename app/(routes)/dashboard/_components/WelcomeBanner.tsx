"use client"

import { Button } from "@/components/ui/button";
import { useUser } from "@clerk/nextjs";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

function WelcomeBanner() {
  const { user } = useUser();

  return (
    <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-900/80 to-zinc-950 p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 size-44 rounded-full bg-amber-400/10 blur-2xl"
      />
      <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 text-xs font-medium text-amber-300">
            <Sparkles className="size-3" />
            Learning Workspace
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            Welcome back{user?.firstName ? `, ${user.firstName}` : ""}
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Pick up where you left off or start a new structured track.
          </p>
        </div>

        <Link href="/courses" className="shrink-0">
          <Button variant="brand" size="sm">
            Browse Courses
            <ArrowRight className="ml-1.5 size-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default WelcomeBanner;
