---
name: gortex-api-lib-generatefallbackreport
description: "Work in the api/lib · generateFallbackReport area — 28 symbols across 1 files (99% cohesion)"
---

# api/lib · generateFallbackReport

28 symbols | 1 files | 99% cohesion

## When to Use

Use this skill when working on files in:
- `app/api/lib/ai-reports.ts`

## Key Files

| File | Symbols |
|------|---------|
| `app/api/lib/ai-reports.ts` | project, error, issue, data, data, ... |

## Entry Points

- `app/api/lib/ai-reports.ts::generateFallbackReport`
- `app/api/lib/ai-reports.ts::generateReport`

## How to Explore

```
get_communities with id: "community-1"
smart_context with task: "understand api/lib · generateFallbackReport", format: "gcx"
find_usages with id: "app/api/lib/ai-reports.ts::generateFallbackReport", format: "gcx"
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
