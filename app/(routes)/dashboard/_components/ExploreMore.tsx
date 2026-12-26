import { BookOpen, Code2, Crown, MessageSquare } from "lucide-react";
import Link from "next/link";
import React from "react";

const EXPLORE_OPTIONS = [
  {
    id: 1,
    title: "All Coding Tracks",
    desc: "Browse HTML, CSS, JavaScript, React, and Python exercises.",
    href: "/courses",
    icon: Code2,
  },
  {
    id: 2,
    title: "Structured Curriculum",
    desc: "Follow chapter-by-chapter tasks with instant hints and verification.",
    href: "/courses",
    icon: BookOpen,
  },
  {
    id: 3,
    title: "Pro Membership",
    desc: "Unlock all advanced chapters and projects with Unlimited access.",
    href: "/pricing",
    icon: Crown,
  },
  {
    id: 4,
    title: "Support & Feedback",
    desc: "Report an issue, request a course topic, or ask a question.",
    href: "/contact-us",
    icon: MessageSquare,
  },
];

function ExploreMore() {
  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold tracking-tight text-zinc-100">
        Quick Links
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {EXPLORE_OPTIONS.map((option) => {
          const Icon = option.icon;
          return (
            <Link
              key={option.id}
              href={option.href}
              className="group flex items-start gap-3.5 rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-4 transition-colors hover:border-zinc-700 hover:bg-zinc-900"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-amber-400 transition-colors group-hover:border-amber-400/30">
                <Icon className="size-4" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-amber-300 transition-colors">
                  {option.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {option.desc}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default ExploreMore;
