export type Expression = {
  text: string;
  value: number;
};
export type Problem = {
  left: Expression;
  right: Expression;
  correct: 'left' | 'right';
};
function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
export function generateProblem(level: number): Problem {
  let left: Expression;
  let right: Expression;
  const difficulty = Math.min(Math.floor(level / 5), 4); // 0 to 4 difficulty tiers
  const generateExpression = (tier: number): Expression => {
    switch (tier) {
      case 0: { // Basic Addition/Subtraction
        const a = getRandomInt(1, 10 + level);
        const b = getRandomInt(1, 10 + level);
        const op = Math.random() > 0.5 ? '+' : '-';
        const val = op === '+' ? a + b : a - b;
        return { text: `${a} ${op} ${b}`, value: val };
      }
      case 1: { // Multiplication
        const a = getRandomInt(2, 5 + Math.floor(level / 2));
        const b = getRandomInt(2, 10 + Math.floor(level / 2));
        return { text: `${a} × ${b}`, value: a * b };
      }
      case 2: { // Mixed Arithmetic
        const a = getRandomInt(10, 50);
        const b = getRandomInt(2, 10);
        const c = getRandomInt(1, 20);
        const op = Math.random() > 0.5 ? '+' : '-';
        return { text: `(${a} ÷ ${b}) ${op} ${c}`, value: op === '+' ? (a / b) + c : (a / b) - c };
      }
      case 3: { // Simple Squares
        const a = getRandomInt(2, 12);
        return { text: `${a}²`, value: a * a };
      }
      case 4:
      default: { // Powers and Roots
        if (Math.random() > 0.5) {
          const a = getRandomInt(2, 5);
          const b = 3;
          return { text: `${a}³`, value: Math.pow(a, b) };
        } else {
          const a = getRandomInt(2, 15);
          return { text: `√${a * a}`, value: a };
        }
      }
    }
  };
  // Ensure they aren't equal
  do {
    left = generateExpression(difficulty);
    right = generateExpression(difficulty);
  } while (Math.abs(left.value - right.value) < 0.01);
  return {
    left,
    right,
    correct: left.value > right.value ? 'left' : 'right',
  };
}