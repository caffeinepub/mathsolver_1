import { useCallback, useState } from "react";
import type { MathTopic } from "../lib/mathSolver";

export interface HistoryEntry {
  id: string;
  problem: string;
  topic: MathTopic;
  answer: string;
  steps: string[];
  timestamp: number;
}

const STORAGE_KEY = "mathsolver_history";

function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as HistoryEntry[]) : [];
  } catch {
    return [];
  }
}

function saveHistory(entries: HistoryEntry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // ignore
  }
}

export function useHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(loadHistory);

  const addEntry = useCallback(
    (problem: string, topic: MathTopic, answer: string, steps: string[]) => {
      const entry: HistoryEntry = {
        id: Date.now().toString(),
        problem,
        topic,
        answer,
        steps,
        timestamp: Date.now(),
      };
      setHistory((prev) => {
        const updated = [entry, ...prev].slice(0, 50);
        saveHistory(updated);
        return updated;
      });
      return entry.id;
    },
    [],
  );

  const deleteEntry = useCallback((id: string) => {
    setHistory((prev) => {
      const updated = prev.filter((e) => e.id !== id);
      saveHistory(updated);
      return updated;
    });
  }, []);

  const clearAll = useCallback(() => {
    setHistory([]);
    saveHistory([]);
  }, []);

  return { history, addEntry, deleteEntry, clearAll };
}
