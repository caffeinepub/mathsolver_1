import { Button } from "@/components/ui/button";
import { Delete, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { MathTopic } from "../lib/mathSolver";

interface SolverCardProps {
  topic: MathTopic;
  onTopicChange: (topic: MathTopic) => void;
  onSolve: (expression: string) => void;
  isSolving: boolean;
}

const TOPICS: MathTopic[] = ["Arithmetic", "Algebra", "Geometry", "Calculus"];

const TOPIC_PLACEHOLDERS: Record<MathTopic, string> = {
  Arithmetic: "e.g. 2+3*4, sqrt(16), 15% of 200",
  Algebra: "e.g. 2x+3=7 or 3x^2-5x+2=0",
  Geometry: "e.g. area circle r=5 or a=3 b=4",
  Calculus: "e.g. d/dx x^3 or integral x^2",
};

// All keys are unique so we can use key value directly
const KEYPAD_KEYS = [
  "7",
  "8",
  "9",
  "/",
  "C",
  "4",
  "5",
  "6",
  "*",
  "^",
  "1",
  "2",
  "3",
  "-",
  "(",
  "0",
  ".",
  "=",
  "+",
  ")",
];

export function SolverCard({
  topic,
  onTopicChange,
  onSolve,
  isSolving,
}: SolverCardProps) {
  const [expression, setExpression] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = "solver-expression-input";

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally reset expression when topic changes
  useEffect(() => {
    setExpression("");
  }, [topic]);

  const handleKeypad = (key: string) => {
    if (key === "C") {
      setExpression("");
      return;
    }
    if (key === "=") {
      if (expression.trim()) onSolve(expression);
      return;
    }
    setExpression((prev) => prev + key);
    inputRef.current?.focus();
  };

  const handleBackspace = () => {
    setExpression((prev) => prev.slice(0, -1));
  };

  const handleSubmit = () => {
    if (expression.trim()) onSolve(expression);
  };

  return (
    <div
      className="rounded-2xl overflow-hidden shadow-card-lg"
      style={{ background: "oklch(var(--solver-bg))" }}
    >
      {/* Topic tabs */}
      <div
        className="flex border-b"
        style={{ borderColor: "rgba(255,255,255,0.08)" }}
      >
        {TOPICS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => onTopicChange(t)}
            className={`flex-1 py-3 text-xs font-semibold transition-all ${
              topic === t
                ? "text-white border-b-2 border-primary"
                : "text-slate-400 hover:text-slate-200"
            }`}
            data-ocid={`solver.${t.toLowerCase()}.tab`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="p-5">
        {/* Expression input */}
        <div className="mb-4">
          <label
            htmlFor={inputId}
            className="block text-xs font-medium text-slate-400 mb-2"
          >
            Expression
          </label>
          <div className="flex gap-2">
            <input
              id={inputId}
              ref={inputRef}
              type="text"
              value={expression}
              onChange={(e) => setExpression(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmit();
              }}
              placeholder={TOPIC_PLACEHOLDERS[topic]}
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/40 transition-all"
              data-ocid="solver.expression.input"
            />
            <button
              type="button"
              onClick={handleBackspace}
              className="px-3 py-3 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Backspace"
            >
              <Delete className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Keypad - all keys are unique strings */}
        <div className="grid grid-cols-5 gap-2 mb-4">
          {KEYPAD_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handleKeypad(key)}
              className={`h-10 rounded-lg text-sm font-semibold transition-all active:scale-95 ${
                key === "C"
                  ? "text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20"
                  : key === "="
                    ? "text-primary bg-primary/10 hover:bg-primary/20 border border-primary/20"
                    : /[0-9.]/.test(key)
                      ? "text-white border border-white/10 hover:border-white/25"
                      : "text-cyan-300 border border-white/10 hover:border-white/25"
              }`}
              style={
                !/[0-9.]/.test(key) && key !== "C" && key !== "="
                  ? { background: "oklch(var(--solver-tile))" }
                  : { background: "rgba(255,255,255,0.04)" }
              }
              data-ocid="solver.keypad.button"
            >
              {key}
            </button>
          ))}
        </div>

        {/* Solve button */}
        <Button
          onClick={handleSubmit}
          disabled={!expression.trim() || isSolving}
          className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm transition-all"
          data-ocid="solver.solve.primary_button"
        >
          {isSolving ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Solving...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Play className="w-4 h-4" />
              Solve &amp; Show Steps
            </span>
          )}
        </Button>
      </div>
    </div>
  );
}
