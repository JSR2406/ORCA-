# ORCA Analytics

A marine analytics prototype for exploring ocean observations, source availability, and risk scenarios. The Next.js dashboard calls a FastAPI service that exposes query, marine-data, and risk APIs. The repository includes ingestion, provenance, and evaluation modules.

[Architecture](docs/architecture.md) · [API contract](docs/api-contract.md) · [Data dictionary](docs/data-dictionary.md)

## Repository layout

| Path | What to inspect |
| --- | --- |
| [apps/web](apps/web) | Next.js dashboard and map interface |
| [apps/api/app](apps/api/app) | FastAPI routes, ingestion, source adapters, and risk services |
| [packages/shared-types](packages/shared-types) | Types shared across the project |
| [evaluation](evaluation) | Benchmark runners, fixtures, and evaluation metrics |
| [tests](tests) | Automated test suite |

This is the analytics implementation. The separate [ORCA SeaSafety repository](https://github.com/JSR2406/ORCA-SeaSafety-SIh2026) contains the Smart India Hackathon prototype. Check source availability and provenance when interpreting outputs, and use official advisories for operational decisions.

## Run locally

The backend uses Python and PostgreSQL with PostGIS. Start from the [backend environment example](apps/api/.env.example) and use the [deployment guide](docs/phase10-deployment.md) for service configuration. Enable provider integrations only after adding development credentials for the sources you plan to query.

```bash
cd apps/api
python -m venv .venv
# Activate .venv before installing dependencies.
python -m pip install -r requirements.txt
cp .env.example .env
# Set DATABASE_URL and any provider settings needed for your local run.
alembic -c alembic.ini upgrade head
uvicorn app.main:app --reload --port 8000
```

In a second terminal, from the repository root:

```bash
cd apps/web
npm ci
npm run dev
```

Use the address printed by Next.js for the dashboard and `http://localhost:8000/docs` for the development API reference.

## Inspect the workflow

1. Use the dashboard or API to submit an ocean-data query.
2. Inspect the source information and query results alongside the generated explanation.
3. Review the [API contract](docs/api-contract.md) for request and response details and the [evaluation package](evaluation) for fixtures and scoring code.

Related references include the [architecture](docs/architecture.md), [data dictionary](docs/data-dictionary.md), and [safety notes](docs/safety.md).

The project integrates software and data from providers including the Argo Program, INCOIS, Sarvam AI, ElevenLabs, and OpenRouter.

### Frontend security dependency follow-up (2027-01-01)

The installed web graph is `apps/web/package-lock.json`, used by the web CI and documented `cd apps/web && npm ci` flow. The repository-root lockfile is historical (no matching root package manifest); it has not been labeled a verified installation.

The original nested lock matched critical advisories in Next 15.5.24, MapLibre 4.7.1 and cross-spawn 7.0.6. The updated graph pins Next 15.5.31 and MapLibre 5.24.1, uses a patched PostCSS 8.5.35 and compatible scoped transitive patches. Plotly and Zod imports were absent in tracked executable sources; their unused dependencies were removed (the actual chart path uses Recharts). The MapLibre major-version change crosses a security-fix boundary; browser/runtime compatibility, including WebGL/device behavior, is a release gate even though strict compilation passes.

The official npm bulk advisory endpoint was queried using exact package names and versions from the nested original and final lock, with semver range matching across installed dependencies including dev dependencies. The original full npm audit process was killed/stalled by the shared environment. The final direct match found no critical/high advisory and one moderate minimatch dev dependency (affected range spans the current major; no forced upgrade). This direct check does not claim npm audit's meta-vulnerability calculation or a vulnerability-free application. No marine feed, external map action or operational safety validation was performed.
