export interface TimelineAffiliation {
  years: string;
  institution: string;
  college: string;
  major: string;
  degree: string;
  advisorName: string;
  advisorUrl: string;
}

export interface EducationItem {
  period: string;
  institution: string;
  institutionEn: string;
  college: string;
  major: string;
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
}

export interface ProjectItem {
  kind: string;
  title: string;
  program: string;
  role: string;
  year?: string;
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
      college: '信息科学与工程学院',
      major: '控制科学与工程',
      degree: '硕士',
      advisorName: '唐漾教授',
      advisorUrl: 'http://www.ytangecust.com/index.html',
    },
    {
      years: '2023 – 2027',
      institution: '浙江工业大学',
      college: '信息工程学院 / 健行学院',
      major: '智能科学与技术',
      degree: '本科',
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
      titleEn: 'Autonomous Systems Security & Anomaly Detection',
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
      desc: '目标跟踪装备的物理域对抗攻击与防御，以及视觉感知与表征建模相关研究。',
    },
  ],
  education: [
    {
      period: '2027 –',
      institution: '华东理工大学',
      institutionEn: 'East China University of Science and Technology',
      college: '信息科学与工程学院',
      major: '控制科学与工程',
      degree: '硕士研究生（推免，2027 年入学）',
      advisor: {
        name: '唐漾教授',
        url: 'http://www.ytangecust.com/index.html',
      },
    },
    {
      period: '2026',
      institution: '西湖大学',
      institutionEn: 'Westlake University',
      college: '工学院',
      major: '访问学生',
      degree: 'Visiting Student',
    },
    {
      period: '2023 – 2027',
      institution: '浙江工业大学',
      institutionEn: 'Zhejiang University of Technology',
      college: '信息工程学院 / 健行学院',
      major: '智能科学与技术',
      degree: '工学学士',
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
      type: 'journal',
      meta: ['第一作者', 'IEEE 汇刊', '中科院二区', '已见刊'],
    },
    {
      id: 'gsea-uad',
      authors: ['Y. Wang*', 'X. Wang', 'R. Ji'],
      title: 'GSEA-UAD: A Geometric Subspace Enhanced Autoencoder for Unknown Sensor Attack Detection in Autonomous Unmanned Vehicles',
      venue: 'IEEE Sensors Journal',
      year: '2026',
      type: 'journal',
      meta: ['第一作者 & 通讯作者', 'IEEE 期刊', '中科院二区', '已见刊'],
    },
    {
      id: 'iciea-2025',
      authors: ['Y. Wang', 'Z. He', 'D. Zhang*'],
      title: 'Unknown Attack Detection via Hierarchical Feature Fusion in Mobile Robot Systems',
      venue: '2025 IEEE 20th Conference on Industrial Electronics and Applications (ICIEA), China, pp. 1–5',
      year: '2025',
      type: 'conference',
      meta: ['第一作者', 'IEEE 会议', '口头报告'],
    },
  ] as PublicationItem[],
  ongoingResearch: [
    '以第一作者或合作者身份参与两项 CVPR 等计算机视觉领域顶级会议相关研究工作。',
  ],
  projects: [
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
      year: '2023 – 2027',
      title: '校优秀团干、校优秀团员',
      detail: '浙江工业大学校级荣誉',
    },
    {
      year: '2023 – 2027',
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
      detail: '代表一作论文进行现场汇报与交流',
    },
  ] as HonorItem[],
};
