---
title: "示例 · 桌面效率工具模板"
tagline: "展示桌面端软件的介绍卡片、多平台安装包下载、SHA-256 校验与更新日志排版。"
description: "这是一个示例软件页面，帮助你直观看到正式软件上线后的呈现效果。随时修改或删除本文件即可替换为你的真实软件。"
version: "v1.0.0"
updatedAt: 2026-12-17
category: "桌面软件"
platforms: ["Windows", "macOS"]
license: "MIT"
status: "template"
featured: true
icon: "⚡"
githubRepo: ""
downloads:
  - label: "Windows 64位 安装包 (.exe)"
    platform: "Windows"
    url: "https://github.com/wyz0903"
    size: "12.4 MB"
    sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
    primary: true
  - label: "Windows 免安装便携版 (.zip)"
    platform: "Windows"
    url: "https://github.com/wyz0903"
    size: "10.8 MB"
  - label: "macOS Apple Silicon (.dmg)"
    platform: "macOS"
    url: "https://github.com/wyz0903"
    size: "14.1 MB"
highlights:
  - "支持多平台安装包分组展示与一键下载"
  - "内置 SHA-256 校验值一键复制，方便用户核验文件完整性"
  - "配置 githubRepo 后可自动关联 GitHub Releases 与 Issues 反馈入口"
---

## 如何使用这个模板发布你的软件

1. 在 `src/content/tools/` 目录下新建一个 `.md` 文件（例如 `my-tool.md`），或直接修改本文件。
2. 将你的软件安装包上传到对应项目的 **GitHub Releases**，把每个安装包的直链填到文件顶部的 `downloads` 列表中。
3. 推送到 `main` 分支，GitHub Actions 会自动重新构建并更新线上网页。

> 提示：如果在顶部 frontmatter 中填写了 `githubRepo: "wyz0903/你的仓库名"`，详情页还会自动展示「源码仓库」「历史版本（Releases）」和「问题反馈（Issues）」入口，并自动尝试拉取最新的 Release 版本号。

## 快速开始（示例文案）

1. 在上方下载区域选择适合你操作系统的版本并下载。
2. Windows 用户双击 `.exe` 按向导安装，或下载 `.zip` 解压后直接运行。
3. 如果 Windows SmartScreen 弹出“未知发布者”提示，点击 **更多信息 → 仍要运行** 即可（也可先比对上方提供的 SHA-256 校验值）。

## 更新日志

### v1.0.0（2026-12-17）
- 首次发布示例模板页面，支持深浅色主题与响应式布局。
- 支持多平台下载列表、文件大小与 SHA-256 校验值展示。
