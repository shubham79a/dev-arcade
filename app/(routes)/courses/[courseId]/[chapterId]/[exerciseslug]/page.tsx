"use client"

import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Group, Panel, Separator } from "react-resizable-panels";
import type { CompletedExerciseRecord, CourseExercise } from "@/types/course";
import { useUserDetail } from "@/context/UserDetailContext";
import ContentSection from "./_components/ContentSection";
import CodeEditor from "./_components/CodeEditor";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { toast } from "sonner";

function Playground() {
  const { courseId, chapterId, exerciseslug } = useParams();
  const router = useRouter();
  const { setUserDetail } = useUserDetail();

  const [loading, setLoading] = useState(true);
  const [courseExerciseData, setCourseExerciseData] = useState<CourseExercise>();
  const [hintRevealed, setHintRevealed] = useState(false);

  const getExerciseCourseDetail = useCallback(async () => {
    if (!courseId || !chapterId || !exerciseslug) return;
    setLoading(true);
    try {
      const result = await axios.post<CourseExercise>("/api/exercise", {
        courseId,
        chapterId,
        exerciseId: exerciseslug,
      });
      setCourseExerciseData(result.data);
    } catch (error: unknown) {
      const status = axios.isAxiosError(error) ? error.response?.status : undefined;
      if (status === 402) {
        toast.error("Upgrade to Pro to unlock this chapter");
        router.push(`/pricing?redirect=/courses/${courseId}`);
      } else if (status === 403) {
        toast.error("Please enroll in the course first!");
        router.push(`/courses/${courseId}`);
      } else if (status === 404) {
        toast.error("Exercise not found");
        router.push(`/courses/${courseId}`);
      } else {
        toast.error("Could not load the exercise");
      }
    } finally {
      setLoading(false);
    }
  }, [courseId, chapterId, exerciseslug, router]);

  useEffect(() => {
    setHintRevealed(false);
    getExerciseCourseDetail();
  }, [getExerciseCourseDetail]);

  const onExerciseCompleted = (records: CompletedExerciseRecord[]) => {
    setCourseExerciseData(
      (prev) =>
        prev && {
          ...prev,
          completedExercise: [...(prev.completedExercise ?? []), ...records],
        }
    );

    const earned = records.reduce((sum, r) => sum + (r.xpAwarded ?? 0), 0);
    if (earned > 0) {
      setUserDetail((prev) =>
        prev ? { ...prev, points: (prev.points ?? 0) + earned } : prev
      );
    }
  };

  const exercises = courseExerciseData?.exercises ?? [];
  const currentIndex = exercises.findIndex((item) => item.slug === exerciseslug);
  const prevExercise = currentIndex > 0 ? exercises[currentIndex - 1] : undefined;
  const nextExercise =
    currentIndex >= 0 && currentIndex < exercises.length - 1
      ? exercises[currentIndex + 1]
      : undefined;

  const goToExercise = (slug: string) => {
    router.push(`/courses/${courseId}/${chapterId}/${slug}`);
  };

  const exerciseData = courseExerciseData?.exerciseData;
  const isCompleted = Boolean(
    courseExerciseData?.completedExercise?.some(
      (item) => item.exerciseId === exerciseData?.id
    )
  );
  const earnableXp = hintRevealed
    ? Math.max(0, (exerciseData?.xp ?? 0) - (exerciseData?.hintXpPenalty ?? 0))
    : (exerciseData?.xp ?? 0);

  return (
    <div className="flex h-[calc(100dvh-4rem)] flex-col overflow-hidden bg-zinc-950">
      {/* Main Split Workspace */}
      <div className="flex-1 min-h-0">
        <Group orientation="horizontal" className="h-full">
          <Panel defaultSize={38} minSize={22} className="h-full min-h-0">
            <ContentSection
              courseExerciseData={courseExerciseData}
              loading={loading}
              hintRevealed={hintRevealed}
              onRevealHint={() => setHintRevealed(true)}
            />
          </Panel>

          <Separator className="w-1 cursor-col-resize bg-zinc-800 transition-colors hover:bg-amber-400/70" />

          <Panel defaultSize={62} minSize={30} className="h-full min-h-0">
            <CodeEditor
              courseExerciseData={courseExerciseData}
              loading={loading}
              usedHint={hintRevealed}
              onCompleted={onExerciseCompleted}
            />
          </Panel>
        </Group>
      </div>

      {/* Bottom Navigation Bar */}
      <footer className="flex h-14 shrink-0 items-center justify-between border-t border-zinc-800 bg-zinc-950 px-4 sm:px-6">
        <Button
          variant="outline"
          size="sm"
          className="border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800"
          disabled={!prevExercise}
          onClick={() => prevExercise && goToExercise(prevExercise.slug)}
        >
          <ChevronLeft className="mr-1 size-4" />
          Previous
        </Button>

        <div className="flex items-center gap-3">
          {exercises.length > 0 && currentIndex >= 0 && (
            <span className="hidden sm:inline-block font-mono text-xs text-zinc-500">
              Exercise {currentIndex + 1} of {exercises.length}
            </span>
          )}

          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-400">
              <CheckCircle2 className="size-3.5" />
              Completed
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 font-mono text-xs font-medium text-amber-300">
              <Sparkles className="size-3.5" />
              +{earnableXp} XP
            </span>
          )}
        </div>

        <Button
          variant="outline"
          size="sm"
          className="border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800"
          disabled={!nextExercise}
          onClick={() => nextExercise && goToExercise(nextExercise.slug)}
        >
          Next
          <ChevronRight className="ml-1 size-4" />
        </Button>
      </footer>
    </div>
  );
}

export default Playground;
