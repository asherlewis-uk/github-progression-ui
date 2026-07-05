---
name: gortex-api-lib-get
description: "Work in the api/lib · get area — 24 symbols across 2 files (94% cohesion)"
---

# api/lib · get

24 symbols | 2 files | 94% cohesion

## When to Use

Use this skill when working on files in:
- `app/api/lib/github.ts`
- `app/api/lib/http.ts`

## Key Files

| File | Symbols |
|------|---------|
| `app/api/lib/github.ts` | getCommitActivity, repo, repo, GitHubRepo, owner, ... |
| `app/api/lib/http.ts` | config, url, T, get, params |

## Connected Communities

- **api/lib · request** (1 cross-edges)

## How to Explore

```
get_communities with id: "community-3"
smart_context with task: "understand api/lib · get", format: "gcx"
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
