"use client"

import React, { useMemo } from "react";
import type { Course, ExerciseSummary } from "@/types/course";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Link from "next/link";
import { useAuth } from "@clerk/nextjs";
import { CheckCircle2, Lock, Play, Sparkles } from "lucide-react";

type Props = {
  loading: boolean;
  courseDetail: Course | undefined;
};

const FREE_CHAPTERS = 2;

type ExerciseActionButtonProps = {
  courseId: number;
  chapterId: number;
  chapterIndex: number;
  exercise: ExerciseSummary;
  isCompleted: boolean;
  userEnrolled: boolean;
  hasPremiumAccess: boolean;
};

function ExerciseActionButton({
  courseId,
  chapterId,
  chapterIndex,
  exercise,
  isCompleted,
  userEnrolled,
  hasPremiumAccess,
}: ExerciseActionButtonProps) {
  const exerciseHref = `/courses/${courseId}/${chapterId}/${exercise.slug}`;

  if (isCompleted) {
    return (
      <Link href={exerciseHref}>
        <Button
          size="sm"
          variant="outline"
          className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-300"
        >
          <CheckCircle2 className="mr-1.5 size-3.5" />
          Completed
        </Button>
      </Link>
    );
  }

  if (!userEnrolled) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size="sm"
            variant="outline"
            className="cursor-not-allowed border-zinc-800 bg-zinc-900 text-zinc-500"
          >
            <Lock className="mr-1.5 size-3.5" />
            Locked
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Enroll in the course to unlock</p>
        </TooltipContent>
      </Tooltip>
    );
  }

  if (!hasPremiumAccess && chapterIndex >= FREE_CHAPTERS) {
    return (
      <Link href={`/pricing?redirect=/courses/${courseId}`}>
        <Button
          size="sm"
          variant="outline"
          className="border-amber-400/30 bg-amber-400/10 text-amber-300 hover:bg-amber-400/20"
        >
          <Lock className="mr-1.5 size-3.5" />
          Unlock Pro
        </Button>
      </Link>
    );
  }

  return (
    <Link href={exerciseHref}>
      <Button size="sm" variant="brand" className="font-mono text-xs">
        <Play className="mr-1.5 size-3 fill-current" />
        {exercise.xp} XP
      </Button>
    </Link>
  );
}

function CourseChapters({ loading, courseDetail }: Props) {
  const { has } = useAuth();
  const hasPremiumAccess = has?.({ plan: "unlimited" }) ?? false;

  const completedSet = useMemo(
    () => new Set(courseDetail?.completedExercises?.map((c) => c.exerciseId) ?? []),
    [courseDetail]
  );

  // Precompute global sequential exercise offsets for each chapter
  const chapterOffsets = useMemo(() => {
    const offsets: number[] = [];
    let running = 0;
    for (const ch of courseDetail?.chapters ?? []) {
      offsets.push(running);
      running += ch.exercises.length;
    }
    return offsets;
  }, [courseDetail]);

  if (loading) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-6 space-y-3">
        <div className="mb-4 flex items-center justify-between">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-4 w-20" />
        </div>
        <Skeleton className="h-[72px] w-full rounded-xl" />
        <Skeleton className="h-[72px] w-full rounded-xl" />
        <Skeleton className="h-[72px] w-full rounded-xl" />
      </div>
    );
  }

  if (!courseDetail) return null;

  const chapters = courseDetail.chapters ?? [];
  const defaultOpenChapters = chapters.length > 0 ? [String(chapters[0].id)] : [];

  return (
    <TooltipProvider>
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-100">Course Curriculum</h2>
          <span className="font-mono text-xs text-zinc-400">
            {chapters.length} {chapters.length === 1 ? "chapter" : "chapters"}
          </span>
        </div>

        <Accordion type="multiple" defaultValue={defaultOpenChapters} className="space-y-3">
          {chapters.map((chapter, chapterIndex) => {
            const isProLocked = !hasPremiumAccess && chapterIndex >= FREE_CHAPTERS;
            const completedInChapter = chapter.exercises.filter((ex) =>
              completedSet.has(ex.id)
            ).length;

            return (
              <AccordionItem
                key={chapter.id}
                value={String(chapter.id)}
                className="overflow-hidden rounded-xl border border-zinc-800/90 bg-zinc-950/60 px-4"
              >
                <AccordionTrigger className="py-4 hover:no-underline">
                  <div className="flex w-full items-center justify-between gap-4 pr-2">
                    <div className="flex items-center gap-3.5 text-left">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 font-mono text-xs font-semibold text-zinc-300">
                        {String(chapterIndex + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-base font-semibold text-zinc-100">
                          {chapter.name}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-zinc-500">
                          {completedInChapter}/{chapter.exercises.length} completed
                        </p>
                      </div>
                    </div>

                    {isProLocked && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-300">
                        <Sparkles className="size-3" />
                        Pro
                      </span>
                    )}
                  </div>
                </AccordionTrigger>

                <AccordionContent className="pb-4 pt-1">
                  <div className="divide-y divide-zinc-800/60 rounded-lg border border-zinc-800/80 bg-zinc-900/50">
                    {chapter.exercises.map((exercise, exIndex) => {
                      const globalNumber = chapterOffsets[chapterIndex] + exIndex + 1;
                      const isCompleted = completedSet.has(exercise.id);

                      return (
                        <div
                          key={exercise.id}
                          className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-zinc-900"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="font-mono text-xs text-zinc-500">
                              #{String(globalNumber).padStart(2, "0")}
                            </span>
                            <span className="truncate text-sm font-medium text-zinc-200">
                              {exercise.name}
                            </span>
                            <span className="hidden sm:inline-block rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] uppercase text-zinc-400">
                              {exercise.difficulty}
                            </span>
                          </div>

                          <ExerciseActionButton
                            courseId={courseDetail.id}
                            chapterId={chapter.id}
                            chapterIndex={chapterIndex}
                            exercise={exercise}
                            isCompleted={isCompleted}
                            userEnrolled={Boolean(courseDetail.userEnrolled)}
                            hasPremiumAccess={hasPremiumAccess}
                          />
                        </div>
                      );
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </TooltipProvider>
  );
}

export default CourseChapters;
