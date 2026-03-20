import { BookOpen, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { SolveResult } from "../lib/mathSolver";

interface SolutionCardProps {
  result: SolveResult | null;
  problem: string;
}

export function SolutionCard({ result, problem }: SolutionCardProps) {
  return (
    <div className="bg-card rounded-2xl shadow-card-lg border border-border h-full flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" />
          <h3 className="font-bold text-foreground text-lg">
            Step-by-Step Solution
          </h3>
        </div>
      </div>

      <div className="p-6 flex-1">
        <AnimatePresence mode="wait">
          {!result || result.steps.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex flex-col items-center justify-center text-center py-8"
              data-ocid="solution.empty_state"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/8 flex items-center justify-center mb-4">
                <BookOpen className="w-7 h-7 text-primary/50" />
              </div>
              <p className="text-muted-foreground font-medium">
                Enter an expression and tap
              </p>
              <p className="text-primary font-semibold mt-1">
                Solve &amp; Show Steps
              </p>
              <p className="text-muted-foreground text-sm mt-3">
                The solution will appear here with detailed step-by-step
                explanations.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={problem}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              data-ocid="solution.panel"
            >
              {/* Answer */}
              <div className="bg-primary/8 rounded-xl p-4 mb-5 border border-primary/15">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                      Answer
                    </p>
                    <p className="text-foreground font-bold text-lg">
                      {result.answer}
                    </p>
                  </div>
                </div>
              </div>

              {/* Steps - use step content as key since steps are unique per solve */}
              <div className="space-y-3">
                {result.steps.map((step, idx) => (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.07, duration: 0.25 }}
                    className="flex gap-3 items-start"
                    data-ocid={`solution.item.${idx + 1}`}
                  >
                    <span className="w-6 h-6 rounded-full bg-primary/15 text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-sm text-muted-foreground leading-relaxed pt-0.5">
                      {step}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
