export type MathTopic = "Arithmetic" | "Algebra" | "Geometry" | "Calculus";

export interface SolveResult {
  answer: string;
  steps: string[];
}

// Safe arithmetic evaluator supporting +, -, *, /, ^, (), sqrt(), abs(), %
export function evaluateArithmetic(expr: string): number {
  const tokens = tokenize(expr);
  const result = parseExpression(tokens, { pos: 0 });
  return result;
}

interface State {
  pos: number;
}

function tokenize(expr: string): string[] {
  const tokens: string[] = [];
  let i = 0;
  const cleaned = expr.replace(/\s+/g, "");
  while (i < cleaned.length) {
    if (/[0-9.]/.test(cleaned[i])) {
      let num = "";
      while (i < cleaned.length && /[0-9.]/.test(cleaned[i])) {
        num += cleaned[i++];
      }
      tokens.push(num);
    } else if (/[a-zA-Z]/.test(cleaned[i])) {
      let fn = "";
      while (i < cleaned.length && /[a-zA-Z]/.test(cleaned[i])) {
        fn += cleaned[i++];
      }
      tokens.push(fn);
    } else {
      tokens.push(cleaned[i++]);
    }
  }
  return tokens;
}

function parseExpression(tokens: string[], state: State): number {
  return parseAddSub(tokens, state);
}

function parseAddSub(tokens: string[], state: State): number {
  let left = parseMulDiv(tokens, state);
  while (
    state.pos < tokens.length &&
    (tokens[state.pos] === "+" || tokens[state.pos] === "-")
  ) {
    const op = tokens[state.pos++];
    const right = parseMulDiv(tokens, state);
    left = op === "+" ? left + right : left - right;
  }
  return left;
}

function parseMulDiv(tokens: string[], state: State): number {
  let left = parsePow(tokens, state);
  while (
    state.pos < tokens.length &&
    (tokens[state.pos] === "*" ||
      tokens[state.pos] === "/" ||
      tokens[state.pos] === "%")
  ) {
    const op = tokens[state.pos++];
    const right = parsePow(tokens, state);
    if (op === "*") left = left * right;
    else if (op === "/") left = left / right;
    else left = left % right;
  }
  return left;
}

function parsePow(tokens: string[], state: State): number {
  let base = parseUnary(tokens, state);
  if (state.pos < tokens.length && tokens[state.pos] === "^") {
    state.pos++;
    const exp = parsePow(tokens, state); // right-associative
    base = base ** exp;
  }
  return base;
}

function parseUnary(tokens: string[], state: State): number {
  if (state.pos < tokens.length && tokens[state.pos] === "-") {
    state.pos++;
    return -parsePrimary(tokens, state);
  }
  if (state.pos < tokens.length && tokens[state.pos] === "+") {
    state.pos++;
  }
  return parsePrimary(tokens, state);
}

function parsePrimary(tokens: string[], state: State): number {
  if (state.pos >= tokens.length)
    throw new Error("Unexpected end of expression");

  const token = tokens[state.pos];

  // Functions: sqrt, abs
  if (token === "sqrt" || token === "abs") {
    state.pos++;
    if (tokens[state.pos] !== "(") throw new Error(`Expected ( after ${token}`);
    state.pos++;
    const arg = parseExpression(tokens, state);
    if (tokens[state.pos] !== ")") throw new Error("Expected )");
    state.pos++;
    if (token === "sqrt") return Math.sqrt(arg);
    return Math.abs(arg);
  }

  // Parentheses
  if (token === "(") {
    state.pos++;
    const val = parseExpression(tokens, state);
    if (tokens[state.pos] !== ")") throw new Error("Expected )");
    state.pos++;
    return val;
  }

  // Number
  const num = Number.parseFloat(token);
  if (!Number.isNaN(num)) {
    state.pos++;
    return num;
  }

  throw new Error(`Unexpected token: ${token}`);
}

function formatNum(n: number): string {
  if (Math.abs(n) < 1e-10) return "0";
  const rounded = Math.round(n * 1e10) / 1e10;
  return String(rounded);
}

export function solveArithmetic(expr: string): SolveResult {
  // Handle "X% of Y" pattern
  const percentOfMatch = expr.match(/^([\d.]+)%\s*of\s*([\d.]+)$/i);
  if (percentOfMatch) {
    const pct = Number.parseFloat(percentOfMatch[1]);
    const whole = Number.parseFloat(percentOfMatch[2]);
    const result = (pct / 100) * whole;
    return {
      answer: formatNum(result),
      steps: [
        `Identify: ${pct}% of ${whole}`,
        `Convert percentage to decimal: ${pct}% = ${pct} ÷ 100 = ${pct / 100}`,
        `Multiply: ${pct / 100} × ${whole} = ${formatNum(result)}`,
        `Result: ${formatNum(result)}`,
      ],
    };
  }

  try {
    const answer = evaluateArithmetic(expr);
    const steps = buildArithmeticSteps(expr, answer);
    return { answer: formatNum(answer), steps };
  } catch {
    return {
      answer: "Invalid expression",
      steps: ["Could not parse expression. Please check syntax."],
    };
  }
}

function buildArithmeticSteps(expr: string, answer: number): string[] {
  const steps: string[] = [];
  steps.push(`Original expression: ${expr}`);

  // Check for sqrt
  if (expr.includes("sqrt")) {
    const match = expr.match(/sqrt\(([^)]+)\)/);
    if (match) {
      const inner = Number.parseFloat(match[1]);
      steps.push(`Identify square root: √${inner}`);
      steps.push(`Calculate: √${inner} = ${formatNum(Math.sqrt(inner))}`);
    }
  }

  // Parentheses hint
  if (expr.includes("(") && !expr.includes("sqrt")) {
    steps.push(
      "Evaluate expressions inside parentheses first (order of operations)",
    );
  }

  // Operations present
  if (expr.includes("^"))
    steps.push("Apply exponentiation (higher precedence)");
  if (expr.includes("*") || expr.includes("/"))
    steps.push("Apply multiplication/division (left to right)");
  if (expr.includes("+") || expr.replace(/^-/, "").includes("-"))
    steps.push("Apply addition/subtraction (left to right)");

  steps.push(`Final answer: ${formatNum(answer)}`);
  return steps;
}

export function solveAlgebra(expr: string): SolveResult {
  // Try to solve linear equations like 2x+3=7, x/4=5
  const eqMatch = expr.match(/^([\d.]*)[xX]\s*([+-][\d.]+)?\s*=\s*([\d.]+)$/);
  if (eqMatch) {
    const a =
      eqMatch[1] === "" || eqMatch[1] === undefined
        ? 1
        : Number.parseFloat(eqMatch[1]);
    const b = eqMatch[2] ? Number.parseFloat(eqMatch[2]) : 0;
    const c = Number.parseFloat(eqMatch[3]);
    const x = (c - b) / a;
    return {
      answer: `x = ${formatNum(x)}`,
      steps: [
        `Given equation: ${expr}`,
        `Coefficient of x: ${a}`,
        `Constant on left side: ${b}`,
        `Move constant to right: ${a}x = ${c} - (${b}) = ${c - b}`,
        `Divide both sides by ${a}: x = ${c - b} / ${a}`,
        `Solution: x = ${formatNum(x)}`,
      ],
    };
  }

  // Quadratic ax^2 + bx + c = 0
  const quadMatch = expr.match(
    /^([\d.]+)[xX]\^2\s*([+-][\d.]+)[xX]\s*([+-][\d.]+)\s*=\s*0$/,
  );
  if (quadMatch) {
    const a = Number.parseFloat(quadMatch[1]);
    const b = Number.parseFloat(quadMatch[2]);
    const c = Number.parseFloat(quadMatch[3]);
    const disc = b * b - 4 * a * c;
    if (disc < 0) {
      return {
        answer: "No real solutions",
        steps: [
          `Quadratic equation: ${expr}`,
          `a = ${a}, b = ${b}, c = ${c}`,
          `Discriminant: b² - 4ac = ${b}² - 4(${a})(${c}) = ${disc}`,
          "Since discriminant < 0, there are no real solutions.",
        ],
      };
    }
    const x1 = (-b + Math.sqrt(disc)) / (2 * a);
    const x2 = (-b - Math.sqrt(disc)) / (2 * a);
    return {
      answer: `x = ${formatNum(x1)}, x = ${formatNum(x2)}`,
      steps: [
        `Quadratic equation: ${expr}`,
        `Identify coefficients: a = ${a}, b = ${b}, c = ${c}`,
        "Apply quadratic formula: x = (-b ± √(b²-4ac)) / 2a",
        `Discriminant: b² - 4ac = ${b * b} - ${4 * a * c} = ${disc}`,
        `x₁ = (${-b} + √${disc}) / ${2 * a} = ${formatNum(x1)}`,
        `x₂ = (${-b} - √${disc}) / ${2 * a} = ${formatNum(x2)}`,
        `Solutions: x = ${formatNum(x1)} or x = ${formatNum(x2)}`,
      ],
    };
  }

  return {
    answer: "Try format: 2x+3=7 or 3x^2+5x-2=0",
    steps: [
      "For linear equations, use format: ax+b=c (e.g., 2x+3=7)",
      "For quadratic equations, use format: ax^2+bx+c=0 (e.g., 2x^2-3x-2=0)",
      "Make sure to use 'x' as the variable",
    ],
  };
}

export function solveGeometry(expr: string): SolveResult {
  const lower = expr.toLowerCase();

  // Circle area: area circle r=5
  const circleArea = lower.match(/area.*circle.*r\s*=\s*([\d.]+)/);
  if (circleArea) {
    const r = Number.parseFloat(circleArea[1]);
    const area = Math.PI * r * r;
    return {
      answer: `Area = ${formatNum(area)} ≈ ${area.toFixed(4)}`,
      steps: [
        "Formula: Area = π × r²",
        `Substitute r = ${r}`,
        `Area = π × ${r}² = π × ${r * r}`,
        `Area = ${area.toFixed(6)}`,
        `Area ≈ ${area.toFixed(4)} square units`,
      ],
    };
  }

  // Rectangle area: area rectangle l=4 w=6
  const rectArea = lower.match(
    /area.*rect.*l\s*=\s*([\d.]+).*w\s*=\s*([\d.]+)/,
  );
  if (rectArea) {
    const l = Number.parseFloat(rectArea[1]);
    const w = Number.parseFloat(rectArea[2]);
    const area = l * w;
    return {
      answer: `Area = ${area}`,
      steps: [
        "Formula: Area = length × width",
        `Substitute: l = ${l}, w = ${w}`,
        `Area = ${l} × ${w} = ${area} square units`,
      ],
    };
  }

  // Pythagorean theorem: a=3 b=4
  const pyth = lower.match(
    /(?:pythagoras?|hypotenuse|a\s*=\s*([\d.]+).*b\s*=\s*([\d.]+))/,
  );
  const pythDirect = lower.match(/a\s*=\s*([\d.]+).*b\s*=\s*([\d.]+)/);
  if (pythDirect) {
    const a = Number.parseFloat(pythDirect[1]);
    const b = Number.parseFloat(pythDirect[2]);
    const c = Math.sqrt(a * a + b * b);
    return {
      answer: `c = ${formatNum(c)}`,
      steps: [
        "Pythagorean theorem: c² = a² + b²",
        `Given: a = ${a}, b = ${b}`,
        `c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b}`,
        `c = √${a * a + b * b} = ${formatNum(c)}`,
      ],
    };
  }

  void pyth;
  return {
    answer: "Try: area circle r=5, area rect l=4 w=6, a=3 b=4",
    steps: [
      "Supported formats:",
      "• Circle area: area circle r=5",
      "• Rectangle area: area rect l=4 w=6",
      "• Pythagorean theorem: a=3 b=4 (finds hypotenuse)",
    ],
  };
}

export function solveCalculus(expr: string): SolveResult {
  const lower = expr.toLowerCase().replace(/\s+/g, "");

  // Derivative of polynomial: d/dx x^n or derivative x^3
  const derivPoly = lower.match(/(?:d\/dx|derivative)\s*x\^([\d.]+)/);
  if (derivPoly) {
    const n = Number.parseFloat(derivPoly[1]);
    const coeff = n;
    const newPow = n - 1;
    return {
      answer: `d/dx(x^${n}) = ${coeff}x^${newPow}`,
      steps: [
        `Function: f(x) = x^${n}`,
        "Apply power rule: d/dx(xⁿ) = n · xⁿ⁻¹",
        `n = ${n}`,
        `d/dx(x^${n}) = ${n} · x^(${n}-1)`,
        `= ${coeff}x^${newPow}`,
      ],
    };
  }

  // Derivative of ax^n: d/dx 3x^2
  const derivCoeff = lower.match(/(?:d\/dx|derivative)([\d.]+)x\^([\d.]+)/);
  if (derivCoeff) {
    const a = Number.parseFloat(derivCoeff[1]);
    const n = Number.parseFloat(derivCoeff[2]);
    const coeff = a * n;
    const newPow = n - 1;
    return {
      answer: `d/dx(${a}x^${n}) = ${coeff}x^${newPow}`,
      steps: [
        `Function: f(x) = ${a}x^${n}`,
        "Apply power rule: d/dx(axⁿ) = a·n · xⁿ⁻¹",
        `a = ${a}, n = ${n}`,
        `d/dx = ${a} × ${n} · x^(${n}-1)`,
        `= ${coeff}x^${newPow}`,
      ],
    };
  }

  // Integral of x^n: integral x^n
  const integralPoly = lower.match(/(?:integral|∫)\s*x\^([\d.]+)/);
  if (integralPoly) {
    const n = Number.parseFloat(integralPoly[1]);
    const newPow = n + 1;
    const coeff = `1/${newPow}`;
    return {
      answer: `∫x^${n}dx = (1/${newPow})x^${newPow} + C`,
      steps: [
        `Function: f(x) = x^${n}`,
        "Apply power rule for integrals: ∫xⁿdx = xⁿ⁺¹/(n+1) + C",
        `n = ${n}`,
        `∫x^${n}dx = x^(${n}+1) / (${n}+1) + C`,
        `= x^${newPow} / ${newPow} + C`,
        `= ${coeff}x^${newPow} + C`,
      ],
    };
  }

  return {
    answer: "Try: d/dx x^3, d/dx 4x^2, integral x^2",
    steps: [
      "Supported calculus operations:",
      "• Derivatives: d/dx x^n or d/dx 3x^2",
      "• Integrals: integral x^n",
      "Use power rule for polynomial functions",
    ],
  };
}

export function solveProblem(
  topic: MathTopic,
  expression: string,
): SolveResult {
  const trimmed = expression.trim();
  if (!trimmed) {
    return { answer: "", steps: [] };
  }

  switch (topic) {
    case "Arithmetic":
      return solveArithmetic(trimmed);
    case "Algebra":
      return solveAlgebra(trimmed);
    case "Geometry":
      return solveGeometry(trimmed);
    case "Calculus":
      return solveCalculus(trimmed);
    default:
      return { answer: "Unknown topic", steps: [] };
  }
}
