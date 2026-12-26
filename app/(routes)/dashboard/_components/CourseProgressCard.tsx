import React from "react";
import type { EnrolledCourseInfo } from "@/types/course";
import Image from "next/image";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

type Props = {
  course: EnrolledCourseInfo;
};

function CourseProgressCard({ course }: Props) {
  const progressPercent =
    course.totalExercises > 0
      ? Math.round((course.completedExercises / course.totalExercises) * 100)
      : 0;

  return (
    <Link href={`/courses/${course.courseId}`} className="group block">
      <article className="overflow-hidden rounded-xl border border-zinc-800/90 bg-zinc-900/50 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-zinc-900">
        <div className="relative overflow-hidden bg-zinc-950">
          <Image
            src={(course.bannerImage ?? "").trimEnd()}
            alt={course.title}
            width={480}
            height={240}
            className="h-[140px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
          <span className="absolute right-3 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-amber-400/25 bg-zinc-950/85 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-300 backdrop-blur-sm">
            <Sparkles className="size-3" />
            {course.xpEarned} XP
          </span>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              {course.level && (
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  {course.level}
                </span>
              )}
              <h3 className="text-base font-semibold text-zinc-100 group-hover:text-amber-300 transition-colors">
                {course.title}
              </h3>
            </div>
            <ArrowUpRight className="size-4 shrink-0 text-zinc-500 group-hover:text-amber-400" />
          </div>

          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-xs text-zinc-400">
              <span>
                {course.completedExercises} / {course.totalExercises} exercises
              </span>
              <span className="font-mono text-zinc-300">{progressPercent}%</span>
            </div>
            <Progress value={progressPercent} className="h-1.5 bg-zinc-800" />
          </div>
        </div>
      </article>
    </Link>
  );
}

export default CourseProgressCard;
