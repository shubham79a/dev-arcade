"use client"

import React, { useState } from "react";
import { useSandpack } from "@codesandbox/sandpack-react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  Clock,
  Cpu,
  Loader2,
  Play,
  Terminal,
  Trash2,
  XCircle,
} from "lucide-react";

type Props = {
  languageId: number;
};

type ExecutionStatus = {
  id: number;
  description: string;
};

type ExecuteResponse = {
  stdout?: string;
  stderr?: string;
  compile_output?: string;
  time: string | null;
  memory: number | null;
  status: ExecutionStatus | null;
};

const getStatusBadgeStyle = (statusId?: number) => {
  if (!statusId) return "border-zinc-700 bg-zinc-800/80 text-zinc-400";
  if (statusId === 3)
    return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
  if (statusId === 6)
    return "border-amber-400/30 bg-amber-400/10 text-amber-300";
  return "border-rose-500/30 bg-rose-500/10 text-rose-400";
};

function ConsoleOutput({ languageId }: Props) {
  const { sandpack } = useSandpack();
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [compileOutput, setCompileOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [executionInfo, setExecutionInfo] = useState<{
    time: string | null;
    memory: number | null;
    status: ExecutionStatus | null;
  }>({ time: null, memory: null, status: null });

  const handleRun = async () => {
    const activeFile = sandpack.activeFile;
    const code = sandpack.files[activeFile]?.code || "";

    if (!code.trim()) {
      setError("No code to run.");
      return;
    }

    setIsRunning(true);
    setOutput("");
    setError("");
    setCompileOutput("");
    setExecutionInfo({ time: null, memory: null, status: null });

    try {
      const result = await axios.post<ExecuteResponse>("/api/execute", {
        code,
        languageId,
        stdin: "",
      });

      const data = result.data;
      if (data.stdout) setOutput(data.stdout);
      if (data.stderr) setError(data.stderr);
      if (data.compile_output) setCompileOutput(data.compile_output);

      setExecutionInfo({
        time: data.time,
        memory: data.memory,
        status: data.status,
      });
    } catch (err: unknown) {
      const serverError = axios.isAxiosError(err)
        ? (err.response?.data as { error?: string } | undefined)?.error
        : undefined;
      setError(serverError || "Execution failed. Please try again.");
    } finally {
      setIsRunning(false);
    }
  };

  const handleClear = () => {
    setOutput("");
    setError("");
    setCompileOutput("");
    setExecutionInfo({ time: null, memory: null, status: null });
  };

  const hasContent = Boolean(output || error || compileOutput || isRunning);

  return (
    <div className="flex h-full flex-col bg-[#011627] font-mono text-sm text-slate-200">
      {/* Terminal Header */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#011627] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Terminal className="size-3.5 text-teal-300" />
          <span className="text-xs font-semibold text-teal-300">Console Output</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={handleClear}
            className="border border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900 hover:text-white"
          >
            <Trash2 className="mr-1 size-3" />
            Clear
          </Button>

          <Button
            type="button"
            size="xs"
            onClick={handleRun}
            disabled={isRunning}
            className="bg-cyan-400 font-semibold text-slate-950 hover:bg-cyan-300 disabled:bg-slate-800 disabled:text-slate-400"
          >
            {isRunning ? (
              <>
                <Loader2 className="mr-1 size-3 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="mr-1 size-3 fill-current" />
                Run Code
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Output Area */}
      <div className="flex-1 overflow-auto p-4 text-[13px] leading-relaxed whitespace-pre-wrap break-words">
        {!hasContent && (
          <p className="text-xs italic text-slate-500">
            Click &ldquo;Run Code&rdquo; to execute your program and view stdout/stderr here.
          </p>
        )}

        {isRunning && (
          <div className="flex items-center gap-2 text-xs text-teal-300">
            <Loader2 className="size-4 animate-spin" />
            <span>Executing in sandbox...</span>
          </div>
        )}

        {compileOutput && (
          <div className="mb-3 rounded-lg border border-amber-500/25 bg-amber-500/10 p-3">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-amber-300">
              <AlertTriangle className="size-3.5" />
              <span>Compilation Output</span>
            </div>
            <pre className="m-0 text-xs text-amber-200">{compileOutput}</pre>
          </div>
        )}

        {error && (
          <div className="mb-3 rounded-lg border border-rose-500/25 bg-rose-500/10 p-3">
            <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-rose-400">
              <XCircle className="size-3.5" />
              <span>Error</span>
            </div>
            <pre className="m-0 text-xs text-rose-300">{error}</pre>
          </div>
        )}

        {output && <pre className="m-0 text-[13px] text-slate-100">{output}</pre>}
      </div>

      {/* Execution Status Bar */}
      {executionInfo.status && (
        <div className="flex items-center justify-between border-t border-slate-800 bg-slate-950/50 px-4 py-2 text-[11px]">
          <span
            className={`rounded-full border px-2 py-0.5 font-medium ${getStatusBadgeStyle(
              executionInfo.status.id
            )}`}
          >
            {executionInfo.status.description}
          </span>

          <div className="flex items-center gap-4 text-slate-400">
            {executionInfo.time && (
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3" />
                {executionInfo.time}s
              </span>
            )}
            {executionInfo.memory && (
              <span className="inline-flex items-center gap-1">
                <Cpu className="size-3" />
                {(executionInfo.memory / 1024).toFixed(1)} MB
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ConsoleOutput;
