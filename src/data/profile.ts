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
  slug: string;
  title: string;
  tagline: string;
  category: string;
  platforms: string[];
  version: string;
  status: string;
  updatedAt: string;
  downloads: {
    label: string;
    platform: string;
    filename: string;
    size?: string;
    sha256?: string;
    url?: string;
  }[];
  highlights: string[];
  overview: string;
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
      version: 'v0.9.1',
      status: 'Stable',
      updatedAt: '2026-12-03',
      downloads: [
        {
          label: 'Windows x64 Distribution (.zip)',
          platform: 'Windows',
          filename: 'PaperMaster-0.9.1-win32-x64.zip',
          size: '189.92 MB',
        },
        {
          label: 'Research Agent Skill (.skill)',
          platform: 'Windows',
          filename: 'papermaster.skill',
        },
      ],
      highlights: [
        'Authoritative local SQLite database with immutable PDF storage shared across research projects.',
        'Supports phrase matching, field filtering, and physical-page evidence ranking across desktop UI and CLI.',
        'Ships with a bundled skill for Codex and Claude Code covering prior-work search and citation verification.',
        'Includes built-in doctor diagnostics and snapshot backup/restore utilities.',
      ],
      overview:
        'PaperMaster keeps original PDFs, extracted page text, bibliographic metadata, and authored paper analyses in a single local library, combining a clean desktop application with CLI access for research agents.',
    },
    {
      slug: 'revisemaster',
      title: 'ReviseMaster',
      tagline: 'Local LaTeX authoring and compiled PDF review workbench with built-in Git tracking and agent skills.',
      category: 'Writing',
      platforms: ['Windows'],
      version: 'v1.0.2',
      status: 'Stable',
      updatedAt: '2026-12-12',
      downloads: [
        {
          label: 'Windows x64 Portable Executable (.exe)',
          platform: 'Windows',
          filename: 'ReviseMaster 1.0.2.exe',
          size: '109.71 MB',
        },
        {
          label: 'Agent Connector Skill (.skill)',
          platform: 'Windows',
          filename: 'revisemaster.skill',
        },
      ],
      highlights: [
        'Side-by-side local LaTeX source editing and compiled PDF review tailored for manuscript revision.',
        'Bundles a portable Git runtime to track every revision round and inspect diffs locally.',
        'Detects or provisions local TeX installations and integrates optionally with PaperMaster.',
        'Includes an Agent panel to install connector skills for Codex and Claude Code.',
      ],
      overview:
        'ReviseMaster is a local Windows x64 workbench built for LaTeX paper writing and multi-round peer-review revision, pairing CodeMirror 6 and PDF.js with Git history and agent collaboration.',
    },
    {
      slug: 'promptmaster',
      title: 'PromptMaster',
      tagline: 'Floating prompt organizer triggered by Alt+P with diff comparison and 222 built-in research templates.',
      category: 'Utility',
      platforms: ['Windows'],
      version: 'v0.9.0',
      status: 'Stable',
      updatedAt: '2026-12-13',
      downloads: [
        {
          label: 'Windows x64 Portable Executable (.exe)',
          platform: 'Windows',
          filename: 'PromptMaster-0.9.0.exe',
          size: '98.07 MB',
          sha256: '8c8b741f32713e3b199436959bb31585affad73390795b626d3138aa0a0d67b5',
        },
      ],
      highlights: [
        'Summon or dismiss instantly via Alt+P or floating orb, then copy polished prompts with Ctrl+Enter.',
        'Includes 222 built-in templates (86 research, 80 engineering, 56 writing) searchable inline via /keywords.',
        'Supports line-by-line draft comparison, single-step undo, and fast/deep reasoning modes.',
        'Stores API keys locally with OS-level encryption and supports DeepSeek and OpenAI-compatible endpoints.',
      ],
      overview:
        'PromptMaster is a lightweight floating Windows workbench that helps refine rough notes into structured prompts without switching windows.',
    },
    {
      slug: 'readingmaster',
      title: 'ReadingMaster',
      tagline: 'Minimal offline TXT reader (~72 KB) with no ads, no network permission, and multi-encoding support.',
      category: 'Reading',
      platforms: ['Android'],
      version: 'v1.0.0',
      status: 'Stable',
      updatedAt: '2026-12-17',
      downloads: [
        {
          label: 'Android Package (.apk)',
          platform: 'Android',
          filename: 'ShanYe-1.0.0.apk',
          size: '72 KB',
        },
      ],
      highlights: [
        'Compact ~72 KB APK with zero ads, zero network permission, and no broad storage access.',
        'Supports UTF-8, GB18030 (GBK), Big5, and UTF-16 with automatic Chinese and English chapter parsing.',
        'Includes full-text search with highlight navigation, bookmarks, jump-back history, and volume-key paging.',
        'Provides five paper backgrounds, day/night themes, fine typography controls, and custom TTF/OTF/TTC fonts.',
      ],
      overview:
        'ReadingMaster is a clean offline TXT reader for Android 8.0+ focused on distraction-free long-form reading.',
    },
  ] as EnToolDetail[],
};
