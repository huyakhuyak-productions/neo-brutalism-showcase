import { useState, useRef, useEffect } from "react";
import { NeoButton } from "@/components/neo-button";
import { NeoCard } from "@/components/neo-card";
import { NeoInput } from "@/components/neo-input";
import { PageShell } from "@/components/page-shell";
import { cn } from "@/lib/utils";

const DICE = [
  { name: "d4", sides: 4 },
  { name: "d6", sides: 6 },
  { name: "d8", sides: 8 },
  { name: "d10", sides: 10 },
  { name: "d12", sides: 12 },
  { name: "d20", sides: 20 },
] as const;

type DieName = (typeof DICE)[number]["name"];

interface RollRecord {
  id: number;
  die: DieName;
  sides: number;
  raw: number;
  modifier: number;
  total: number;
}

function rollDie(sides: number): number {
  return Math.floor(Math.random() * sides) + 1;
}

function getRollTileColor(raw: number, sides: number): string {
  if (raw === sides) return "bg-neo-secondary";
  if (raw === 1) return "bg-neo-accent";
  return "bg-white";
}

export function HexCaster() {
  const [selectedDie, setSelectedDie] = useState<(typeof DICE)[number]>(
    DICE[5],
  ); // default d20
  const [modifier, setModifier] = useState<number>(0);
  const [modifierInput, setModifierInput] = useState<string>("0");
  const [displayValue, setDisplayValue] = useState<number | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [isBouncing, setIsBouncing] = useState(false);
  const [history, setHistory] = useState<RollRecord[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const rollIdRef = useRef(0);

  // Cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  function handleCast() {
    if (isRolling) return;

    setIsRolling(true);
    setIsBouncing(false);

    const finalRaw = rollDie(selectedDie.sides);
    const finalTotal = finalRaw + modifier;
    const sides = selectedDie.sides;

    // Rapid cycling: random numbers every 50ms for 600ms
    intervalRef.current = setInterval(() => {
      setDisplayValue(rollDie(sides));
    }, 50);

    setTimeout(() => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }

      setDisplayValue(finalRaw);
      setIsRolling(false);
      setIsBouncing(true);

      // Remove bounce class after animation
      setTimeout(() => setIsBouncing(false), 400);

      // Add to history
      rollIdRef.current += 1;
      const record: RollRecord = {
        id: rollIdRef.current,
        die: selectedDie.name,
        sides: selectedDie.sides,
        raw: finalRaw,
        modifier,
        total: finalTotal,
      };
      setHistory((prev) => [record, ...prev].slice(0, 24));
    }, 600);
  }

  function handleModifierChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    setModifierInput(raw);
    const parsed = parseInt(raw, 10);
    if (!isNaN(parsed)) {
      setModifier(parsed);
    }
  }

  const displayTotal =
    displayValue !== null ? displayValue + modifier : null;

  return (
    <PageShell title="HEXCASTER" bgColor="bg-neo-muted" bgPattern="bg-grid-neo">
      <div className="max-w-3xl mx-auto space-y-8">

        {/* Dice selector */}
        <NeoCard shadow="lg" className="p-6">
          <p className="font-neo font-bold uppercase text-sm tracking-widest mb-4">
            SELECT DIE
          </p>
          <div className="flex flex-wrap gap-3">
            {DICE.map((die) => {
              const isSelected = die.name === selectedDie.name;
              return (
                <NeoButton
                  key={die.name}
                  variant={isSelected ? "primary" : "ghost"}
                  size="md"
                  className={cn(
                    isSelected
                      ? "shadow-neo-lg -translate-y-1"
                      : "shadow-neo-sm hover:shadow-neo-md",
                  )}
                  onClick={() => {
                    if (!isRolling) setSelectedDie(die);
                  }}
                  disabled={isRolling}
                >
                  {die.name.toUpperCase()}
                </NeoButton>
              );
            })}
          </div>
        </NeoCard>

        {/* Roll result display */}
        <NeoCard shadow="lg" className="p-8 text-center">
          <div
            className={cn(
              "transition-transform duration-200",
              isBouncing && "scale-125",
            )}
          >
            <div
              className={cn(
                "font-neo font-bold text-stroke select-none leading-none",
                "text-[10rem]",
              )}
            >
              {displayTotal !== null ? displayTotal : "?"}
            </div>
          </div>

          {/* Raw + modifier breakdown */}
          {displayValue !== null && modifier !== 0 && (
            <p className="font-sans text-lg mt-2 text-black/60">
              {displayValue}
              {modifier > 0 ? ` + ${modifier}` : ` − ${Math.abs(modifier)}`}
              {" = "}
              <span className="font-bold text-black">{displayTotal}</span>
            </p>
          )}

          {/* Die label */}
          <p className="font-neo font-bold uppercase tracking-widest text-sm mt-4 text-black/50">
            {selectedDie.name.toUpperCase()}
            {modifier !== 0 &&
              (modifier > 0 ? ` +${modifier}` : ` ${modifier}`)}
          </p>
        </NeoCard>

        {/* Controls: modifier + cast */}
        <div className="flex flex-col sm:flex-row gap-4 items-end">
          <div className="flex-1">
            <label className="font-neo font-bold uppercase text-sm tracking-widest block mb-2">
              MODIFIER
            </label>
            <NeoInput
              type="number"
              value={modifierInput}
              onChange={handleModifierChange}
              placeholder="+0"
              className="text-center text-xl font-neo font-bold"
              disabled={isRolling}
            />
          </div>

          <NeoButton
            variant="secondary"
            size="lg"
            pulse
            onClick={handleCast}
            disabled={isRolling}
            className={cn(
              "flex-1 sm:flex-none sm:min-w-[180px]",
              isRolling && "opacity-70 cursor-not-allowed",
            )}
          >
            {isRolling ? "CASTING…" : "CAST"}
          </NeoButton>
        </div>

        {/* Roll history */}
        {history.length > 0 && (
          <section>
            <h2 className="font-neo font-bold uppercase tracking-widest text-sm mb-3">
              ROLL HISTORY
            </h2>
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
              {history.map((record) => (
                <div
                  key={record.id}
                  className={cn(
                    "border-4 border-black p-2 text-center",
                    "shadow-neo-sm",
                    getRollTileColor(record.raw, record.sides),
                  )}
                  title={`${record.die}: rolled ${record.raw}${record.modifier !== 0 ? ` (mod ${record.modifier > 0 ? "+" : ""}${record.modifier}, total ${record.total})` : ""}`}
                >
                  <p className="font-neo font-bold text-lg leading-none">
                    {record.total}
                  </p>
                  <p className="font-sans text-[10px] uppercase text-black/50 mt-0.5">
                    {record.die}
                  </p>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex gap-4 mt-3 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-black bg-neo-secondary" />
                <span className="font-sans text-xs text-black/70">Max roll</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-black bg-neo-accent" />
                <span className="font-sans text-xs text-black/70">Rolled 1</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-black bg-white" />
                <span className="font-sans text-xs text-black/70">Normal</span>
              </div>
            </div>
          </section>
        )}
      </div>
    </PageShell>
  );
}
