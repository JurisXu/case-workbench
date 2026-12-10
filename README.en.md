<div align="center">

# Case Workbench

**A single-page case dashboard for litigators: case register, hearing and seizure deadlines, tasks and calendar, fee tracking — one screen for what matters today.**

[![Live demo](https://img.shields.io/badge/live%20demo-jurisxu.github.io%2Fcase--workbench-356fae)](https://jurisxu.github.io/case-workbench/)
![Stack](https://img.shields.io/badge/stack-vanilla%20HTML%2FCSS%2FJS%20%C2%B7%20no%20build-287a56)
![Data](https://img.shields.io/badge/data-local%20browser%20only-b9882f)
[![License](https://img.shields.io/badge/license-AGPL--3.0-blue)](LICENSE)

[中文说明](README.md)

</div>

---

## What it is

A framework-free case management workbench you can open in a browser. Built for one lawyer managing their own matters: no collaboration, no role permissions — in exchange for simplicity, speed, and data that stays on your own machine.

## Features

- **Dashboard** — today's items, a single "first priority" slot, upcoming hearings, to-dos, and loose notes that can be promoted into tasks.
- **Case register** — litigation / non-litigation / seizure deadlines / hearings / archived, each with live counts.
- **Deadline tracking** — seizure, appeal, evidence and other key dates sorted by days remaining.
- **Tasks and events** — priority, due dates, lead-time reminders, recurring rules (daily / weekly / monthly / workdays).
- **Month calendar** — every hearing, deadline and task in one grid.
- **Time river** — a 30-day visual timeline; denser weeks look visibly heavier.
- **Fees** — agreed / received / invoiced three-way reconciliation, with per-case variances.
- **Local-first storage** — data lives in browser storage; JSON export and a self-contained single-file HTML backup are built in.
- **Backend optional** — the UI only needs `GET` / `POST /api/workspace`; with no backend it falls back to local mode.

## Demo limitations

GitHub Pages serves static files only, so cross-device sync, sign-out and chat-webhook reminders are inactive on the live demo. Everything you type there stays in your own browser.

## Privacy

The repository contains code and fictional demo data only — no real cases, names, contact details, case numbers, secrets or deployment config. Any real data you enter lives in your own browser; exported JSON and HTML backups are plaintext, so keep them encrypted and out of public repositories.

## License

Code under [GNU AGPL-3.0](LICENSE). Bundled fonts — LXGW WenKai and EB Garamond — under SIL OFL 1.1.
