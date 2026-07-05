---
name: gortex-1-dirs
description: "Work in the . +1 dirs area — 8 symbols across 2 files (100% cohesion)"
---

# . +1 dirs

8 symbols | 2 files | 100% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `app/api/lib/vite.ts`

## Key Files

| File | Symbols |
|------|---------|
| `` | readFileSync, fs, resolve, path |
| `app/api/lib/vite.ts` | App, distPath, app, serveStaticFiles |

## Entry Points

- `app/api/lib/vite.ts::serveStaticFiles`

## How to Explore

```
get_communities with id: "community-44"
smart_context with task: "understand . +1 dirs", format: "gcx"
find_usages with id: "app/api/lib/vite.ts::serveStaticFiles", format: "gcx"
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
