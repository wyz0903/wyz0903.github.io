---
title: "ReviseMaster"
tagline: "本地 LaTeX 论文审阅工作台，支持 PDF 批注、智能体协作修改与差异对照定稿。"
description: "ReviseMaster · 本地 LaTeX 论文审阅工作台，支持 PDF 批注、智能体协作修改与差异对照定稿。Windows 版本下载、界面预览和文件校验。"
category: "论文修订"
platforms: ["Windows"]
order: 2
overview: "把源码、编译后的版面和待审建议放在一起。可以先攒下一组批注，交给已连接的智能体处理，再对照差异决定采纳哪些修改。"
capabilities:
  - "对照原文和修改方案，试编译看排版，确认后再写入论文。"
  - "按 Ctrl + Enter 存为草稿，按 Ctrl + Shift + Enter 连同现有草稿一起发送。修订栏显示当前批注、已用时间和协作进度。"
  - "对比本地历史和 Git 版本，按需恢复文件。可连接 PaperMaster 查找关联文献。"
usage:
  - "在 Windows x64 安装工作台。已包含 Git，编译前要在环境管理中选择或配置 TeX 发行版。"
  - "在「Agent」面板安装配套技能，复制连接指令到 Antigravity、Codex 或 Claude 原聊天中，再授权当前项目。"
changelog:
  - version: "v1.3.0"
    date: "2026-12-21"
    notes:
      - "新增 Antigravity 连接指令。按批查看批注位置、涉及文件和采纳进度，支持复制审阅记录。"
  - version: "v1.2.0"
    date: "2026-12-20"
    notes:
      - "新增快速跳转、全文搜索翻页和批量发送批注。修订栏可加宽，协作时可查看领取状态、文件和处理阶段。改进长项目响应和主题保存。"
  - version: "v1.1.0"
    date: "2026-12-18"
    notes:
      - "加入浅色、深色和跟随系统外观，更新源码编辑与 PDF 画布。改用保留设置和历史的 Windows 安装程序。"
  - version: "v1.0.3"
    date: "2026-12-18"
    notes:
      - "开源发布，支持工作台、托盘和智能体连接器检查更新。"
---
