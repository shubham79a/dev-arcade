import React from "react";
import type { CourseExercise } from "@/types/course";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { sanitizeLessonHtml } from "@/lib/html";
import { Lightbulb, Sparkles, Target } from "lucide-react";

type Props = {
  courseExerciseData?: CourseExercise;
  loading: boolean;
  hintRevealed: boolean;
  onRevealHint: () => void;
};

const DIFFICULTY_STYLES: Record<string, string> = {
  easy: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  medium: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  hard: "border-rose-500/30 bg-rose-500/10 text-rose-400",
};

function ContentSection({
  courseExerciseData,
  loading,
  hintRevealed,
  onRevealHint,
}: Props) {
  const exercise = courseExerciseData?.exerciseData;

  if (loading) {
    return (
      <div className="h-full space-y-4 overflow-y-auto p-6">
        <Skeleton className="h-7 w-2/3" />
        <Skeleton className="h-4 w-24 rounded-full" />
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-28 w-full rounded-xl" />
      </div>
    );
  }

  if (!exercise) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-sm text-zinc-400">
        Exercise details unavailable.
      </div>
    );
  }

  const difficultyClass =
    DIFFICULTY_STYLES[exercise.difficulty?.toLowerCase()] ??
    "border-zinc-700 bg-zinc-800 text-zinc-300";
  const penalty = exercise.hintXpPenalty ?? 0;

  return (
    <div className="h-full overflow-y-auto bg-zinc-950 p-6">
      {/* Header */}
      <div className="border-b border-zinc-800/80 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase ${difficultyClass}`}
          >
            {exercise.difficulty}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
            <Sparkles className="size-3 text-amber-400" />
            {exercise.xp} XP
          </span>
          {courseExerciseData?.name && (
            <span className="text-xs text-zinc-500">{courseExerciseData.name}</span>
          )}
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-zinc-50">
          {exercise.name}
        </h1>
      </div>

      {/* Lesson explanation */}
      {exercise.content && (
        <div
          className="lesson-prose mt-5"
          dangerouslySetInnerHTML={{
            __html: sanitizeLessonHtml(exercise.content),
          }}
        />
      )}

      {/* Task Box */}
      {exercise.task && (
        <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
          <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-zinc-100">
            <Target className="size-4 text-emerald-400" />
            <span>Your Task</span>
          </div>
          <div
            className="lesson-prose"
            dangerouslySetInnerHTML={{
              __html: sanitizeLessonHtml(exercise.task),
            }}
          />
        </div>
      )}

      {/* Hint Box */}
      {exercise.hint && (
        <div className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
          <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-amber-300">
            <Lightbulb className="size-4" />
            <span>Hint</span>
          </div>

          {hintRevealed ? (
            <div
              className="lesson-prose"
              dangerouslySetInnerHTML={{
                __html: sanitizeLessonHtml(exercise.hint),
              }}
            />
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-zinc-400">
                Stuck? Revealing the hint
                {penalty > 0 ? (
                  <>
                    {" "}
                    reduces reward by{" "}
                    <span className="font-mono font-semibold text-amber-300">
                      {penalty} XP
                    </span>
                    .
                  </>
                ) : (
                  " is free for this exercise."
                )}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={onRevealHint}
                className="border-amber-400/30 bg-amber-400/10 text-amber-300 hover:bg-amber-400/20"
              >
                Reveal Hint
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ContentSection;
