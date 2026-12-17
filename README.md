# wyz0903.github.io

基于 **Astro** 构建的个人主页与软件工具下载发布站，使用 GitHub Actions 自动部署至 GitHub Pages（`https://wyz0903.github.io`）。

## 本地开发

```bash
npm install
npm run dev      # 启动本地开发预览 (http://localhost:4321)
npm run build    # 构建静态站点至 dist/
npm run preview  # 预览构建产物
```

## 日常维护指南

### 1. 修改个人资料与站点信息
编辑 `src/config/site.ts`，即可修改站点标题、首页标语、简介、擅长方向、邮箱与社交链接。

### 2. 发布一个新软件
只需在 `src/content/tools/` 目录下新建一个 `.md` 文件（如 `my-software.md`），参考现有示例文件填写顶部 frontmatter：

- `title` / `tagline` / `description`：软件名称与简介
- `version` / `updatedAt`：当前版本号与更新日期
- `platforms`：支持的平台数组（如 `["Windows", "macOS", "Linux"]`）
- `githubRepo`：可选，填入 `"wyz0903/仓库名"` 后，页面会自动提供源码/Releases/Issues 链接，并自动查询 GitHub 最新 Release 标签
- `downloads`：安装包下载列表（建议指向 GitHub Releases 直链，可附带 `size` 与 `sha256`）

> **安装包托管建议**：不要直接把 `.exe` / `.dmg` / `.zip` 等大文件提交到本网页仓库，请上传到对应项目的 **GitHub Releases**，然后把下载链接填到 `downloads` 中。

### 3. 自动上线
修改完成后提交并推送到 `main` 分支：

```bash
git add .
git commit -m "Add new software release"
git push
```

GitHub Actions 会在 1~2 分钟内自动完成构建并更新 `https://wyz0903.github.io`。
