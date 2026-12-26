"use client"

import axios from "axios";
import React, { useMemo, useState } from "react";
import type { Course } from "@/types/course";
import Image from "next/image";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useAuth } from "@clerk/nextjs";
import { ArrowRight, BarChart2, Layers, Loader2Icon, Play } from "lucide-react";
import { toast } from "sonner";

type Props = {
  loading: boolean;
  courseDetail: Course | undefined;
  refreshData: () => void;
};

const FREE_CHAPTERS = 2;

function CourseDetailBanner({ loading, courseDetail, refreshData }: Props) {
  const [enrollLoading, setEnrollLoading] = useState(false);
  const { has } = useAuth();
  const hasPremiumAccess = has?.({ plan: "unlimited" }) ?? false;

  const totalExercises = useMemo(
    () =>
      courseDetail?.chapters?.reduce((acc, ch) => acc + ch.exercises.length, 0) ?? 0,
    [courseDetail]
  );

  // Resolve the next uncompleted accessible exercise for "Continue Learning"
  const continueHref = useMemo(() => {
    if (!courseDetail?.chapters?.length) return null;
    const completedIds = new Set(
      courseDetail.completedExercises?.map((c) => c.exerciseId) ?? []
    );

    const accessibleChapters = courseDetail.chapters.filter(
      (_, index) => hasPremiumAccess || index < FREE_CHAPTERS
    );

    for (const chapter of accessibleChapters) {
      const nextUncompleted = chapter.exercises.find(
        (ex) => !completedIds.has(ex.id)
      );
      if (nextUncompleted) {
        return `/courses/${courseDetail.id}/${chapter.id}/${nextUncompleted.slug}`;
      }
    }

    const firstChapter = accessibleChapters[0];
    const firstExercise = firstChapter?.exercises[0];
    return firstChapter && firstExercise
      ? `/courses/${courseDetail.id}/${firstChapter.id}/${firstExercise.slug}`
      : null;
  }, [courseDetail, hasPremiumAccess]);

  const enrollCourse = async () => {
    if (!courseDetail) return;
    setEnrollLoading(true);
    try {
      await axios.post("/api/enroll-course", {
        courseId: courseDetail.id,
      });
      toast.success("Enrolled in course");
      refreshData();
    } catch {
      toast.error("Could not enroll. Please try again.");
    } finally {
      setEnrollLoading(false);
    }
  };

  if (loading && !courseDetail) {
    return (
      <div className="border-b border-zinc-800 bg-zinc-900/30">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!courseDetail) return null;

  return (
    <section className="relative overflow-hidden border-b border-zinc-800/80 bg-zinc-950">
      {/* Background image with clean dark scrim */}
      <Image
        src={(courseDetail.bannerImage ?? "").trimEnd()}
        alt={courseDetail.title}
        fill
        priority
        className="object-cover opacity-25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 w-full bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-zinc-950/70"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          {courseDetail.level && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700/80 bg-zinc-900/80 px-3 py-1 font-mono text-zinc-200">
              <BarChart2 className="size-3.5 text-amber-400" />
              {courseDetail.level}
            </span>
          )}
          {courseDetail.chapters && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1 font-mono text-zinc-300">
              <Layers className="size-3.5 text-emerald-400" />
              {courseDetail.chapters.length} Chapters • {totalExercises} Exercises
            </span>
          )}
        </div>

        <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
          {courseDetail.title}
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
          {courseDetail.desc}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {loading ? (
            <Skeleton className="h-11 w-44 rounded-lg" />
          ) : !courseDetail.userEnrolled ? (
            <Button
              variant="brand"
              size="lg"
              className="h-11 px-6 text-sm"
              onClick={enrollCourse}
              disabled={enrollLoading}
            >
              {enrollLoading && <Loader2Icon className="mr-2 size-4 animate-spin" />}
              Enroll Now — Free
              <ArrowRight className="ml-1.5 size-4" />
            </Button>
          ) : continueHref ? (
            <Link href={continueHref}>
              <Button variant="success" size="lg" className="h-11 px-6 text-sm">
                <Play className="mr-1.5 size-4 fill-current" />
                Continue Learning
              </Button>
            </Link>
          ) : (
            <Button variant="outline" size="lg" disabled className="h-11 border-zinc-800">
              Enrolled
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}

export default CourseDetailBanner;
