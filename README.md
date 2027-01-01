# wyz0903.github.io

[个人主页](https://wyz0903.github.io/) · [Master 系列](https://wyz0903.github.io/tools/) · [English](https://wyz0903.github.io/en/tools/)

Astro 生成中英双语静态页面，推送到 `main` 后由 GitHub Actions 部署到 GitHub Pages。软件安装包和旧版本都由对应的公开 GitHub 仓库托管。

## 本地开发

使用 Node.js 24，在站点目录运行以下命令。

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## 更新内容

- 站点信息与栏目在 `src/config/site.ts`。中英文个人经历和英文软件说明在 `src/data/profile.ts`。
- 中文软件说明在 `src/content/tools/<id>.md`。页面只介绍核心能力和必要安装步骤，详细操作放在仓库指南。两个语言版本的更新日志使用相同的标签和日期，日期按北京时间填写；历史版本统一跳转 GitHub Releases。
- 把已去除个人信息的 WebP 界面截图放入 `public/previews/<id>/`，在 `src/data/previews.ts` 填写截图名称、标签和说明。第一张用于总览。软件图标放在 `public/icons/<id>.svg`。
- `src/data/releases.json` 集中保存桌面与移动软件的下载地址、标签、文件名、字节数和 SHA-256；独立智能体技能数据保存在 `src/data/skills.json` 与 `src/data/skills.ts`。页面提供直接下载和可复制的 Agent 安装提示词；校验信息保留在发行数据和 GitHub 附件中。构建时检查最新版本、两种语言的版本历史、图标、预览图与下载信息。

## 发布新版

各应用仓库与站点目录并列。使用 PowerShell 和已登录的 GitHub CLI。以下命令用 PromptMaster 演示，`$version` 为待发布的三段版本号，不带 v。

```powershell
$version = Read-Host 'Version'
.\scripts\bump-version.ps1 -Tool promptmaster -Version $version -DryRun
.\scripts\bump-version.ps1 -Tool promptmaster -Version $version
```

在应用仓库中完成构建、测试和提交，把对应的 `v<版本号>` 标签推送到 GitHub，再回到站点目录。

```powershell
$package = "..\PromptMaster\release\PromptMaster-$version-win-x64-setup.exe"
$release = @{
  Tool = 'promptmaster'
  Version = $version
  Files = @($package)
  Notes = (Read-Host 'Release notes')
}
.\scripts\publish-release.ps1 @release -DryRun
.\scripts\publish-release.ps1 @release
```

- `-DryRun` 只在本地检查文件名、大小和摘要。正式发布会验证远程标签，上传安装包及 `SHA256SUMS.txt`，核对 GitHub 的文件大小和摘要后写回站点数据。
- `-Files` 传入当前应用的全部文件。PaperMaster 和 ReviseMaster 还需提供同版的技能包。CodexMaster 需提供 ZIP 和 APK，允许用 `本地路径|发布文件名` 指定上传名称。
- 发布成功而站点数据写入失败时，可用同一批文件加 `-SyncOnly` 重新核对并同步，不重复创建发行版。
- 更新两种语言的说明并运行 `npm run build`。检查中英文总览、下载、GitHub 历史版本链接和 Agent 安装提示词后，提交站点改动并推送至 `main`。
- `scripts/sync-skills.ps1` 用于在 Windows 上从已安装的 PaperMaster 或 ReviseMaster 同步本机技能。它会写入用户技能目录，使用前先核对目标位置和自定义修改。
