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

export interface EducationItem {
  period: string;
  institution: string;
  college: string;
  major: string;
  degree: string;
  advisor?: {
    name: string;
    url?: string;
  };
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
  kind: string;
  title: string;
  program: string;
  role: string;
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

export interface EnToolSummary {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: string;
  platforms: string[];
  version: string;
  status: string;
  updatedAt: string;
  filename: string;
  size: string;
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
      title: '无人系统安全与异常检测',
      desc: '移动机器人、无人驾驶车辆与网联系统的未知传感器攻击检测、分布外异常识别与控制安全。',
    },
    {
      index: '02',
      title: '具身智能与多智能体自主系统',
      desc: '面向复杂作业环境的具身智能、空间机器人与多无人装备协同控制及资源优化。',
    },
    {
      index: '03',
      title: '计算机视觉与计算摄影',
      desc: '跨场景散景迁移、图像合成、多模态三维语义感知与物理域对抗鲁棒性研究。',
    },
  ] as ResearchInterestItem[],
  education: [
    {
      period: '2027 –',
      institution: '华东理工大学',
      college: '信息科学与工程学院',
      major: '控制科学与工程',
      degree: '硕士（推免，2027 年入学）',
      advisor: {
        name: '唐漾教授',
        url: 'http://www.ytangecust.com/index.html',
      },
    },
    {
      period: '2026',
      institution: '西湖大学',
      college: '工学院',
      major: '科研访问',
      degree: '访问学生',
    },
    {
      period: '2023 – 2027',
      institution: '浙江工业大学',
      college: '信息工程学院 / 健行学院',
      major: '智能科学与技术',
      degree: '学士',
      advisor: {
        name: '张丹教授',
        url: 'https://homepage.zjut.edu.cn/danzhang',
      },
    },
  ] as EducationItem[],
  publications: [
    {
      id: 'fsen-uad',
      authors: ['Y. Wang', 'Z. He', 'Y. Chen', 'D. Zhang*'],
      title: 'FSEN-UAD: A Feature-Structured Enhanced Network for Unknown Sensor Attack Detection in Mobile Robots',
      venue: 'IEEE Transactions on Consumer Electronics',
      year: '2026',
      meta: ['第一作者', 'IEEE 汇刊', '中科院二区', '已见刊'],
    },
    {
      id: 'gsea-uad',
      authors: ['Y. Wang*', 'X. Wang', 'R. Ji'],
      title: 'GSEA-UAD: A Geometric Subspace Enhanced Autoencoder for Unknown Sensor Attack Detection in Autonomous Unmanned Vehicles',
      venue: 'IEEE Sensors Journal',
      year: '2026',
      meta: ['第一作者', '通讯作者', 'IEEE 期刊', '中科院二区', '已见刊'],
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
      meta: ['第一作者', '在投'],
      url: 'https://openreview.net/profile?id=%7EYanze_Wang8',
    },
    {
      id: 'pft3d',
      authors: ['Yujia Zhang', 'Wei Chen', 'Yaochu Jin', 'Xinyu Li', 'Yanwei Zhang', 'Yanze Wang'],
      title: 'PFT3D: Point Fusion Transformer for Incremental Multimodal 3D Semantic Perception',
      venue: 'CVPR 2027 Conference Submission',
      year: '2026',
      meta: ['合作作者', '在投'],
      url: 'https://openreview.net/profile?id=%7EYanze_Wang8',
    },
  ] as PublicationItem[],
  projects: [
    {
      kind: '国家级大创',
      title: '《扩散策略驱动的多无人机无线供能边缘计算网络轨迹与资源联合优化研究》',
      program: '2026 国家级大学生创新创业训练计划立项',
      role: '核心负责人（第 2 负责人）',
    },
    {
      kind: '校“运河杯”',
      title: '《面向智能目标跟踪装备的物理域伪装兼容对抗攻击技术研究》',
      program: '校“运河杯”课外学术科技项目',
      role: '核心负责人（第 2 负责人）',
    },
    {
      kind: '发明专利',
      title: '《一种用于网联车的未知传感器攻击检测方法》',
      program: '国家发明专利申请',
      role: '第 2 申请人',
    },
  ] as ProjectItem[],
  honors: [
    {
      year: '2025',
      title: '浙江省政府奖学金',
      level: '省级',
    },
    {
      year: '2025.02',
      title: '美国大学生数学建模竞赛二等奖（H 奖，队长）',
      level: '国际级',
    },
    {
      year: '2024.09',
      title: '全国大学生数学建模竞赛全国二等奖（队长）',
      level: '国家级',
    },
    {
      year: '2023 – 2027',
      title: '校优秀团干、校优秀团员',
      level: '校级',
    },
    {
      year: '2023 – 2027',
      title: '智能机器人、数学建模、服务外包等学科竞赛奖项多项',
      level: '省 / 校级',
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
      title: 'Autonomous Systems Security & Sensor Attack Detection',
      desc: 'Unknown sensor attack detection, out-of-distribution anomaly identification, and control security for mobile robots and autonomous vehicles.',
    },
    {
      index: '02',
      title: 'Embodied Intelligence & Multi-Agent Autonomous Systems',
      desc: 'Embodied intelligence, space robotics, cooperative control, and joint resource optimization for multi-agent autonomous systems.',
    },
    {
      index: '03',
      title: 'Computer Vision & Computational Photography',
      desc: 'Cross-scene bokeh transfer, image synthesis, incremental multimodal 3D semantic perception, and physical-domain adversarial robustness.',
    },
  ] as ResearchInterestItem[],
  education: [
    {
      period: '2027 –',
      institution: 'East China University of Science and Technology (ECUST)',
      college: 'School of Information Science and Engineering',
      major: 'Control Science and Engineering',
      degree: 'M.Eng. (Incoming, 2027)',
      advisor: {
        name: 'Prof. Yang Tang',
        url: 'http://www.ytangecust.com/index.html',
      },
    },
    {
      period: '2026',
      institution: 'Westlake University',
      college: 'School of Engineering',
      major: 'Academic Visit',
      degree: 'Visiting Student',
    },
    {
      period: '2023 – 2027',
      institution: 'Zhejiang University of Technology (ZJUT)',
      college: 'College of Information Engineering / Jianxing Honors College',
      major: 'Intelligence Science and Technology',
      degree: 'B.Eng.',
      advisor: {
        name: 'Prof. Dan Zhang',
        url: 'https://homepage.zjut.edu.cn/danzhang',
      },
    },
  ] as EducationItem[],
  publications: [
    {
      id: 'fsen-uad',
      authors: ['Y. Wang', 'Z. He', 'Y. Chen', 'D. Zhang*'],
      title: 'FSEN-UAD: A Feature-Structured Enhanced Network for Unknown Sensor Attack Detection in Mobile Robots',
      venue: 'IEEE Transactions on Consumer Electronics',
      year: '2026',
      meta: ['First Author', 'IEEE Transactions', 'CAS Q2', 'Published'],
    },
    {
      id: 'gsea-uad',
      authors: ['Y. Wang*', 'X. Wang', 'R. Ji'],
      title: 'GSEA-UAD: A Geometric Subspace Enhanced Autoencoder for Unknown Sensor Attack Detection in Autonomous Unmanned Vehicles',
      venue: 'IEEE Sensors Journal',
      year: '2026',
      meta: ['First Author', 'Corresponding Author', 'IEEE Journal', 'CAS Q2', 'Published'],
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
      meta: ['First Author', 'Under Review'],
      url: 'https://openreview.net/profile?id=%7EYanze_Wang8',
    },
    {
      id: 'pft3d',
      authors: ['Yujia Zhang', 'Wei Chen', 'Yaochu Jin', 'Xinyu Li', 'Yanwei Zhang', 'Yanze Wang'],
      title: 'PFT3D: Point Fusion Transformer for Incremental Multimodal 3D Semantic Perception',
      venue: 'CVPR 2027 Conference Submission',
      year: '2026',
      meta: ['Co-author', 'Under Review'],
      url: 'https://openreview.net/profile?id=%7EYanze_Wang8',
    },
  ] as PublicationItem[],
  projects: [
    {
      kind: 'National Project',
      title: 'Diffusion-Policy-Driven Joint Trajectory and Resource Optimization for Multi-UAV Wireless-Powered Edge Computing Networks',
      program: '2026 National Undergraduate Innovation & Entrepreneurship Training Program',
      role: 'Co-Lead (2nd Investigator)',
    },
    {
      kind: 'University Project',
      title: 'Physical-Domain Camouflage-Compatible Adversarial Attack Research for Intelligent Target Tracking Systems',
      program: 'ZJUT "Yunhe Cup" Extracurricular Academic Science & Technology Program',
      role: 'Co-Lead (2nd Investigator)',
    },
    {
      kind: 'Patent',
      title: 'An Unknown Sensor Attack Detection Method for Connected Autonomous Vehicles',
      program: 'Chinese Invention Patent Application',
      role: '2nd Inventor',
    },
  ] as ProjectItem[],
  honors: [
    {
      year: '2025',
      title: 'Zhejiang Provincial Government Scholarship',
      level: 'Provincial',
    },
    {
      year: '2025.02',
      title: "COMAP's Mathematical Contest in Modeling (MCM/ICM), Honorable Mention (Team Leader)",
      level: 'International',
    },
    {
      year: '2024.09',
      title: 'China Undergraduate Mathematical Contest in Modeling (CUMCM), Second Prize (Team Leader)',
      level: 'National',
    },
    {
      year: '2023 – 2027',
      title: 'Outstanding Student Cadre & Outstanding League Member',
      level: 'University',
    },
    {
      year: '2023 – 2027',
      title: 'Multiple Awards in Intelligent Robotics, Mathematical Modeling, and Software Engineering',
      level: 'Provincial / University',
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
      subtitle: 'Local Literature Database',
      tagline: 'Local SQLite literature database with immutable PDF storage, physical-page evidence retrieval, Electron desktop UI, and research agent skill.',
      category: 'Literature',
      platforms: ['Windows'],
      version: 'v0.9.1',
      status: 'Stable',
      updatedAt: '2026-12-03',
      filename: 'PaperMaster-0.9.1-win32-x64.zip',
      size: '189.92 MB',
    },
    {
      slug: 'revisemaster',
      title: 'ReviseMaster',
      subtitle: 'LaTeX & PDF Review Workbench',
      tagline: 'Local Windows x64 workbench for LaTeX authoring, compiled PDF review, built-in Git revision tracking, and agent connector workflows.',
      category: 'Writing',
      platforms: ['Windows'],
      version: 'v1.0.2',
      status: 'Stable',
      updatedAt: '2026-12-12',
      filename: 'ReviseMaster 1.0.2.exe',
      size: '109.71 MB',
    },
    {
      slug: 'pptmaster',
      title: 'PPTMaster',
      subtitle: 'PowerPoint Scientific Figure Toolchain',
      tagline: 'CLI-and-skill-first PowerPoint toolchain (pptm) for native vector scientific diagrams with MSAGL layout, orthogonal routing, manual-edit sync, and 600 dpi export.',
      category: 'Figures',
      platforms: ['Windows'],
      version: 'v0.1.0',
      status: 'Beta',
      updatedAt: '2026-12-07',
      filename: 'pptm.exe',
      size: '67.49 MB',
    },
    {
      slug: 'promptmaster',
      title: 'PromptMaster',
      subtitle: 'Floating Prompt Workbench',
      tagline: 'Lightweight Windows floating prompt organizer (Alt+P) with diff review, encrypted local API key storage, and 222 built-in research & engineering templates.',
      category: 'Utility',
      platforms: ['Windows'],
      version: 'v0.9.0',
      status: 'Stable',
      updatedAt: '2026-12-13',
      filename: 'PromptMaster-0.9.0.exe',
      size: '98.07 MB',
    },
    {
      slug: 'readingmaster',
      title: 'ShanYe (ReadingMaster)',
      subtitle: 'Offline TXT Reader',
      tagline: 'Minimal offline Android TXT reader (~72 KB) with zero ads, zero network permission, multi-encoding auto-detection, custom fonts, and five paper palettes.',
      category: 'Reading',
      platforms: ['Android'],
      version: 'v1.0.0',
      status: 'Stable',
      updatedAt: '2026-12-17',
      filename: 'ShanYe-1.0.0.apk',
      size: '72 KB',
    },
  ] as EnToolSummary[],
};
