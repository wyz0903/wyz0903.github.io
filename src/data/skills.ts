import { existsSync } from 'node:fs';
import type { Lang } from '../config/site';
import skillReleases from './skills.json';

export type SkillKey = keyof typeof skillReleases;

interface SkillCopy {
  slug: SkillKey;
  title: string;
  tagline: string;
  category: string;
  agents: string[];
  runtime: string;
  overview: string;
  highlights: string[];
  usage: string[];
  companionNote: string;
  installCmdWin: string;
  installCmdUnix: string;
  auditCmd: string;
  entryPath: string;
  changelog: {
    version: string;
    date: string;
    notes: string[];
  }[];
}

const SKILLS_ZH: SkillCopy[] = [
  {
    slug: 'ieee-paper-writing',
    title: 'ieee-paper-writing',
    tagline: '面向 IEEE 汇刊与会议 LaTeX 稿件的写作、去 AI 味、脚本审计与模拟审稿技能。',
    category: '论文写作技能',
    agents: ['Antigravity', 'Claude Code', 'Codex'],
    runtime: '跨平台 · Python 3 标准库',
    overview:
      '围绕六条第一性原理公理与六种按需加载的工作模式组织 IEEE 英文论文写作规范，内置目标期刊范文校准模板与九个零依赖 Python 确定性校验脚本。',
    highlights: [
      '六模式按需路由：覆盖建项对标、故事线重构、逐句去 AI 味润色、公式图表审计、投稿前终检与本地盲审反驳。',
      '目标期刊动态校准：提供 project-writing-profile.md 与 venue-style-card.md，先研读 5–10 篇目标期刊范文再动笔。',
      '九个零外部依赖的 Python 3 校验与微修脚本：除 LaTeX 外还原生支持 Markdown、纯文本（含 --stdin）、DOCX、ODT、HTML 与 RTF，覆盖去 AI 味、表格小数、正文-表格数值一致性、术语漂移、IEEE BibTeX 及编译检查。',
      '默认严格遵循 IEEE 规范，并在显式声明豁免前提下支持数学建模、实验报告与学位论文等非 IEEE 体裁的局部适配；遇到不支持的格式时要求模型先提取纯文本或转换格式再跑脚本校验。',
    ],
    usage: [
      '下载 ieee-paper-writing.skill（或 .zip），解压出 ieee-paper-writing/ 文件夹到所用智能体的技能目录（Antigravity 为 ~/.gemini/config/skills/，Claude Code 为 ~/.claude/skills/，Codex 为 ~/.codex/skills/）。',
      '若直接克隆仓库，可运行 scripts/install_skill.ps1（Windows）或 scripts/install_skill.sh（macOS / Linux）一键复制或链接安装。',
      '对话中直接要求按 IEEE 规范写作、润色或审计即可自动触发，也可在本地手动运行 scripts/run_all_checks.py 检查 .tex、.md、.txt、.docx 等文稿或 --stdin 纯文本。',
    ],
    companionNote: '可搭配 PaperMaster 检索校准范文文献，并与 ReviseMaster 配合完成 PDF 批注到 LaTeX 逐条定稿。',
    installCmdWin: 'powershell -ExecutionPolicy Bypass -File .\\scripts\\install_skill.ps1 -Target all',
    installCmdUnix: 'bash ./scripts/install_skill.sh --target all',
    auditCmd: 'python ieee-paper-writing/scripts/run_all_checks.py --tex main.tex --bib references.bib',
    entryPath: 'blob/main/ieee-paper-writing/SKILL.md',
    changelog: [
      {
        version: 'v2.1.0',
        date: '2026-12-27',
        notes: [
          '零依赖扩展多格式与纯文本校验：原生支持 Markdown（.md/.qmd/.rmd）、无格式纯文本（.txt/.rst/.org/.adoc 及 --stdin）、Word（.docx）、ODT、HTML 与 RTF，并支持非 LaTeX 表格的小数位与正文数值交叉审计。',
          '在 SKILL.md 与工作流手册中新增强制格式兜底要求：遇到 .pdf/.doc 等不支持格式时不得跳过脚本，须提取纯文本或转格式后送检；同时加固 Windows UTF-8 标准输入输出兼容性。',
        ],
      },
      {
        version: 'v2.0.0',
        date: '2026-12-21',
        notes: [
          '首次开源发布，包含六条第一性原理公理、六份按需参考手册、项目与期刊校准模板、九个 Python 3 标准库校验脚本及跨平台安装脚本。',
        ],
      },
    ],
  },
];

const SKILLS_EN: SkillCopy[] = [
  {
    slug: 'ieee-paper-writing',
    title: 'ieee-paper-writing',
    tagline: 'Write, de-AI, audit, and mock-review English IEEE LaTeX manuscripts across coding agents.',
    category: 'Writing skill',
    agents: ['Antigravity', 'Claude Code', 'Codex'],
    runtime: 'Cross-platform · Python 3 stdlib',
    overview:
      'A progressive-disclosure agent skill built around six first-principles axioms, six task-routed manuals, target-venue calibration templates, and nine zero-dependency Python verification scripts.',
    highlights: [
      'Six on-demand modes covering project bootstrap, storyline restructuring, de-AI line polish, math/figure/table auditing, pre-submission checks, and blind local mock reviews.',
      'Empirical venue calibration via project-writing-profile.md and venue-style-card.md grounded in 5–10 published target-venue papers.',
      'Nine deterministic Python 3 stdlib scripts covering LaTeX plus Markdown, plain text (--stdin), DOCX, ODT, HTML, and RTF for style lint, table decimals, prose-to-table numeric parity, terminology drift, IEEE BibTeX compliance, safe micro-fixes, and pdflatex build checks.',
      'Strict IEEE mode by default with an explicit-waiver gate for non-IEEE manuscripts, plus a mandatory fallback rule requiring plain-text extraction or format conversion when checking unsupported file types.',
    ],
    usage: [
      'Download ieee-paper-writing.skill (or the identical .zip) and extract the ieee-paper-writing/ folder into your agent’s skills directory (~/.gemini/config/skills/, ~/.claude/skills/, or ~/.codex/skills/).',
      'If installing from the Git repository, run scripts/install_skill.ps1 on Windows or scripts/install_skill.sh on macOS / Linux to copy or link the skill.',
      'Ask your agent to draft, polish, or audit a manuscript, or run scripts/run_all_checks.py directly on .tex, .md, .txt, .docx, or piped --stdin text.',
    ],
    companionNote: 'Pairs naturally with PaperMaster for venue paper grounding and ReviseMaster for side-by-side PDF annotation review.',
    installCmdWin: 'powershell -ExecutionPolicy Bypass -File .\\scripts\\install_skill.ps1 -Target all',
    installCmdUnix: 'bash ./scripts/install_skill.sh --target all',
    auditCmd: 'python ieee-paper-writing/scripts/run_all_checks.py --tex main.tex --bib references.bib',
    entryPath: 'blob/main/ieee-paper-writing/SKILL.md',
    changelog: [
      {
        version: 'v2.1.0',
        date: '2026-12-27',
        notes: [
          'Added zero-dependency multi-format and plain-text verification (.md, .txt, .docx, .odt, .html, .rtf, and --stdin), including table decimal and prose-to-table numeric checks on non-LaTeX documents.',
          'Added a mandatory unsupported-format fallback rule in SKILL.md (extract plain text or convert unsupported files such as .pdf/.doc before running scripts) and hardened Windows UTF-8 stdio handling.',
        ],
      },
      {
        version: 'v2.0.0',
        date: '2026-12-21',
        notes: [
          'First open-source release with six first-principles axioms, six modular manuals, calibration templates, nine stdlib verification scripts, and cross-platform installers.',
        ],
      },
    ],
  },
];

function buildSkill(copy: SkillCopy, lang: Lang) {
  const { slug } = copy;
  const release = skillReleases[slug];
  const repo = 'https://github.com/' + release.repo;
  const primary = release.downloads.find(file => file.primary)!;
  const base = lang === 'zh' ? '/tools/' : '/en/tools/';
  return {
    ...copy,
    release,
    repo,
    primary,
    guide: repo + '/' + copy.entryPath,
    href: base + slug + '/',
    icon: `/icons/${slug}.svg`,
    download: lang === 'zh' ? '下载 .skill 技能包' : 'Download .skill',
  };
}

export type SkillItem = ReturnType<typeof buildSkill>;

export function skillCatalog(lang: Lang): SkillItem[] {
  const zhList = SKILLS_ZH;
  const enList = SKILLS_EN;
  const list = lang === 'en' ? enList : zhList;
  const items = list.map((copy) => {
    const { slug } = copy;
    const rel = skillReleases[slug];
    const zhCopy = zhList.find(s => s.slug === slug);
    const enCopy = enList.find(s => s.slug === slug);
    if (
      !rel ||
      !zhCopy ||
      !enCopy ||
      zhCopy.title !== enCopy.title ||
      zhCopy.title !== rel.repo.split('/')[1] ||
      zhCopy.changelog[0]?.version !== rel.version ||
      zhCopy.changelog[0]?.date !== rel.updatedAt ||
      new Set(zhCopy.changelog.map(c => c.version)).size !== zhCopy.changelog.length ||
      zhCopy.changelog.map(x => x.version + x.date).join() !== enCopy.changelog.map(x => x.version + x.date).join() ||
      rel.downloads.filter(d => d.primary).length !== 1 ||
      new Set(rel.downloads.map(d => d.filename)).size !== rel.downloads.length ||
      rel.downloads.some(
        d =>
          d.url !== `https://github.com/${rel.repo}/releases/download/${rel.version}/${d.filename}` ||
          !/^[a-f0-9]{64}$/.test(d.sha256) ||
          !Number.isSafeInteger(d.bytes) ||
          d.bytes < 1
      )
    ) {
      throw new Error('Inconsistent skill release data for ' + slug);
    }
    const item = buildSkill(copy, lang);
    if (!existsSync('public' + item.icon)) throw new Error('Missing skill icon ' + item.icon);
    return item;
  });
  if (items.length !== Object.keys(skillReleases).length) throw new Error('Missing skill entry');
  return items;
}
