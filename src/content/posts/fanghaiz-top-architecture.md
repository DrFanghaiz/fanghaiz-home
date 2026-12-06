---
title: 把 fanghaiz.top 拆成个人主页与多子域名状态站
summary: 记录将阿里云 .top 域名托管至 Cloudflare、拆分静态主页与 Tunnel 状态子域名，并补齐 DNSSEC、HSTS、动态 CSP nonce 与接口限流的完整实践。
date: 2026-12-06
category: 基础设施
readingTime: 5 min
---

一个长期维护的个人域名，最怕把博客、实验工具和共享主机监控全部揉在同一台机器上。一旦按**静态主站 + 独立子域名**拆清边界，每一层的暴露面、更新节奏与容错半径都会干净得多。

## 一、 域名分工与零中断拆分

整个域名体系沿用「主站纯静态、动态服务按子域名挂载」的原则：

| 域名 | 承载内容 | 托管与接入方式 | 安全边界 |
| :--- | :--- | :--- | :--- |
| `fanghaiz.top` | 个人主页、项目索引与 Markdown 博客 | Cloudflare Pages（Git 推送自动构建） | 纯静态产物，无后端与数据库，自带 `_headers` 安全头 |
| `status.fanghaiz.top` | 共享服务器状态监测 · Sentinel | 本机 `127.0.0.1:8080` + Cloudflare Tunnel | 零公网入站端口，动态 CSP nonce，管理端需鉴权 |
| `fanghaiz.top/status` | 历史兼容入口 | Cloudflare Redirect Rule (`301`) | 边缘直接跳转至 `https://status.fanghaiz.top/` |
| `*.fanghaiz.top` | 未来扩展的实验与状态子域 | 按需独立接入 Tunnel 或 Pages | 互不共享 Cookie 与源站进程 |

把 Sentinel 单独迁到 `status.fanghaiz.top` 后，原有的根相对接口路径（`/api/status/public`、`/api/remote/sessions/public`）无需任何代码改动就能继续运行，主域名也彻底腾出来服务于个人主页。

## 二、 纵深安全底座

### 1. 隐藏源站与仅监听回环

在部署主机上，Sentinel 的 Web 服务严格绑定本机回环地址，不向公网开放 80/443 或 8080 端口；由 `cloudflared` 主动向外与 Cloudflare Edge 建立加密隧道。每次部署后可用一行命令核验本地监听状态：

```powershell
Get-NetTCPConnection -State Listen -LocalPort 8080 |
  Select-Object LocalPort, OwningProcess, @{n='Loopback';e={$_.LocalAddress -eq '127.0.0.1'}}
```

只要所有记录均为 `Loopback = True`，公网就不存在绕过 Cloudflare 直连源站的路径。

### 2. DNSSEC 与全链路 TLS

- **DNSSEC 闭环**：在 Cloudflare 启用 DNSSEC 后，将 Key Tag `2371`、Algorithm `13`（ECDSA P-256）与 SHA-256 Digest 填入阿里云域名控制台，经 Cloudflare、Google 与 AliDNS 三个独立 DoH 节点复测确认 `.top` 父区 DS 已发布且签名验签通过。
- **传输层加固**：开启 `Full (Strict)`、`Always Use HTTPS`（明文 `http://` 均返回 `301`）、`Minimum TLS 1.2` 与保守期 `HSTS`（`max-age=2592000`）。

### 3. 动态 CSP Nonce 与响应头

为了在不放开 `'unsafe-inline'` 的前提下正常渲染 Sentinel 单页自带的内联样式与轮询脚本，应用层为每次 HTML 响应生成独立的随机 `nonce`，并统一附加四类核心响应头：

- `Content-Security-Policy`（含 `frame-ancestors 'none'`、`base-uri 'self'`、`object-src 'none'` 与动态 `nonce`）
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`

## 三、 WAF 接口限流阈值的估算

Cloudflare 免费版提供 1 条 Rate Limiting 规则，窗口期固定为 $T = 10\,\text{s}$。由于 Sentinel 前端每 $\Delta t = 5\,\text{s}$ 并发轮询 2 个公开只读接口，单个活跃标签页在一个统计窗口内产生的请求数为：

$$
r_{\text{tab}} = \frac{T}{\Delta t} \times 2 = \frac{10}{5} \times 2 = 4 \text{ req / 10s}
$$

实验室或校园网常有多位成员共享同一个公网 NAT 出口 IP。将 `/api/` 限流阈值设为 $R_{\max} = 60\text{ req / 10s}$（触发后返回 `429 Block`），可同时容纳的共享出口活跃人数为：

$$
N_{\text{safe}} = \left\lfloor \frac{R_{\max}}{r_{\text{tab}}} \right\rfloor = \left\lfloor \frac{60}{4} \right\rfloor = 15
$$

既不会误伤同实验室多人并发查看状态页，也能有效挡住异常高频爬虫与接口探测。

> 底座稳住之后，每次往这里新增一个子域名或写下一篇笔记，就只需要专注在工具和内容本身。
