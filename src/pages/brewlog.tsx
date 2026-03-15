import { useState } from "react";
import { NeoButton } from "@/components/neo-button";
import { NeoCard } from "@/components/neo-card";
import { NeoInput, NeoTextarea } from "@/components/neo-input";
import { NeoBadge } from "@/components/neo-badge";
import { NeoSelect } from "@/components/neo-select";
import { PageShell } from "@/components/page-shell";
import { cn } from "@/lib/utils";

const METHOD_OPTIONS = [
  { value: "Pour Over", label: "Pour Over" },
  { value: "French Press", label: "French Press" },
  { value: "Espresso", label: "Espresso" },
  { value: "AeroPress", label: "AeroPress" },
  { value: "Cold Brew", label: "Cold Brew" },
  { value: "Moka Pot", label: "Moka Pot" },
];

const METHOD_BADGE_COLORS: Record<
  string,
  "accent" | "secondary" | "muted" | "default"
> = {
  "Pour Over": "accent",
  "French Press": "secondary",
  Espresso: "muted",
  AeroPress: "accent",
  "Cold Brew": "secondary",
  "Moka Pot": "muted",
};

interface BrewEntry {
  id: number;
  name: string;
  origin: string;
  method: string;
  rating: number;
  notes: string;
}

const INITIAL_BREWS: BrewEntry[] = [
  {
    id: 1,
    name: "Ethiopia Yirgacheffe",
    origin: "Ethiopia",
    method: "Pour Over",
    rating: 5,
    notes: "Bright floral notes, blueberry finish. Absolutely stunning cup.",
  },
  {
    id: 2,
    name: "Colombia Huila",
    origin: "Colombia",
    method: "French Press",
    rating: 4,
    notes: "Caramel sweetness, smooth body. Great for lazy mornings.",
  },
];

export function BrewLog() {
  const [brews, setBrews] = useState<BrewEntry[]>(INITIAL_BREWS);
  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [method, setMethod] = useState("");
  const [rating, setRating] = useState(0);
  const [notes, setNotes] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !method || rating === 0) return;

    const entry: BrewEntry = {
      id: Date.now(),
      name: name.trim(),
      origin: origin.trim(),
      method,
      rating,
      notes: notes.trim(),
    };

    setBrews((prev) => [entry, ...prev]);
    setName("");
    setOrigin("");
    setMethod("");
    setRating(0);
    setNotes("");
  }

  return (
    <PageShell title="BREW.LOG" bgColor="bg-neo-secondary" bgPattern="bg-dots-neo">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Log form */}
        <NeoCard shadow="lg" className="bg-white">
          <h2 className="font-neo text-2xl font-bold uppercase tracking-wide mb-6">
            Log a Brew
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="font-neo text-sm font-bold uppercase tracking-wide">
                  Coffee Name
                </label>
                <NeoInput
                  placeholder="e.g. Ethiopia Yirgacheffe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-neo text-sm font-bold uppercase tracking-wide">
                  Origin
                </label>
                <NeoInput
                  placeholder="e.g. Ethiopia"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-neo text-sm font-bold uppercase tracking-wide">
                Brew Method
              </label>
              <NeoSelect
                options={METHOD_OPTIONS}
                placeholder="Select method..."
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-neo text-sm font-bold uppercase tracking-wide">
                Rating
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={cn(
                      "size-10 border-4 border-black font-neo font-bold text-sm",
                      "shadow-neo-sm transition-all",
                      "hover:-translate-y-1 hover:shadow-neo-md",
                      "active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
                      star <= rating ? "bg-neo-accent" : "bg-white",
                    )}
                    aria-label={`Rate ${star} out of 5`}
                  >
                    {star}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-neo text-sm font-bold uppercase tracking-wide">
                Tasting Notes
              </label>
              <NeoTextarea
                placeholder="Describe the flavors, aroma, body..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>

            <NeoButton
              type="submit"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Log Brew
            </NeoButton>
          </form>
        </NeoCard>

        {/* Brew list */}
        {brews.length > 0 && (
          <div className="space-y-4">
            <h2 className="font-neo text-2xl font-bold uppercase tracking-wide">
              Brew Journal ({brews.length})
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {brews.map((brew) => (
                <NeoCard key={brew.id} shadow="lg" hoverable className="bg-white">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="min-w-0">
                      <h3 className="font-neo text-lg font-bold uppercase tracking-wide leading-tight truncate">
                        {brew.name}
                      </h3>
                      {brew.origin && (
                        <p className="font-sans text-sm text-gray-600 mt-0.5">
                          {brew.origin}
                        </p>
                      )}
                    </div>
                    <NeoBadge
                      color={METHOD_BADGE_COLORS[brew.method] ?? "default"}
                      className="shrink-0 whitespace-nowrap"
                    >
                      {brew.method}
                    </NeoBadge>
                  </div>

                  {/* Rating squares */}
                  <div className="flex gap-1.5 mb-3">
                    {[1, 2, 3, 4, 5].map((sq) => (
                      <div
                        key={sq}
                        className={cn(
                          "size-5 border-3 border-black shadow-[2px_2px_0_0_#000]",
                          sq <= brew.rating ? "bg-neo-accent" : "bg-white",
                        )}
                        aria-hidden="true"
                      />
                    ))}
                    <span className="font-neo text-xs font-bold ml-1 self-center">
                      {brew.rating}/5
                    </span>
                  </div>

                  {brew.notes && (
                    <p className="font-sans text-sm text-gray-700 leading-relaxed">
                      {brew.notes}
                    </p>
                  )}
                </NeoCard>
              ))}
            </div>
          </div>
        )}

        {brews.length === 0 && (
          <NeoCard shadow="md" className="text-center py-12 bg-white">
            <p className="font-neo text-2xl font-bold uppercase tracking-wide text-gray-400">
              No brews logged yet
            </p>
            <p className="font-sans text-gray-400 mt-2">
              Fill in the form above to start your coffee journal.
            </p>
          </NeoCard>
        )}
      </div>
    </PageShell>
  );
}
