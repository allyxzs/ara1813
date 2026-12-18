import { demoResult } from "./core.ts";
export function graficoSvg(): string {
  const r = demoResult();
  const W = 880, rowH = 64, H = 110 + r.categories.length * rowH;
  let body = "";
  r.categories.forEach((c, i) => {
    const y = 86 + i * rowH, maxW = 520;
    const pw = Math.min(maxW, (c.planned / 1200) * maxW);
    const sw = Math.min(maxW, (c.spent / 1200) * maxW);
    body += `<text x="36" y="${y + 18}" fill="#e8eef7" font-size="17" font-family="sans-serif">${c.name}</text>`
      + `<rect x="210" y="${y}" width="${pw.toFixed(1)}" height="20" rx="9" fill="#1d3325"/>`
      + `<rect x="210" y="${y}" width="${sw.toFixed(1)}" height="20" rx="9" fill="#4ade80"/>`
      + `<text x="${(222 + pw).toFixed(1)}" y="${y + 16}" fill="#9fb0c3" font-size="14" font-family="sans-serif">${c.spent} / ${c.planned} (${c.pctUsed}%)</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" rx="18" fill="#0a101c"/>`
    + `<text x="36" y="46" fill="#e8eef7" font-size="24" font-weight="bold" font-family="sans-serif">ARA 1813 · Travel Budget Planner</text>`
    + `<text x="36" y="70" fill="#4ade80" font-size="15" font-family="sans-serif">envelopes: spent vs planned · daily allowance left ${r.dailyAllowance}</text>${body}</svg>\n`;
}
