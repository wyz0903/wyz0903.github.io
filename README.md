# wyz0903.github.io

基于 **Astro** 构建的中英双语个人学术主页与 Master 系列开源软件发布站，使用 GitHub Actions 自动部署至 GitHub Pages（`https://wyz0903.github.io`）。

## 本地开发

```bash
npm install
npm run dev      # 启动本地开发预览 (http://localhost:4321)
npm run build    # 构建静态站点至 dist/
npm run preview  # 预览构建产物
```

## 日常维护指南

### 1. 修改个人资料与学术信息
- 站点全局配置与左侧目录导航：编辑 `src/config/site.ts`
- 中英文个人经历、研究方向、论文成果、项目与专利、荣誉奖项、学术交流及英文软件详情：编辑 `src/data/profile.ts`

### 2. 更新软件说明与界面预览
- 中文软件详情页结构化数据：编辑 `src/content/tools/<id>.md`
- 软件界面预览图与演示命令：将截图放入 `public/previews/<id>/` 并在 `src/data/previews.ts` 中配置

### 3. 发布软件新版本与同步本地技能
所有软件发行包均托管在对应开源仓库的 **GitHub Releases**，本站通过 `src/data/releases.json` 统一同步版本号、下载链接与 SHA-256 校验值。日常版本维护可直接使用以下脚本：

```powershell
# 1) 一键同步某款软件仓库内的全部版本号文件（package.json / lock / pyproject / skill）
.\scripts\bump-version.ps1 -Tool revisemaster -Version 1.1.1

# 2) 构建安装包后发布 GitHub Release 并同步 src/data/releases.json
.\scripts\publish-release.ps1 -Tool papermaster -Version 0.10.1 -Files @('...')

# 3) 仅在 skill 协议或 CLI 命令变更时，一键同步本机 Claude Code / Codex / Antigravity 技能副本
.\scripts\sync-skills.ps1
```

### 4. 自动上线
修改完成后提交并推送至 `main` 分支：

```bash
git add .
git commit -m "Update site content"
git push
```

GitHub Actions 会自动构建并更新 `https://wyz0903.github.io`。
