import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { ArrowRight } from "lucide-react";

const WORKFLOWS = [
  {
    name: "Deep Inquiry",
    rule: "No conclusion without engaging opposing views.",
    body: "Investigate a question rigorously. Survey the landscape, map the argument space, steelman each position before forming a view.",
  },
  {
    name: "Socratic Dialogue",
    rule: "No agreement without steelman first.",
    body: "Stress-test your position. Claude defends the strongest version of the opposing view; you sharpen — or revise — yours.",
  },
  {
    name: "Philosophical Writing",
    rule: "No claim without argument, no argument without engagement.",
    body: "Draft an essay with structured argumentation, cited sources, and objections taken seriously rather than waved away.",
  },
];

export default function Landing() {
  return (
    <main className="relative min-h-dvh flex flex-col bg-background text-foreground">
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>

      {/* subtle radial vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_50%_30%,oklch(from_var(--foreground)_l_c_h/0.04),transparent_60%)]"
      />

      <section className="relative flex-1 flex flex-col items-center justify-center px-6 py-20">
        <div className="max-w-3xl w-full mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-6">
            Σοφία · Φιλοσοφία
          </p>
          <h1 className="font-serif text-6xl sm:text-7xl tracking-tight mb-6">
            Philosophia
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto">
            Rigorous philosophical inquiry with Claude. Three disciplines,
            one knowledge base you keep.
          </p>
          <Link href="/inquiry">
            <Button size="lg" className="h-12 px-8 text-base">
              Begin inquiry
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-px bg-border/60 max-w-5xl w-full mx-auto rounded-xl overflow-hidden border border-border/60">
          {WORKFLOWS.map((w) => (
            <article key={w.name} className="bg-background p-8 flex flex-col gap-3">
              <h2 className="font-serif text-xl tracking-tight">{w.name}</h2>
              <p className="text-xs uppercase tracking-wider text-muted-foreground/80 italic">
                {w.rule}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {w.body}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-16 text-xs text-muted-foreground max-w-md text-center leading-relaxed">
          Free. Anonymous. Nothing stored on the server. Your knowledge base
          lives in your browser; export it as a ZIP whenever you leave.
        </p>
      </section>

      <footer className="relative text-center text-xs text-muted-foreground/70 p-6">
        <a className="underline-offset-4 hover:underline" href="https://github.com/mglmnz/philosophia">
          Source
        </a>
        <span className="mx-2">·</span>
        <span>MIT</span>
      </footer>
    </main>
  );
}
