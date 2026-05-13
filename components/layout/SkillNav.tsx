"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/inquiry",  label: "Inquiry"  },
  { href: "/dialogue", label: "Dialogue" },
  { href: "/writing",  label: "Writing"  },
];

export function SkillNav() {
  const path = usePathname();
  return (
    <nav className="flex gap-1 border-b px-4">
      {TABS.map((t) => (
        <Link key={t.href} href={t.href}
          className={`px-3 py-2 text-sm border-b-2 -mb-px ${
            path === t.href ? "border-foreground" : "border-transparent text-muted-foreground"
          }`}>
          {t.label}
        </Link>
      ))}
      <Link href="/" className="ml-auto px-3 py-2 text-sm text-muted-foreground">Home</Link>
    </nav>
  );
}
