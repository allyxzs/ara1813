import { createServer } from "node:http";
import { planBudget, demoResult } from "./core.ts";
import { PAGINA } from "./pagina.ts";

export function startServer(port = 18130) {
  const server = createServer((req, res) => {
    const send = (code: number, type: string, body: string) => {
      res.writeHead(code, { "Content-Type": type }); res.end(body);
    };
    if (req.method === "GET" && req.url === "/") return send(200, "text/html; charset=utf-8", PAGINA);
    if (req.method === "GET" && req.url === "/api/health")
      return send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1813", porta: 18130 }));
    if (req.method === "GET" && req.url === "/api/demo")
      return send(200, "application/json", JSON.stringify(demoResult()));
    if (req.method === "POST" && req.url === "/api/plan") {
      let data = "";
      req.on("data", (c) => (data += c));
      req.on("end", () => {
        try { send(200, "application/json", JSON.stringify(planBudget(JSON.parse(data)))); }
        catch (e) { send(400, "application/json", JSON.stringify({ error: String(e) })); }
      });
      return;
    }
    send(404, "application/json", JSON.stringify({ error: "not found" }));
  });
  server.listen(port, "127.0.0.1");
  return server;
}
