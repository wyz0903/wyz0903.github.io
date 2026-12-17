export interface TimelineAffiliation {
  years: string;
  institution: string;
  detail: string;
  advisorName: string;
  advisorUrl: string;
}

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
  meta: string[];
  summary: string;
  role: string;
}

export interface ProjectItem {
  kind: string;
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
}

export const PROFILE = {
  nameZh: '王彦泽',
  nameEn: 'Yanze Wang',
  shortTag: "ECUST '27 · ZJUT '23",
  affiliations: [
    {
      years: '2027 –',
      institution: '华东理工大学',
      detail: '硕士研究生（推免入学）',
      advisorName: '唐漾教授',
      advisorUrl: 'http://www.ytangecust.com/index.html',
    },
    {
      years: '2023 – 2027',
      institution: '浙江工业大学',
      detail: '信息工程学院 / 健行学院 · 智能科学与技术（本科）',
      advisorName: '张丹教授',
      advisorUrl: 'https://homepage.zjut.edu.cn/danzhang',
    },
  ] as TimelineAffiliation[],
  bioParagraphs: [
    '我是王彦泽，2023 年入学浙江工业大学信息工程学院 / 健行学院智能科学与技术专业，本科期间师从张丹教授，长期参与无人系统安全与智能感知方向的科研工作；现已推免至华东理工大学，将于 2027 年入学，加入唐漾教授研究团队攻读硕士学位。',
    '目前以第一作者身份在 IEEE Transactions on Consumer Electronics、IEEE Sensors Journal 与 IEEE ICIEA 等国际期刊和会议发表论文 3 篇，并以第一作者或合作者身份参与两项 CVPR 等计算机视觉顶级会议相关研究工作。',
    '在科研之外，曾带队获得全国大学生数学建模竞赛全国二等奖、美国大学生数学建模竞赛（MCM/ICM）Honorable Mention 等奖项，并作为核心成员参与浙江省新苗人才计划、国家级大创及校“运河杯”等科技项目；同时利用业余时间开发并维护面向科研工作流的“Master 系列”本地软件工具。',
  ],
  researchInterests: [
    {
      index: '01',
      title: '无人系统安全与异常检测',
      titleEn: 'Sensor Attack & Anomaly Detection',
      desc: '移动机器人、无人驾驶车辆与网联系统的未知传感器攻击检测、分布外异常识别与主动安全防御。',
    },
    {
      index: '02',
      title: '多智能体与自主智能系统',
      titleEn: 'Multi-Agent & Autonomous Systems',
      desc: '面向复杂作业环境的多无人装备协同控制、轨迹规划与边缘计算资源联合优化。',
    },
    {
      index: '03',
      title: '计算机视觉与对抗鲁棒性',
      titleEn: 'Computer Vision & Physical Robustness',
      desc: '目标跟踪装备的物理域对抗攻击防御，以及视觉表征与感知建模相关前沿探索。',
    },
    {
      index: '04',
      title: '科研效率工具链',
      titleEn: 'Local-First Research Tooling',
      desc: '围绕文献库管理、LaTeX 审阅修订、PowerPoint 科研绘图与提示词整理构建本地优先的实用软件。',
    },
  ],
  education: [
    {
      period: '2027 –',
      institution: '华东理工大学',
      institutionEn: 'East China University of Science and Technology',
      department: '硕士研究生（推免，2027 年入学）',
      degree: '硕士',
      advisor: {
        name: '唐漾教授',
        url: 'http://www.ytangecust.com/index.html',
      },
      note: '加入唐漾教授团队开展自主智能系统与人工智能方向研究。',
    },
    {
      period: '2026',
      institution: '西湖大学',
      institutionEn: 'Westlake University',
      department: '工学院',
      degree: '访问学生',
      note: '在西湖大学工学院开展科研访问与学术交流。',
    },
    {
      period: '2023 – 2027',
      institution: '浙江工业大学',
      institutionEn: 'Zhejiang University of Technology',
      department: '信息工程学院 / 健行学院 · 智能科学与技术',
      degree: '工学学士',
      advisor: {
        name: '张丹教授',
        url: 'https://homepage.zjut.edu.cn/danzhang',
      },
      note: '本科期间长期参与课题组科研工作，获浙江省政府奖学金、校优秀团干、校优秀团员等荣誉。',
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
      meta: ['第一作者', 'IEEE 汇刊', 'SCI 二区', '已见刊'],
      summary:
        '针对现有异常检测模型将所有攻击视为同一层级、难以兼顾已知攻击分类与新型威胁发现的问题，构建超类-子类双层特征结构化增强网络，结合条件变分自编码器提取层次化潜特征，并通过知识蒸馏消除推理阶段对真实标签的依赖。',
      role: '数据处理、完整算法设计、全部实验、论文写作与修订',
    },
    {
      id: 'gsea-uad',
      authors: ['Y. Wang*', 'X. Wang', 'R. Ji'],
      title: 'GSEA-UAD: A Geometric Subspace Enhanced Autoencoder for Unknown Sensor Attack Detection in Autonomous Unmanned Vehicles',
      venue: 'IEEE Sensors Journal',
      year: '2026',
      type: 'journal',
      meta: ['第一作者 & 通讯作者', 'IEEE 期刊', 'SCI 二区', '已见刊'],
      summary:
        '带领本科生团队独立完成。面向无人驾驶车辆传感器异常检测，设计双域特征增强编码器提取时频域特征，并提出几何子空间损失函数促进类间可分与类内紧凑，有效实现已知异常和分布外未知异常的识别。',
      role: '课题负责、数据处理、完整算法设计、实验验证、论文写作与修订',
    },
    {
      id: 'iciea-2025',
      authors: ['Y. Wang', 'Z. He', 'D. Zhang*'],
      title: 'Unknown Attack Detection via Hierarchical Feature Fusion in Mobile Robot Systems',
      venue: '2025 IEEE 20th Conference on Industrial Electronics and Applications (ICIEA), China, pp. 1–5',
      year: '2025',
      type: 'conference',
      meta: ['第一作者', 'IEEE 会议', '口头报告'],
      summary:
        '利用移动机器人真实传感器数据，提出层次化特征融合机制完成未知传感器攻击检测，贯通从算法设计、实验验证到国际会议口头报告的完整科研流程。',
      role: '数据处理、完整算法设计、全部实验、论文写作与修订、参会并作口头报告',
    },
  ] as PublicationItem[],
  ongoingResearch: [
    '以第一作者或合作者身份参与两项 CVPR 等计算机视觉领域顶级会议相关研究工作。',
  ],
  projects: [
    {
      kind: '省新苗计划',
      title: '《面向工业智能制造无人装备多维健康监测与主动安全防御一体化平台》',
      program: '浙江省新苗人才计划立项',
      role: '主持（第 1 负责人）',
      summary:
        '面向工业智能制造中的移动机器人、工业机械臂等无人装备，针对内部部件故障与外部恶意攻击双重挑战，研发设备健康监测与主动安全防御协同平台。',
    },
    {
      kind: '国家级大创',
      title: '《扩散策略驱动的多无人机无线供能边缘计算网络轨迹与资源联合优化研究》',
      program: '2026 国家级大学生创新创业训练计划立项',
      role: '核心负责人（第 2 负责人）',
      year: '2026',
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
      detail: '省级奖学金',
    },
    {
      year: '2025.02',
      title: "COMAP's MCM/ICM（美国大学生数学建模竞赛）Honorable Mention",
      detail: '队长',
    },
    {
      year: '2024.09',
      title: '全国大学生数学建模竞赛 全国二等奖',
      detail: '队长',
    },
    {
      year: '本科期间',
      title: '校优秀团干、校优秀团员',
      detail: '浙江工业大学校级荣誉',
    },
    {
      year: '本科期间',
      title: '智能机器人、数学建模、服务外包等学科竞赛省、校级奖项多项',
    },
  ] as HonorItem[],
  exchanges: [
    {
      year: '2026',
      title: '西湖大学工学院访问学生',
      detail: 'Visiting Student, School of Engineering, Westlake University',
    },
    {
      year: '2025',
      title: 'IEEE/RSJ IROS 2025 口头报告与海报交流',
      detail: '作为代讲在 IROS 2025 完成 Oral Presentation 与 Poster 交流',
    },
    {
      year: '2025',
      title: 'IEEE ICIEA 2025 参会并作口头报告',
      detail: '代表一作论文进行现场汇报',
    },
  ] as HonorItem[],
};
