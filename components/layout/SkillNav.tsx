"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const TABS = [
  { href: "/inquiry",  label: "Inquiry"  },
  { href: "/dialogue", label: "Dialogue" },
  { href: "/writing",  label: "Writing"  },
];

export function SkillNav() {
  const path = usePathname();
  return (
    <nav className="flex items-center gap-1 border-b px-4">
      {TABS.map((t) => (
        <Link key={t.href} href={t.href}
          className={`px-3 py-2 text-sm border-b-2 -mb-px ${
            path === t.href ? "border-foreground" : "border-transparent text-muted-foreground"
          }`}>
          {t.label}
        </Link>
      ))}
      <div className="ml-auto flex items-center gap-1">
        <Link href="/" className="px-3 py-2 text-sm text-muted-foreground">Home</Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}
