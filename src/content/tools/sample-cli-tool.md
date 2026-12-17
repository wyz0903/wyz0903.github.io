---
title: "示例 · 命令行实用工具模板"
tagline: "适合 CLI / 脚本类小工具，展示跨平台二进制下载与终端命令用法。"
description: "展示命令行工具、自动化脚本或科研辅助小工具的详情页样式，包含命令示例与下载列表。"
version: "v0.9.0"
updatedAt: 2026-12-17
category: "命令行 / 脚本"
platforms: ["Windows", "Linux", "macOS"]
license: "Apache-2.0"
status: "template"
featured: true
icon: "⌘"
githubRepo: ""
downloads:
  - label: "Windows x64 (.zip)"
    platform: "Windows"
    url: "https://github.com/wyz0903"
    size: "3.2 MB"
    primary: true
  - label: "Linux x86_64 (.tar.gz)"
    platform: "Linux"
    url: "https://github.com/wyz0903"
    size: "2.9 MB"
  - label: "macOS arm64 (.tar.gz)"
    platform: "macOS"
    url: "https://github.com/wyz0903"
    size: "3.0 MB"
highlights:
  - "单文件绿色分发，无需配置复杂运行环境"
  - "支持通过命令行参数快速集成到自动化流水线"
  - "Markdown 原生代码块高亮，清晰展示安装与调用示例"
---

## 安装与使用示例

将下载的压缩包解压到任意目录，并将其加入系统 `PATH` 后，即可在终端中调用：

```bash
# 查看版本与帮助信息
my-cli --version
my-cli --help

# 示例：处理指定目录
my-cli run --input ./data --output ./result
```

## 系统要求

- Windows 10 / 11（64 位）
- Linux（glibc 2.31+）
- macOS 12+

## 更新日志

### v0.9.0（2026-12-17）
- 添加跨平台命令行工具详情页示例。
