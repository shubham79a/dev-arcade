"use client"

import React, { useMemo, useState } from "react";
import {
  SandpackCodeEditor,
  SandpackLayout,
  SandpackPreview,
  SandpackProvider,
  useSandpack,
  type SandpackFiles,
  type SandpackPredefinedTemplate,
} from "@codesandbox/sandpack-react";
import { Group, Panel, Separator } from "react-resizable-panels";
import type { CompletedExerciseRecord, CourseExercise } from "@/types/course";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { nightOwl } from "@codesandbox/sandpack-themes";
import { useParams } from "next/navigation";
import axios from "axios";
import { toast } from "sonner";
import { getLanguageConfig, isWebEditorType } from "@/config/languages";
import { CheckCircle2, Code2, Loader2, Play } from "lucide-react";
import ConsoleOutput from "./ConsoleOutput";

type Props = {
  courseExerciseData?: CourseExercise;
  loading: boolean;
  usedHint: boolean;
  onCompleted: (records: CompletedExerciseRecord[]) => void;
};

type ToolbarProps = {
  isWeb: boolean;
  languageLabel: string;
  isCompleted: boolean;
  submitting: boolean;
  onCompleteExercise: (files: SandpackFiles) => void;
};

function EditorToolbar({
  isWeb,
  languageLabel,
  isCompleted,
  submitting,
  onCompleteExercise,
}: ToolbarProps) {
  const { sandpack } = useSandpack();

  return (
    <div className="flex h-11 shrink-0 items-center justify-between border-b border-zinc-800 bg-zinc-900/90 px-3">
      <div className="flex items-center gap-2">
        <Code2 className="size-4 text-amber-400" />
        <span className="font-mono text-xs font-medium text-zinc-200">
          {languageLabel}
        </span>
        <span className="hidden sm:inline-block rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
          {isWeb ? "Browser Sandbox" : "Judge0 Sandbox"}
        </span>
      </div>

      <div className="flex items-center gap-2">
        {isWeb && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => sandpack.runSandpack()}
            className="h-7 border-zinc-700 bg-zinc-800/80 text-xs text-zinc-100 hover:bg-zinc-700"
          >
            <Play className="mr-1.5 size-3 fill-current" />
            Run Preview
          </Button>
        )}

        <Button
          variant={isCompleted ? "outline" : "success"}
          size="sm"
          onClick={() => onCompleteExercise(sandpack.files)}
          disabled={isCompleted || submitting}
          className={
            isCompleted
              ? "h-7 border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-400"
              : "h-7 text-xs"
          }
        >
          {submitting ? (
            <>
              <Loader2 className="mr-1.5 size-3 animate-spin" />
              Checking...
            </>
          ) : isCompleted ? (
            <>
              <CheckCircle2 className="mr-1.5 size-3.5" />
              Completed
            </>
          ) : (
            <>
              <CheckCircle2 className="mr-1.5 size-3.5" />
              Mark Completed
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

function CodeEditor({
  courseExerciseData,
  loading,
  usedHint,
  onCompleted,
}: Props) {
  const { exerciseslug } = useParams();
  const [submitting, setSubmitting] = useState(false);

  const editorType = courseExerciseData?.editorType;
  const isWeb = isWebEditorType(editorType);
  const langConfig = getLanguageConfig(editorType);

  const currentExercise = courseExerciseData?.exercises?.find(
    (item) => item.slug === exerciseslug
  );
  const isCompleted = Boolean(
    courseExerciseData?.completedExercise?.some(
      (item) => item.exerciseId === currentExercise?.id
    )
  );

  const additionalLanguages = useMemo(() => {
    if (!langConfig) return undefined;
    return [
      {
        name: langConfig.name,
        extensions: langConfig.extensions,
        language: langConfig.codemirrorLang(),
      },
    ];
  }, [langConfig]);

  const onCompleteExercise = async (sandpackFiles: SandpackFiles) => {
    if (isCompleted) {
      toast.error("Exercise already completed");
      return;
    }
    if (!currentExercise) return;

    const files: Record<string, string> = {};
    for (const [path, file] of Object.entries(sandpackFiles)) {
      files[path] = typeof file === "string" ? file : file.code;
    }

    setSubmitting(true);
    try {
      const result = await axios.post<CompletedExerciseRecord[]>(
        "/api/exercise/complete",
        {
          exerciseId: currentExercise.id,
          usedHint,
          files,
        }
      );

      onCompleted(result.data);
      toast.success("Exercise completed! XP awarded.");
    } catch (error: unknown) {
      const status = axios.isAxiosError(error) ? error.response?.status : undefined;
      const serverMsg = axios.isAxiosError(error)
        ? (error.response?.data as { error?: string } | undefined)?.error
        : undefined;

      if (status === 402) {
        toast.error("Upgrade to Pro to unlock this chapter");
      } else if (status === 403) {
        toast.error("Please enroll in the course first!");
      } else if (status === 409) {
        toast.error("Exercise already completed!");
      } else if (serverMsg) {
        toast.error(serverMsg);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-full flex-col gap-3 p-4">
        <Skeleton className="h-10 w-full rounded-lg" />
        <Skeleton className="flex-1 w-full rounded-xl" />
      </div>
    );
  }

  if (!courseExerciseData) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-sm text-zinc-400">
        Could not initialize editor.
      </div>
    );
  }

  if (!isWeb && !langConfig) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-sm text-rose-400">
        Unsupported editor type: {editorType}
      </div>
    );
  }

  const starterFiles = (courseExerciseData.exerciseData?.starterCode ??
    (langConfig
      ? {
          [langConfig.defaultFilename]: {
            code: langConfig.defaultCode,
            active: true,
          },
        }
      : {})) as SandpackFiles;

  const template = (isWeb ? editorType ?? "react" : "static") as SandpackPredefinedTemplate;
  const languageLabel = langConfig
    ? langConfig.displayName
    : (editorType ?? "web").toUpperCase();

  return (
    <div className="h-full w-full overflow-hidden">
      <SandpackProvider
        key={courseExerciseData.exerciseData?.id}
        template={template}
        files={starterFiles}
        options={{
          autorun: false,
          autoReload: false,
        }}
        theme={nightOwl}
        className="flex h-full flex-col"
        style={{ height: "100%" }}
      >
        <EditorToolbar
          isWeb={isWeb}
          languageLabel={languageLabel}
          isCompleted={isCompleted}
          submitting={submitting}
          onCompleteExercise={onCompleteExercise}
        />

        <SandpackLayout
          style={{
            flex: 1,
            minHeight: 0,
            height: "100%",
            border: "none",
            borderRadius: 0,
          }}
        >
          <Group orientation="horizontal" className="h-full w-full">
            <Panel defaultSize={52} minSize={25} className="h-full min-h-0">
              <SandpackCodeEditor
                showTabs
                style={{ height: "100%" }}
                additionalLanguages={additionalLanguages}
              />
            </Panel>

            <Separator className="w-1 cursor-col-resize bg-zinc-800 transition-colors hover:bg-amber-400/70" />

            <Panel defaultSize={48} minSize={25} className="h-full min-h-0">
              {isWeb ? (
                <SandpackPreview
                  showNavigator
                  showOpenInCodeSandbox={false}
                  showOpenNewtab
                  style={{ height: "100%" }}
                />
              ) : (
                <ConsoleOutput languageId={langConfig!.judge0Id} />
              )}
            </Panel>
          </Group>
        </SandpackLayout>
      </SandpackProvider>
    </div>
  );
}

export default CodeEditor;
