import { useReducer, useEffect, useState } from "react";
import { PageShell } from "@/components/page-shell";
import { NeoButton } from "@/components/neo-button";
import { NeoCard } from "@/components/neo-card";
import { NeoInput } from "@/components/neo-input";
import { NeoBadge } from "@/components/neo-badge";
import { NeoProgress } from "@/components/neo-progress";
import { cn } from "@/lib/utils";

// ── Types ──────────────────────────────────────────────────────────────────

type DeadlineColor = "accent" | "secondary" | "muted";

interface Deadline {
  id: string;
  label: string;
  targetTs: number; // Unix ms — when deadline fires
  createdAt: number; // Unix ms — when deadline was added (for progress calc)
  color: DeadlineColor;
}

type Action =
  | { type: "ADD"; deadline: Deadline }
  | { type: "DELETE"; id: string };

// ── Helpers ────────────────────────────────────────────────────────────────

function msFromNow(days = 0, hours = 0, minutes = 0): number {
  return Date.now() + days * 86_400_000 + hours * 3_600_000 + minutes * 60_000;
}

function makeId(): string {
  return crypto.randomUUID();
}

/** Returns { days, hours, minutes, seconds } remaining until targetTs. */
function timeLeft(targetTs: number): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
} {
  const diff = Math.max(0, targetTs - Date.now());
  const totalMs = diff;
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1_000);
  return { days, hours, minutes, seconds, totalMs };
}

/** 0–100 % of time *remaining* (100 = fresh, 0 = expired). */
function progressPct(createdAt: number, targetTs: number): number {
  const total = targetTs - createdAt;
  if (total <= 0) return 0;
  const remaining = targetTs - Date.now();
  return Math.min(100, Math.max(0, (remaining / total) * 100));
}

const SEED_DEADLINES: Deadline[] = [
  {
    id: makeId(),
    label: "LAUNCH DAY",
    targetTs: msFromNow(7),
    createdAt: Date.now(),
    color: "accent",
  },
  {
    id: makeId(),
    label: "DEMO READY",
    targetTs: msFromNow(2),
    createdAt: Date.now(),
    color: "secondary",
  },
  {
    id: makeId(),
    label: "COFFEE BREAK",
    targetTs: msFromNow(0, 0, 30),
    createdAt: Date.now(),
    color: "muted",
  },
];

// ── Reducer ────────────────────────────────────────────────────────────────

function deadlinesReducer(state: Deadline[], action: Action): Deadline[] {
  switch (action.type) {
    case "ADD":
      return [...state, action.deadline];
    case "DELETE":
      return state.filter((d) => d.id !== action.id);
    default:
      return state;
  }
}

// ── Color selector config ─────────────────────────────────────────────────

const COLOR_OPTIONS: { value: DeadlineColor; label: string; bg: string }[] = [
  { value: "accent", label: "ACCENT", bg: "bg-neo-accent" },
  { value: "secondary", label: "SEC", bg: "bg-neo-secondary" },
  { value: "muted", label: "MUTED", bg: "bg-neo-muted" },
];

const cardBgMap: Record<DeadlineColor, string> = {
  accent: "bg-neo-accent",
  secondary: "bg-neo-secondary",
  muted: "bg-neo-muted",
};

// ── TimeBlock ─────────────────────────────────────────────────────────────

interface TimeBlockProps {
  value: number;
  unit: string;
}

function TimeBlock({ value, unit }: TimeBlockProps) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={cn(
          "w-16 h-16 border-4 border-black bg-white shadow-neo-sm",
          "flex items-center justify-center",
          "sm:w-20 sm:h-20",
        )}
      >
        <span className="font-neo text-2xl font-bold sm:text-3xl tabular-nums leading-none">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="font-neo text-xs font-bold uppercase tracking-widest">
        {unit}
      </span>
    </div>
  );
}

// ── DeadlineCard ──────────────────────────────────────────────────────────

interface DeadlineCardProps {
  deadline: Deadline;
  now: number; // current timestamp — passed from parent so all cards tick together
  onDelete: (id: string) => void;
}

function DeadlineCard({ deadline, now: _now, onDelete }: DeadlineCardProps) {
  const { days, hours, minutes, seconds, totalMs } = timeLeft(deadline.targetTs);
  const expired = totalMs === 0;
  const pct = progressPct(deadline.createdAt, deadline.targetTs);

  return (
    <NeoCard
      shadow="md"
      className={cn(
        "flex flex-col gap-4 transition-colors duration-300",
        expired
          ? "bg-neo-accent animate-neo-pulse"
          : cardBgMap[deadline.color],
      )}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-neo text-xl font-bold uppercase tracking-wide break-all leading-tight">
          {deadline.label}
        </h2>
        <div className="flex items-center gap-2 flex-shrink-0">
          {expired && (
            <NeoBadge color="default" className="whitespace-nowrap">
              EXPIRED
            </NeoBadge>
          )}
          <NeoButton
            variant="ghost"
            size="sm"
            aria-label={`Delete ${deadline.label}`}
            onClick={() => onDelete(deadline.id)}
            className="border-4 border-black bg-white hover:bg-neo-muted px-2 py-1 text-xs leading-none"
          >
            ✕
          </NeoButton>
        </div>
      </div>

      {/* Countdown blocks */}
      <div className="flex gap-2 sm:gap-3 justify-start flex-wrap">
        <TimeBlock value={days} unit="D" />
        <TimeBlock value={hours} unit="H" />
        <TimeBlock value={minutes} unit="M" />
        <TimeBlock value={seconds} unit="S" />
      </div>

      {/* Progress bar */}
      <div>
        <NeoProgress
          value={expired ? 100 : 100 - pct}
          max={100}
          color={expired ? "accent" : deadline.color}
        />
        <p className="font-neo text-xs font-bold uppercase tracking-wide mt-1.5 opacity-70">
          {expired ? "TIME'S UP" : `${Math.round(pct)}% REMAINING`}
        </p>
      </div>
    </NeoCard>
  );
}

// ── AddForm ───────────────────────────────────────────────────────────────

interface AddFormProps {
  onAdd: (deadline: Deadline) => void;
}

function AddForm({ onAdd }: AddFormProps) {
  const [label, setLabel] = useState("");
  const [datetime, setDatetime] = useState("");
  const [color, setColor] = useState<DeadlineColor>("accent");

  function handleAdd() {
    const trimmed = label.trim();
    if (!trimmed || !datetime) return;

    const targetTs = new Date(datetime).getTime();
    if (isNaN(targetTs) || targetTs <= Date.now()) return;

    onAdd({
      id: makeId(),
      label: trimmed.toUpperCase(),
      targetTs,
      createdAt: Date.now(),
      color,
    });

    setLabel("");
    setDatetime("");
    setColor("accent");
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleAdd();
  }

  const isValid = label.trim().length > 0 && datetime.length > 0;

  return (
    <NeoCard shadow="md" className="bg-white">
      <p className="font-neo text-xs font-bold uppercase tracking-wide mb-4 opacity-60">
        ADD DEADLINE
      </p>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end">
        {/* Label */}
        <div className="flex-1 min-w-48">
          <label className="font-neo text-xs font-bold uppercase tracking-wide block mb-1.5">
            LABEL
          </label>
          <NeoInput
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="DEADLINE NAME"
            aria-label="Deadline label"
          />
        </div>

        {/* Date picker */}
        <div className="flex-1 min-w-48">
          <label className="font-neo text-xs font-bold uppercase tracking-wide block mb-1.5">
            DATE & TIME
          </label>
          <NeoInput
            type="datetime-local"
            value={datetime}
            onChange={(e) => setDatetime(e.target.value)}
            aria-label="Deadline date and time"
          />
        </div>

        {/* Color selector */}
        <div>
          <p className="font-neo text-xs font-bold uppercase tracking-wide block mb-1.5">
            COLOR
          </p>
          <div className="flex gap-2">
            {COLOR_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-label={`Color ${opt.label}`}
                onClick={() => setColor(opt.value)}
                className={cn(
                  "w-10 h-10 border-4 border-black font-neo text-xs font-bold uppercase",
                  "transition-all active:translate-x-[2px] active:translate-y-[2px]",
                  opt.bg,
                  color === opt.value
                    ? "shadow-neo-sm -translate-y-0.5"
                    : "shadow-[2px_2px_0_0_#000] opacity-60 hover:opacity-100",
                )}
                title={opt.label}
              />
            ))}
          </div>
        </div>

        {/* Submit — "accent" maps to NeoButton's "primary" variant */}
        <NeoButton
          variant={
            color === "accent"
              ? "primary"
              : color === "secondary"
                ? "secondary"
                : "muted"
          }
          size="md"
          onClick={handleAdd}
          disabled={!isValid}
          className="sm:self-end disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
        >
          ADD
        </NeoButton>
      </div>
    </NeoCard>
  );
}

// ── Deadlines ─────────────────────────────────────────────────────────────

export function Deadlines() {
  const [deadlines, dispatch] = useReducer(deadlinesReducer, SEED_DEADLINES);

  // Tick every second so all cards re-render with fresh countdowns
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1_000);
    return () => clearInterval(id);
  }, []);

  function handleAdd(deadline: Deadline) {
    dispatch({ type: "ADD", deadline });
  }

  function handleDelete(id: string) {
    dispatch({ type: "DELETE", id });
  }

  return (
    <PageShell title="DEADLINES" bgColor="bg-neo-background" bgPattern="">
      <div className="max-w-5xl mx-auto space-y-8">

        {/* Add form */}
        <AddForm onAdd={handleAdd} />

        {/* Deadline grid */}
        {deadlines.length === 0 ? (
          <div className="flex items-center justify-center py-24">
            <p className="text-stroke font-neo text-5xl font-bold uppercase tracking-wide text-center md:text-6xl">
              NO DEADLINES
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {deadlines.map((deadline) => (
              <DeadlineCard
                key={deadline.id}
                deadline={deadline}
                now={now}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {/* Showcase callout */}
        <NeoCard shadow="sm" className="bg-neo-muted p-4">
          <p className="font-neo text-xs font-bold uppercase tracking-wide mb-2">
            SHOWCASING
          </p>
          <ul className="font-sans text-sm space-y-1 list-disc list-inside">
            <li><code>useReducer</code> — deadline CRUD state machine</li>
            <li><code>setInterval</code> via <code>useEffect</code> — live 1-second countdown ticking</li>
            <li><code>NeoProgress</code> — time-remaining percentage bar in all 3 colors</li>
            <li><code>animate-neo-pulse</code> — flashes card on expiry</li>
            <li><code>bg-neo-accent / secondary / muted</code> — all 3 neo card colors</li>
            <li>Responsive grid: 1 → 2 → 3 columns</li>
          </ul>
        </NeoCard>
      </div>
    </PageShell>
  );
}
