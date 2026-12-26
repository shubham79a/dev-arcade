"use client"

import { Button } from "@/components/ui/button";
import { useAuth } from "@clerk/nextjs";
import { Crown } from "lucide-react";
import Link from "next/link";

function UpgradeToPro() {
  const { has } = useAuth();
  const hasPremiumAccess = has?.({ plan: "unlimited" }) ?? false;

  if (hasPremiumAccess) return null;

  return (
    <div className="rounded-xl border border-amber-400/25 bg-gradient-to-br from-amber-400/10 via-zinc-900/80 to-zinc-950 p-5">
      <div className="flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-lg bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/30">
          <Crown className="size-4" />
        </span>
        <div>
          <h2 className="text-base font-semibold text-zinc-100">Upgrade to Pro</h2>
          <p className="text-xs text-zinc-400">Unlock every chapter across all courses</p>
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-zinc-300">
        Get unlimited access to advanced chapters, projects, and multi-language problem tracks.
      </p>

      <Link href="/pricing" className="mt-4 block">
        <Button variant="brand" className="w-full">
          View Pro Plans
        </Button>
      </Link>
    </div>
  );
}

export default UpgradeToPro;
