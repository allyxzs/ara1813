# ARA 1813 · Travel Budget Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="72" alt="logo">

**Cada envelope da viagem, contado antes de esvaziar.**

Interface trilíngue (inglês padrão, português, espanhol) com seletor EN/PT/ES visível e preferência salva em `localStorage`.

## O que faz

Orçamento de viagem por categoria com controle de diária: planejado vs. gasto por envelope, ritmo contra o calendário, total projetado e quanto ainda dá para gastar por dia restante.

## Demo (determinística, offline, dados fictícios)

```console
$ ./bin/ara1813 demo
{
  "days": 10,
  "daysElapsed": 4,
  "daysLeft": 6,
  "totalBudget": 3000,
  "plannedTotal": 3000,
  "spentTotal": 1300,
  "remaining": 1700,
  "dailyAllowance": 283.33,
  "expectedByNow": 1200,
  "paceDelta": 100,
  "projectedTotal": 3250,
  "categories": [
    {
      "name": "Lodging",
      "planned": 1200,
      "spent": 520,
      "remaining": 680,
      "pctUsed": 43.33,
      "status": "ok"
    },
    {
      "name": "Food",
      "planned": 700,
      "spent": 310,
      "remaining": 390,
      "pctUsed": 44.29,
      "status": "ok"
    },
    {
      "name": "Transport",
      "planned": 450,
      "spent": 260,
      "remaining": 190,
      "pctUsed": 57.78,
      "status": "ok"
    },
    {
      "name": "Activities",
      "planned": 400,
      "spent": 120,
      "remaining": 280,
      "pctUsed": 30,
      "status": "ok"
    },
    {
      "name": "Shopping",
      "planned": 250,
      "spent": 90,
      "remaining": 160,
      "pctUsed": 36,
      "status": "ok"
    }
  ],
  "verdict": "tight",
  "recommendations": [
    "slow"
  ]
}
```

## Print

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

Requer Node.js 22+. O servidor escuta só em `127.0.0.1:18130` — sem conta, sem telemetria, sem rede externa, zero dependências (só biblioteca padrão).

```console
./bin/ara1813 demo
./bin/ara1813 plan exemplo/orcamento.json
./bin/ara1813 grafico > assets/grafico.svg
./bin/ara1813 serve   # http://127.0.0.1:18130
make check
```

## API (só local)

- `GET /api/health` → `{"ok":true,"agente":"ara1813","porta":18130}`
- `GET /api/demo` → deterministic demo result as JSON
- `POST /api/plan` → JSON body like `exemplo/orcamento.json`, JSON result

## Testes

```console
make check
```

Core logic, the trilingual dictionaries (same key set in EN/PT/ES), the linked READMEs, the deterministic demo and the chart diff are all covered.

## Privacidade

Tudo roda na sua máquina. As entradas são calculadas em memória e nunca enviadas a lugar nenhum; não há conta, telemetria, CDN nem requisição externa.

## Limites honestos

Limites honestos: este planejador só raciocina sobre os números que você digita. Ele não busca preços, câmbio nem reservas, e a viagem da demo é fictícia. Não é recomendação financeira.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
