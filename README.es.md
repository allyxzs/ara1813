# ARA 1813 · Travel Budget Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="72" alt="logo">

**Cada sobre del viaje, contado antes de vaciarse.**

Interfaz trilingüe (inglés por defecto, portugués, español) con selector EN/PT/ES visible y preferencia guardada en `localStorage`.

## Qué hace

Presupuesto de viaje por categoría con control de gasto diario: planificado vs. gastado por sobre, ritmo contra el calendario, total proyectado y cuánto puedes gastar por día restante.

## Demo (determinista, sin conexión, datos ficticios)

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

## Captura

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutar

Requiere Node.js 22+. El servidor escucha solo en `127.0.0.1:18130` — sin cuenta, sin telemetría, sin red externa, cero dependencias (solo biblioteca estándar).

```console
./bin/ara1813 demo
./bin/ara1813 plan exemplo/orcamento.json
./bin/ara1813 grafico > assets/grafico.svg
./bin/ara1813 serve   # http://127.0.0.1:18130
make check
```

## API (solo local)

- `GET /api/health` → `{"ok":true,"agente":"ara1813","porta":18130}`
- `GET /api/demo` → deterministic demo result as JSON
- `POST /api/plan` → JSON body like `exemplo/orcamento.json`, JSON result

## Pruebas

```console
make check
```

Core logic, the trilingual dictionaries (same key set in EN/PT/ES), the linked READMEs, the deterministic demo and the chart diff are all covered.

## Privacidad

Todo funciona en tu máquina. Las entradas se calculan en memoria y nunca se envían a ningún sitio; no hay cuenta, telemetría, CDN ni peticiones externas.

## Límites honestos

Límites honestos: este planificador solo razona sobre los números que escribes. No busca precios, tipos de cambio ni reservas, y el viaje de la demo es ficticio. No es asesoramiento financiero.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
