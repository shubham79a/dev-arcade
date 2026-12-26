import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import type { Course } from "@/types/course";
import { BookOpen, Sparkles } from "lucide-react";
import React, { useMemo } from "react";

type Props = {
  courseDetail: Course | undefined;
  loading?: boolean;
};

const toPercent = (current: number, total: number) =>
  total > 0 ? Math.round((current / total) * 100) : 0;

function CourseStatus({ courseDetail, loading = false }: Props) {
  const { totalExercises, totalXp } = useMemo(() => {
    let exercises = 0;
    let xp = 0;
    courseDetail?.chapters?.forEach((chapter) => {
      exercises += chapter.exercises.length;
      chapter.exercises.forEach((exercise) => {
        xp += exercise.xp;
      });
    });
    return { totalExercises: exercises, totalXp: xp };
  }, [courseDetail]);

  if (loading || !courseDetail) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 space-y-5">
        <Skeleton className="h-5 w-36" />
        <div className="space-y-2">
          <div className="flex justify-between">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-16" />
          </div>
          <Skeleton className="h-2 w-full rounded-full" />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-16" />
          </div>
          <Skeleton className="h-2 w-full rounded-full" />
        </div>
      </div>
    );
  }

  const completedCount = courseDetail.completedExercises?.length ?? 0;
  const xpEarned = courseDetail.courseEnrolledInfo?.xpEarned ?? 0;
  const exercisePercent = toPercent(completedCount, totalExercises);
  const xpPercent = toPercent(xpEarned, totalXp);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
      <h2 className="text-base font-semibold text-zinc-100">Course Progress</h2>

      <div className="mt-5 space-y-5">
        <div>
          <div className="flex items-center justify-between text-sm">
            <span className="inline-flex items-center gap-2 text-zinc-300">
              <BookOpen className="size-4 text-emerald-400" />
              Exercises
            </span>
            <span className="font-mono text-xs text-zinc-400">
              {completedCount}/{totalExercises} ({exercisePercent}%)
            </span>
          </div>
          <Progress value={exercisePercent} className="mt-2 h-2 bg-zinc-800" />
        </div>

        <div>
          <div className="flex items-center justify-between text-sm">
            <span className="inline-flex items-center gap-2 text-zinc-300">
              <Sparkles className="size-4 text-amber-400" />
              XP Earned
            </span>
            <span className="font-mono text-xs text-zinc-400">
              {xpEarned}/{totalXp} ({xpPercent}%)
            </span>
          </div>
          <Progress value={xpPercent} className="mt-2 h-2 bg-zinc-800" />
        </div>
      </div>
    </div>
  );
}

export default CourseStatus;
