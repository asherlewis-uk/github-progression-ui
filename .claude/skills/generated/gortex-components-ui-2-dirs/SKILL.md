---
name: gortex-components-ui-2-dirs
description: "Work in the components/ui +2 dirs area — 40 symbols across 9 files (91% cohesion)"
---

# components/ui +2 dirs

40 symbols | 9 files | 91% cohesion

## When to Use

Use this skill when working on files in:
- `app/src/components/ui/calendar.tsx`
- `app/src/components/ui/carousel.tsx`
- `app/src/components/ui/chart.tsx`
- `app/src/components/ui/form.tsx`
- `app/src/components/ui/sidebar.tsx`
- `app/src/components/ui/slider.tsx`
- `app/src/components/ui/toggle-group.tsx`
- `app/src/hooks/use-mobile.ts`
- `external-call::stdlib:react`

## Key Files

| File | Symbols |
|------|---------|
| `app/src/components/ui/calendar.tsx` | defaultClassNames, ref, CalendarDayButton |
| `app/src/components/ui/carousel.tsx` | canScrollPrev, Carousel, setCanScrollPrev, handleKeyDown, scrollPrev, ... |
| `app/src/components/ui/chart.tsx` | uniqueId, ChartContainer, chartId |
| `app/src/components/ui/form.tsx` | id, FormItem |
| `app/src/components/ui/sidebar.tsx` | _open, toggleSidebar, isMobile, SidebarMenuSkeleton, state, ... |
| `app/src/components/ui/slider.tsx` | Slider, _values |
| `app/src/components/ui/toggle-group.tsx` | ToggleGroupItem, context |
| `app/src/hooks/use-mobile.ts` | setIsMobile, useIsMobile, isMobile |
| `external-call::stdlib:react` | react |

## Entry Points

- `app/src/components/ui/carousel.tsx::Carousel`
- `app/src/components/ui/sidebar.tsx::SidebarProvider`
- `app/src/hooks/use-mobile.ts::useIsMobile`
- `app/src/components/ui/slider.tsx::Slider`
- `app/src/components/ui/calendar.tsx::CalendarDayButton`

## How to Explore

```
get_communities with id: "community-43"
smart_context with task: "understand components/ui +2 dirs", format: "gcx"
find_usages with id: "app/src/components/ui/carousel.tsx::Carousel", format: "gcx"
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
