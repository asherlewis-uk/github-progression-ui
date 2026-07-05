---
name: gortex-components-ui-item
description: "Work in the components/ui · Item area — 10 symbols across 9 files (95% cohesion)"
---

# components/ui · Item

10 symbols | 9 files | 95% cohesion

## When to Use

Use this skill when working on files in:
- `app/src/components/ui/accordion.tsx`
- `app/src/components/ui/command.tsx`
- `app/src/components/ui/context-menu.tsx`
- `app/src/components/ui/dropdown-menu.tsx`
- `app/src/components/ui/item.tsx`
- `app/src/components/ui/menubar.tsx`
- `app/src/components/ui/navigation-menu.tsx`
- `app/src/components/ui/radio-group.tsx`
- `app/src/components/ui/select.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `app/src/components/ui/accordion.tsx` | AccordionItem |
| `app/src/components/ui/command.tsx` | CommandItem |
| `app/src/components/ui/context-menu.tsx` | ContextMenuItem |
| `app/src/components/ui/dropdown-menu.tsx` | DropdownMenuItem |
| `app/src/components/ui/item.tsx` | Item, Comp |
| `app/src/components/ui/menubar.tsx` | MenubarItem |
| `app/src/components/ui/navigation-menu.tsx` | NavigationMenuItem |
| `app/src/components/ui/radio-group.tsx` | RadioGroupItem |
| `app/src/components/ui/select.tsx` | SelectItem |

## Entry Points

- `app/src/components/ui/item.tsx::Item`

## How to Explore

```
get_communities with id: "community-38"
smart_context with task: "understand components/ui · Item", format: "gcx"
find_usages with id: "app/src/components/ui/item.tsx::Item", format: "gcx"
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
