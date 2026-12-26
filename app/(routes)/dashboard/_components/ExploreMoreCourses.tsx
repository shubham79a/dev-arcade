import React from "react";
import CourseList from "../../courses/_components/CourseList";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

function ExploreMoreCourses() {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Explore More Courses
        </h2>
        <Link href="/courses">
          <Button
            variant="ghost"
            size="sm"
            className="text-zinc-300 hover:text-white"
          >
            View All
            <ArrowRight className="ml-1 size-4" />
          </Button>
        </Link>
      </div>
      <CourseList smallerCard={true} maxLimit={6} />
    </section>
  );
}

export default ExploreMoreCourses;
