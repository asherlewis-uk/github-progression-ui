import { format } from "date-fns";

interface HeatmapData {
  date: string;
  count: number;
}

interface ContributionHeatmapProps {
  data: HeatmapData[];
  loading: boolean;
}

export function ContributionHeatmap({ data, loading }: ContributionHeatmapProps) {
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

  const maxCount = Math.max(1, ...data.map((d) => d.count));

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
        <div className="h-4 w-32 bg-zinc-800 rounded animate-pulse mb-3" />
        <div className="flex gap-1">
          {[...Array(26)].map((_, wi) => (
            <div key={wi} className="flex flex-col gap-1">
              {[...Array(7)].map((_, di) => (
                <div key={di} className="w-2.5 h-2.5 rounded-sm bg-zinc-800 animate-pulse" />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="panel p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-medium text-zinc-400">Contribution Activity (Last 6 Months)</p>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-zinc-600">Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <div
              key={level}
              className={`w-2.5 h-2.5 rounded-sm ${
                level === 0 ? "heatmap-cell-0" :
                level === 1 ? "heatmap-cell-1" :
                level === 2 ? "heatmap-cell-2" :
                level === 3 ? "heatmap-cell-3" : "heatmap-cell-4"
              }`}
            />
          ))}
          <span className="text-[10px] text-zinc-600">More</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="flex gap-[3px] min-w-max">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((day, di) => {
                const level = getLevel(day.count);
                return (
                  <div
                    key={di}
                    className={`w-2.5 h-2.5 rounded-sm ${
                      level === -1 ? "bg-transparent" :
                      level === 0 ? "heatmap-cell-0" :
                      level === 1 ? "heatmap-cell-1" :
                      level === 2 ? "heatmap-cell-2" :
                      level === 3 ? "heatmap-cell-3" : "heatmap-cell-4"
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
