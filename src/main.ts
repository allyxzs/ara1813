import { readFileSync } from "node:fs";
import { planBudget, demoResult } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { startServer } from "./servidor.ts";

const cmd = process.argv[2] ?? "demo";
if (cmd === "--version" || cmd === "version") console.log("ara1813 1.0.0");
else if (cmd === "demo") console.log(JSON.stringify(demoResult(), null, 2));
else if (cmd === "plan") {
  const file = process.argv[3];
  if (!file) { console.error("usage: ara1813 plan <file.json>"); process.exit(2); }
  console.log(JSON.stringify(planBudget(JSON.parse(readFileSync(file, "utf-8"))), null, 2));
}
else if (cmd === "grafico") process.stdout.write(graficoSvg());
else if (cmd === "serve") { startServer(); console.log("ARA 1813 Travel Budget Planner at http://127.0.0.1:18130"); }
else { console.error("commands: demo | plan <file.json> | grafico | serve | --version"); process.exit(2); }
