"use client"

import { useUserDetail } from "@/context/UserDetailContext";
import type { EnrolledCourseInfo } from "@/types/course";
import { useAuth, useUser } from "@clerk/nextjs";
import { BookOpen, CheckCircle2, Crown, Sparkles } from "lucide-react";
import React, { useMemo } from "react";

type Props = {
  enrolledCourses: EnrolledCourseInfo[];
};

function UserStatus({ enrolledCourses }: Props) {
  const { user } = useUser();
  const { has } = useAuth();
  const { userDetail } = useUserDetail();

  const hasPremiumAccess = has?.({ plan: "unlimited" }) ?? false;

  const totalSolved = useMemo(
    () => enrolledCourses.reduce((sum, c) => sum + c.completedExercises, 0),
    [enrolledCourses]
  );

  const initials =
    user?.firstName?.[0] ||
    user?.primaryEmailAddress?.emailAddress?.[0]?.toUpperCase() ||
    "U";

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
      <div className="flex items-center gap-3.5 border-b border-zinc-800/80 pb-4">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10 font-mono text-sm font-bold text-amber-300">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-zinc-100">
            {user?.fullName || user?.firstName || "Learner"}
          </p>
          <p className="truncate text-xs text-zinc-400">
            {user?.primaryEmailAddress?.emailAddress}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/70 p-3">
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <Sparkles className="size-3.5 text-amber-400" />
            <span>Total XP</span>
          </div>
          <p className="mt-1 font-mono text-xl font-bold text-zinc-100">
            {userDetail?.points ?? 0}
          </p>
        </div>

        <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/70 p-3">
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <CheckCircle2 className="size-3.5 text-emerald-400" />
            <span>Solved</span>
          </div>
          <p className="mt-1 font-mono text-xl font-bold text-zinc-100">
            {totalSolved}
          </p>
        </div>

        <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/70 p-3">
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <BookOpen className="size-3.5 text-sky-400" />
            <span>Enrolled</span>
          </div>
          <p className="mt-1 font-mono text-xl font-bold text-zinc-100">
            {enrolledCourses.length}
          </p>
        </div>

        <div className="rounded-lg border border-zinc-800/80 bg-zinc-950/70 p-3">
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <Crown className="size-3.5 text-amber-400" />
            <span>Plan</span>
          </div>
          <p className="mt-1 font-mono text-xl font-bold text-zinc-100">
            {hasPremiumAccess ? "Pro" : "Free"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default UserStatus;
