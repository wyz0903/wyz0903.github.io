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
      tagline: 'Local literature database for PDF physical-page search, analysis notes, and research agent skills.',
      category: 'Literature',
      platforms: ['Windows'],
      overview:
        'PaperMaster is a local-first literature library and evidence store built for research agent collaboration. It keeps original PDFs, extracted physical-page text, bibliographic metadata, and personal reading analyses in one local directory, serving both a clean desktop interface and cross-project CLI workflows.',
      capabilities: [
        'Authoritative local SQLite database paired with immutable PDF storage shared across multiple research projects.',
        'Supports phrase search, bibliographic field filtering, and physical-page evidence ranking across desktop UI and CLI.',
        'Bundles a research agent skill for literature reviews, related work checks, novelty verification, and citation auditing.',
        'Unified Cool Slate Studio design language with Botanical Pine accents and Light / Dark / Follow System theme switching.',
        'Includes built-in library diagnostics, consistent snapshot backups, and restore commands for long-term maintenance.',
      ],
      usage: [
        'Environment: Windows 10 / 11 (64-bit). Run the Windows installer (`PaperMaster-0.10.0-win-x64-setup.exe`, supports custom install directory and preserves your local library across upgrades).',
        'In-App Updates: Choose "Check for Updates" in the desktop menu to query GitHub Releases and download verified installers.',
        'Agent Update Discovery: Run `papermaster check-update` from the CLI for structured version status, enabling AI agents to detect desktop and skill updates automatically.',
      ],
      changelog: [
        {
          version: 'v0.10.0',
          date: '2026-12-18',
          notes: [
            'Unified the Master Series Cool Slate Studio visual design language with Botanical Pine accents and the new `Pa.` brand mark.',
            'Added Light / Dark / Follow System theme switching with persisted preferences and flash-free startup.',
            'Migrated Windows distribution to a native NSIS local installer (discontinuing zip portable archives) while preserving local libraries.',
          ],
        },
        {
          version: 'v0.9.2',
          date: '2026-12-17',
          notes: [
            'Open-sourced on GitHub with standardized release naming and SHA-256 verification.',
            'Added in-app update detection and verified package download in the desktop app.',
            'Added CLI `check-update` command and skill guidance for AI agent update discovery.',
          ],
        },
      ],
    },
    {
      slug: 'revisemaster',
      title: 'ReviseMaster',
      tagline: 'Local LaTeX authoring and compiled PDF review workbench with built-in Git tracking and agent skills.',
      category: 'Writing',
      platforms: ['Windows'],
      overview:
        'ReviseMaster is a local Windows workbench designed for academic LaTeX authoring and multi-round peer-review revision. It combines source editing, compiled PDF inspection, and local Git revision history in one workspace, while exposing a structured collaboration protocol for coding and writing agents.',
      capabilities: [
        'Side-by-side local LaTeX source editing and compiled PDF review with outline jump and diff inspection.',
        'Bundles a portable Git runtime to track every revision round and compare manuscript edits locally.',
        'Provides TeX environment detection and setup, plus optional integration with a local PaperMaster library.',
        'Includes an Agent panel to install the connector skill so AI agents can collaborate cleanly on revisions.',
        'Features the unified Master Series Cool Slate Studio interface with Academic Cobalt accents and full Light / Dark / Follow System theme switching.',
      ],
      usage: [
        'Environment: Windows 10 / 11 (64-bit). Run the Windows installer (`ReviseMaster-1.1.0-win-x64-setup.exe`, supports custom install directory) and select or configure a local TeX distribution on first launch.',
        'In-App Updates: Click "Check for Updates" in the workbench or system tray to check GitHub Releases and download verified installers.',
        'Agent Update Discovery: Exposes an update-check endpoint in the agent protocol and skill guide so connected AI agents can detect new releases.',
      ],
      changelog: [
        {
          version: 'v1.1.0',
          date: '2026-12-18',
          notes: [
            'Unified the Master Series visual design language across the top chrome, navigation, dialogs, and new `Re.` brand mark.',
            'Added full Light / Dark / Follow System dark mode covering CodeMirror 6 LaTeX highlighting, PDF stage canvas, and all modals.',
            'Migrated Windows distribution to a native NSIS local installer (discontinuing portable executables) while preserving user data and revision history.',
          ],
        },
        {
          version: 'v1.0.3',
          date: '2026-12-17',
          notes: [
            'Open-sourced on GitHub with standardized portable packaging and SHA-256 checksums.',
            'Added workbench and tray update checks with verified release package downloads.',
            'Added agent-accessible update discovery in the connector protocol and skill documentation.',
          ],
        },
      ],
    },
    {
      slug: 'promptmaster',
      title: 'PromptMaster',
      tagline: 'Floating prompt organizer triggered by Alt+P with diff comparison and built-in research templates.',
      category: 'Utility',
      platforms: ['Windows'],
      overview:
        'PromptMaster is a lightweight floating Windows prompt organizer designed to stay out of the way until needed. Summon it from any window via a global hotkey, turn rough notes into structured prompts, inspect line-by-line edits, and copy back with a single shortcut.',
      capabilities: [
        'Instant global hotkey (Alt+P) and floating orb access with one-key copy and dismiss.',
        'Built-in prompt library covering research, engineering, and writing workflows, with slash-command lookup and personal favorites.',
        'Supports line-by-line draft diff review, single-step undo, and fast or deep reasoning mode switching.',
        'Keeps templates and history strictly local with OS-encrypted API key storage for DeepSeek and OpenAI-compatible endpoints.',
      ],
      usage: [
        'Environment: Windows 10 / 11 (64-bit). Run the Windows installer (`PromptMaster-0.10.0-win-x64-setup.exe`, supports custom install directory) and configure your model API key in Settings.',
        'In-App Updates: Use "Check for Updates" in Settings or the system tray menu to check GitHub Releases and download verified installers.',
        'Local Data: Settings and personal templates persist in the local user profile directory across upgrades and uninstalls.',
      ],
      changelog: [
        {
          version: 'v0.10.0',
          date: '2026-12-18',
          notes: [
            'Unified the Master Series Cool Slate Studio visual design language across Light and Dark modes with Editorial Vermilion accents and the new `Pr.` brand mark.',
            'Migrated Windows distribution to a native NSIS local installer (discontinuing portable executables) with reliable login-item startup and preserved local settings.',
          ],
        },
        {
          version: 'v0.9.1',
          date: '2026-12-17',
          notes: [
            'Open-sourced on GitHub with standardized release naming and SHA-256 checksums.',
            'Added in-app and system tray update checking with verified package download.',
          ],
        },
      ],
    },
    {
      slug: 'readingmaster',
      title: 'ReadingMaster',
      tagline: 'Minimal offline TXT reader with zero ads, multi-encoding support, and customizable typography.',
      category: 'Reading',
      platforms: ['Android'],
      overview:
        'ReadingMaster is a clean local TXT reader for Android designed for distraction-free long-form reading. It imports user-selected text files through the system picker into private local storage with no ads, no broad storage permissions, and fully offline reading.',
      capabilities: [
        'Automatically handles common Chinese and Unicode encodings with manual override and intelligent chapter detection.',
        'Includes exact full-text search with match navigation, bookmarks, jump-back history, and volume-key paging.',
        'Offers multiple eye-friendly paper palettes, day and night themes, fine typography controls, and external font imports.',
        'Lightweight footprint with minimal permissions and zero bundled advertisements.',
      ],
      usage: [
        'Environment: Android 8.0 and above. Install the signed APK and import local TXT files from the bookshelf.',
        'In-App Updates: Everyday reading makes zero network requests; manually tapping "Check for Updates" in Settings checks GitHub Releases and guides downloading the signed update APK.',
      ],
      changelog: [
        {
          version: 'v1.1.1',
          date: '2026-12-17',
          notes: [
            'Open-sourced on GitHub with standardized signed APK releases and SHA-256 checksums.',
            'Added manual "Check for Updates" in Settings to detect new GitHub Releases and launch updates.',
          ],
        },
      ],
    },
    {
      slug: 'codexmaster',
      title: 'CodexMaster',
      tagline: 'Follow Codex tasks on Android and queue replies on your Windows PC over a trusted local network.',
      category: 'Developer tools',
      platforms: ['Windows', 'Android'],
      overview:
        'CodexMaster lets you check a running task from your phone and send a follow-up without interrupting it. Choose which conversations to share on your Windows PC, then pair your Android device over the same local network. Your phone connects directly to your PC and needs no ChatGPT sign-in.',
      capabilities: [
        'Group conversations by project on the PC. Search titles, filter unread messages and receive optional reply notifications on Android.',
        'Read progress updates and final answers with Markdown, syntax highlighting and equations. Switch to the original text to copy it.',
        'Grant read-only access or allow queued replies. A separate permission lets a device browse local titles, select conversations and start new tasks when sending is enabled.',
        'Choose a project, model and reasoning effort for a new task. Approvals for existing tasks stay on the PC.',
      ],
      usage: [
        'Sign in to Codex on Windows x64 and keep the PC awake and online. Extract the entire ZIP, run CodexMaster.exe and install the included APK on Android 9 or later. The separate APK download is identical.',
        'Connect both devices to the same trusted IPv4 subnet. Select conversations, enable forwarding, scan the pairing code and confirm the six digits on your PC. Do not expose the ports to the internet.',
        'A queued message may wait until the desktop conversation is open. Check the queue before resending. Updates are available on GitHub Releases.',
      ],
      changelog: [
        {
          version: 'v1.2.1',
          date: '2026-12-20',
          notes: [
            'First public release with the Windows tray app, signed Android package and SHA-256 checksums.',
            'Desktop multiple-choice replies appear as questions and answers on the phone. The original conversation stays intact.',
          ],
        },
      ],
    },
  ] as EnToolDetail[],
};
