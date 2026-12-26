"use client"

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { EnrolledCourseInfo } from "@/types/course";
import { BookOpen } from "lucide-react";
import Link from "next/link";
import React from "react";
import CourseProgressCard from "./CourseProgressCard";

type Props = {
  courses: EnrolledCourseInfo[];
  loading: boolean;
};

function EnrolledCourses({ courses, loading }: Props) {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Your Enrolled Courses
        </h2>
        {!loading && courses.length > 0 && (
          <span className="font-mono text-xs text-zinc-400">
            {courses.length} active
          </span>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Skeleton className="h-[230px] w-full rounded-xl" />
          <Skeleton className="h-[230px] w-full rounded-xl" />
        </div>
      ) : courses.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 px-6 py-12 text-center">
          <span className="flex size-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-400">
            <BookOpen className="size-6" />
          </span>
          <h3 className="mt-4 text-base font-semibold text-zinc-100">
            No enrolled courses yet
          </h3>
          <p className="mt-1 max-w-sm text-sm text-zinc-400">
            Enroll in any course to track your exercise progress and earn XP.
          </p>
          <Link href="/courses" className="mt-5">
            <Button variant="brand">Browse All Courses</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {courses.map((course) => (
            <CourseProgressCard key={course.courseId} course={course} />
          ))}
        </div>
      )}
    </section>
  );
}

export default EnrolledCourses;
