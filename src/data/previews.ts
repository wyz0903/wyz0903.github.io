import type releases from './releases.json';

export type ToolKey = keyof typeof releases;

export const TOOL_ICONS: Partial<Record<ToolKey, string>> = {
  papermaster: '/icons/papermaster.svg',
  revisemaster: '/icons/revisemaster.svg',
  promptmaster: '/icons/promptmaster.svg',
  codexmaster: '/icons/codexmaster.svg',
};

export interface PreviewShot {
  src: string;
  labelZh: string;
  labelEn: string;
  captionZh: string;
  captionEn: string;
}

export interface ToolPreviewConfig {
  layout: 'desktop' | 'compact' | 'mobile';
  shots: PreviewShot[];
  demoCmd?: string;
  demoCaptionZh?: string;
  demoCaptionEn?: string;
}

export const PREVIEWS: Record<ToolKey, ToolPreviewConfig> = {
  papermaster: {
    layout: 'desktop',
    shots: [
      {
        src: '/previews/papermaster/library.png',
        labelZh: '文献库与书目',
        labelEn: 'Library & Metadata',
        captionZh: '三栏本地文献库界面：左侧统计与快捷导入，中部文献列表，右侧展示完整题录、摘要与原文切换。',
        captionEn: 'Three-pane local library view with instant stats, catalog browsing, and structured bibliographic metadata.',
      },
      {
        src: '/previews/papermaster/search.png',
        labelZh: '全文检索与定位',
        labelEn: 'Full-Text Search',
        captionZh: '支持短语检索、字段限定与相关性排序，桌面端与命令行智能体共用同一套 SQLite 索引。',
        captionEn: 'Phrase search, field filtering, and relevance ranking shared consistently between the desktop UI and agent CLI.',
      },
      {
        src: '/previews/papermaster/dark.png',
        labelZh: '深色模式',
        labelEn: 'Dark Mode',
        captionZh: '支持跟随系统、浅色与深色三态切换，清冷深石板底色配合森绿主题色，适合长时间文献研读。',
        captionEn: 'System, light, and dark theme switching on the unified cool-slate dark surface with botanical pine accents.',
      },
    ],
    demoCmd: 'papermaster check-update\npapermaster search "unknown sensor attack" --phrase --rank evidence',
    demoCaptionZh: '命令行与智能体调用示例（支持结构化 JSON 输出与自动发现版本更新）',
    demoCaptionEn: 'CLI & Agent usage example (structured JSON output and update discovery)',
  },
  revisemaster: {
    layout: 'desktop',
    shots: [
      {
        src: '/previews/revisemaster/review.png',
        labelZh: 'PDF 审阅与修订对照',
        labelEn: 'PDF Review & Diff',
        captionZh: '左侧章节目录、中间实时编译 PDF、右侧多方案修订建议与源码 Diff 对照，支持一键采纳或试编译。',
        captionEn: 'Outline navigation, compiled PDF preview, and side-by-side revision proposals with inline LaTeX diffs.',
      },
      {
        src: '/previews/revisemaster/source.png',
        labelZh: 'LaTeX 源码工作区',
        labelEn: 'LaTeX Source Editor',
        captionZh: '集成 CodeMirror 6 源码编辑、实时编译状态与大纲跳转，聚焦多轮审稿返修。',
        captionEn: 'Integrated CodeMirror 6 LaTeX editing with build status and quick section navigation.',
      },
      {
        src: '/previews/revisemaster/history.png',
        labelZh: '本地历史与 Git 版本',
        labelEn: 'Local History & Git',
        captionZh: '内置本地 Git 与历史快照，随时对比不同修订轮次的完整源码差异并按需回滚。',
        captionEn: 'Built-in Git and snapshot history for comparing manuscript changes across revision rounds.',
      },
      {
        src: '/previews/revisemaster/dark.png',
        labelZh: '深色模式工作台',
        labelEn: 'Dark Mode Workbench',
        captionZh: '支持跟随系统、浅色与深色三态切换，CodeMirror 6 源码高亮、PDF 画布与审阅面板全面适配深色模式。',
        captionEn: 'Full dark mode across the top bar, CodeMirror 6 LaTeX syntax highlighting, PDF stage canvas, and revision panel.',
      },
    ],
    demoCmd: 'node agent.mjs check-update\nnode agent.mjs status',
    demoCaptionZh: '智能体协作连接器示例（自动查询本地工作台状态与 GitHub 新版本）',
    demoCaptionEn: 'Agent connector CLI example (inspects workbench state and checks GitHub Releases)',
  },
  promptmaster: {
    layout: 'compact',
    shots: [
      {
        src: '/previews/promptmaster/research.png',
        labelZh: '科研词库检索',
        labelEn: 'Research Library',
        captionZh: '内置面向科研、开发与写作场景的分类词库，支持按领域筛选、收藏与多选加入草稿。',
        captionEn: 'Categorized prompt templates for research, engineering, and writing with instant filtering and favorites.',
      },
      {
        src: '/previews/promptmaster/diff.png',
        labelZh: '草稿差异对比',
        labelEn: 'Draft Diff View',
        captionZh: '整理前后逐字高亮增删差异，并附带可点选的补充建议与单步撤销，完成后一键复制收起。',
        captionEn: 'Inline character-level diff between original draft and refined prompt with one-key copy and undo.',
      },
      {
        src: '/previews/promptmaster/slash.png',
        labelZh: '斜杠速查插入',
        labelEn: 'Slash Lookup',
        captionZh: '输入斜杠关键词即可键盘上下选择词条并插入当前草稿，全程不离开键盘。',
        captionEn: 'Keyboard-first slash command lookup to insert terms and prompt blocks into drafts.',
      },
      {
        src: '/previews/promptmaster/settings-dark.png',
        labelZh: '深色模式与设置',
        labelEn: 'Dark Theme & Settings',
        captionZh: '支持浅色与深色主题切换、本地系统加密存储密钥、自定义快捷键与软件内检查更新。',
        captionEn: 'Light and dark themes, OS-encrypted API key storage, custom hotkeys, and built-in update checking.',
      },
    ],
  },
  readingmaster: {
    layout: 'mobile',
    shots: [
      {
        src: '/previews/readingmaster/shelf.png',
        labelZh: '简洁书架',
        labelEn: 'Bookshelf',
        captionZh: '顶部续读进度与本地书架网格，点击右上角即可通过系统选择器导入 TXT 文件。',
        captionEn: 'Clean local bookshelf with quick resume and system file picker import.',
      },
      {
        src: '/previews/readingmaster/layout.png',
        labelZh: '暖纸与精细排版',
        labelEn: 'Warm Paper & Typography',
        captionZh: '内置多种护眼纸色，支持字体、字号、行距、段距、边距、加粗与首行缩进实时微调。',
        captionEn: 'Multiple eye-friendly paper palettes with real-time font, spacing, margin, and indentation controls.',
      },
      {
        src: '/previews/readingmaster/night.png',
        labelZh: '夜间模式',
        labelEn: 'Night Mode',
        captionZh: '低眩光深色夜间阅读主题，配合独立窗口亮度与防息屏常亮，适合长时间专注阅读。',
        captionEn: 'Low-glare dark reading mode with per-window brightness control for long offline sessions.',
      },
    ],
  },
  codexmaster: {
    layout: 'compact',
    shots: [
      {
        src: '/previews/codexmaster/desktop.png',
        labelZh: '电脑控制台',
        labelEn: 'PC console',
        captionZh: '按项目勾选要共享的会话，在右侧单独设置每台设备的发送和新建权限。',
        captionEn: 'Select conversations by project and set messaging and creation permissions for each device.',
      },
      {
        src: '/previews/codexmaster/phone.png',
        labelZh: '手机会话',
        labelEn: 'Conversations',
        captionZh: '在手机上查看最近回复，按项目或标题搜索，也可以只看未读消息。',
        captionEn: 'Browse recent replies on your phone, search by project or title, or filter for unread conversations.',
      },
      {
        src: '/previews/codexmaster/chat-dark.png',
        labelZh: '阅读与追问',
        labelEn: 'Follow-ups',
        captionZh: '在深色模式下查看进度、代码、表格和公式。发送的追问会在原会话中排队。',
        captionEn: 'Read progress updates, code, tables and equations in dark mode. Follow-ups enter the original conversation’s queue.',
      },
      {
        src: '/previews/codexmaster/new-thread.png',
        labelZh: '新建会话',
        labelEn: 'New conversation',
        captionZh: '获得授权后，可选择电脑上的项目、模型和思考强度，发起独立任务。',
        captionEn: 'With permission, choose a project, model and reasoning effort to start a separate task on the PC.',
      },
    ],
  },
};
