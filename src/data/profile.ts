export interface EducationItem {
  period: string;
  institution: string;
  institutionEn: string;
  department: string;
  degree: string;
  advisor?: {
    name: string;
    url?: string;
  };
  note?: string;
}

export interface PublicationItem {
  id: string;
  authors: string[];
  title: string;
  venue: string;
  year: string;
  type: 'journal' | 'conference';
  tags: string[];
  summary: string;
  role: string;
}

export interface ProjectItem {
  title: string;
  program: string;
  role: string;
  year?: string;
  summary?: string;
}

export interface HonorItem {
  year: string;
  title: string;
  detail?: string;
  category: 'honor' | 'competition' | 'exchange';
}

export const PROFILE = {
  nameZh: '王彦泽',
  nameEn: 'Yanze Wang',
  politicalStatus: '中共党员',
  headline: '华东理工大学硕士研究生（2027年入学） · 浙江工业大学本科生',
  affiliations: [
    {
      label: '硕士阶段（推免，2027年入学）',
      text: '华东理工大学（East China University of Science and Technology），师从',
      linkText: '唐漾教授',
      linkHref: 'http://www.ytangecust.com/index.html',
    },
    {
      label: '本科阶段',
      text: '浙江工业大学（Zhejiang University of Technology）信息工程学院丨健行学院，智能科学与技术专业，本科期间师从张丹教授',
    },
  ],
  bioParagraphs: [
    '王彦泽，中共党员，浙江工业大学信息工程学院丨健行学院智能科学与技术专业本科生，现已推免至华东理工大学（2027年入学），师从唐漾教授团队攻读硕士学位。曾获浙江省政府奖学金、校优秀团干、校优秀团员等荣誉称号。',
    '本科期间师从张丹教授，长期深度参与科研工作。目前已以第一作者身份在 IEEE Transactions on Consumer Electronics、IEEE Sensors Journal 及 IEEE ICIEA 等国际知名期刊与会议发表多篇学术论文，并以第一作者或核心合作者身份参与两项 CVPR 等计算机视觉领域顶级会议相关研究工作。',
    '在学术科研之外，曾带队获得全国大学生数学建模竞赛全国二等奖、美国大学生数学建模竞赛（MCM/ICM）Honorable Mention 等多项国家级及省校级竞赛奖项；作为主持或核心负责人参与浙江省新苗人才计划、国家级大学生创新创业训练计划及校“运河杯”等多项科研与学术项目。同时热衷于打造面向科研工作流的“Master 系列”开源/本地效率软件工具。',
  ],
  researchInterests: [
    {
      title: '无人系统安全与异常检测',
      titleEn: 'Autonomous Systems Security & Anomaly Detection',
      desc: '面向移动机器人、无人驾驶车辆与网联系统的未知传感器攻击检测、分布外异常识别与主动安全防御。',
    },
    {
      title: '多智能体与自主智能系统',
      titleEn: 'Multi-Agent & Autonomous Intelligent Systems',
      desc: '结合深度学习与优化理论，探索复杂环境下的多无人装备协同感知、轨迹与资源优化。',
    },
    {
      title: '计算机视觉与物理域鲁棒性',
      titleEn: 'Computer Vision & Adversarial Robustness',
      desc: '聚焦视觉感知建模、智能目标跟踪装备的物理域对抗攻击与防御等前沿问题。',
    },
    {
      title: 'AI 科研工具链（Master 系列）',
      titleEn: 'Agentic Research Tools',
      desc: '围绕文献管理、LaTeX 审阅修订、科研绘图与提示词工程构建本地优先、面向智能体协同的实用软件。',
    },
  ],
  education: [
    {
      period: '2027.09 – 预计',
      institution: '华东理工大学',
      institutionEn: 'East China University of Science and Technology (ECUST)',
      department: '自动化与智能系统方向（推免录取）',
      degree: '硕士研究生（2027年入学）',
      advisor: {
        name: '唐漾教授',
        url: 'http://www.ytangecust.com/index.html',
      },
      note: '加入唐漾教授研究团队开展研究生阶段科研工作。',
    },
    {
      period: '2026',
      institution: '西湖大学',
      institutionEn: 'Westlake University',
      department: '工学院',
      degree: '访问学生（Visiting Student）',
      note: '于西湖大学工学院开展学术访问与交流。',
    },
    {
      period: '2023.09 – 2027.06',
      institution: '浙江工业大学',
      institutionEn: 'Zhejiang University of Technology (ZJUT)',
      department: '信息工程学院丨健行学院 · 智能科学与技术专业',
      degree: '工学学士（本科在读）',
      advisor: {
        name: '张丹教授',
      },
      note: '本科期间长期参与科研训练与课题研究，获浙江省政府奖学金、校优秀团干、校优秀团员等荣誉。',
    },
  ] as EducationItem[],
  publications: [
    {
      id: 'fsen-uad',
      authors: ['Y. Wang', 'Z. He', 'Y. Chen', 'D. Zhang*'],
      title: 'FSEN-UAD: A Feature-Structured Enhanced Network for Unknown Sensor Attack Detection in Mobile Robots',
      venue: 'IEEE Transactions on Consumer Electronics',
      year: '2026',
      type: 'journal',
      tags: ['第一作者', 'IEEE 汇刊', 'SCI 二区', '已见刊'],
      summary:
        '针对现有异常检测模型难以在统一框架下兼顾已知攻击分类与新型未知威胁发现的冲突，构建超类-子类双层特征结构化增强网络，结合条件变分自编码器提取层次化潜特征，并通过知识蒸馏消除推理阶段对真实标签的依赖。',
      role: '数据处理、完整算法设计、全部实验、论文写作与修订',
    },
    {
      id: 'gsea-uad',
      authors: ['Y. Wang*', 'X. Wang', 'R. Ji'],
      title: 'GSEA-UAD: A Geometric Subspace Enhanced Autoencoder for Unknown Sensor Attack Detection in Autonomous Unmanned Vehicles',
      venue: 'IEEE Sensors Journal',
      year: '2026',
      type: 'journal',
      tags: ['第一作者 & 通讯作者', 'IEEE 期刊', 'SCI 二区', '已见刊'],
      summary:
        '带领本科生团队独立完成的工作。面向无人驾驶车辆传感器异常检测问题，提出双域特征增强编码器架构提取时频域联合特征，并设计几何子空间损失函数增强类间可分性与类内紧凑性，实现已知异常与分布外未知异常的有效识别。',
      role: '课题负责、数据处理、完整算法设计、实验验证、论文写作与修订',
    },
    {
      id: 'iciea-2025',
      authors: ['Y. Wang', 'Z. He', 'D. Zhang*'],
      title: 'Unknown Attack Detection via Hierarchical Feature Fusion in Mobile Robot Systems',
      venue: '2025 IEEE 20th Conference on Industrial Electronics and Applications (ICIEA), China, pp. 1–5',
      year: '2025',
      type: 'conference',
      tags: ['第一作者', 'IEEE 国际会议', '口头报告'],
      summary:
        '基于移动机器人真实传感器数据，提出层次化特征融合机制以实现未知传感器攻击检测，完整打通从问题建模、实验验证到国际会议口头报告的科研闭环。',
      role: '数据处理、完整算法设计、全部实验、论文写作与修订、参会并作口头报告',
    },
  ] as PublicationItem[],
  ongoingResearch: [
    '以第一作者或核心合作者身份参与两项 CVPR 等计算机视觉领域顶级会议相关研究工作（在研/投稿推进中）。',
  ],
  patents: [
    {
      title: '《一种用于网联车的未知传感器攻击检测方法》',
      program: '发明专利',
      role: '第二申请人',
    },
  ] as ProjectItem[],
  projects: [
    {
      title: '《面向工业智能制造无人装备多维健康监测与主动安全防御一体化平台》',
      program: '浙江省新苗人才计划立项',
      role: '项目主持（第 1 负责人）',
      summary:
        '面向工业智能制造中的移动机器人、工业机械臂等无人装备，针对内部部件故障与外部恶意攻击双重挑战，研发一体化智能运维与安全防御协同平台。',
    },
    {
      title: '《扩散策略驱动的多无人机无线供能边缘计算网络轨迹与资源联合优化研究》',
      program: '2026 国家级大学生创新创业训练计划立项',
      role: '核心负责人（第 2 负责人）',
      year: '2026',
    },
    {
      title: '《面向智能目标跟踪装备的物理域伪装兼容对抗攻击技术研究》',
      program: '校“运河杯”课外学术科技项目',
      role: '核心负责人（第 2 负责人）',
    },
  ] as ProjectItem[],
  honors: [
    {
      year: '本科期间',
      title: '浙江省政府奖学金',
      detail: '省级奖学金荣誉',
      category: 'honor',
    },
    {
      year: '本科期间',
      title: '校优秀团干 / 校优秀团员',
      detail: '浙江工业大学校级荣誉称号',
      category: 'honor',
    },
    {
      year: '2025.02',
      title: "COMAP's MCM/ICM（美国大学生数学建模竞赛）Honorable Mention",
      detail: '队长 · 国际级奖项',
      category: 'competition',
    },
    {
      year: '2024.09',
      title: '全国大学生数学建模竞赛 全国二等奖',
      detail: '队长 · 国家级奖项',
      category: 'competition',
    },
    {
      year: '本科期间',
      title: '智能机器人、数学建模、服务外包等学科竞赛 省/校级奖项多项',
      detail: '多项竞赛获奖',
      category: 'competition',
    },
  ] as HonorItem[],
  exchanges: [
    {
      year: '2026',
      title: '西湖大学工学院访问学生',
      detail: 'Visiting Student, School of Engineering, Westlake University',
      category: 'exchange',
    },
    {
      year: '2025',
      title: 'IEEE/RSJ IROS 2025 口头报告与海报交流',
      detail: '在机器人领域顶级国际会议 IROS 2025 作为代讲进行 Oral Presentation 与 Poster 交流',
      category: 'exchange',
    },
    {
      year: '2025',
      title: 'IEEE ICIEA 2025 参会并作口头报告',
      detail: '代表一作论文进行现场学术汇报与交流',
      category: 'exchange',
    },
  ] as HonorItem[],
};
