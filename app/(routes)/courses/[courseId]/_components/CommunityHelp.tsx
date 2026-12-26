import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";
import Link from "next/link";
import React from "react";

function CommunityHelp() {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
      <div className="flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-amber-400">
          <MessageSquare className="size-4" />
        </span>
        <div>
          <h2 className="text-base font-semibold text-zinc-100">Need Help?</h2>
          <p className="text-xs text-zinc-400">Stuck on a lesson or found a bug?</p>
        </div>
      </div>
      <Link href="/contact-us" className="mt-4 block">
        <Button
          variant="outline"
          className="w-full border-zinc-800 bg-zinc-950 hover:bg-zinc-800"
        >
          Contact Support
        </Button>
      </Link>
    </div>
  );
}

export default CommunityHelp;
