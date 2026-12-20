# reeve-landing docs

All Reeve documentation lives in one hub, in the reeve-api repo. This folder only points there, so nothing is written twice.

- Hub: [reeve-api/docs](https://github.com/Reeve-Agents/reeve-api/blob/main/docs/README.md)
- This repo's card: [repo-landing.md](https://github.com/Reeve-Agents/reeve-api/blob/main/docs/03-modules/repo-landing.md)
- Business rules: [business-rules.md](https://github.com/Reeve-Agents/reeve-api/blob/main/docs/01-business/business-rules.md)
- Tracker and decision queue: [tracker.md](https://github.com/Reeve-Agents/reeve-api/blob/main/docs/status/tracker.md)

The rules for working in this repo are in [CLAUDE.md](../CLAUDE.md) (same file in every Reeve repo; AGENTS.md is a copy).
When a change here alters behaviour, update this repo's card in the hub in the same change.

## Claims on the page

Every factual claim on the landing page, with its source in the reeve-api repo. Status words are strict: **live** runs today on real infrastructure (CreateOS sandbox, a testnet), **demo** runs on a seeded sample business and nothing is sent or charged, **planned** is not built. Add a row when you add a claim; remove the claim if its source goes away.

| Claim on the page | Where on the page | Source (reeve-api) |
| --- | --- | --- |
| Auditor caught 61 of 61 planted defects, Kos Melati sample, CreateOS, 13 Nov 2026 | Hero metrics (`src/data/kosMelati.ts`) | `README.md` (Auditor planted defects), `docs/status/e2e-log.md` |
| 119 receipts anchored on the Monad testnet on 23 Nov 2026: 118 public decisions and 1 audit receipt | Proof caption | `docs/03-modules/receipts.md`, `docs/03-modules/anchor.md`, `docs/status/backlog.md` (BL-013) |
| 0 real payments; payment rails in test mode | Hero caption, Proof caption, FlowRun caption, Company payments card | `docs/01-business/business-rules.md` (BR-009), `docs/01-business/metrics.md` |
| Indonesian users pay in rupiah only, no crypto payment claim | Company payments card, Proof caption | ADR-0005, `docs/01-business/business-rules.md` (BR-010, BR-021) |
| Optional crypto checkout outside Indonesia: planned, after a legal check, via a licensed processor | Company payments card | ADR-0005 (global roadmap item) |
| Finance is the first demo department; Marketing content (draft only) is the second | Company departments | `docs/00-summary/vision-and-problem.md` |
| Boarding house and minimarket are demo showcases; dairy cooperative is planned; they are examples, not the focus | Company caption | `docs/00-summary/vision-and-problem.md` |
| Audit and SOP builder are live (run in a CreateOS sandbox); Operations and Content are demo; Customer service and video are planned | Company departments | `docs/status/backlog.md` (BL-007), `README.md` crew section |
| Auditor identity (ERC-8004) is planned | Proof chips | `contracts/README.md` ("can come later") |
| Green mode is planned | Green section | no build is recorded in `docs/03-modules/domain-packs.md` beyond the stock-expiry KPI |
