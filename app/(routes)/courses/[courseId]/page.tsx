"use client"

import { useParams } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import CourseDetailBanner from "./_components/CourseDetailBanner";
import CourseChapters from "./_components/CourseChapters";
import axios from "axios";
import type { Course } from "@/types/course";
import { useCourses } from "@/context/CoursesContext";
import CourseStatus from "./_components/CourseStatus";
import UpgradeToPro from "@/app/(routes)/dashboard/_components/UpgradeToPro";
import CommunityHelp from "./_components/CommunityHelp";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

function CourseDetail() {
  const params = useParams();
  const rawCourseId = params?.courseId;
  const courseId = Array.isArray(rawCourseId) ? rawCourseId[0] : rawCourseId;
  const { courses } = useCourses();

  const [courseDetail, setCourseDetail] = useState<Course>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Instant metadata fallback from CoursesContext while full chapters/progress load
  const previewCourse = useMemo(
    () => courses.find((c) => String(c.id) === String(courseId)),
    [courses, courseId]
  );

  const getCourseDetail = useCallback(
    async (signal?: AbortSignal) => {
      if (!courseId) return;
      setLoading(true);
      setError(false);
      try {
        const result = await axios.get<Course>(
          `/api/course?courseid=${encodeURIComponent(courseId)}`,
          { signal, timeout: 15000 }
        );
        if (!result.data?.id) {
          setCourseDetail(undefined);
          setError(true);
        } else {
          setCourseDetail(result.data);
        }
      } catch (err) {
        if (axios.isCancel(err)) return;
        console.error("Failed to fetch course details", err);
        setCourseDetail(undefined);
        setError(true);
        toast.error("Failed to load course details");
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [courseId]
  );

  useEffect(() => {
    const controller = new AbortController();
    getCourseDetail(controller.signal);
    return () => controller.abort();
  }, [getCourseDetail]);

  if (!loading && (error || !courseDetail)) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
        <span className="flex size-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-amber-400">
          <AlertCircle className="size-6" />
        </span>
        <h1 className="mt-4 text-xl font-semibold text-zinc-100">
          Course could not be loaded
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          This course may not exist or the request timed out. Please try again.
        </p>
        <div className="mt-6 flex items-center gap-3">
          <Button variant="brand" onClick={() => getCourseDetail()}>
            <RefreshCw className="mr-1.5 size-4" />
            Retry
          </Button>
          <Link href="/courses">
            <Button variant="outline" className="border-zinc-800 bg-zinc-900/60">
              <ArrowLeft className="mr-1.5 size-4" />
              All Courses
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const displayCourse = courseDetail ?? previewCourse;

  return (
    <div className="min-h-screen bg-zinc-950 pb-16">
      <CourseDetailBanner
        courseDetail={displayCourse}
        loading={loading && !courseDetail}
        refreshData={() => getCourseDetail()}
      />

      <div className="mx-auto mt-8 grid max-w-7xl grid-cols-1 gap-7 px-4 sm:px-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <CourseChapters courseDetail={courseDetail} loading={loading} />
        </div>
        <div className="space-y-6 lg:col-span-1">
          <CourseStatus courseDetail={courseDetail} loading={loading} />
          {loading ? (
            <>
              <Skeleton className="h-44 w-full rounded-xl" />
              <Skeleton className="h-32 w-full rounded-xl" />
            </>
          ) : (
            <>
              <UpgradeToPro />
              <CommunityHelp />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseDetail;
