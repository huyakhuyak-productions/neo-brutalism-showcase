import { ProjectCard } from "@/components/project-card";

const projects = [
  {
    to: "/taskpuncher",
    title: "TASKPUNCHER",
    description: "Brutalist todo app — punch through your tasks with style",
    bgColor: "bg-neo-accent",
  },
  {
    to: "/brewlog",
    title: "BREW.LOG",
    description: "Coffee rating journal — log, rate, and remember every cup",
    bgColor: "bg-neo-secondary",
  },
  {
    to: "/hexcaster",
    title: "HEXCASTER",
    description: "Dice roller — cast your fate with d4 through d20",
    bgColor: "bg-neo-muted",
  },
  {
    to: "/launchpad",
    title: "LAUNCHPAD",
    description: "Component gallery — every theme token on display",
    bgColor: "bg-neo-background",
  },
  {
    to: "/deadlines",
    title: "DEADLINES",
    description: "Countdown dashboard — live timers that tick down to zero",
    bgColor: "bg-white",
  },
];

export function Welcome() {
  return (
    <div className="min-h-screen bg-neo-background bg-grid-neo">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-stroke font-neo text-6xl font-bold uppercase tracking-wide text-center mb-4 md:text-8xl">
          SELECT A PROJECT
        </h1>
        <p className="font-sans text-center text-lg mb-12 max-w-2xl mx-auto">
          Five interactive mini-apps showcasing every NeoBrutalism theme token —
          colors, shadows, patterns, animations, and text effects.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.to} {...p} />
          ))}
        </div>
      </div>
    </div>
  );
}
