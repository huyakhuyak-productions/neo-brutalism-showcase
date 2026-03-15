import { useState } from "react";
import { PageShell } from "@/components/page-shell";
import { NeoButton } from "@/components/neo-button";
import { NeoCard } from "@/components/neo-card";
import { NeoInput, NeoTextarea } from "@/components/neo-input";
import { NeoBadge } from "@/components/neo-badge";
import { NeoCheckbox } from "@/components/neo-checkbox";
import { NeoSelect } from "@/components/neo-select";
import { NeoProgress } from "@/components/neo-progress";
import { cn } from "@/lib/utils";

// ── Section wrapper ──────────────────────────────────────────────────────────

function Section({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("mb-16", className)}>
      <h2 className="font-neo text-2xl font-bold uppercase tracking-wide mb-6 border-b-4 border-black pb-2">
        {title}
      </h2>
      {children}
    </section>
  );
}

// ── Color Palette ────────────────────────────────────────────────────────────

const SWATCHES = [
  { name: "neo-background", hex: "#fffdf5", bg: "bg-neo-background" },
  { name: "neo-foreground", hex: "#000000", bg: "bg-neo-foreground" },
  { name: "neo-accent", hex: "#ff6b6b", bg: "bg-neo-accent" },
  { name: "neo-secondary", hex: "#ffd93d", bg: "bg-neo-secondary" },
  { name: "neo-muted", hex: "#c4b5fd", bg: "bg-neo-muted" },
] as const;

function ColorPaletteSection() {
  return (
    <Section title="1. Color Palette">
      <div className="flex flex-wrap gap-6">
        {SWATCHES.map(({ name, hex, bg }) => (
          <div key={name} className="flex flex-col items-start gap-2">
            <div
              className={cn(
                "size-28 border-4 border-black shadow-neo-sm",
                bg,
              )}
            />
            <p className="font-neo text-sm font-bold uppercase tracking-wide leading-tight">
              {name}
            </p>
            <p className="font-sans text-sm text-black/60">{hex}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ── Typography ───────────────────────────────────────────────────────────────

function TypographySection() {
  return (
    <Section title="2. Typography">
      <div className="flex flex-col gap-6">
        <NeoCard shadow="sm">
          <p className="font-neo font-bold text-3xl mb-1">Space Grotesk</p>
          <p className="font-sans text-sm text-black/50 uppercase tracking-wide">
            font-neo · Bold 700
          </p>
          <p className="font-neo font-bold text-xl mt-3">
            ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789
          </p>
        </NeoCard>

        <NeoCard shadow="sm">
          <p className="font-sans text-3xl mb-1">Inter</p>
          <p className="font-sans text-sm text-black/50 uppercase tracking-wide">
            font-sans · Regular 400
          </p>
          <p className="font-sans font-medium text-xl mt-3">
            Inter Medium 500 — The quick brown fox jumps over the lazy dog.
          </p>
        </NeoCard>

        <NeoCard shadow="sm">
          <p className="font-neo uppercase tracking-widest text-lg font-bold mb-1">
            Uppercase · Tracking Wide
          </p>
          <p className="font-sans text-sm text-black/50 uppercase tracking-wide">
            uppercase + tracking-wide + font-neo
          </p>
          <p className="font-neo uppercase tracking-[.25em] text-sm mt-3 font-bold">
            Every letter spaced out for maximum brutalist impact
          </p>
        </NeoCard>
      </div>
    </Section>
  );
}

// ── Shadows ──────────────────────────────────────────────────────────────────

const SHADOWS = [
  { label: "shadow-neo-sm", shadow: "sm" as const, desc: "4 × 4 px hard edge" },
  { label: "shadow-neo-md", shadow: "md" as const, desc: "8 × 8 px hard edge" },
  { label: "shadow-neo-lg", shadow: "lg" as const, desc: "12 × 12 px hard edge" },
];

function ShadowsSection() {
  return (
    <Section title="3. Shadows">
      <div className="flex flex-wrap gap-10">
        {SHADOWS.map(({ label, shadow, desc }) => (
          <NeoCard key={label} shadow={shadow} className="min-w-[180px]">
            <p className="font-neo font-bold text-sm uppercase tracking-wide mb-1">
              {label}
            </p>
            <p className="font-sans text-sm text-black/50">{desc}</p>
          </NeoCard>
        ))}
      </div>
    </Section>
  );
}

// ── Buttons ──────────────────────────────────────────────────────────────────

const VARIANTS = ["primary", "secondary", "muted", "ghost"] as const;
const SIZES = ["sm", "md", "lg"] as const;

function ButtonsSection() {
  return (
    <Section title="4. Buttons">
      <div className="flex flex-col gap-8">
        {SIZES.map((size) => (
          <div key={size} className="flex flex-wrap items-center gap-4">
            <span className="font-neo text-xs font-bold uppercase tracking-wide w-6 text-black/40">
              {size}
            </span>
            {VARIANTS.map((variant) => (
              <NeoButton key={variant} variant={variant} size={size}>
                {variant}
              </NeoButton>
            ))}
          </div>
        ))}

        <div className="flex items-center gap-4 pt-2 border-t-2 border-black/20">
          <span className="font-neo text-xs font-bold uppercase tracking-wide text-black/40">
            pulse
          </span>
          <NeoButton variant="primary" size="md" pulse>
            Pulsing Button
          </NeoButton>
          <p className="font-sans text-sm text-black/50">
            animate-neo-pulse — pauses on hover/active
          </p>
        </div>
      </div>
    </Section>
  );
}

// ── Cards ────────────────────────────────────────────────────────────────────

function CardsSection() {
  return (
    <Section title="5. Cards">
      <div className="flex flex-wrap gap-8">
        {(["sm", "md", "lg"] as const).map((shadow) => (
          <NeoCard
            key={shadow}
            shadow={shadow}
            className="min-w-[200px] flex-1"
          >
            <p className="font-neo font-bold text-sm uppercase tracking-wide mb-1">
              shadow="{shadow}"
            </p>
            <p className="font-sans text-sm text-black/50">
              NeoCard with {shadow === "sm" ? "4" : shadow === "md" ? "8" : "12"}px
              hard shadow
            </p>
          </NeoCard>
        ))}

        <NeoCard
          shadow="md"
          hoverable
          className="min-w-[200px] flex-1 bg-neo-accent/10"
        >
          <p className="font-neo font-bold text-sm uppercase tracking-wide mb-1">
            hoverable
          </p>
          <p className="font-sans text-sm text-black/50">
            Hover me — lifts and grows shadow; click for press-down
          </p>
        </NeoCard>
      </div>
    </Section>
  );
}

// ── Form Elements ────────────────────────────────────────────────────────────

const SELECT_OPTIONS = [
  { value: "brutalism", label: "NeoBrutalism" },
  { value: "bauhaus", label: "Bauhaus" },
  { value: "swiss", label: "Swiss Style" },
  { value: "memphis", label: "Memphis Design" },
];

function FormSection() {
  const [checked1, setChecked1] = useState(false);
  const [checked2, setChecked2] = useState(true);

  return (
    <Section title="6. Form Elements">
      <div className="grid gap-6 sm:grid-cols-2 max-w-2xl">
        <div className="flex flex-col gap-2">
          <label className="font-neo text-xs font-bold uppercase tracking-wide">
            NeoInput
          </label>
          <NeoInput placeholder="Type something bold…" />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-neo text-xs font-bold uppercase tracking-wide">
            NeoSelect
          </label>
          <NeoSelect
            options={SELECT_OPTIONS}
            placeholder="Choose a design style"
          />
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <label className="font-neo text-xs font-bold uppercase tracking-wide">
            NeoTextarea
          </label>
          <NeoTextarea
            rows={4}
            placeholder="Write your brutalist manifesto here…"
          />
        </div>

        <div className="flex flex-col gap-3 sm:col-span-2">
          <label className="font-neo text-xs font-bold uppercase tracking-wide">
            NeoCheckbox
          </label>
          <NeoCheckbox
            checked={checked1}
            onChange={setChecked1}
            label="Enable maximum brutalism"
          />
          <NeoCheckbox
            checked={checked2}
            onChange={setChecked2}
            label="Remove all rounded corners (already done)"
          />
        </div>
      </div>
    </Section>
  );
}

// ── Badges ───────────────────────────────────────────────────────────────────

const BADGES: Array<{ color: "accent" | "secondary" | "muted" | "default"; label: string }> = [
  { color: "default", label: "Default" },
  { color: "accent", label: "Accent" },
  { color: "secondary", label: "Secondary" },
  { color: "muted", label: "Muted" },
];

function BadgesSection() {
  return (
    <Section title="7. Badges">
      <div className="flex flex-wrap gap-4 items-center">
        {BADGES.map(({ color, label }) => (
          <NeoBadge key={color} color={color}>
            {label}
          </NeoBadge>
        ))}
        <NeoBadge color="accent">New</NeoBadge>
        <NeoBadge color="secondary">Hot</NeoBadge>
        <NeoBadge color="muted">Beta</NeoBadge>
        <NeoBadge color="default">v1.0.0</NeoBadge>
      </div>
    </Section>
  );
}

// ── Background Patterns ──────────────────────────────────────────────────────

const PATTERNS = [
  { label: "bg-grid-neo", cls: "bg-grid-neo bg-neo-background", desc: "40px grid lines" },
  { label: "bg-halftone", cls: "bg-halftone bg-white", desc: "20px dot halftone" },
  { label: "bg-dots-neo", cls: "bg-dots-neo bg-neo-secondary", desc: "30px dot grid" },
];

function PatternsSection() {
  return (
    <Section title="8. Background Patterns">
      <div className="flex flex-wrap gap-6">
        {PATTERNS.map(({ label, cls, desc }) => (
          <div key={label} className="flex flex-col gap-2 flex-1 min-w-[200px]">
            <div
              className={cn(
                "h-[150px] border-4 border-black shadow-neo-sm",
                cls,
              )}
            />
            <p className="font-neo text-sm font-bold uppercase tracking-wide">
              {label}
            </p>
            <p className="font-sans text-xs text-black/50">{desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ── Animations ───────────────────────────────────────────────────────────────

function AnimationsSection() {
  return (
    <Section title="9. Animations">
      <div className="flex flex-wrap gap-8 items-start">
        <NeoCard shadow="sm" className="flex flex-col gap-4 min-w-[220px]">
          <p className="font-neo text-xs font-bold uppercase tracking-wide text-black/50">
            animate-neo-pulse
          </p>
          <NeoButton variant="primary" size="md" pulse>
            Pulse Button
          </NeoButton>
          <p className="font-sans text-xs text-black/50">
            Loops shadow between 4px and 8px. Pauses on hover/active.
          </p>
        </NeoCard>

        <NeoCard shadow="sm" className="flex flex-col gap-4 min-w-[220px]">
          <p className="font-neo text-xs font-bold uppercase tracking-wide text-black/50">
            Press-down interaction
          </p>
          <NeoButton variant="secondary" size="md">
            Press Me
          </NeoButton>
          <p className="font-sans text-xs text-black/50">
            active: translate(+2px, +2px) + shadow-none → feels physically pressed.
          </p>
        </NeoCard>

        <NeoCard shadow="sm" className="flex flex-col gap-4 min-w-[220px]">
          <p className="font-neo text-xs font-bold uppercase tracking-wide text-black/50">
            Hover lift
          </p>
          <NeoButton variant="muted" size="md">
            Hover Me
          </NeoButton>
          <p className="font-sans text-xs text-black/50">
            hover: -translateY(4px) + shadow-neo-md → floats up.
          </p>
        </NeoCard>
      </div>
    </Section>
  );
}

// ── Text Effects ─────────────────────────────────────────────────────────────

function TextEffectsSection() {
  return (
    <Section title="10. Text Effects">
      <div className="flex flex-col gap-8">
        <NeoCard shadow="sm">
          <p className="font-neo text-xs font-bold uppercase tracking-wide text-black/50 mb-3">
            .text-stroke — 3px stroke, transparent fill
          </p>
          <p className="text-stroke font-neo text-5xl font-bold uppercase tracking-wide">
            NEOBRUTALISM
          </p>
        </NeoCard>

        <NeoCard shadow="sm">
          <p className="font-neo text-xs font-bold uppercase tracking-wide text-black/50 mb-3">
            .text-stroke-2 — 2px stroke, transparent fill
          </p>
          <p className="text-stroke-2 font-neo text-5xl font-bold uppercase tracking-wide">
            NEOBRUTALISM
          </p>
        </NeoCard>

        <NeoCard shadow="sm">
          <p className="font-neo text-xs font-bold uppercase tracking-wide text-black/50 mb-3">
            text-stroke on colored background
          </p>
          <div className="bg-neo-accent border-4 border-black p-4">
            <p className="text-stroke font-neo text-4xl font-bold uppercase tracking-wide">
              BOLD ON COLOR
            </p>
          </div>
        </NeoCard>
      </div>
    </Section>
  );
}

// ── Progress Bars (bonus) ────────────────────────────────────────────────────

function ProgressSection() {
  return (
    <Section title="11. Progress Bars (Bonus)">
      <NeoCard shadow="sm" className="flex flex-col gap-5 max-w-lg">
        <div className="flex flex-col gap-2">
          <p className="font-neo text-xs font-bold uppercase tracking-wide">
            Accent · 72%
          </p>
          <NeoProgress value={72} color="accent" />
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-neo text-xs font-bold uppercase tracking-wide">
            Secondary · 45%
          </p>
          <NeoProgress value={45} color="secondary" />
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-neo text-xs font-bold uppercase tracking-wide">
            Muted · 90%
          </p>
          <NeoProgress value={90} color="muted" />
        </div>
      </NeoCard>
    </Section>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export function Launchpad() {
  return (
    <PageShell
      title="LAUNCHPAD"
      bgColor="bg-neo-background"
      bgPattern="bg-grid-neo"
    >
      <div className="max-w-5xl mx-auto">
        <p className="font-sans text-base text-black/60 mb-12 max-w-2xl">
          An exhaustive reference of every NeoBrutalism theme token: colors,
          typography, shadows, components, patterns, animations, and text
          effects.
        </p>

        <ColorPaletteSection />
        <TypographySection />
        <ShadowsSection />
        <ButtonsSection />
        <CardsSection />
        <FormSection />
        <BadgesSection />
        <PatternsSection />
        <AnimationsSection />
        <TextEffectsSection />
        <ProgressSection />
      </div>
    </PageShell>
  );
}
