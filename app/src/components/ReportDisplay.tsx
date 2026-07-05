import { X, Copy, Check } from "lucide-react";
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

  const formattedContent = report.content
    .split("\n")
    .map((line, i) => {
      if (line.startsWith("## ")) {
        return (
          <h3 key={i} className="text-base font-semibold text-zinc-200 mt-6 mb-3">
            {line.replace("## ", "")}
          </h3>
        );
      }
      if (line.startsWith("---")) {
        return <hr key={i} className="border-zinc-800 my-4" />;
      }
      if (line.startsWith("- ") || line.startsWith("* ")) {
        return (
          <li key={i} className="text-sm text-zinc-300 ml-4 mb-1 leading-relaxed">
            {line.replace(/^[-*] /, "")}
          </li>
        );
      }
      if (line.startsWith("**") && line.endsWith("**")) {
        return (
          <p key={i} className="text-sm font-semibold text-zinc-200 my-3">
            {line.replace(/\*\*/g, "")}
          </p>
        );
      }
      if (line.trim() === "") {
        return <div key={i} className="h-2" />;
      }
      return (
        <p key={i} className="text-sm text-zinc-300 leading-relaxed mb-1">
          {line.replace(/\*\*/g, "")}
        </p>
      );
    });

  const typeColors: Record<string, string> = {
    progress: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    whats_next: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    whats_done: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    full_overview: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  };

  const typeLabels: Record<string, string> = {
    progress: "Progress Report",
    whats_next: "What's Next",
    whats_done: "What's Done",
    full_overview: "Full Overview",
  };

  return (
    <div className="bg-zinc-900/80 border border-zinc-800 rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <span className={`text-[10px] px-2 py-0.5 rounded border ${typeColors[report.type] || typeColors.full_overview}`}>
            {typeLabels[report.type] || "Report"}
          </span>
          <h3 className="text-sm font-medium text-zinc-200">{report.title}</h3>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleCopy}
            className="p-1.5 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 rounded transition-colors"
            title="Copy to clipboard"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 rounded transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <div className="px-4 py-4 max-h-[600px] overflow-y-auto">
        <div className="prose prose-invert prose-sm max-w-none">
          {formattedContent}
        </div>
      </div>
    </div>
  );
}
