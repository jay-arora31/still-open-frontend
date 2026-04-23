import { Home, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  icon: React.ElementType;
  label: string;
  onClick?: () => void;
  active?: boolean;
}

function NavButton({ icon: Icon, label, onClick, active }: NavItem) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active
          ? "bg-primary/10 text-primary font-semibold"
          : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
      )}
    >
      <Icon
        className={cn(
          "h-4 w-4 flex-shrink-0 transition-colors",
          active ? "text-primary" : "text-muted-foreground/70 group-hover:text-foreground",
        )}
      />
      <span>{label}</span>
    </button>
  );
}

interface Props {
  onHome: () => void;
}

export function Sidebar({ onHome }: Props) {
  return (
    <aside className="hidden md:flex flex-col w-52 flex-shrink-0 border-r border-border/50 bg-card/60 px-3 py-8 sticky top-0 h-screen">
      {/* Wordmark */}
      <div className="px-3 mb-8">
        <span className="font-display text-lg font-bold text-foreground tracking-tight">
          Is it open?
        </span>
      </div>

      {/* Top nav */}
      <nav className="flex flex-col gap-1">
        <NavButton
          icon={Home}
          label="Home"
          active
          onClick={onHome}
        />
      </nav>

      {/* Bottom nav — settings + profile pinned to footer, display only */}
      <div className="mt-auto flex flex-col gap-1">
        <div className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground cursor-default select-none">
          <Settings className="h-4 w-4 flex-shrink-0 text-muted-foreground/70" />
          <span>Settings</span>
        </div>

        <div className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground cursor-default select-none">
          <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold bg-muted text-muted-foreground ring-2 ring-border">
            J
          </span>
          <span>Profile</span>
        </div>
      </div>
    </aside>
  );
}
