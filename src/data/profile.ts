import type { ToolKey } from './previews';

export interface TimelineAffiliation {
  years: string;
  institution: string;
  college: string;
  major: string;
  degree: string;
  advisorLabel: string;
  advisorName: string;
  advisorUrl: string;
}

export interface PublicationItem {
  id: string;
  authors: string[];
  title: string;
  venue: string;
  year: string;
  meta: string[];
  url?: string;
}

export interface ProjectItem {
  year: string;
  title: string;
  detail: string;
  level: string;
}

export interface HonorItem {
  year: string;
  title: string;
  level: string;
}

export interface ExchangeItem {
  year: string;
  title: string;
  detail?: string;
}

export interface ResearchInterestItem {
  index: string;
  title: string;
  desc: string;
}

export interface EnToolDetail {
  slug: ToolKey;
  title: string;
  tagline: string;
  category: string;
  platforms: string[];
  overview: string;
  capabilities: string[];
  usage: string[];
  changelog: {
    version: string;
    date: string;
    notes: string[];
  }[];
}

export const PROFILE_ZH = {
  name: '王彦泽',
  affiliations: [
    {
      years: '2027 –',
      institution: '华东理工大学',
      college: '信息科学与工程学院',
      major: '控制科学与工程',
      degree: '硕士',
      advisorLabel: '导师：',
      advisorName: '唐漾教授',
      advisorUrl: 'http://www.ytangecust.com/index.html',
    },
    {
      years: '2023 – 2027',
      institution: '浙江工业大学',
      college: '信息工程学院 / 健行学院',
      major: '智能科学与技术',
      degree: '学士',
      advisorLabel: '导师：',
      advisorName: '张丹教授',
      advisorUrl: 'https://homepage.zjut.edu.cn/danzhang',
    },
  ] as TimelineAffiliation[],
  bioText:
    '王彦泽，中共党员，获省政府奖学金、校优秀团干等荣誉。本科期间师从张丹教授，长期参与科研工作，以第一作者在IEEE Transactions on Consumer Electronics等IEEE汇刊、期刊及会议发表多篇学术论文；以一作或合作身份参与两项CVPR等计算机领域顶级会议相关研究工作。带队取得数学建模国赛和美赛国家级奖项在内的多项竞赛奖项。作为核心成员参与多项国家级大创、校“运河杯”等科技、学术项目。现推免至华东理工大学，师从唐漾教授。',
  researchInterests: [
    {
      index: '01',
      title: '无人系统异常检测和容错控制',
      desc: '面向移动机器人、无人驾驶车辆与网联系统的未知传感器攻击检测、分布外异常识别与容错安全控制。',
    },
    {
      index: '02',
      title: '空间机器人控制和具身智能',
      desc: '面向空间机器人动力学建模、运动控制及具身智能感知与决策方法研究。',
    },
    {
      index: '03',
      title: '计算机视觉与计算摄影',
      desc: '跨场景散景迁移、图像合成与增量式多模态三维语义感知研究。',
    },
  ] as ResearchInterestItem[],
  publications: [
    {
      id: 'fsen-uad',
      authors: ['Y. Wang', 'Z. He', 'Y. Chen', 'D. Zhang*'],
      title: 'FSEN-UAD: A Feature-Structured Enhanced Network for Unknown Sensor Attack Detection in Mobile Robots',
      venue: 'IEEE Transactions on Consumer Electronics',
      year: '2026',
      meta: ['第一作者', 'IEEE 汇刊', '中科院二区', 'JCR Q1'],
    },
    {
      id: 'gsea-uad',
      authors: ['Y. Wang*', 'X. Wang', 'R. Ji'],
      title: 'GSEA-UAD: A Geometric Subspace Enhanced Autoencoder for Unknown Sensor Attack Detection in Autonomous Unmanned Vehicles',
      venue: 'IEEE Sensors Journal',
      year: '2026',
      meta: ['第一作者', '通讯作者', 'IEEE 期刊', '中科院二区', 'JCR Q1'],
    },
    {
      id: 'iciea-2025',
      authors: ['Y. Wang', 'Z. He', 'D. Zhang*'],
      title: 'Unknown Attack Detection via Hierarchical Feature Fusion in Mobile Robot Systems',
      venue: '2025 IEEE 20th Conference on Industrial Electronics and Applications (ICIEA), China, pp. 1–5',
      year: '2025',
      meta: ['第一作者', 'IEEE 会议', '口头报告'],
    },
  ] as PublicationItem[],
  submissions: [
    {
      id: 'bokehrelay',
      authors: ['Yanze Wang', 'Ruixi Ji', 'Yihang Song'],
      title: 'BokehRelay: Cross-Scene Bokeh Transfer from a Single Reference Photograph',
      venue: 'CVPR 2027 Conference Submission',
      year: '2026',
      meta: ['第一作者', 'CVPR', '在投'],
      url: 'https://openreview.net/profile?id=%7EYanze_Wang8',
    },
    {
      id: 'pft3d',
      authors: ['Yujia Zhang', 'Wei Chen', 'Yaochu Jin', 'Xinyu Li', 'Yanwei Zhang', 'Yanze Wang'],
      title: 'PFT3D: Point Fusion Transformer for Incremental Multimodal 3D Semantic Perception',
      venue: 'CVPR 2027 Conference Submission',
      year: '2026',
      meta: ['合作作者', 'CVPR', '在投'],
      url: 'https://openreview.net/profile?id=%7EYanze_Wang8',
    },
  ] as PublicationItem[],
  projects: [
    {
      year: '2026',
      title: '《扩散策略驱动的多无人机无线供能边缘计算网络轨迹与资源联合优化研究》',
      detail: '大学生创新创业训练计划立项 · 第 2 负责人',
      level: '国家级',
    },
    {
      year: '2025',
      title: '《一种用于网联车的未知传感器攻击检测方法》',
      detail: '第 2 申请人',
      level: '发明专利',
    },
  ] as ProjectItem[],
  honors: [
    {
      year: '2026',
      title: '浙江省政府奖学金',
      level: '省级',
    },
    {
      year: '2025',
      title: '美国大学生数学建模竞赛二等奖（H 奖，队长）',
      level: '国际级',
    },
    {
      year: '2025',
      title: '校优秀团干',
      level: '校级',
    },
    {
      year: '2024',
      title: '全国大学生数学建模竞赛全国二等奖（队长）',
      level: '国家级',
    },
  ] as HonorItem[],
  exchanges: [
    {
      year: '2026',
      title: '西湖大学工学院访问学生',
      detail: '于西湖大学工学院开展科研访问与学术交流',
    },
    {
      year: '2025',
      title: 'IEEE/RSJ IROS 2025 口头报告与海报交流',
      detail: '作为代讲在 IROS 2025 完成口头报告与海报展示交流',
    },
    {
      year: '2025',
      title: 'IEEE ICIEA 2025 参会并作口头报告',
      detail: '代表第一作者论文进行现场学术汇报',
    },
  ] as ExchangeItem[],
};

export const PROFILE_EN = {
  name: 'Yanze Wang',
  affiliations: [
    {
      years: '2027 –',
      institution: 'East China University of Science and Technology',
      college: 'School of Information Science and Engineering',
      major: 'Control Science and Engineering',
      degree: 'M.Eng.',
      advisorLabel: 'Advisor: ',
      advisorName: 'Prof. Yang Tang',
      advisorUrl: 'http://www.ytangecust.com/index.html',
    },
    {
      years: '2023 – 2027',
      institution: 'Zhejiang University of Technology',
      college: 'College of Information Engineering / Jianxing Honors College',
      major: 'Intelligence Science and Technology',
      degree: 'B.Eng.',
      advisorLabel: 'Advisor: ',
      advisorName: 'Prof. Dan Zhang',
      advisorUrl: 'https://homepage.zjut.edu.cn/danzhang',
    },
  ] as TimelineAffiliation[],
  bioText:
    'Yanze Wang is an undergraduate student majoring in Intelligence Science and Technology at Zhejiang University of Technology (ZJUT), advised by Prof. Dan Zhang, and has received honors including the Zhejiang Provincial Government Scholarship and Outstanding Student Cadre. During his undergraduate studies, he has been actively engaged in academic research, publishing multiple first-authored papers in IEEE journals and conferences such as IEEE Transactions on Consumer Electronics and IEEE Sensors Journal, while also contributing as first author or co-author to two submissions targeting CVPR 2027. He has led teams to national and international awards in mathematical modeling competitions (CUMCM and MCM/ICM) and served as a core member in national undergraduate innovation programs and university research projects. He has been admitted with exemption to East China University of Science and Technology (ECUST) for graduate studies starting in 2027 under the supervision of Prof. Yang Tang.',
  researchInterests: [
    {
      index: '01',
      title: 'Anomaly Detection and Fault-Tolerant Control for Unmanned Systems',
      desc: 'Unknown sensor attack detection, out-of-distribution anomaly identification, and fault-tolerant control for mobile robots and autonomous vehicles.',
    },
    {
      index: '02',
      title: 'Space Robotics Control and Embodied Intelligence',
      desc: 'Dynamics modeling, motion control, and embodied perception-and-decision methods for space robotic systems.',
    },
    {
      index: '03',
      title: 'Computer Vision and Computational Photography',
      desc: 'Cross-scene bokeh transfer, image synthesis, and incremental multimodal 3D semantic perception.',
    },
  ] as ResearchInterestItem[],
  publications: [
    {
      id: 'fsen-uad',
      authors: ['Y. Wang', 'Z. He', 'Y. Chen', 'D. Zhang*'],
      title: 'FSEN-UAD: A Feature-Structured Enhanced Network for Unknown Sensor Attack Detection in Mobile Robots',
      venue: 'IEEE Transactions on Consumer Electronics',
      year: '2026',
      meta: ['First Author', 'IEEE Transactions', 'CAS Q2', 'JCR Q1'],
    },
    {
      id: 'gsea-uad',
      authors: ['Y. Wang*', 'X. Wang', 'R. Ji'],
      title: 'GSEA-UAD: A Geometric Subspace Enhanced Autoencoder for Unknown Sensor Attack Detection in Autonomous Unmanned Vehicles',
      venue: 'IEEE Sensors Journal',
      year: '2026',
      meta: ['First Author', 'Corresponding Author', 'IEEE Journal', 'CAS Q2', 'JCR Q1'],
    },
    {
      id: 'iciea-2025',
      authors: ['Y. Wang', 'Z. He', 'D. Zhang*'],
      title: 'Unknown Attack Detection via Hierarchical Feature Fusion in Mobile Robot Systems',
      venue: '2025 IEEE 20th Conference on Industrial Electronics and Applications (ICIEA), China, pp. 1–5',
      year: '2025',
      meta: ['First Author', 'IEEE Conference', 'Oral Presentation'],
    },
  ] as PublicationItem[],
  submissions: [
    {
      id: 'bokehrelay',
      authors: ['Yanze Wang', 'Ruixi Ji', 'Yihang Song'],
      title: 'BokehRelay: Cross-Scene Bokeh Transfer from a Single Reference Photograph',
      venue: 'CVPR 2027 Conference Submission',
      year: '2026',
      meta: ['First Author', 'CVPR', 'Under Review'],
      url: 'https://openreview.net/profile?id=%7EYanze_Wang8',
    },
    {
      id: 'pft3d',
      authors: ['Yujia Zhang', 'Wei Chen', 'Yaochu Jin', 'Xinyu Li', 'Yanwei Zhang', 'Yanze Wang'],
      title: 'PFT3D: Point Fusion Transformer for Incremental Multimodal 3D Semantic Perception',
      venue: 'CVPR 2027 Conference Submission',
      year: '2026',
      meta: ['Co-author', 'CVPR', 'Under Review'],
      url: 'https://openreview.net/profile?id=%7EYanze_Wang8',
    },
  ] as PublicationItem[],
  projects: [
    {
      year: '2026',
      title: 'Diffusion-Policy-Driven Joint Trajectory and Resource Optimization for Multi-UAV Wireless-Powered Edge Computing Networks',
      detail: 'Undergraduate Innovation & Entrepreneurship Training Program · 2nd Investigator',
      level: 'National',
    },
    {
      year: '2025',
      title: 'An Unknown Sensor Attack Detection Method for Connected Autonomous Vehicles',
      detail: '2nd Inventor',
      level: 'Patent',
    },
  ] as ProjectItem[],
  honors: [
    {
      year: '2026',
      title: 'Zhejiang Provincial Government Scholarship',
      level: 'Provincial',
    },
    {
      year: '2025',
      title: "COMAP's Mathematical Contest in Modeling (MCM/ICM), Honorable Mention (Team Leader)",
      level: 'International',
    },
    {
      year: '2025',
      title: 'Outstanding Student Cadre',
      level: 'University',
    },
    {
      year: '2024',
      title: 'China Undergraduate Mathematical Contest in Modeling (CUMCM), Second Prize (Team Leader)',
      level: 'National',
    },
  ] as HonorItem[],
  exchanges: [
    {
      year: '2026',
      title: 'Visiting Student, School of Engineering, Westlake University',
      detail: 'Academic visit and collaborative research exchange',
    },
    {
      year: '2025',
      title: 'Oral & Poster Presentation at IEEE/RSJ IROS 2025',
      detail: 'Presented on behalf of authors at IROS 2025',
    },
    {
      year: '2025',
      title: 'Oral Presentation at IEEE ICIEA 2025',
      detail: 'Presented first-authored conference paper on-site',
    },
  ] as ExchangeItem[],
  tools: [
    {
      slug: 'papermaster',
      title: 'PaperMaster',
      tagline: 'Local library for research agents, with full-text downloads, source search, and section navigation.',
      category: 'Research library',
      platforms: ['Windows'],
      overview: 'Search local papers with English research questions and locate abstracts, sections and source pages. Confirm a list in chat to import direct public full texts; publisher sign-in uses the browser extension. The desktop, CLI and agent skill share one library.',
      capabilities: [
        'Search with English research questions or known terms and inspect source passages and physical page numbers. Offline retrieval and page layout models are included.',
        'Confirm a download list once in chat to check each file and report each import. Direct public files need no browser extension. Publisher sign-in uses your existing access through the Edge or Chrome extension, which supports nine platforms including IEEE Xplore and ScienceDirect.',
        'Mix public files and publisher sources in one list. Missing browser components immediately pause the browser-dependent work while completed imports stay in place. Resume the same list after restoring the connection.',
        'Extract titles, authors, publication details, abstracts and keywords from Chinese and English papers. The reader shows source abstracts and pages; agents can navigate sections, figures, tables, equations and continued paragraphs.',
        'Combine publication year, author, venue and import date filters. Export citations as BibTeX or exchange share bundles. Resize the reader and back up or restore the library.',
      ],
      usage: [
        'Run the Windows x64 installer and select Codex or Claude Code to install or update its skill. Restart terminals and agent clients afterward. The CLI is included and no separate Python installation is needed. Press Ctrl + O or drop PDFs into the app.',
        'Give selected papers to your agent, review their titles and sources, then confirm the list in chat. Direct public files download without a browser extension. Configure the extension when publisher sign-in is needed.',
        'For publisher sign-in, choose Edge or Chrome in School access, close that browser and select Install or update browser components. Enable Developer mode on its extensions page and load %LOCALAPPDATA%\\PaperMaster\\extension. Reload existing extensions. The Edge store version is not yet available.',
        'Choose your institution and an initial platform, then select Save and go to sign-in. Complete sign-in and verification in the same browser. Full-text access depends on your institutional or personal subscription. The guide lists all nine platforms and setup steps.',
        'For other clients, get the skill package from Help. The standalone skill requires PaperMaster. Uninstalling removes only unchanged skill files managed by the installer; personal edits, manually installed skills and the library are preserved.',
        'Back up with the installed version before upgrading. From 1.0.0, keep the original library, set PAPERMASTER_LIBRARY to a new empty directory before first launch and import the papers you need. Previous catalog edits and history remain in the old library. A writable open upgrades schema 5 to schema 6; existing schema 6 libraries open directly.',
      ],
      changelog: [
        { version: 'v1.9.0', date: '2027-01-01', notes: ['Select Codex or Claude Code skills during installation. The CLI is included and no separate Python installation is needed. First-use shortcuts open document import, agent setup and School access.', 'Direct public full texts download without an extension. Mixed lists retain completed imports and immediately pause browser-dependent work when components are missing. Resume the same list after restoring access. Publisher sign-in still requires the extension.', 'Improved matching of preprints and published versions. Uninstalling removes only unchanged installer-managed skill files and preserves personal edits and manually installed skills. Database schema remains at 6 and share bundles at format 3.'] },
        { version: 'v1.8.0', date: '2026-12-27', notes: ['The download queue supports IEEE Xplore, ScienceDirect, Springer Nature Link, Nature, Wiley, ACM, ACS, Taylor & Francis and SAGE. A sign-in interruption on one platform leaves independent sources available.', 'Added institution and initial platform selection, guided institutional sign-in and browser component setup. Update the browser extension and agent skill. Database schema remains at version 6.'] },
        { version: 'v1.7.1', date: '2026-12-27', notes: ['Confirm a list once in chat to download papers in the background and report each import. Edge can start on demand and exit when its queue is complete and unattended. Added combined catalog filters and scoped the agent skill to academic literature tasks.'] },
        { version: 'v1.6.0', date: '2026-12-26', notes: ['Added Chinese and English metadata extraction, source abstracts and section navigation, including figures, tables, equations and continued paragraphs. Share bundles use format 3; the previous analysis batches and findings commands were removed.', 'Uses database schema 6. Upgrades from 1.0.0 require a separate library and new paper imports. A writable open upgrades schema 5.'] },
        { version: 'v1.0.0', date: '2026-12-23', notes: ['Added offline research question retrieval, agent analysis batches and links between findings, premises and source evidence. Both retrieval models and the agent skill are included.', 'Uses a new database format and share bundle format 2. Back up the old library before upgrading from 0.x and select a new library directory before first launch.'] },
        { version: 'v0.12.0', date: '2026-12-21', notes: ['Explore ideas across fields from a question or paper. Filter indirect connections and inspect the intermediate paper behind each lead.'] },
        { version: 'v0.11.1', date: '2026-12-20', notes: ['Reduced installer size and cleaned up partial downloads after interrupted updates.'] },
        { version: 'v0.11.0', date: '2026-12-20', notes: ['Added drag and drop, highlighted page matches and batch citation export. Made indexing and broad searches faster and deferred loading full records and analyses.'] },
        { version: 'v0.10.0', date: '2026-12-18', notes: ['Added light, dark and system themes and a Windows installer that preserves local libraries.'] },
        { version: 'v0.9.2', date: '2026-12-18', notes: ['First open-source release with desktop and CLI update checks, package verification and an agent skill.'] },
      ],
    },
    {
      slug: 'revisemaster',
      title: 'ReviseMaster',
      tagline: 'Local LaTeX review workbench for PDF annotations, agent edits, and side-by-side diff approval.',
      category: 'Manuscript review',
      platforms: ['Windows'],
      overview: 'Keep the source, compiled pages and proposed edits side by side. Collect comments, send them to a connected agent in a batch and review the changes before accepting them.',
      capabilities: [
        'Compare proposals against the original and preview the typeset result before accepting an edit.',
        'Press Ctrl + Enter to save a draft, or Ctrl + Shift + Enter to send the current comment with all drafts. Track the active note, elapsed time and progress in the review panel.',
        'Compare snapshots and Git revisions, restore files and optionally connect a PaperMaster library.',
      ],
      usage: [
        'Install the app on Windows x64. Git is included. Select or set up a TeX distribution before compiling.',
        'Install the skill in the Agent panel. Copy the connection instructions to your Antigravity, Codex or Claude chat and grant access to the current project.',
      ],
      changelog: [
        { version: 'v1.3.0', date: '2026-12-21', notes: ['Added Antigravity connection instructions, a batch view with locations and files, and a copyable review record.'] },
        { version: 'v1.2.0', date: '2026-12-20', notes: ['Added quick navigation, paged search, batch feedback and a wider review panel. See when a task is picked up, which files were read and the reported stage. Improved large projects and theme persistence.'] },
        { version: 'v1.1.0', date: '2026-12-18', notes: ['Added system-aware themes for the editor and PDF canvas, plus an installer that preserves settings and history.'] },
        { version: 'v1.0.3', date: '2026-12-18', notes: ['First open-source release with update checks in the workbench, tray and agent connector.'] },
      ],
    },
    {
      slug: 'promptmaster',
      title: 'PromptMaster',
      tagline: 'Floating Windows prompt editor with variable templates, slash search, and model-assisted diffs.',
      category: 'Prompt editor',
      platforms: ['Windows'],
      overview: 'Open a small editor over the app you are using. Type a slash to find a template, fill in the fields and copy your draft. Connect a model to refine the text and compare edits with the original.',
      capabilities: [
        'Combine reusable instructions, fill in the details and preview the entire prompt. Templates and drafts work offline.',
        'Use Tab or Shift + Tab to jump between fields and Ctrl + Shift + C to copy. Press Ctrl + Shift + T in an empty new task to recover the previous draft.',
        'Choose fast or deep mode. If a response stops partway through, the text received so far stays available.',
      ],
      usage: [
        'Install on Windows x64. Press Alt + P or click the floating button. Editing, templates and copying work without an API key.',
        'Model-assisted editing sends the draft to your configured provider. Choose DeepSeek or a compatible endpoint and optionally keep the key for this session only. Check for updates in Settings or the tray.',
      ],
      changelog: [
        { version: 'v0.12.0', date: '2026-12-21', notes: ['Preview a combined prompt before inserting it. Fill repeated fields once and leave the rest for later.'] },
        { version: 'v0.11.1', date: '2026-12-20', notes: ['Fixed a pause when comparing drafts with long final paragraphs and no trailing newline.'] },
        { version: 'v0.11.0', date: '2026-12-20', notes: ['Deferred editor startup and added field navigation, ordered template selection and draft recovery. Improved long diffs, streaming and multi-display placement.'] },
        { version: 'v0.10.0', date: '2026-12-18', notes: ['Updated themes, the floating editor and Windows installer while keeping preferences and personal templates.'] },
        { version: 'v0.9.1', date: '2026-12-17', notes: ['First open-source release with verified downloads and update checks from Settings and the tray.'] },
      ],
    },
    {
      slug: 'readingmaster',
      title: 'ReadingMaster',
      tagline: 'Offline Android TXT reader with bulk import, shelf filters, full-text search, and excerpts.',
      category: 'Offline reader',
      platforms: ['Android'],
      overview: 'Import several TXT files at once. Find a book by reading status or title, adjust the type and paper color, then return to your place after following a bookmark or search result.',
      capabilities: [
        'Filter your local TXT library by reading status and adjust type size, line spacing and paper color.',
        'Search a chapter or the whole book and move between highlighted matches. Copy a passage or a full page, optionally including title, author and chapter.',
        'Import fonts and adjust type size, spacing, indentation and margins. Turn pages with volume keys or a keyboard and keep your position when switching themes.',
      ],
      usage: [
        'Install the APK on Android 8.0 or later. Tap + on the shelf to select local TXT files. Reading, search, bookmarks and excerpts work offline.',
        'Check for updates manually in Settings. Install over the existing app to retain your shelf. Uninstalling or clearing app data removes imported copies, bookmarks and progress. Original files stay on your device.',
      ],
      changelog: [
        { version: 'v1.3.1', date: '2026-12-21', notes: ['Matched the shelf, controls and progress indicators to the amber launcher icon, with darker text on light backgrounds.'] },
        { version: 'v1.3.0', date: '2026-12-21', notes: ['Updated the launcher icon and added reading status controls to the shelf. Search by title and author together.'] },
        { version: 'v1.2.0', date: '2026-12-20', notes: ['Added bulk import, shelf filters, chapter search and excerpts with source details. Removed the 1,000-result limit and improved long-text layout, page turns and progress saving.'] },
        { version: 'v1.1.1', date: '2026-12-17', notes: ['First open-source release with a signed APK, checksums and manual update checks.'] },
      ],
    },
    {
      slug: 'codexmaster',
      title: 'CodexMaster',
      tagline: 'Follow Codex and Antigravity chats, check usage, get alerts and reply from your phone.',
      category: 'PC companion',
      platforms: ['Windows', 'Android'],
      overview: 'Connect your Android phone directly to your Windows PC over a trusted local network. Follow Codex and Antigravity desktop chats, get an alert when a turn ends and tap it to reply in the same conversation.',
      capabilities: [
        'Switch between Codex and Antigravity, expand project groups, filter unread chats and search messages. Copy code blocks or switch between formatted and original text.',
        'Choose which apps each phone can access and whether it can send messages, select chats and check remaining usage and reset times.',
        'Codex queues follow-ups in the original chat. You can read Antigravity chats directly. Enable the local connector to send messages or start chats, and sign in to the Antigravity CLI to check usage.',
        'Get Android alerts when a turn ends, with optional progress updates. The app catches up on retained alerts after reconnecting. Battery restrictions and force stops can delay notifications.',
      ],
      usage: [
        'Sign in to your desktop apps on Windows x64 and keep the PC awake and online. Extract the entire ZIP and run CodexMaster.exe. Install the matching APK on Android 9 or later.',
        'Connect both devices to the same trusted IPv4 subnet. Select chats, enable forwarding, scan the QR code and confirm the six digits on your PC. If scanning fails, use the pairing link. Keep the ports off the public internet.',
        'Antigravity access is off by default. Grant it to each phone under My Devices on the PC. Enable turn notifications in the Antigravity connection settings for full end-of-turn alerts.',
        'Update both devices together. Let tasks started on the phone finish, quit the old tray app and launch the new copy from a fresh folder. Install the APK over the existing app to keep your pairing.',
      ],
      changelog: [
        { version: 'v1.6.1', date: '2026-12-29', notes: ['Added Antigravity desktop support. Browse chats by app and project and check usage on both devices. Project groups replace pinned chats. Android alerts distinguish completed, interrupted and failed turns and catch up after reconnecting. Update both the PC app and the APK.'] },
        { version: 'v1.4.1', date: '2026-12-21', notes: ['View remaining usage and reset times above the conversation list on the PC and authorized phones. Recover a stale usage connection independently and align both windows on narrow screens.'] },
        { version: 'v1.4.0', date: '2026-12-21', notes: ['Check remaining Codex usage and reset times in Settings. Access on a paired phone requires separate permission on the PC.'] },
        { version: 'v1.3.0', date: '2026-12-20', notes: ['Added pinned conversations, message search and in-memory drafts. Improved startup, concurrent reads, pairing and queue confirmation while reducing repeat transfers.'] },
        { version: 'v1.2.1', date: '2026-12-20', notes: ['First public release with a Windows tray app, signed Android client and a readable view of multiple-choice answers.'] },
      ],
    },
  ] as EnToolDetail[],
};
