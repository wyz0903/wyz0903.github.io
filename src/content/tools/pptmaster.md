---
title: "PPTMaster"
subtitle: "PowerPoint 科研绘图工具链"
tagline: "面向智能体的 PowerPoint 科研图形工具链（pptm），覆盖描述、原生矢量图形、截图审查、手改同步与 600 dpi 导出。"
description: "PPTMaster 是 CLI + Skill 优先的 PowerPoint 科研绘图工具链，支持流程图、方法总览图与系统架构图的自动化绘制与增量迭代。"
version: "v0.1.0"
updatedAt: 2026-12-07
category: "科研绘图"
platforms: ["Windows"]
license: "自研工具"
status: "beta"
featured: true
order: 3
icon: "📊"
githubRepo: ""
downloads:
  - label: "Windows x64 自包含单文件 CLI (pptm.exe)"
    platform: "Windows"
    filename: "pptm.exe"
    size: "67.49 MB"
    url: ""
    primary: true
highlights:
  - "在 PowerPoint 中生成完全可编辑的原生矢量形状与连线，而非不可修改的位图"
  - "内置 MSAGL 自动分层布局与精确正交避障走线（orthogonal），支持分组容器与 0.01 pt 精度控制"
  - "支持手改同步（sync）：你在 PPT 里手动拖移调整后，可将几何与拓扑回写到规范定义"
  - "内置 2x/4x 截图审查、WCAG 对比度检查、事务回滚（Ctrl+Z）以及 300/600 dpi 论文级导出"
---

## 软件简介

**PPTMaster（`pptm`）** 是面向科研智能体（如 Claude Code、Codex）打造的 PowerPoint 原生科研图形工具链。与直接用脚本生成死板图片不同，它通过 PowerPoint COM 接口创建真正的原生形状和折线，打通了「**结构描述 → 原生图形 → 截图视觉审查 → 增量修改 → 手动微调同步 → 高清导出**」的完整科研绘图闭环。

## 核心能力

- **布局与走线**：支持 MSAGL 分层布局（自上而下 / 自左向右）与避障正交走线，100 节点布局平均耗时约 28 ms。
- **重型科研绘图工作流**：支持从论文与代码信息出发，按「信息建模 → 布局候选 → 黑白线框 → 结构评审 → 细节填充 → 排版 → 语义上色 → 终检」分阶段绘制多面板方法总览图（Framework / Overview Figure）。
- **论文投稿级导出**：支持按图框自动裁剪并导出 300 / 600 dpi PNG 或 PDF。

## 运行环境

- Windows 10 / 11（64 位）+ Microsoft PowerPoint（实测 PowerPoint 16.0）。
- `pptm.exe` 为 win-x64 自包含单文件，目标机器无需额外安装 .NET 8 Runtime。
