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

This is the analytics implementation. The separate [ORCA SeaSafety repository](https://github.com/JSR2406/ORCA-SeaSafety-SIh2026) contains the Smart India Hackathon prototype. The reviewer branch is an engineering demonstration only: it is not an operational navigation or safety system and must not be used for risk, route or emergency decisions.

## Review the static dashboard locally

The backend source contains a prospective PostGIS/Redis, retrieval and provider integration stack. No live provider setup or operational backend launch is approved by this draft. The safe review scope is the static demonstration dashboard and the existing dependency/import checks; leave provider credentials unset and do not submit live queries. From the repository root:

```bash
cd apps/web
npm ci
npm run dev
```

Use the address printed by Next.js for the demonstration dashboard. Only fixed simulated dashboard values, an unavailable map, and disabled placeholder buttons are in the verified static surface.

## Inspect the workflow

1. Open the simulated dashboard; verify the demonstration-only and not-for-navigation warning.
2. Observe that map layers are explicitly unavailable and placeholder actions are disabled, not fabricated as completed.
3. Review the [API contract](docs/api-contract.md) and [evaluation package](evaluation) as source-only references. No real feed, query, navigation or risk assessment is supported by the verified reviewer evidence.

Related references include the [architecture](docs/architecture.md), [data dictionary](docs/data-dictionary.md), and [safety notes](docs/safety.md).

Historical source includes adapters and provider references; this is not verified live integration. Actual source provenance, observation freshness, coverage, authorization, independent safety review, and read-only tool boundaries need controlled validation before any future operational capability.

### Frontend security dependency follow-up (2027-01-01)

The installed web graph is `apps/web/package-lock.json`, used by the web CI and documented `cd apps/web && npm ci` flow. The repository-root lockfile is historical (no matching root package manifest); it has not been labeled a verified installation.

The original nested lock matched critical advisories in Next 15.5.24, MapLibre 4.7.1 and cross-spawn 7.0.6. The updated graph pins Next 15.5.31 and MapLibre 5.24.1, uses a patched PostCSS 8.5.35 and compatible scoped transitive patches. Plotly and Zod imports were absent in tracked executable sources; their unused dependencies were removed (the actual chart path uses Recharts). The MapLibre major-version change crosses a security-fix boundary; browser/runtime compatibility, including WebGL/device behavior, is a release gate even though strict compilation passes.

The official npm bulk advisory endpoint was queried using exact package names and versions from the nested original and final lock, with semver range matching across installed dependencies including dev dependencies. The original full npm audit process was killed/stalled by the shared environment. The final direct match found no critical/high advisory and one moderate minimatch dev dependency (affected range spans the current major; no forced upgrade). This direct check does not claim npm audit's meta-vulnerability calculation or a vulnerability-free application. No marine feed, external map action or operational safety validation was performed.

### January 2, 2027 verification handoff

The exact candidate head `8aa21e4bef11c537ee1bd375a37ad532899aab63` passed [GitHub Actions CI 53148846973](https://github.com/JSR2406/ORCA-/actions/runs/53148846973). The workflow covers Python dependency/import and offline test commands, and Next.js lint, strict typecheck and production build. No hosted production release or real data/feed/model/capability evaluation is inferred. The static dashboard intentionally abstains where data and map availability are not established; the distinct query and historical agent/provider source stays unverified. No actual MCP/A2A interoperability, retrieval quality, permission isolation, browser hardware, real data lineage, load or recovery has been validated. Do not advertise a complete operational agent, safety system or real-time marine data service on the basis of this run. This documentation-only branch does not modify or execute any risk, navigation, feed or provider workflow.
