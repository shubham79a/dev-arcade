import React from "react";
import CourseList from "../(routes)/courses/_components/CourseList";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

function PopularCourses() {
  return (
    <section className="w-full max-w-7xl px-4 py-16 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
            Popular Learning Paths
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
            Structured chapters paired with hands-on exercises to build practical intuition.
          </p>
        </div>
        <Link href="/courses">
          <Button variant="outline" className="border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900">
            Explore All Courses
            <ArrowRight className="ml-1.5 size-4" />
          </Button>
        </Link>
      </div>

      <div className="mt-8">
        <CourseList maxLimit={6} />
      </div>
    </section>
  );
}

export default PopularCourses;
