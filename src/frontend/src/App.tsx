import { Toaster } from "@/components/ui/sonner";
import { motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { Footer } from "./components/Footer";
import { HistorySection } from "./components/HistorySection";
import { Navbar } from "./components/Navbar";
import { SolutionCard } from "./components/SolutionCard";
import { SolverCard } from "./components/SolverCard";
import { TopicsSection } from "./components/TopicsSection";
import { useHistory } from "./hooks/useHistory";
import { solveProblem } from "./lib/mathSolver";
import type { MathTopic, SolveResult } from "./lib/mathSolver";

export default function App() {
  const solverRef = useRef<HTMLElement>(null);
  const topicsRef = useRef<HTMLElement>(null);
  const historyRef = useRef<HTMLElement>(null);

  const [topic, setTopic] = useState<MathTopic>("Arithmetic");
  const [isSolving, setIsSolving] = useState(false);
  const [result, setResult] = useState<SolveResult | null>(null);
  const [lastProblem, setLastProblem] = useState("");

  const { history, addEntry, deleteEntry, clearAll } = useHistory();

  const scrollTo = useCallback((ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleSolve = useCallback(
    (expression: string) => {
      setIsSolving(true);
      setLastProblem(expression);

      // Small timeout for UX feedback
      setTimeout(() => {
        const solved = solveProblem(topic, expression);
        setResult(solved);
        setIsSolving(false);

        if (solved.answer && solved.answer !== "Invalid expression") {
          addEntry(expression, topic, solved.answer, solved.steps);
          toast.success("Problem solved!", {
            description: `Answer: ${solved.answer}`,
          });
        } else if (solved.answer === "Invalid expression") {
          toast.error("Invalid expression", {
            description: "Check your syntax and try again.",
          });
        }
      }, 300);
    },
    [topic, addEntry],
  );

  const handleTopicSelect = useCallback(
    (newTopic: MathTopic) => {
      setTopic(newTopic);
      scrollTo(solverRef);
    },
    [scrollTo],
  );

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />

      <Navbar
        onStartSolving={() => scrollTo(solverRef)}
        onTopicsClick={() => scrollTo(topicsRef)}
        onHistoryClick={() => scrollTo(historyRef)}
      />

      {/* Hero Section */}
      <main>
        <section ref={solverRef} className="py-16 md:py-24">
          <div className="max-w-[1200px] mx-auto px-6">
            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-14"
            >
              <h1 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold text-foreground leading-tight tracking-tight mb-4">
                Solve Any Math Problem,{" "}
                <span className="text-primary">Step by Step</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Interactive solver for Arithmetic, Algebra, Geometry, and
                Calculus with detailed explanations for every step.
              </p>
            </motion.div>

            {/* Solver + Solution 2-col layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <SolverCard
                  topic={topic}
                  onTopicChange={setTopic}
                  onSolve={handleSolve}
                  isSolving={isSolving}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="lg:min-h-[460px]"
              >
                <SolutionCard result={result} problem={lastProblem} />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Topics */}
        <section ref={topicsRef as React.RefObject<HTMLElement>}>
          <TopicsSection onTopicSelect={handleTopicSelect} />
        </section>

        {/* History */}
        <section ref={historyRef as React.RefObject<HTMLElement>}>
          <HistorySection
            history={history}
            onDelete={deleteEntry}
            onClearAll={clearAll}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}
