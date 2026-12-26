"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, Copy, Share2 } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";

function InviteFriend() {
  const [email, setEmail] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    const shareUrl =
      typeof window !== "undefined" ? window.location.origin : "";

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success(
        email.trim()
          ? `Invite link copied! Share it with ${email.trim()}.`
          : "Platform invite link copied to clipboard!"
      );
      setEmail("");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy link. Please copy the URL from your browser.");
    }
  };

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
      <div className="flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-emerald-400">
          <Share2 className="size-4" />
        </span>
        <div>
          <h2 className="text-base font-semibold text-zinc-100">Invite a Friend</h2>
          <p className="text-xs text-zinc-400">Learn and practice together</p>
        </div>
      </div>

      <form onSubmit={handleCopyInvite} className="mt-4 flex flex-col gap-2.5">
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Friend's email (optional)"
          className="h-9 border-zinc-800 bg-zinc-950 text-xs focus-visible:border-amber-400"
        />
        <Button
          type="submit"
          variant="outline"
          size="sm"
          className="w-full border-zinc-800 bg-zinc-950 hover:bg-zinc-800"
        >
          {copied ? (
            <>
              <Check className="mr-1.5 size-3.5 text-emerald-400" />
              Link Copied
            </>
          ) : (
            <>
              <Copy className="mr-1.5 size-3.5" />
              Copy Invite Link
            </>
          )}
        </Button>
      </form>
    </div>
  );
}

export default InviteFriend;
