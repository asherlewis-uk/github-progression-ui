import { format } from "date-fns";

interface HeatmapData {
  date: string;
  count: number;
}

interface ContributionHeatmapProps {
  data: HeatmapData[];
  loading: boolean;
}

export function ContributionHeatmap({
  data,
  loading,
}: ContributionHeatmapProps) {
  const weeks: HeatmapData[][] = [];
  let currentWeek: HeatmapData[] = [];

  const sorted = [...data].sort((a, b) => a.date.localeCompare(b.date));

  for (const day of sorted) {
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    currentWeek.push(day);
  }
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.unshift({ date: "", count: -1 });
    }
    weeks.push(currentWeek);
  }

  const maxCount = Math.max(1, ...data.map(d => d.count));
  const totalCommits = data.reduce(
    (sum, day) => sum + Math.max(0, day.count),
    0
  );
  const activeDays = data.filter(day => day.count > 0).length;

  function getLevel(count: number): number {
    if (count < 0) return -1;
    if (count === 0) return 0;
    if (count <= maxCount * 0.25) return 1;
    if (count <= maxCount * 0.5) return 2;
    if (count <= maxCount * 0.75) return 3;
    return 4;
  }

  const monthLabels: string[] = [];
  let lastMonth = "";
  for (const week of weeks) {
    const midDay = week[3];
    if (midDay && midDay.date) {
      const month = format(new Date(midDay.date), "MMM");
      if (month !== lastMonth) {
        monthLabels.push(month);
        lastMonth = month;
      } else {
        monthLabels.push("");
      }
    } else {
      monthLabels.push("");
    }
  }

  if (loading) {
    return (
      <div className="panel p-4">
        <div className="mb-4 flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-4 w-40 animate-pulse rounded bg-white/10" />
            <div className="h-3 w-28 animate-pulse rounded bg-white/[0.06]" />
          </div>
          <div className="h-7 w-20 animate-pulse rounded-lg bg-white/[0.06]" />
        </div>
        <div className="flex gap-1 overflow-hidden">
          {[...Array(26)].map((_, wi) => (
            <div key={wi} className="flex flex-col gap-1">
              {[...Array(7)].map((_, di) => (
                <div
                  key={di}
                  className="h-2.5 w-2.5 animate-pulse rounded-[3px] bg-white/[0.06]"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="panel p-4">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-100">
            Contribution Activity
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            {totalCommits.toLocaleString()} commits across {activeDays} active
            days in the last 6 months
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="text-[10px] text-zinc-600">Less</span>
          {[0, 1, 2, 3, 4].map(level => (
            <div
              key={level}
              className={`h-2.5 w-2.5 rounded-[3px] ${
                level === 0
                  ? "heatmap-cell-0"
                  : level === 1
                    ? "heatmap-cell-1"
                    : level === 2
                      ? "heatmap-cell-2"
                      : level === 3
                        ? "heatmap-cell-3"
                        : "heatmap-cell-4"
              }`}
            />
          ))}
          <span className="text-[10px] text-zinc-600">More</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="mb-2 flex min-w-max gap-[3px]">
          {monthLabels.map((month, index) => (
            <span
              key={`${month}-${index}`}
              className="w-2.5 text-[10px] text-zinc-600"
            >
              {month.slice(0, 1)}
            </span>
          ))}
        </div>
        <div className="flex gap-[3px] min-w-max">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((day, di) => {
                const level = getLevel(day.count);
                return (
                  <div
                    key={di}
                    className={`h-2.5 w-2.5 rounded-[3px] ${
                      level === -1
                        ? "bg-transparent"
                        : level === 0
                          ? "heatmap-cell-0"
                          : level === 1
                            ? "heatmap-cell-1"
                            : level === 2
                              ? "heatmap-cell-2"
                              : level === 3
                                ? "heatmap-cell-3"
                                : "heatmap-cell-4"
                    }`}
                    title={day.date ? `${day.date}: ${day.count} commits` : ""}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
