import { existsSync } from 'node:fs';
import { getCollection } from 'astro:content';
import type { Lang } from '../config/site';
import { PROFILE_EN, type EnToolDetail } from './profile';
import releases from './releases.json';

export type ToolKey = keyof typeof releases;

type Shot = [name: string, zh: string, en: string, captionZh: string, captionEn: string];
interface Preview {
  shots: Shot[];
  demo?: string;
  guide?: string;
}

const previews: Record<ToolKey, Preview> = {
  papermaster: {
    shots: [
      ['question', '科研问题', 'Research questions', '用英文科研问题检索，查看匹配的原文片段和页码。图中为示例文献。', 'Search with an English research question and inspect matching passages and pages. The records shown are examples.'],
      ['first-use', '首次使用', 'First use', '在空文献库中直接导入 PDF、连接智能体或打开学校访问。', 'Import PDFs, connect an agent or open School access from an empty library.'],
      ['access', '学校访问', 'School access', '公开全文直链可直接下载；需要出版商登录时，在此配置扩展、检测连接并前往机构登录。图中为示例设置。', 'Direct public files need no extension. Configure the extension, check its connection and sign in here when publisher access is needed. The settings shown are examples.'],
      ['filters', '组合筛选', 'Catalog filters', '组合发表年份、作者、出版来源和入库时间，缩小检索范围。图中为示例文献。', 'Combine publication year, author, venue and import date to narrow the catalog. The records shown are examples.'],
      ['search', '正文检索', 'Page search', '选中结果时，右侧会打开命中的 PDF 物理页并高亮原文。图中为示例文献。', 'Select a result to open the matching PDF page and highlight the passage. The records shown are examples.'],
      ['library', '摘要与题录', 'Abstracts', '查看原文摘要与所在页，展开题录详情，按需调整阅读区宽度。图中为示例文献。', 'Inspect the source abstract and its page, expand bibliographic details and adjust the reader width. The records shown are examples.'],
    ],
    demo: 'papermaster find "impedance control" --limit 5\npapermaster retrieve "How does impedance control handle uncertain contact?"\npapermaster outline 0001',
    guide: 'blob/v1.9.0/browser/README.md',
  },
  revisemaster: {
    shots: [
      ['review', '修订对照', 'Review', '把修订建议和编译后的 PDF 放在一起，逐处核对增删。', 'Check insertions and deletions next to the compiled PDF.'],
      ['progress', '处理进度', 'Progress', '查看批注的领取状态、耗时和最近读取的文件。', 'See whether a comment has been picked up, elapsed time and recent files.'],
      ['source', '源码编辑', 'Source', '并排查看 LaTeX 和 PDF，从大纲切换章节。', 'Edit LaTeX next to the PDF and navigate by section.'],
      ['history', '历史版本', 'History', '选择本地快照，对比文件变化，按需恢复。', 'Compare the current file with a saved revision and restore it if needed.'],
      ['jump', '快速跳转', 'Quick jump', '按 Ctrl + K 查找项目、章节、文件和命令。', 'Press Ctrl + K to find projects, sections, files and commands.'],
    ],
    demo: 'node scripts/agent.mjs check-update',
    guide: 'blob/main/docs/user-guide.md',
  },
  promptmaster: {
    shots: [
      ['library', '模板词库', 'Templates', '按类别浏览，搜索关键词并预览完整模板。', 'Browse by category, search and preview the full template.'],
      ['template', '填写模板', 'Fill in fields', '同名项只填一次，预览中所有对应位置都会更新。', 'Fill in a field once to update every occurrence in the preview.'],
      ['multi', '组合模板', 'Combine', '按选择顺序组合多个模板，一次加入草稿。', 'Add several templates to a draft in the order you selected them.'],
      ['slash', '斜杠搜索', 'Slash search', '输入斜杠和关键词，用方向键选取词条。', 'Type a slash and a keyword, then select a result with the arrow keys.'],
      ['diff', '差异对照', 'Compare', '对照原稿检查新增和删除的文字。', 'Check additions and deletions against your draft.'],
      ['settings', '偏好设置', 'Settings', '自定义外观、快捷键、悬浮球和模型服务。', 'Customize the theme, hotkey, floating button and model provider.'],
    ],
  },
  readingmaster: {
    shots: [
      ['shelf', '书架', 'Shelf', '继续上次阅读，按书名、作者或阅读状态找书。', 'Pick up where you left off or find books by title, author or reading status.'],
      ['type', '排版', 'Typography', '预览纸色、字体、字号、行距和边距。', 'Preview paper colors, type, line spacing and margins.'],
      ['excerpt', '摘录', 'Excerpts', '复制一段或一整页，按需附上书名、作者和章节。', 'Copy a passage or a page with optional title, author and chapter.'],
      ['night', '夜读', 'Night mode', '切换夜间配色后，从当前段落继续阅读。', 'Switch to a dark page and continue from the same passage.'],
    ],
  },
  codexmaster: {
    shots: [
      ['desktop', '电脑控制台', 'PC console', '选择 Codex 或 Antigravity，按项目勾选要共享的会话。图中为示例数据。', 'Choose Codex or Antigravity and select chats to share by project. The preview uses sample data.'],
      ['phone', '手机会话', 'Inbox', '按项目展开会话，筛选未读回复，查看最新进度。', 'Expand project groups, filter unread chats and follow recent progress.'],
      ['limits', '查看额度', 'Usage', '切换到 Antigravity，按模型组查看剩余额度和重置时间。图中为示例数据。', 'Check remaining Antigravity usage and reset times by model group. The figures are examples.'],
      ['notifications', '后台提醒', 'Alerts', '可只在本轮结束时接收提醒，也可同时接收进度更新。', 'Get alerts when a turn ends or include progress updates as well.'],
      ['find', '消息查找', 'Find', '在已载入的消息间切换，定位高亮文字。', 'Jump between matching messages and see the highlighted text.'],
      ['dark', '排版与追问', 'Follow-ups', '阅读表格、代码和公式，在原会话里排队追问。', 'Read tables, code and equations, then queue a follow-up in the same conversation.'],
    ],
  },
};

export const size = (bytes: number) => bytes >= 1048576
  ? (bytes / 1048576).toFixed(2) + ' MiB'
  : (bytes / 1024).toFixed(1) + ' KiB';

function product(tool: EnToolDetail, lang: Lang) {
  const { slug } = tool;
  const release = releases[slug];
  const preview = previews[slug];
  const repo = 'https://github.com/' + release.repo;
  const primary = release.downloads.find(file => file.primary)!;
  const base = lang === 'zh' ? '/tools/' : '/en/tools/';
  const shots = preview.shots.map(([name, zh, en, desc, description]) => ({
    src: `/previews/${slug}/${name}.webp`,
    label: lang === 'zh' ? zh : en,
    caption: lang === 'zh' ? desc : description,
  }));
  const bundle = slug === 'codexmaster';
  const android = slug === 'readingmaster';
  return {
    ...tool, release, repo, primary, shots,
    demo: preview.demo,
    guide: repo + '/' + (preview.guide ?? '#readme'),
    href: base + slug + '/',
    icon: `/icons/${slug}.svg`,
    format: android ? 'Android APK' : bundle ? 'Windows + Android' : 'Windows x64',
    download: android ? (lang === 'zh' ? '下载 APK' : 'Download APK')
      : bundle ? (lang === 'zh' ? '下载完整包' : 'Download ZIP')
      : (lang === 'zh' ? '下载 Windows 版' : 'Download for Windows'),
  };
}

export type Product = ReturnType<typeof product>;

export async function catalog(lang: Lang) {
  const entries = await getCollection('tools');
  const sorted = entries.sort((a, b) => a.data.order - b.data.order);
  const products = sorted.map(({ id, data }) => {
    const slug = id as ToolKey;
    const english = PROFILE_EN.tools.find(t => t.slug === slug);
    const rel = releases[slug];
    if (!rel || !english || data.title !== english.title || data.title !== rel.repo.split('/')[1] ||
        data.platforms.join() !== english.platforms.join() ||
        data.changelog[0]?.version !== rel.version || data.changelog[0]?.date !== rel.updatedAt ||
        new Set(data.changelog.map(c => c.version)).size !== data.changelog.length ||
        data.changelog.map(x => x.version + x.date).join() !== english.changelog.map(x => x.version + x.date).join() ||
        rel.downloads.filter(d => d.primary).length !== 1 ||
        new Set(rel.downloads.map(d => d.filename)).size !== rel.downloads.length ||
        rel.downloads.some(d => d.url !== `https://github.com/${rel.repo}/releases/download/${rel.version}/${d.filename}` ||
          !/^[a-f0-9]{64}$/.test(d.sha256) || !Number.isSafeInteger(d.bytes) || d.bytes < 1)) {
      throw new Error('Inconsistent software release data for ' + id);
    }
    const app = product(lang === 'en' ? english : { ...data, slug }, lang);
    for (const asset of [app.icon, ...app.shots.map(s => s.src)]) {
      if (!existsSync('public' + asset)) throw new Error('Missing software asset ' + asset);
    }
    return app;
  });
  if (products.length !== Object.keys(releases).length) throw new Error('Missing software entry');
  return products;
}
