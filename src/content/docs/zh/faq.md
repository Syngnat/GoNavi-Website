---
title: 常见问题
summary: 排查 GoNavi 安装、下载选型、数据源驱动、部署与反馈相关的常见问题
order: 99
locale: zh
slug: faq
---

## 我该下载哪个版本的 GoNavi？怎么区分安装包？

按使用场景选择：
- Windows / macOS / 带桌面 Linux：下载对应系统的桌面安装包，双击打开使用。
- Windows 7 SP1 (x64)：下载 `GoNavi-<版本>-Windows-Amd64-Win7-Offline.zip`（内置 WebView2 109）；已有 WebView2 109 可用 `-Win7-Portable.zip`。
- 无头 Linux 服务器（如银河麒麟 ARM64，无桌面/无 Docker）：下载 `GoNavi-<版本>-Linux-Arm64.tar.gz`（x64 选 `-Linux-Amd64.tar.gz`），运行纯 Go 无头版 `gonavi-web-server-linux-*`，不要运行 `gonavi-build-linux-*`。
- 有 Docker 的服务器：使用 `ghcr.io/syngnat/gonavi-web-server` 镜像，或进入 Linux 包里的 `docker/` 目录运行 `docker compose up -d`。
- 命令行脚本/自动化：下载 `gonavi-cli_<版本>_<系统>_<架构>`，解压后运行 `gonavi`。

## 下载页没有最新版本怎么办？

官网下载页优先读取 GitHub Releases；如果接口暂时不可用，会自动切换到本地兜底快照展示。完整发布历史始终可在 [GitHub Releases](https://github.com/Syngnat/GoNavi/releases) 查看。

## GoNavi 内置支持哪些数据库和数据源？

内置（开箱即用）数据源包括：MySQL、GoldenDB、PostgreSQL、Oracle、Redis、Chroma、Qdrant、Milvus、RocketMQ、MQTT、Kafka、RabbitMQ。完整能力见[数据源支持](/zh/docs/data-sources)。

## 为什么有些数据源需要额外驱动？支持国产数据库吗？

GoNavi 的数据源分「内置」与「可选驱动代理」两类。可选驱动代理需在「驱动管理」中按需安装启用后才能使用：
- 关系型与国产库：MariaDB、Doris、StarRocks、Sphinx、SQL Server、SQLite、DuckDB、OceanBase、达梦、人大金仓、瀚高、海量、openGauss、GaussDB、TiDB、CockroachDB、GBase 8a/8c/8s、崖山、Firebird、IRIS、Caché。
- 时序/分析/大数据：TDengine、IoTDB、ClickHouse、Hive、Trino、Presto、QuestDB、GreptimeDB、InfluxDB、TimescaleDB、KWDB。
- NoSQL/搜索/配置中心：MongoDB、Elasticsearch、OpenSearch、Weaviate、Meilisearch、Typesense、etcd、ZooKeeper，以及 Custom Driver/DSN 扩展。

详见[数据源支持](/zh/docs/data-sources)。

## Windows 双击打不开、闪退、白屏，或提示缺少 WebView2 怎么办？

Windows 桌面版依赖 **Microsoft Edge WebView2 Runtime**（系统级组件，不是完整 Chrome）。部分内网 / 精简镜像 / Windows Server / LTSC 机器未预装，会出现窗口一闪即关、白屏或提示找不到 WebView2。

1. 在 PowerShell 检查 `Test-Path "${env:ProgramFiles(x86)}\Microsoft\EdgeWebView\Application"` 或注册表里的 WebView2 版本号，确认是否已安装。
2. 有外网：前往 [微软官方下载页](https://developer.microsoft.com/microsoft-edge/webview2/) 下载 **Evergreen Bootstrapper**，右键以管理员身份安装后重启 GoNavi。
3. 内网/离线：先在能上网的电脑下载 **Evergreen Standalone Installer**（多数 64 位机选 `MicrosoftEdgeWebView2RuntimeInstallerX64.exe`），拷到目标机以管理员权限安装（支持 `/silent /install` 静默安装）。
4. 短期无法安装时，可临时运行 `GoNavi.exe web-server --addr 127.0.0.1:34116` 在本机浏览器访问（不要将未加固入口直接暴露公网）。详见 [Issue #672](https://github.com/Syngnat/GoNavi/issues/672)。

## Windows 7 SP1 怎么用 GoNavi？

微软官网当前已不再支持 Win7 下载最新版 WebView2。请优先下载发布页的 `GoNavi-<版本>-Windows-Amd64-Win7-Offline.zip`（已内置 WebView2 109.0.1518.78，解压即用）；若使用 `-Win7-Portable.zip` 轻量包，请另外安装微软更新目录提供的 **WebView2 109.0.1518.78 (x64)** 离线包。

## 无头 Linux 服务器（如银河麒麟 ARM64，没有桌面）怎么运行？

不要在无桌面服务器上安装 GTK/WebKitGTK，也不要运行 `gonavi-build-linux-*`。直接下载对应的 `GoNavi-<版本>-Linux-Arm64.tar.gz`（x64 选 `-Linux-Amd64.tar.gz`），运行包里的纯 Go 无头版 `gonavi-web-server-linux-arm64`（无需桌面库、无需 Docker），再通过浏览器或 SSH 隧道访问即可。

## Docker 怎么部署 GoNavi Web Server？

使用官方镜像 `ghcr.io/syngnat/gonavi-web-server`，或解压 Linux 发布包后进入 `docker/` 目录，按需调整环境变量（如访问密码、监听地址与端口；默认建议仅绑定本机并通过 SSH 隧道或反向代理访问），然后执行 `docker compose up -d`。

## 命令行版 gonavi CLI 能做什么？

`gonavi` CLI 适合脚本和自动化场景：下载对应系统架构的 `gonavi-cli_<版本>_<系统>_<架构>` 压缩包，解压后即可在终端里查询数据或执行导出操作。

## macOS 打开提示无法验证开发者或被 Gatekeeper 拦截怎么办？

稳定版 macOS DMG 已纳入 Developer ID 签名和 Apple 公证流程，请从 [GitHub Releases](https://github.com/Syngnat/GoNavi/releases) 下载对应版本，移至「应用程序」后正常打开，**不要自行移除 Gatekeeper 隔离属性**。如特定旧版或测试包仍触发提示，可带上 macOS 版本号与 GoNavi 版本号反馈。

## Linux 桌面版提示缺少 WebKitGTK 怎么办？

先确认确实需要桌面窗口版（无头服务器请直接用 `gonavi-web-server-linux-*`）。桌面版需安装对应运行库：
- Debian 13 / Ubuntu 24.04+：`libgtk-3-0`、`libwebkit2gtk-4.1-0`、`libjavascriptcoregtk-4.1-0`（推荐使用带 `-WebKit41` 后缀的构建包）。
- Ubuntu 22.04 / Debian 12：`libgtk-3-0`、`libwebkit2gtk-4.0-37`、`libjavascriptcoregtk-4.0-18`。

## Linux 下中文显示成方框怎么办？

通常是系统缺少中文字体。安装 `fonts-noto-cjk` 与 `fonts-wqy-microhei` 后执行 `fc-cache -fv` 刷新字体缓存，再重启 GoNavi。

## GoNavi 支持 AI 助手和 MCP 吗？连接和密码安全吗？

支持 OpenAI、Gemini、Claude 及自定义 OpenAI 兼容 API，并支持将当前库表结构注入对话上下文、一键安装 MCP 到 Claude Code / Codex，或提供 Streamable HTTP 给远端 Agent。连接信息与数据库密码保留在运行 GoNavi 的主机上。

## 支持哪些数据导出格式？大结果集会卡吗？

DataGrid 采用虚拟滚动，适合大结果集浏览；支持单元格编辑、批量增删改、事务提交/回滚与大字段弹窗，并支持导出为 CSV、XLSX、JSON、Markdown。

## 支持 SSH 隧道、代理和连接配置导入导出吗？

支持 SSH 隧道、代理设置、URI 生成/解析，以及连接配置的 JSON 导入导出。如果连接失败，可以提供数据库类型、是否走 SSH/代理、具体报错文字或脱敏截图，便于快速排查。

## 支持 TDengine 和视图/函数/存储过程/触发器同步吗？

最新版（dev / Unreleased 更新日志）的数据比对与数据同步已支持视图、函数、存储过程、触发器等可编程对象，并区分 TDengine 超级表、普通表与子表同步；导入与同步入口还新增了按需开启的回滚快照开关。

## 怎么反馈 Bug 或提交功能建议？

可在 [GitHub Issues](https://github.com/Syngnat/GoNavi/issues) 提交，或在 GoNavi 问题反馈 QQ 群内 `@GoNavi问题反馈助手` 发一句话或报错截图就行（版本、系统、数据库等信息有则最好，没有也没关系）。助手会自动查重并直接帮你提交到 `Syngnat/GoNavi`；当该 Issue 修复并关闭为已完成、且新版 `dev-latest` 构建发布后（需开启群机器人主动发言权限），助手会在群里 `@` 你体验。请勿在公开消息或截图中包含密码、私钥或 Token。
