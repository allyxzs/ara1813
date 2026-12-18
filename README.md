# ARA 1813 · Travel Budget Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="72" alt="logo">

**Every trip envelope, counted before it empties.**

Trilingual interface (English default, Português, Español) with a visible EN/PT/ES selector and the preference saved in `localStorage`.

## What it does

Trip budget by category with a daily allowance tracker: planned vs. spent per envelope, pace against the calendar, projected total and how much you can still spend per remaining day.

## Demo (deterministic, offline, fictional data)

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

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## How to run

Requires Node.js 22+. The server binds only to `127.0.0.1:18130` — no account, no telemetry, no external network, zero dependencies (standard library only).

```console
./bin/ara1813 demo
./bin/ara1813 plan exemplo/orcamento.json
./bin/ara1813 grafico > assets/grafico.svg
./bin/ara1813 serve   # http://127.0.0.1:18130
make check
```

## API (local only)

- `GET /api/health` → `{"ok":true,"agente":"ara1813","porta":18130}`
- `GET /api/demo` → deterministic demo result as JSON
- `POST /api/plan` → JSON body like `exemplo/orcamento.json`, JSON result

## Tests

```console
make check
```

Core logic, the trilingual dictionaries (same key set in EN/PT/ES), the linked READMEs, the deterministic demo and the chart diff are all covered.

## Privacy

Everything runs on your machine. Inputs are computed in memory and never sent anywhere; there is no account, telemetry, CDN or external request.

## Honest limits

Honest limits: this planner only reasons over numbers you type. It does not fetch prices, exchange rates or bookings, and the demo trip is fictional. It is not financial advice.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
