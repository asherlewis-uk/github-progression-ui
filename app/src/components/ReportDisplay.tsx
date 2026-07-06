import { X, Copy, Check, FileText } from "lucide-react";
import { useState } from "react";
import type { GeneratedReport } from "@/pages/Dashboard";

interface ReportDisplayProps {
  report: GeneratedReport;
  onClose: () => void;
}

export function ReportDisplay({ report, onClose }: ReportDisplayProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(report.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedContent = report.content.split("\n").map((line, i) => {
    if (line.startsWith("## ")) {
      return (
        <h3 key={i} className="mb-3 mt-6 text-base font-semibold text-zinc-100">
          {line.replace("## ", "")}
        </h3>
      );
    }
    if (line.startsWith("---")) {
      return <hr key={i} className="my-4 border-white/10" />;
    }
    if (line.startsWith("- ") || line.startsWith("* ")) {
      return (
        <li key={i} className="mb-1 ml-4 text-sm leading-relaxed text-zinc-300">
          {line.replace(/^[-*] /, "")}
        </li>
      );
    }
    if (line.startsWith("**") && line.endsWith("**")) {
      return (
        <p key={i} className="my-3 text-sm font-semibold text-zinc-100">
          {line.replace(/\*\*/g, "")}
        </p>
      );
    }
    if (line.trim() === "") {
      return <div key={i} className="h-2" />;
    }
    return (
      <p key={i} className="mb-1 text-sm leading-relaxed text-zinc-300">
        {line.replace(/\*\*/g, "")}
      </p>
    );
  });

  const typeColors: Record<string, string> = {
    progress: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    whats_next: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    whats_done: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    full_overview: "text-cyan-300 bg-cyan-400/10 border-cyan-400/20",
  };

  const typeLabels: Record<string, string> = {
    progress: "Progress Report",
    whats_next: "What's Next",
    whats_done: "What's Done",
    full_overview: "Full Overview",
  };

  return (
    <div className="panel overflow-hidden">
      <div className="flex items-start justify-between gap-4 border-b border-white/10 px-4 py-4">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
            <FileText className="h-4 w-4 text-zinc-400" />
          </div>
          <div className="min-w-0">
            <span
              className={`inline-flex rounded-md border px-2 py-0.5 text-[10px] ${typeColors[report.type] || typeColors.full_overview}`}
            >
              {typeLabels[report.type] || "Report"}
            </span>
            <h3 className="mt-2 truncate text-sm font-semibold text-zinc-100">
              {report.title}
            </h3>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-md p-2 text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-100"
            title="Copy to clipboard"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-300" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-100"
            aria-label="Close report"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
      <div className="max-h-[620px] overflow-y-auto px-5 py-4">
        <div className="max-w-none">{formattedContent}</div>
      </div>
    </div>
  );
}
