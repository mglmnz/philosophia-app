"use client";
import { Moon, Sun, Monitor, Clock, Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "./ThemeProvider";
import type { ThemeMode } from "@/lib/theme";

const OPTIONS: { mode: ThemeMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { mode: "auto",   label: "Auto (time)",  icon: Clock },
  { mode: "system", label: "System",       icon: Monitor },
  { mode: "light",  label: "Light",        icon: Sun },
  { mode: "dark",   label: "Dark",         icon: Moon },
];

export function ThemeToggle() {
  const { mode, resolved, setMode } = useTheme();
  const Icon = resolved === "dark" ? Moon : Sun;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="inline-flex items-center justify-center h-9 w-9 rounded-md hover:bg-accent text-foreground"
        aria-label="Toggle theme"
      >
        <Icon className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="text-xs text-muted-foreground">Theme</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {OPTIONS.map(({ mode: m, label, icon: I }) => (
            <DropdownMenuItem key={m} onClick={() => setMode(m)} className="flex items-center gap-2">
              <I className="h-4 w-4" />
              <span className="flex-1">{label}</span>
              {mode === m && <Check className="h-3.5 w-3.5 text-muted-foreground" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
