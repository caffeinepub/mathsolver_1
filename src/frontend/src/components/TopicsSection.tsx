import { motion } from "motion/react";
import type { MathTopic } from "../lib/mathSolver";

interface Topic {
  id: string;
  name: string;
  icon: string;
  description: string;
  solverTopic?: MathTopic;
}

const TOPICS: Topic[] = [
  {
    id: "arithmetic",
    name: "Arithmetic",
    icon: "➕",
    description:
      "Master addition, subtraction, multiplication, division, and percentages.",
    solverTopic: "Arithmetic",
  },
  {
    id: "algebra",
    name: "Algebra",
    icon: "🔣",
    description: "Solve linear and quadratic equations, simplify expressions.",
    solverTopic: "Algebra",
  },
  {
    id: "geometry",
    name: "Geometry",
    icon: "📐",
    description: "Calculate areas, perimeters, and explore shape properties.",
    solverTopic: "Geometry",
  },
  {
    id: "calculus",
    name: "Calculus",
    icon: "📈",
    description: "Compute derivatives and integrals using power rules.",
    solverTopic: "Calculus",
  },
  {
    id: "statistics",
    name: "Statistics",
    icon: "📊",
    description: "Analyze data distributions, mean, median, and variance.",
    solverTopic: undefined,
  },
  {
    id: "trigonometry",
    name: "Trigonometry",
    icon: "🔺",
    description: "Work with angles, sine, cosine, and tangent functions.",
    solverTopic: undefined,
  },
  {
    id: "number-theory",
    name: "Number Theory",
    icon: "🔢",
    description: "Explore prime numbers, GCD, LCM, and divisibility.",
    solverTopic: undefined,
  },
  {
    id: "linear-algebra",
    name: "Linear Algebra",
    icon: "🧮",
    description: "Work with matrices, vectors, and linear transformations.",
    solverTopic: undefined,
  },
];

interface TopicsSectionProps {
  onTopicSelect: (topic: MathTopic) => void;
}

export function TopicsSection({ onTopicSelect }: TopicsSectionProps) {
  return (
    <section className="py-20" id="topics">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Explore Math Topics
          </h2>
          <p className="text-muted-foreground">
            Click any topic to start solving problems in that area
          </p>
        </motion.div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          data-ocid="topics.list"
        >
          {TOPICS.map((topic, i) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              data-ocid={`topics.item.${i + 1}`}
            >
              <button
                type="button"
                onClick={() =>
                  topic.solverTopic && onTopicSelect(topic.solverTopic)
                }
                className={`w-full text-left bg-card rounded-xl p-5 border border-border shadow-card hover:shadow-card-lg transition-all hover:-translate-y-0.5 group ${
                  topic.solverTopic
                    ? "cursor-pointer hover:border-primary/30"
                    : "cursor-default opacity-80"
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center mb-3 text-lg group-hover:bg-primary/15 transition-colors">
                  {topic.icon}
                </div>
                <h3 className="font-bold text-foreground mb-1 text-sm">
                  {topic.name}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {topic.description}
                </p>
                {topic.solverTopic && (
                  <p className="text-xs text-primary font-medium mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    Try it →
                  </p>
                )}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
