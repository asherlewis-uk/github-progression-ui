import { useState, useRef, useEffect } from "react";
import {
  ChevronDown,
  Loader2,
  FileText,
  ArrowRight,
  CheckCircle2,
  LayoutDashboard,
  Sparkles,
} from "lucide-react";
import type { ReportType } from "@/pages/Dashboard";

interface GenerateDropdownProps {
  onGenerate: (type: ReportType) => void;
  generating: boolean;
}

const reportOptions: {
  type: ReportType;
  label: string;
  description: string;
  icon: typeof FileText;
}[] = [
  {
    type: "progress",
    label: "Progress Report",
    description: "What you've accomplished across all projects",
    icon: FileText,
  },
  {
    type: "whats_next",
    label: "What's Next",
    description: "Upcoming priorities and open issues",
    icon: ArrowRight,
  },
  {
    type: "whats_done",
    label: "What's Done",
    description: "Summary of completed work and wins",
    icon: CheckCircle2,
  },
  {
    type: "full_overview",
    label: "Full Overview",
    description: "Comprehensive report suitable for sharing",
    icon: LayoutDashboard,
  },
];

export function GenerateDropdown({
  onGenerate,
  generating,
}: GenerateDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => !generating && setOpen(!open)}
        disabled={generating}
        aria-haspopup="menu"
        aria-expanded={open}
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-emerald-300/25 bg-emerald-300/10 px-3 text-sm font-medium text-emerald-100 transition-colors hover:bg-emerald-300/15 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {generating ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Sparkles className="h-4 w-4" />
        )}
        <span className="hidden sm:inline">Generate</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-lg border border-white/10 bg-[#0d0d10]/95 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          <div className="border-b border-white/10 px-3 py-3">
            <p className="text-sm font-medium text-zinc-100">
              AI-powered reports
            </p>
            <p className="mt-0.5 text-xs text-zinc-500">
              Generate a concise project narrative from live GitHub activity.
            </p>
          </div>
          {reportOptions.map(option => (
            <button
              type="button"
              role="menuitem"
              key={option.type}
              onClick={() => {
                onGenerate(option.type);
                setOpen(false);
              }}
              className="flex w-full items-start gap-3 px-3 py-3 text-left transition-colors hover:bg-white/[0.05]"
            >
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                <option.icon className="h-4 w-4 text-zinc-400" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-zinc-200">
                  {option.label}
                </p>
                <p className="mt-0.5 text-xs leading-5 text-zinc-500">
                  {option.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
