---
title: "PromptMaster"
subtitle: "悬浮提示词整理工具"
tagline: "Windows x64 悬浮球式轻量提示词整理工具，Alt+P 一键唤起，草稿速整、差异对比、内置 222 条科研/开发/写作词库。"
description: "PromptMaster 是一款常驻托盘与悬浮球的轻量提示词整理桌面工具，帮助快速把零散想法整理为结构清晰的提示词。"
version: "v0.9.0"
updatedAt: 2026-12-13
category: "效率工具"
platforms: ["Windows"]
license: "自研工具"
status: "stable"
featured: true
order: 4
icon: "⚡"
githubRepo: ""
downloads:
  - label: "Windows x64 便携可执行文件 (.exe)"
    platform: "Windows"
    filename: "PromptMaster-0.9.0.exe"
    size: "98.07 MB"
    sha256: "8c8b741f32713e3b199436959bb31585affad73390795b626d3138aa0a0d67b5"
    url: ""
    primary: true
highlights:
  - "全局快捷键 Alt+P 或悬浮球秒速唤起，整理完成后 Ctrl+Enter 一键复制并收起"
  - "内置 222 条精选词库（科研 86 条 / 开发 80 条 / 写作 56 条），输入 /关键词 即时检索插入"
  - "支持草稿与整理结果逐行差异对比、单步撤销、快速/深度思考模式切换"
  - "API Key 采用系统级本地加密存储，默认支持 DeepSeek 及任意兼容 Chat Completions 的接口"
---

## 软件简介

**PromptMaster** 是一款轻量、低干扰的 Windows 桌面悬浮提示词整理工具。当你准备向大模型或智能体提需求时，无需切出当前窗口，按下 `Alt+P` 写下简短草稿即可快速忠实整理、对比修改差异并一键复制粘贴。

## 常用快捷键一览

| 操作 | 快捷键 / 用法 |
| --- | --- |
| 唤起或隐藏浮层 | `Alt+P`（支持在设置中自定义） |
| 单行快速整理 / 换行 | `Enter` 整理；`Shift+Enter` 展开并换行 |
| 展开后整理 / 复制结果 | `Ctrl+Enter` |
| 快速查词插入 | 输入 `/审稿`、`/消融` 或 `/grid`，方向键选词后 `Enter` / `Tab` 插入 |
| 清空当前任务 | `Ctrl+N` |
| 退出浮层 | `Esc` |

## 隐私与本地数据

- 所有词库检索、收藏、历史记录与差异对比均在本地完成，不扫描任何 Agent 历史记录。
- 配置与系统加密密钥保存在 `%APPDATA%\PromptMaster`，仅在主动点击整理时向你配置的模型服务发送当前文本。
