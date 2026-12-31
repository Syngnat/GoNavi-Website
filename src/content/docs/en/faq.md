---
title: FAQ
summary: Common download, install, driver, deployment, and feedback troubleshooting
order: 99
locale: en
slug: faq
---

## Which GoNavi build should I download?

Pick by environment:
- Windows / macOS / desktop Linux: install the desktop package for your OS.
- Windows 7 SP1 (x64): download `GoNavi-<version>-Windows-Amd64-Win7-Offline.zip` (bundled WebView2 109), or `-Win7-Portable.zip` if WebView2 109 is already installed.
- Headless Linux server (e.g. Kylin ARM64 without desktop/Docker): download `GoNavi-<version>-Linux-Arm64.tar.gz` (or `Amd64`) and run `gonavi-web-server-linux-*`, not `gonavi-build-linux-*`.
- Server with Docker: use `ghcr.io/syngnat/gonavi-web-server` or run `docker compose up -d` inside the package `docker/` directory.
- CLI / automation: download `gonavi-cli_<version>_<os>_<arch>` and run `gonavi` in your terminal.

## What if the download page does not show the latest release?

The download page prefers GitHub Releases and automatically falls back to a local snapshot when the API is unavailable. Full release history is always available on [GitHub Releases](https://github.com/Syngnat/GoNavi/releases).

## Which databases and data sources are built in?

Built-in (zero extra setup) sources include MySQL, GoldenDB, PostgreSQL, Oracle, Redis, Chroma, Qdrant, Milvus, RocketMQ, MQTT, Kafka, and RabbitMQ. See [Supported Data Sources](/en/docs/data-sources) for details.

## Why do some data sources need an extra driver?

GoNavi splits data sources into built-in engines and optional driver agents. Install optional driver agents on demand in the Driver Manager:
- Relational & domestic databases: MariaDB, Doris, StarRocks, Sphinx, SQL Server, SQLite, DuckDB, OceanBase, Dameng, Kingbase, HighGo, Vastbase, openGauss, GaussDB, TiDB, CockroachDB, GBase 8a/8c/8s, YashanDB, Firebird, IRIS, and Caché.
- Time-series / analytics / big data: TDengine, IoTDB, ClickHouse, Hive, Trino, Presto, QuestDB, GreptimeDB, InfluxDB, TimescaleDB, and KWDB.
- NoSQL / search / config: MongoDB, Elasticsearch, OpenSearch, Weaviate, Meilisearch, Typesense, etcd, ZooKeeper, and Custom Driver/DSN extensions.

See [Supported Data Sources](/en/docs/data-sources).

## Windows: blank window, immediate exit, or missing WebView2?

The GoNavi desktop app on Windows depends on the **Microsoft Edge WebView2 Runtime** (a system component, not full Chrome). Some intranet / thin / Windows Server / LTSC images do not preinstall it.

1. Check in PowerShell with `Test-Path "${env:ProgramFiles(x86)}\Microsoft\EdgeWebView\Application"` or the WebView2 registry version.
2. With internet access: download the **Evergreen Bootstrapper** from the [official WebView2 page](https://developer.microsoft.com/microsoft-edge/webview2/), run as Administrator, and restart GoNavi.
3. Air-gapped / intranet: download the **Evergreen Standalone Installer** (usually `MicrosoftEdgeWebView2RuntimeInstallerX64.exe`) and install as Administrator (supports `/silent /install`).
4. Temporary workaround: run `GoNavi.exe web-server --addr 127.0.0.1:34116` and open it locally in a browser (do not expose an unhardened endpoint to the public internet). See [Issue #672](https://github.com/Syngnat/GoNavi/issues/672).

## How do I run GoNavi on Windows 7 SP1?

Microsoft no longer serves current WebView2 installers for Win7. Prefer `GoNavi-<version>-Windows-Amd64-Win7-Offline.zip` (bundles WebView2 109.0.1518.78). If you use `-Win7-Portable.zip`, install the **WebView2 109.0.1518.78 (x64)** offline package from Microsoft Update Catalog separately.

## How do I run GoNavi on a headless Linux server (no desktop)?

Do not install GTK/WebKitGTK on headless servers and do not run `gonavi-build-linux-*`. Download `GoNavi-<version>-Linux-Arm64.tar.gz` (or `Amd64`) and launch the pure-Go headless binary `gonavi-web-server-linux-*`, then access it via browser or an SSH tunnel.

## How do I deploy GoNavi Web Server with Docker?

Use `ghcr.io/syngnat/gonavi-web-server` or enter the `docker/` folder from the Linux release archive, configure password / bind address / port (bind to localhost and use an SSH tunnel or reverse proxy by default), and run `docker compose up -d`.

## What is the gonavi CLI for?

The `gonavi` CLI is designed for scripting and automation: download `gonavi-cli_<version>_<os>_<arch>`, extract it, and run queries or exports directly from your terminal.

## macOS: Gatekeeper warns or blocks opening GoNavi?

Stable macOS DMGs go through Developer ID signing and Apple Notarization. Download from [GitHub Releases](https://github.com/Syngnat/GoNavi/releases), move GoNavi to Applications, and open normally — **do not strip the Gatekeeper quarantine attribute**. If an older or test build triggers a warning, report it with your macOS and GoNavi versions.

## Linux desktop: missing WebKitGTK on launch?

First confirm you need the desktop GUI (headless servers should run `gonavi-web-server-linux-*`). On desktop Linux install:
- Debian 13 / Ubuntu 24.04+: `libgtk-3-0`, `libwebkit2gtk-4.1-0`, and `libjavascriptcoregtk-4.1-0` (prefer `-WebKit41` builds).
- Ubuntu 22.04 / Debian 12: `libgtk-3-0`, `libwebkit2gtk-4.0-37`, and `libjavascriptcoregtk-4.0-18`.

## Linux: CJK characters render as boxes?

Install `fonts-noto-cjk` and `fonts-wqy-microhei`, refresh the font cache with `fc-cache -fv`, and restart GoNavi.

## Does GoNavi support AI assistants and MCP? Are credentials kept local?

GoNavi supports OpenAI, Gemini, Claude, and custom OpenAI-compatible APIs, injects active schema context into chat, installs MCP for Claude Code / Codex, and exposes Streamable HTTP for remote agents. Connection settings and database passwords stay on the host running GoNavi.

## Which export formats are supported, and how does it handle large results?

The DataGrid uses virtual scrolling for large result sets, supports inline editing, batch mutations, transaction commit/rollback, large-value modals, and exports to CSV, XLSX, JSON, and Markdown.

## Does GoNavi support SSH tunnels, proxies, and connection import/export?

Yes: SSH tunnels, proxy settings, URI generation/parsing, and JSON import/export for connection configs are supported. When reporting connection errors, include the DB type, SSH/proxy setup, and redacted error text or screenshots.

## Does GoNavi support TDengine and programmable object sync?

The latest dev / Unreleased changelog adds schema comparison and synchronization for programmable objects (views, functions, procedures, triggers), native TDengine super/normal/child table handling, and an opt-in rollback snapshot toggle for imports and sync jobs.

## How do I report a bug or request a feature?

File an issue on [GitHub Issues](https://github.com/Syngnat/GoNavi/issues), or mention `@GoNavi问题反馈助手` in the GoNavi QQ feedback group with your GoNavi version, OS/device, database type/version, reproduction steps, actual vs. expected behavior, and redacted error text/screenshots. The assistant checks for duplicates, drafts a clean issue, and submits it to `Syngnat/GoNavi` after confirmation. Never share passwords, private keys, or tokens.
