import { test } from "node:test";
import assert from "node:assert/strict";
import { planBudget, demoResult } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo: totals, allowance and projection", () => {
  const r = demoResult();
  assert.equal(r.spentTotal, 1300);
  assert.equal(r.remaining, 1700);
  assert.equal(r.daysLeft, 6);
  assert.equal(r.dailyAllowance, 283.33);
  assert.equal(r.projectedTotal, 3250);
  assert.equal(r.verdict, "tight");
});
test("envelope status thresholds", () => {
  const r = planBudget({ days: 5, daysElapsed: 1, totalBudget: 1000, categories: [
    { name: "A", planned: 100, spent: 90 }, { name: "B", planned: 100, spent: 130 }, { name: "C", planned: 100, spent: 10 }] });
  assert.deepEqual(r.categories.map((c) => c.status), ["watch", "over", "ok"]);
  assert.ok(r.recommendations.includes("over"));
});
test("comfortable verdict and validation", () => {
  const r = planBudget({ days: 10, daysElapsed: 5, totalBudget: 2000, categories: [{ name: "A", planned: 500, spent: 100 }] });
  assert.equal(r.verdict, "comfortable");
  assert.throws(() => planBudget({ days: 0, daysElapsed: 0, totalBudget: 1, categories: [{ name: "A", planned: 1, spent: 0 }] }));
  assert.throws(() => planBudget({ days: 3, daysElapsed: 9, totalBudget: 1, categories: [{ name: "A", planned: 1, spent: 0 }] }));
});
test("chart is deterministic svg", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("Lodging"));
});
