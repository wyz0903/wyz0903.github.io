---
title: "ReviseMaster"
subtitle: "LaTeX 审阅修订工作台"
tagline: "本地 Windows x64 LaTeX 论文写作与编译 PDF 审阅对比工作台，内置 Git 版本管理与智能体协作能力。"
description: "ReviseMaster 是一款本地 LaTeX 论文编写与 PDF 修订审阅桌面软件，集成代码编辑、PDF 双向对照、Git 历史管理与 Agent Skill。"
version: "v1.0.2"
updatedAt: 2026-12-12
category: "论文写作"
platforms: ["Windows"]
license: "自研工具"
status: "stable"
featured: true
order: 2
icon: "✍️"
githubRepo: ""
downloads:
  - label: "Windows x64 便携可执行文件 (.exe)"
    platform: "Windows"
    filename: "ReviseMaster 1.0.2.exe"
    size: "109.71 MB"
    url: ""
    primary: true
  - label: "Agent Connector 技能包 (.skill)"
    platform: "Windows"
    filename: "revisemaster.skill"
    url: ""
highlights:
  - "本地 LaTeX 源码编辑与编译后 PDF 同步审阅，专注论文返修与精细打磨"
  - "自带便携 Git 运行环境，开箱即用追踪每一轮审稿修改记录与 Diff 差异"
  - "支持 TeX 环境检测与按需配置，并可选联动 PaperMaster 文献库"
  - "内置 Agent 面板，一键为 Codex / Claude Code 安装协作连接器 Skill"
---

## 软件简介

**ReviseMaster** 专为科研论文撰写与审稿返修（Revision）打造。在面对多轮审稿意见修改 LaTeX 稿件时，它可以让你在本地同时掌握源码变更、编译后的 PDF 版面效果以及基于 Git 的完整修订历史，并支持与编码/写作智能体协同完成审阅与修改。

## 典型使用场景

- **论文写作与精细排版**：基于 CodeMirror 6 与 PDF.js 打造，支持大纲跳转、选区定位与源码/成稿对照。
- **审稿返修与版本回溯**：内置 Git 工具链，随时对比不同修订版本间的改动差异。
- **智能体协同修订**：在软件内打开 **Agent** 面板安装 `revisemaster` Skill，即可让智能体按规范协作处理论文修订任务。

## 运行环境

- Windows 10 / 11（64 位），下载便携版 `.exe` 双击即可运行。
- 首次启动时可在环境管理器中选择本机已有的 TeX Live 发行版，或按引导完成环境配置。
