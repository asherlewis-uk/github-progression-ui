---
name: gortex-components-ui-getpayloadconfigfrompayload
description: "Work in the components/ui · getPayloadConfigFromPayload area — 11 symbols across 1 files (84% cohesion)"
---

# components/ui · getPayloadConfigFromPayload

11 symbols | 1 files | 84% cohesion

## When to Use

Use this skill when working on files in:
- `app/src/components/ui/chart.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `app/src/components/ui/chart.tsx` | key, payload, ChartTooltipContent, ChartConfig, nestLabel, ... |

## Entry Points

- `app/src/components/ui/chart.tsx::ChartTooltipContent`

## Connected Communities

- **components/ui · ChartLegendContent** (1 cross-edges)
- **components/ui +2 dirs** (1 cross-edges)

## How to Explore

```
get_communities with id: "community-23"
smart_context with task: "understand components/ui · getPayloadConfigFromPayload", format: "gcx"
find_usages with id: "app/src/components/ui/chart.tsx::ChartTooltipContent", format: "gcx"
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
