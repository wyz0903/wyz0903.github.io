---
title: "PaperMaster"
subtitle: "科研文献库"
tagline: "面向科研智能体与本地文献库的论文管理工具，集 SQLite 文献库、物理页证据核对、分析留存与 Agent Skill 于一体。"
description: "PaperMaster 将论文原文、物理页文本与个人精读分析统一管理在本地文献库中，同时提供中文 Electron 桌面端与 CLI / Agent Skill。"
version: "v0.9.1"
updatedAt: 2026-12-03
category: "科研文献"
platforms: ["Windows"]
license: "自研工具"
status: "stable"
featured: true
order: 1
icon: "📚"
githubRepo: ""
downloads:
  - label: "Windows x64 完整发行包 (.zip)"
    platform: "Windows"
    filename: "PaperMaster-0.9.1-win32-x64.zip"
    size: "189.92 MB"
    url: ""
    primary: true
  - label: "科研智能体技能包 (.skill)"
    platform: "Windows"
    filename: "papermaster.skill"
    url: ""
highlights:
  - "本地 SQLite 权威库 + 原始 PDF 不可变存储，跨科研项目共享同一文献库"
  - "支持短语匹配、题录字段限定与物理页证据定位，桌面端与 CLI 检索能力完全一致"
  - "内置 Codex / Claude Code 等 Agent Skill，直接支持相关工作调研、创新性评估与引用核对"
  - "提供 doctor 体检与一键快照备份/恢复，保障长期文献资产安全"
---

## 软件简介

**PaperMaster** 是一款本地优先、面向科研智能体协同的文献管理与精读证据库。它把原始 PDF、逐页提取文本、题录元数据以及你写下的论文精读分析保存在独立的本地目录（默认 `%USERPROFILE%\PaperMasterLibrary`）中，既可以通过简洁的中文 Electron 桌面端进行检索、阅读证据、管理版本与导出引用，也可以通过命令行被各类研究智能体直接调用。

## 主要功能

- **精准检索与证据回溯**：支持连续短语检索（`--phrase`）、字段限定（`--field title`）和物理页级证据排序（`--rank evidence`）。
- **智能体协同工作流**：内置 `papermaster` Skill，在进行文献综述、Related Work 撰写、创新性核查和补充引用时，结合在线学术检索与本地原文核对。
- **一致化备份与恢复**：通过 `papermaster doctor` / `backup` / `restore-backup` 轻松维护和迁移完整文献库。

## 快速上手

1. 下载并解压 `PaperMaster-0.9.1-win32-x64.zip`，运行 `PaperMaster.exe`。
2. 在桌面端「帮助」菜单中可一键获取并安装配套 Agent Skill。
3. 命令行检索与维护示例：

```powershell
papermaster search "sensor attack detection" --phrase --rank evidence --fields title,page,evidence_id
papermaster doctor
papermaster backup --output D:\Snapshots\PaperMaster-Backup
```
