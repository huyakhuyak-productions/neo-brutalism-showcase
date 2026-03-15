# NeoBrutalism Showcase

Five interactive mini-apps showcasing a complete NeoBrutalism design system extracted from [firehose.com](https://firehose.com) — colors, hard-edge shadows, background patterns, animations, and text effects.

Built with **React 19**, **React Router v7**, **Tailwind CSS v4**, and **Bun**.

## Pages

| Route | App | What it showcases |
|-------|-----|-------------------|
| `/` | **Welcome** | Project hub with `text-stroke` outlined title and card grid |
| `/taskpuncher` | **TaskPuncher** | Brutalist todo app — `bg-halftone`, `animate-neo-pulse`, press-down interactions |
| `/brewlog` | **Brew.Log** | Coffee rating journal — `bg-dots-neo`, form components, badges, `shadow-neo-lg` |
| `/hexcaster` | **HexCaster** | Dice roller — `text-stroke`, roll animation, color-coded history tiles |
| `/launchpad` | **Launchpad** | Exhaustive component gallery — every token and component variant on one page |
| `/deadlines` | **Deadlines** | Countdown dashboard — live timers, progress bars, all 3 neo colors |

## Theme Tokens

**Colors** — warm cream (`#fffdf5`), coral (`#ff6b6b`), yellow (`#ffd93d`), lavender (`#c4b5fd`), black (`#000`)

**Shadows** — hard-edge with zero blur at 3 sizes (4px / 8px / 12px)

**Patterns** — `bg-grid-neo` (crossing lines), `bg-halftone` (small dots), `bg-dots-neo` (larger dots)

**Animation** — `animate-neo-pulse` (floating shadow effect, pauses on hover/active)

**Text** — `text-stroke` (hollow outlined lettering)

**Interaction** — hover lifts up + shadow grows, active presses flat + shadow gone

## Getting Started

```bash
bun install
bun run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
bun run build
bun run preview
```
