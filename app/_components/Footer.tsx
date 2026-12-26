"use client"

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { Code2, Globe, Mail, Terminal } from "lucide-react";
import { useCourses } from "@/context/CoursesContext";

function Footer() {
  const { exerciseslug } = useParams();
  const { courses } = useCourses();
  const { isSignedIn } = useUser();

  // Keep the full-viewport IDE playground clean without marketing footer
  if (exerciseslug) return null;

  const featuredCourses = courses.slice(0, 4);

  return (
    <footer className="border-t border-zinc-800/80 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <span className="flex size-8 items-center justify-center rounded-lg bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/30 transition-colors group-hover:bg-amber-400/25">
                <Terminal className="size-4" />
              </span>
              <span className="text-lg font-bold tracking-tight text-zinc-100">
                DevArcade
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              Interactive coding courses and real-time sandboxes for mastering web
              development, Python, C++, and technical interview fundamentals.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href="https://github.com/shubham79a"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex size-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <Code2 className="size-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/shubham-kumar-894799290"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex size-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <Globe className="size-4" />
              </a>
              <a
                href="mailto:support@devarcade.com"
                aria-label="Email Support"
                className="flex size-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-white"
              >
                <Mail className="size-4" />
              </a>
            </div>
          </div>

          {/* Platform Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/courses"
                  className="text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  All Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  Pro Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tracks */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Popular Tracks
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {featuredCourses.length > 0 ? (
                featuredCourses.map((course) => (
                  <li key={course.id}>
                    <Link
                      href={`/courses/${course.id}`}
                      className="text-zinc-400 transition-colors hover:text-zinc-100"
                    >
                      {course.title}
                    </Link>
                  </li>
                ))
              ) : (
                <li>
                  <Link
                    href="/courses"
                    className="text-zinc-400 transition-colors hover:text-zinc-100"
                  >
                    Browse Curriculum
                  </Link>
                </li>
              )}
              <li>
                <Link
                  href="/courses"
                  className="inline-block text-xs font-medium text-amber-400 transition-colors hover:text-amber-300"
                >
                  View all tracks →
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {isSignedIn ? "Account" : "Get Started"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {isSignedIn ? (
                <>
                  <li>
                    <Link
                      href="/dashboard"
                      className="text-zinc-400 transition-colors hover:text-zinc-100"
                    >
                      Your Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/courses"
                      className="text-zinc-400 transition-colors hover:text-zinc-100"
                    >
                      Continue Learning
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link
                      href="/sign-in"
                      className="text-zinc-400 transition-colors hover:text-zinc-100"
                    >
                      Sign In
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/sign-up"
                      className="text-zinc-400 transition-colors hover:text-zinc-100"
                    >
                      Create Account
                    </Link>
                  </li>
                </>
              )}
              <li>
                <Link
                  href="/pricing"
                  className="text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  Free vs Pro
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-zinc-800/80 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} DevArcade. All rights reserved.</p>
          <p className="font-mono text-[11px] text-zinc-500">
            Next.js • Drizzle ORM • Sandpack &amp; Judge0
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
