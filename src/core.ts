export interface CategoryInput { name: string; planned: number; spent: number }
export interface BudgetInput { days: number; daysElapsed: number; totalBudget: number; categories: CategoryInput[] }

const r2 = (v: number) => Math.round(v * 100) / 100;

export function planBudget(input: BudgetInput) {
  if (!input || !(input.days > 0)) throw new Error("days must be > 0");
  if (!(input.totalBudget > 0)) throw new Error("totalBudget must be > 0");
  if (input.daysElapsed < 0 || input.daysElapsed > input.days) throw new Error("daysElapsed out of range");
  if (!Array.isArray(input.categories) || input.categories.length === 0) throw new Error("categories required");
  const categories = input.categories.map((c) => {
    if (!c.name || !(c.planned >= 0) || !(c.spent >= 0)) throw new Error("invalid category");
    const pctUsed = c.planned > 0 ? r2((c.spent / c.planned) * 100) : (c.spent > 0 ? 100 : 0);
    const status = c.spent > c.planned ? "over" : pctUsed >= 85 ? "watch" : "ok";
    return { name: c.name, planned: r2(c.planned), spent: r2(c.spent), remaining: r2(c.planned - c.spent), pctUsed, status };
  });
  const plannedTotal = r2(categories.reduce((s, c) => s + c.planned, 0));
  const spentTotal = r2(categories.reduce((s, c) => s + c.spent, 0));
  const remaining = r2(input.totalBudget - spentTotal);
  const daysLeft = input.days - input.daysElapsed;
  const dailyAllowance = r2(daysLeft > 0 ? remaining / daysLeft : remaining);
  const expectedByNow = r2((input.totalBudget * input.daysElapsed) / input.days);
  const paceDelta = r2(spentTotal - expectedByNow);
  const projectedTotal = r2(input.daysElapsed > 0 ? (spentTotal / input.daysElapsed) * input.days : spentTotal);
  const verdict = spentTotal > input.totalBudget ? "over"
    : projectedTotal > input.totalBudget ? "tight"
    : projectedTotal < input.totalBudget * 0.9 ? "comfortable" : "onTrack";
  const recommendations: string[] = [];
  if (categories.some((c) => c.status === "over")) recommendations.push("over");
  if (categories.some((c) => c.status === "watch")) recommendations.push("watch");
  if (verdict === "tight" || verdict === "over") recommendations.push("slow");
  if (recommendations.length === 0) recommendations.push("ok");
  return { days: input.days, daysElapsed: input.daysElapsed, daysLeft, totalBudget: r2(input.totalBudget),
    plannedTotal, spentTotal, remaining, dailyAllowance, expectedByNow, paceDelta, projectedTotal,
    categories, verdict, recommendations };
}

export const DEMO_INPUT: BudgetInput = {
  days: 10, daysElapsed: 4, totalBudget: 3000,
  categories: [
    { name: "Lodging", planned: 1200, spent: 520 },
    { name: "Food", planned: 700, spent: 310 },
    { name: "Transport", planned: 450, spent: 260 },
    { name: "Activities", planned: 400, spent: 120 },
    { name: "Shopping", planned: 250, spent: 90 },
  ],
};
export const demoResult = () => planBudget(DEMO_INPUT);
