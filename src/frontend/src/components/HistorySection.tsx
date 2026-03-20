import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Clock, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { HistoryEntry } from "../hooks/useHistory";

interface HistorySectionProps {
  history: HistoryEntry[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

const TOPIC_COLORS: Record<string, string> = {
  Arithmetic: "bg-emerald-100 text-emerald-700",
  Algebra: "bg-blue-100 text-blue-700",
  Geometry: "bg-orange-100 text-orange-700",
  Calculus: "bg-purple-100 text-purple-700",
};

function formatTime(ts: number): string {
  const d = new Date(ts);
  const time = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const date = d.toLocaleDateString([], { month: "short", day: "numeric" });
  return `${time} ${date}`;
}

function HistoryItem({
  entry,
  onDelete,
  index,
}: { entry: HistoryEntry; onDelete: () => void; index: number }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 12 }}
      transition={{ delay: index * 0.04 }}
      className="bg-card rounded-xl border border-border overflow-hidden"
      data-ocid={`history.item.${index + 1}`}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className={`text-xs font-semibold px-2 py-0.5 rounded-full ${TOPIC_COLORS[entry.topic] ?? "bg-gray-100 text-gray-700"}`}
              >
                {entry.topic}
              </span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {formatTime(entry.timestamp)}
              </span>
            </div>
            <p className="font-mono text-sm font-medium text-foreground truncate">
              {entry.problem}
            </p>
            <p className="text-sm font-semibold text-primary mt-0.5">
              = {entry.answer}
            </p>
          </div>
          <div className="flex gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-all"
              aria-label="Show steps"
            >
              {expanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={onDelete}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
              aria-label="Delete"
              data-ocid={`history.delete_button.${index + 1}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-border overflow-hidden"
          >
            <div className="p-4 bg-muted/30">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Steps
              </p>
              <ol className="space-y-1.5">
                {entry.steps.map((step, i) => (
                  <li
                    key={`${entry.id}-${i}`}
                    className="text-xs text-muted-foreground flex gap-2"
                  >
                    <span className="font-bold text-foreground shrink-0">
                      {i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function HistorySection({
  history,
  onDelete,
  onClearAll,
}: HistorySectionProps) {
  return (
    <section className="py-20 bg-muted/30" id="history">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground">
              Problem History
            </h2>
            <p className="text-muted-foreground mt-1">
              Your recently solved problems
            </p>
          </div>
          {history.length > 0 && (
            <Button
              variant="outline"
              onClick={onClearAll}
              className="text-destructive border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
              data-ocid="history.clear_all.delete_button"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All
            </Button>
          )}
        </div>

        {history.length === 0 ? (
          <div
            className="bg-card rounded-2xl border border-border p-12 text-center"
            data-ocid="history.empty_state"
          >
            <Clock className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
            <p className="font-semibold text-muted-foreground">
              No problems solved yet
            </p>
            <p className="text-sm text-muted-foreground/70 mt-1">
              Your solved problems will appear here
            </p>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-3"
            data-ocid="history.list"
          >
            <AnimatePresence>
              {history.map((entry, i) => (
                <HistoryItem
                  key={entry.id}
                  entry={entry}
                  onDelete={() => onDelete(entry.id)}
                  index={i}
                />
              ))}
            </AnimatePresence>
          </div>
        )}

        {history.length > 0 && (
          <div className="mt-4 flex items-center gap-2">
            <Badge variant="secondary">
              {history.length} problem{history.length !== 1 ? "s" : ""} solved
            </Badge>
          </div>
        )}
      </div>
    </section>
  );
}
