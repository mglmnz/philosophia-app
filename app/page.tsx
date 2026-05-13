import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export default function Landing() {
  return (
    <main className="min-h-dvh flex flex-col">
      <div className="absolute top-3 right-3"><ThemeToggle /></div>
      <section className="flex-1 flex flex-col items-center justify-center px-6 text-center max-w-2xl mx-auto">
        <h1 className="text-5xl font-serif tracking-tight mb-4">Philosophia</h1>
        <p className="text-lg text-muted-foreground mb-10">
          Rigorous philosophical inquiry. No shallow agreement, no source-free claims,
          no skipped objections. Choose a workflow, ask a question, leave with a
          knowledge base you keep.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-xl">
          <Link href="/inquiry"><Button className="w-full" size="lg">Deep Inquiry</Button></Link>
          <Link href="/dialogue"><Button className="w-full" size="lg" variant="secondary">Socratic Dialogue</Button></Link>
          <Link href="/writing"><Button className="w-full" size="lg" variant="outline">Writing</Button></Link>
        </div>
        <p className="text-xs text-muted-foreground mt-10 max-w-md">
          Free, anonymous. Sessions are not stored on the server; your knowledge base
          lives in your browser and downloads as a ZIP. Inference paid by the operator
          under a daily budget — abusive use is rate-limited.
        </p>
      </section>
      <footer className="text-center text-xs text-muted-foreground p-4 border-t">
        <a className="underline" href="https://github.com/mglmnz/philosophia">Source</a> · MIT
      </footer>
    </main>
  );
}
