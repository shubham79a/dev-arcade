"use client"

import React, { useState } from "react";
import CourseList from "./_components/CourseList";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Sparkles, X } from "lucide-react";
import { useCourses } from "@/context/CoursesContext";

const LEVELS = ["all", "Beginner", "Intermediate", "Advanced"] as const;

function Courses() {
  const { courses } = useCourses();
  const [searchQuery, setSearchQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("all");

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Header Banner */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 bg-zinc-950">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#27272a_1px,transparent_1px),linear-gradient(to_bottom,#27272a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-15 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_50%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-14">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
            <Sparkles className="size-3.5" />
            <span>
              {courses.length > 0 ? `${courses.length} Structured Paths` : "Curriculum"}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Explore All Courses
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Pick a track, enroll for free, and practice every concept inside an interactive
            coding environment.
          </p>

          {/* Search & Level Filter */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-500" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses or topics..."
                className="h-10 border-zinc-800 bg-zinc-900/70 pl-9 pr-8 text-sm focus-visible:border-amber-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-zinc-500 hover:text-zinc-200"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {LEVELS.map((level) => (
                <Button
                  key={level}
                  type="button"
                  size="sm"
                  variant={levelFilter === level ? "brand" : "outline"}
                  onClick={() => setLevelFilter(level)}
                  className={
                    levelFilter === level
                      ? "capitalize"
                      : "border-zinc-800 bg-zinc-900/60 capitalize text-zinc-300 hover:bg-zinc-800"
                  }
                >
                  {level}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-12">
        <CourseList searchQuery={searchQuery} levelFilter={levelFilter} />
      </section>
    </div>
  );
}

export default Courses;
