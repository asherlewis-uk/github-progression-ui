import { trpc } from "@/providers/trpc";
import { Loader2, FileText, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { GeneratedReport } from "@/pages/Dashboard";

interface ReportHistoryProps {
  onSelect: (report: GeneratedReport) => void;
}

const typeLabels: Record<string, string> = {
  progress: "Progress",
  whats_next: "What's Next",
  whats_done: "What's Done",
  full_overview: "Overview",
};

const typeColors: Record<string, string> = {
  progress: "text-blue-400",
  whats_next: "text-amber-400",
  whats_done: "text-emerald-400",
  full_overview: "text-purple-400",
};

export function ReportHistory({ onSelect }: ReportHistoryProps) {
  const { data, isLoading } = trpc.reports.list.useQuery({ limit: 10 });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-6">
        <Loader2 className="w-4 h-4 animate-spin text-zinc-600" />
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="bg-zinc-900/40 border border-zinc-800/60 rounded-lg p-6 text-center">
        <FileText className="w-5 h-5 text-zinc-700 mx-auto mb-2" />
        <p className="text-sm text-zinc-500">No reports generated yet.</p>
        <p className="text-xs text-zinc-600 mt-1">Use the Generate button to create your first report.</p>
      </div>
    );
  }

  return (
    <div className="bg-zinc-900/60 border border-zinc-800 rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-zinc-800 flex items-center gap-2">
        <Clock className="w-3.5 h-3.5 text-zinc-500" />
        <h3 className="text-sm font-medium text-zinc-300">Recent Reports</h3>
      </div>
      <div className="divide-y divide-zinc-800/60">
        {data.map((report) => (
          <button
            key={report.id}
            onClick={() =>
              onSelect({
                title: report.title,
                content: report.content,
                type: report.type as GeneratedReport["type"],
              })
            }
            className="w-full flex items-center justify-between px-4 py-3 hover:bg-zinc-800/40 transition-colors text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <FileText className={`w-3.5 h-3.5 shrink-0 ${typeColors[report.type] || "text-zinc-500"}`} />
              <div className="min-w-0">
                <p className="text-sm text-zinc-300 truncate">{report.title}</p>
                <p className="text-xs text-zinc-600 mt-0.5">{formatDistanceToNow(report.createdAt, { addSuffix: true })}</p>
              </div>
            </div>
            <span className={`text-[10px] shrink-0 ${typeColors[report.type] || "text-zinc-500"}`}>
              {typeLabels[report.type] || report.type}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
