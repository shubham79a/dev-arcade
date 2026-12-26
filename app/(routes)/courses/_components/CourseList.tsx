"use client"

import { Skeleton } from "@/components/ui/skeleton";
import { useCourses } from "@/context/CoursesContext";
import type { Course } from "@/types/course";
import { ArrowUpRight, BarChart2, BookOpen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useMemo } from "react";

type Props = {
  smallerCard?: boolean;
  maxLimit?: number;
  searchQuery?: string;
  levelFilter?: string;
};

function CourseList({
  smallerCard = false,
  maxLimit = 999,
  searchQuery = "",
  levelFilter = "all",
}: Props) {
  const { courses, loading } = useCourses();

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return courses
      .filter((course: Course) => {
        const matchesQuery =
          !query ||
          course.title.toLowerCase().includes(query) ||
          course.desc.toLowerCase().includes(query) ||
          (course.tags ?? "").toLowerCase().includes(query);

        const matchesLevel =
          levelFilter === "all" ||
          (course.level ?? "").toLowerCase() === levelFilter.toLowerCase();

        return matchesQuery && matchesLevel;
      })
      .slice(0, maxLimit);
  }, [courses, searchQuery, levelFilter, maxLimit]);

  if (loading) {
    const skeletonCount = Math.min(maxLimit, 6);
    return (
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: skeletonCount }).map((_, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/40"
          >
            <Skeleton
              className={`w-full rounded-none ${smallerCard ? "h-[120px]" : "h-[180px]"}`}
            />
            <div className="space-y-3 p-5">
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-6 w-24 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (filteredCourses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 px-6 py-14 text-center">
        <BookOpen className="size-8 text-zinc-500" />
        <p className="mt-3 text-sm font-medium text-zinc-300">No courses match your filter</p>
        <p className="mt-1 text-xs text-zinc-500">
          Try clearing your search or selecting a different difficulty level.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {filteredCourses.map((course) => (
        <Link key={course.id} href={`/courses/${course.id}`} className="group block">
          <article className="flex h-full flex-col overflow-hidden rounded-xl border border-zinc-800/90 bg-zinc-900/50 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-zinc-900">
            <div className="relative overflow-hidden border-b border-zinc-800/70 bg-zinc-950">
              <Image
                src={(course.bannerImage ?? "").trimEnd()}
                alt={course.title}
                width={480}
                height={270}
                className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                  smallerCard ? "h-[120px]" : "h-[180px]"
                }`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-zinc-950/15 to-transparent" />
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-semibold tracking-tight text-zinc-100 group-hover:text-amber-300 transition-colors">
                  {course.title}
                </h3>
                <ArrowUpRight className="size-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-400" />
              </div>

              <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-zinc-400">
                {course.desc}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-zinc-800/70">
                {course.level && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-300">
                    <BarChart2 className="size-3 text-amber-400" />
                    {course.level}
                  </span>
                )}
                {course.editorType && (
                  <span className="rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
                    {course.editorType}
                  </span>
                )}
              </div>
            </div>
          </article>
        </Link>
      ))}
    </div>
  );
}

export default CourseList;
