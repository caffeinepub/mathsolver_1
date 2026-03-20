import { Button } from "@/components/ui/button";
import { Calculator } from "lucide-react";

interface NavbarProps {
  onStartSolving: () => void;
  onTopicsClick: () => void;
  onHistoryClick: () => void;
}

export function Navbar({
  onStartSolving,
  onTopicsClick,
  onHistoryClick,
}: NavbarProps) {
  return (
    <header
      className="sticky top-0 z-50 bg-card/95 backdrop-blur border-b border-border shadow-xs"
      data-ocid="navbar.panel"
    >
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Calculator className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground tracking-tight">
              MathSolver
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            <button
              type="button"
              onClick={onTopicsClick}
              className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent"
              data-ocid="navbar.topics.link"
            >
              Topics
            </button>
            <button
              type="button"
              onClick={onHistoryClick}
              className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent"
              data-ocid="navbar.history.link"
            >
              History
            </button>
            <a
              href="#about"
              className="px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent"
              data-ocid="navbar.about.link"
            >
              About
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Button
            onClick={onStartSolving}
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
            data-ocid="navbar.start_solving.button"
          >
            Start Solving
          </Button>
        </div>
      </div>
    </header>
  );
}
