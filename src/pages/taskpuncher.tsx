import { useReducer, useRef, useState } from "react";
import { PageShell } from "@/components/page-shell";
import { NeoButton } from "@/components/neo-button";
import { NeoCard } from "@/components/neo-card";
import { NeoInput } from "@/components/neo-input";
import { NeoBadge } from "@/components/neo-badge";
import { cn } from "@/lib/utils";

// ── Types ──────────────────────────────────────────────────────────────────

interface Todo {
  id: string;
  text: string;
  punched: boolean;
}

type Action =
  | { type: "ADD"; text: string }
  | { type: "TOGGLE"; id: string }
  | { type: "DELETE"; id: string };

// ── Reducer ────────────────────────────────────────────────────────────────

function todosReducer(state: Todo[], action: Action): Todo[] {
  switch (action.type) {
    case "ADD": {
      const trimmed = action.text.trim();
      if (!trimmed) return state;
      return [
        ...state,
        { id: crypto.randomUUID(), text: trimmed, punched: false },
      ];
    }
    case "TOGGLE":
      return state.map((todo) =>
        todo.id === action.id ? { ...todo, punched: !todo.punched } : todo,
      );
    case "DELETE":
      return state.filter((todo) => todo.id !== action.id);
    default:
      return state;
  }
}

// ── TodoItem ───────────────────────────────────────────────────────────────

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const [punching, setPunching] = useState(false);

  function handleToggle() {
    setPunching(true);
    onToggle(todo.id);
    // Scale animation lasts 300 ms, then clear
    setTimeout(() => setPunching(false), 300);
  }

  return (
    <NeoCard
      shadow="sm"
      className={cn(
        "flex items-center gap-4 p-4 transition-all duration-300",
        punching && "scale-110",
        todo.punched && "opacity-70",
      )}
    >
      {/* Punch checkbox */}
      <button
        type="button"
        aria-label={todo.punched ? "Un-punch task" : "Punch task"}
        onClick={handleToggle}
        className={cn(
          "flex-shrink-0 size-8 border-4 border-black flex items-center justify-center",
          "shadow-neo-sm transition-all",
          "active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
          todo.punched ? "bg-neo-accent" : "bg-white hover:bg-neo-muted",
        )}
      >
        {todo.punched && (
          <svg
            viewBox="0 0 14 14"
            className="size-4"
            fill="none"
            stroke="black"
            strokeWidth={3}
            strokeLinecap="round"
          >
            {/* Punch "X" mark instead of checkmark */}
            <path d="M3 3l8 8M11 3l-8 8" />
          </svg>
        )}
      </button>

      {/* Task text */}
      <span
        className={cn(
          "flex-1 font-sans text-base font-medium select-none min-w-0 break-words",
          todo.punched && "line-through opacity-60",
        )}
      >
        {todo.text}
      </span>

      {/* Delete button */}
      <button
        type="button"
        aria-label="Delete task"
        onClick={() => onDelete(todo.id)}
        className={cn(
          "flex-shrink-0 size-8 border-4 border-black bg-white flex items-center justify-center",
          "shadow-neo-sm transition-all font-neo font-bold text-sm",
          "hover:bg-neo-secondary",
          "active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
        )}
      >
        ✕
      </button>
    </NeoCard>
  );
}

// ── TaskPuncher ────────────────────────────────────────────────────────────

export function TaskPuncher() {
  const [todos, dispatch] = useReducer(todosReducer, [
    { id: crypto.randomUUID(), text: "Ship the NeoBrutalism theme", punched: false },
    { id: crypto.randomUUID(), text: "Design the HEXCASTER page", punched: true },
  ]);

  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const punchedCount = todos.filter((t) => t.punched).length;
  const totalCount = todos.length;

  function handleAdd() {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    dispatch({ type: "ADD", text: trimmed });
    setInputValue("");
    inputRef.current?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") handleAdd();
  }

  return (
    <PageShell title="TASKPUNCHER" bgColor="bg-neo-accent" bgPattern="bg-halftone">
      <div className="max-w-2xl mx-auto space-y-8">

        {/* Stats badge */}
        <div className="flex items-center gap-3">
          <NeoBadge color="default" className="animate-neo-pulse text-sm px-4 py-1.5">
            {punchedCount}/{totalCount} PUNCHED
          </NeoBadge>
          {punchedCount === totalCount && totalCount > 0 && (
            <NeoBadge color="secondary">ALL DONE!</NeoBadge>
          )}
        </div>

        {/* Add task form */}
        <NeoCard shadow="md" className="flex gap-3 flex-col sm:flex-row p-5">
          <NeoInput
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="What needs to be punched?"
            aria-label="New task"
            className="flex-1"
          />
          <NeoButton
            variant="primary"
            size="md"
            onClick={handleAdd}
            disabled={!inputValue.trim()}
            className="sm:w-auto w-full whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed"
          >
            PUNCH IT
          </NeoButton>
        </NeoCard>

        {/* Todo list */}
        {todos.length === 0 ? (
          /* Empty state */
          <div className="flex items-center justify-center py-24">
            <p className="text-stroke font-neo text-5xl font-bold uppercase tracking-wide text-center md:text-6xl">
              NOTHING TO PUNCH
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={(id) => dispatch({ type: "TOGGLE", id })}
                onDelete={(id) => dispatch({ type: "DELETE", id })}
              />
            ))}
          </div>
        )}

        {/* Legend / showcase callout */}
        <NeoCard shadow="sm" className="bg-neo-muted p-4">
          <p className="font-neo text-xs font-bold uppercase tracking-wide mb-2">
            SHOWCASING
          </p>
          <ul className="font-sans text-sm space-y-1 list-disc list-inside">
            <li><code>bg-halftone</code> — halftone dot background pattern</li>
            <li><code>animate-neo-pulse</code> — pulsing shadow on the stats badge</li>
            <li><code>shadow-neo-sm</code> — hard-edge neo-brutalist card shadows</li>
            <li><code>active:</code> press-down effect on interactive elements</li>
            <li><code>scale-110</code> punch animation on task toggle</li>
            <li><code>text-stroke</code> — outline-only text on empty state</li>
          </ul>
        </NeoCard>
      </div>
    </PageShell>
  );
}
