import { useState, useRef, useEffect } from "react";
import { ChevronDown, Loader2, FileText, ArrowRight, CheckCircle2, LayoutDashboard } from "lucide-react";
import type { ReportType } from "@/pages/Dashboard";

interface GenerateDropdownProps {
  onGenerate: (type: ReportType) => void;
  generating: boolean;
}

const reportOptions: { type: ReportType; label: string; description: string; icon: typeof FileText }[] = [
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

export function GenerateDropdown({ onGenerate, generating }: GenerateDropdownProps) {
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
        onClick={() => !generating && setOpen(!open)}
        disabled={generating}
        className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-md text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed border border-emerald-500/20"
      >
        {generating ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <FileText className="w-4 h-4" />
        )}
        Generate
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-72 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl overflow-hidden z-50">
          <div className="px-3 py-2 border-b border-zinc-800">
            <p className="text-xs font-medium text-zinc-400">AI-Powered Reports</p>
          </div>
          {reportOptions.map((option) => (
            <button
              key={option.type}
              onClick={() => {
                onGenerate(option.type);
                setOpen(false);
              }}
              className="w-full flex items-start gap-3 px-3 py-3 hover:bg-zinc-800/60 transition-colors text-left"
            >
              <option.icon className="w-4 h-4 text-zinc-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm text-zinc-200">{option.label}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{option.description}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
