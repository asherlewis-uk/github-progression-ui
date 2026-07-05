---
name: gortex-components-ui-usesidebar
description: "Work in the components/ui · useSidebar area — 16 symbols across 1 files (96% cohesion)"
---

# components/ui · useSidebar

16 symbols | 1 files | 96% cohesion

## When to Use

Use this skill when working on files in:
- `app/src/components/ui/sidebar.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `app/src/components/ui/sidebar.tsx` | state, openMobile, SidebarTrigger, button, SidebarRail, ... |

## Entry Points

- `app/src/components/ui/sidebar.tsx::SidebarTrigger`
- `app/src/components/ui/sidebar.tsx::Sidebar`
- `app/src/components/ui/sidebar.tsx::SidebarMenuButton`
- `app/src/components/ui/sidebar.tsx::SidebarRail`

## Connected Communities

- **components/ui +2 dirs** (1 cross-edges)

## How to Explore

```
get_communities with id: "community-36"
smart_context with task: "understand components/ui · useSidebar", format: "gcx"
find_usages with id: "app/src/components/ui/sidebar.tsx::SidebarTrigger", format: "gcx"
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
