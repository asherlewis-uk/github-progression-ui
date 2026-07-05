---
name: gortex-api-lib-request
description: "Work in the api/lib · request area — 26 symbols across 1 files (93% cohesion)"
---

# api/lib · request

26 symbols | 1 files | 93% cohesion

## When to Use

Use this skill when working on files in:
- `app/api/lib/http.ts`

## Key Files

| File | Symbols |
|------|---------|
| `app/api/lib/http.ts` | body, opts, baseUrl, T, HttpClient, ... |

## Entry Points

- `app/api/lib/http.ts::HttpClient.request`

## How to Explore

```
get_communities with id: "community-4"
smart_context with task: "understand api/lib · request", format: "gcx"
find_usages with id: "app/api/lib/http.ts::HttpClient.request", format: "gcx"
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
