"use client"

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { UserButton, useUser } from "@clerk/nextjs";
import { useParams } from "next/navigation";
import { ArrowLeft, Code2, Menu, Sparkles, Terminal } from "lucide-react";
import { useCourses } from "@/context/CoursesContext";
import { useUserDetail } from "@/context/UserDetailContext";

function Header() {
  const { user } = useUser();
  const { userDetail } = useUserDetail();
  const { courses } = useCourses();
  const { courseId, exerciseslug } = useParams();
  const [mobileOpen, setMobileOpen] = useState(false);

  const formattedExerciseTitle = exerciseslug
    ? exerciseslug.toString().replaceAll("-", " ")
    : "";

  return (
    <header className="sticky top-0 z-40 h-16 w-full border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Left: Mobile drawer + Brand / Back link */}
        <div className="flex items-center gap-3">
          {!exerciseslug && (
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden text-zinc-300 hover:text-white"
                  aria-label="Open navigation menu"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-[290px] border-zinc-800 bg-zinc-950 p-5"
              >
                <SheetHeader className="px-0 pb-4 border-b border-zinc-800">
                  <SheetTitle className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-zinc-100">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/30">
                      <Terminal className="size-4" />
                    </span>
                    DevArcade
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-5 flex flex-col gap-1">
                  {user && (
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-900"
                    >
                      Dashboard
                    </Link>
                  )}
                  <Link
                    href="/courses"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-900"
                  >
                    All Courses
                  </Link>
                  <Link
                    href="/pricing"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-900"
                  >
                    Pricing
                  </Link>
                  <Link
                    href="/contact-us"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 hover:bg-zinc-900"
                  >
                    Contact Us
                  </Link>

                  {courses.length > 0 && (
                    <>
                      <div className="my-3 border-t border-zinc-800" />
                      <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        Courses
                      </p>
                      <div className="flex max-h-[45vh] flex-col gap-0.5 overflow-y-auto">
                        {courses.map((course) => (
                          <Link
                            key={course.id}
                            href={`/courses/${course.id}`}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white"
                          >
                            <span className="truncate">{course.title}</span>
                            {course.level && (
                              <span className="ml-2 shrink-0 font-mono text-[11px] text-zinc-500">
                                {course.level}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    </>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          )}

          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="flex size-8 items-center justify-center rounded-lg bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/30 transition-colors group-hover:bg-amber-400/25">
              <Terminal className="size-4" />
            </span>
            <span className="text-lg font-bold tracking-tight text-zinc-100 max-sm:hidden">
              DevArcade
            </span>
          </Link>

          {exerciseslug && courseId && (
            <Link
              href={`/courses/${courseId}`}
              className="ml-2 hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
            >
              <ArrowLeft className="size-3.5" />
              Back to Course
            </Link>
          )}
        </div>

        {/* Center: Desktop Nav OR Active Exercise Title */}
        {!exerciseslug ? (
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList className="gap-1">
              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent text-sm text-zinc-300 hover:bg-zinc-900 hover:text-white">
                  Courses
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[580px] p-3">
                    <div className="mb-2.5 flex items-center justify-between border-b border-zinc-800/80 px-2 pb-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                        Learning Paths
                      </span>
                      <Link
                        href="/courses"
                        className="text-xs font-medium text-amber-400 transition-colors hover:text-amber-300"
                      >
                        Browse all courses →
                      </Link>
                    </div>
                    <ul className="grid grid-cols-2 gap-1.5">
                      {courses.map((course) => (
                        <li key={course.id}>
                          <NavigationMenuLink
                            asChild
                            className="flex-col items-stretch gap-1 rounded-lg p-3 transition-colors hover:bg-zinc-900"
                          >
                            <Link href={`/courses/${course.id}`}>
                              <div className="flex w-full items-center justify-between gap-2">
                                <span className="truncate text-sm font-medium text-zinc-100">
                                  {course.title}
                                </span>
                                {course.level && (
                                  <span className="shrink-0 rounded-full border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                                    {course.level}
                                  </span>
                                )}
                              </div>
                              <p className="line-clamp-2 text-xs leading-relaxed text-zinc-400">
                                {course.desc}
                              </p>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/pricing"
                    className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
                  >
                    Pricing
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link
                    href="/contact-us"
                    className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-white"
                  >
                    Contact
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        ) : (
          <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1 text-xs font-medium text-zinc-200 max-w-[45vw]">
            <Code2 className="size-3.5 shrink-0 text-amber-400" />
            <span className="truncate capitalize">{formattedExerciseTitle}</span>
          </div>
        )}

        {/* Right: Auth + XP */}
        {!user ? (
          <div className="flex items-center gap-2.5">
            <Link href="/sign-in">
              <Button variant="ghost" size="sm" className="text-zinc-300 hover:text-white">
                Sign in
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button variant="brand" size="sm">
                Get Started
              </Button>
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 font-mono text-xs font-medium text-amber-300 transition-colors hover:bg-amber-400/20"
              title="Total XP earned"
            >
              <Sparkles className="size-3.5 text-amber-400" />
              <span>{userDetail?.points ?? 0} XP</span>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="sm" className="border-zinc-800 bg-zinc-900/70 hover:bg-zinc-800">
                Dashboard
              </Button>
            </Link>
            <UserButton />
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
