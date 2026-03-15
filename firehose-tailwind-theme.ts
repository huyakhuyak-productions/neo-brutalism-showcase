/**
 * Firehose.com — Extracted Tailwind CSS Theme Configuration
 *
 * This represents the custom NeoBrutalism design tokens used on firehose.com.
 * Their site uses Tailwind v4 with @theme directives, but this config can be
 * adapted to either v3 (tailwind.config.ts) or v4 (@theme in CSS).
 */

// ── Neo Brutalism Color Palette ──────────────────────────────────────────────

export const neoColors = {
  "neo-background": "#fffdf5", // warm cream / off-white
  "neo-foreground": "#000000", // pure black
  "neo-accent": "#ff6b6b",     // coral red (CTAs, highlights)
  "neo-secondary": "#ffd93d",  // bright yellow (section backgrounds, badges)
  "neo-muted": "#c4b5fd",      // soft lavender (icon backgrounds, subtle accents)
} as const;

// ── Shadcn/ui Base Colors (oklch) ────────────────────────────────────────────

export const shadcnLightColors = {
  background: "oklch(100% 0 0)",
  foreground: "oklch(14.5% 0 0)",
  card: "oklch(100% 0 0)",
  "card-foreground": "oklch(14.5% 0 0)",
  popover: "oklch(100% 0 0)",
  "popover-foreground": "oklch(14.5% 0 0)",
  primary: "oklch(20.5% 0 0)",
  "primary-foreground": "oklch(98.5% 0 0)",
  secondary: "oklch(97% .005 22)",
  "secondary-foreground": "oklch(20.5% 0 0)",
  muted: "oklch(97% .005 22)",
  "muted-foreground": "oklch(55.6% 0 0)",
  accent: "oklch(95% .02 22)",
  "accent-foreground": "oklch(20.5% 0 0)",
  destructive: "oklch(57.7% .245 27.325)",
  "destructive-foreground": "oklch(57.7% .245 27.325)",
  border: "oklch(92.2% .01 22)",
  input: "oklch(92.2% .01 22)",
  ring: "oklch(62% .13 22)",
} as const;

export const shadcnDarkColors = {
  background: "oklch(14.5% 0 0)",
  foreground: "oklch(98.5% 0 0)",
  card: "oklch(14.5% 0 0)",
  "card-foreground": "oklch(98.5% 0 0)",
  popover: "oklch(14.5% 0 0)",
  "popover-foreground": "oklch(98.5% 0 0)",
  primary: "oklch(72% .12 22)",
  "primary-foreground": "oklch(15% 0 0)",
  secondary: "oklch(26.9% .01 22)",
  "secondary-foreground": "oklch(98.5% 0 0)",
  muted: "oklch(26.9% .01 22)",
  "muted-foreground": "oklch(70.8% 0 0)",
  accent: "oklch(25% .03 22)",
  "accent-foreground": "oklch(98.5% 0 0)",
  destructive: "oklch(39.6% .141 25.723)",
  "destructive-foreground": "oklch(63.7% .237 25.331)",
  border: "oklch(26.9% .01 22)",
  input: "oklch(26.9% .01 22)",
  ring: "oklch(55% .1 22)",
} as const;

// ── Fonts ────────────────────────────────────────────────────────────────────

export const fonts = {
  sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
  neo: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
  mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
} as const;

// ── Neo Shadow System (hard-edge, no blur) ───────────────────────────────────

export const neoBoxShadow = {
  "neo-sm": "4px 4px 0px 0px #000",
  "neo-md": "8px 8px 0px 0px #000",
  "neo-lg": "12px 12px 0px 0px #000",
} as const;

// ── Neo Animation ────────────────────────────────────────────────────────────

export const neoKeyframes = {
  "neo-pulse": {
    "0%, 100%": { boxShadow: "4px 4px #000" },
    "50%": { transform: "translate(-2px, -2px)", boxShadow: "8px 8px #000" },
  },
} as const;

export const neoAnimation = {
  "neo-pulse": "2s ease-in-out infinite neo-pulse",
} as const;

// ── Design Tokens Summary ────────────────────────────────────────────────────
//
// BORDERS:     border-4 border-black (thick black borders on everything)
// SHADOWS:     shadow-neo-sm / md / lg (hard-edge, no blur)
// HOVER:       hover:-translate-y-1, hover:shadow-neo-md (lift up, shadow grows)
// ACTIVE:      active:translate-x-[2px] active:translate-y-[2px] active:shadow-none (press down)
// CTA IDLE:    animate-neo-pulse (floating effect, pauses on hover/active)
// TYPOGRAPHY:  font-bold tracking-wide uppercase (all caps brutalist style)
// TEXT FX:     text-stroke: -webkit-text-stroke: 3px black; color: transparent;
//
// BACKGROUND PATTERNS:
//   bg-grid-neo:   linear-gradient grid, 40px cells, 8% black
//   bg-halftone:   radial-gradient dots, 1.5px radius, 20px grid
//   bg-dots-neo:   radial-gradient circles, 2px radius, 30px grid
