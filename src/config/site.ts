export type Lang = 'zh' | 'en';

export interface SectionNavItem {
  code: string;
  id: string;
  label: string;
}

export const SITE = {
  emails: ['302023660019@zjut.edu.cn', '19557120826@163.com'],
  githubUsername: 'wyz0903',
  githubUrl: 'https://github.com/wyz0903',
  openreviewLabel: '~Yanze_Wang8',
  openreviewUrl: 'https://openreview.net/profile?id=%7EYanze_Wang8',
  tangUrl: 'http://www.ytangecust.com/index.html',
  zhangUrl: 'https://homepage.zjut.edu.cn/danzhang',
  avatar: '/avatar.jpg',
  zh: {
    title: '王彦泽',
    author: '王彦泽',
    affLines: ['华东理工大学 · 2027 级', '浙江工业大学 · 2023 级'],
    tagline: '王彦泽个人主页，华东理工大学信息科学与工程学院控制科学与工程硕士研究生（2027 年入学）。',
    dirCaption: '目录',
    menuOpen: '目录',
    menuClose: '收起',
    themeDark: '深色',
    themeLight: '浅色',
    langSwitchLabel: 'English',
    sections: [
      { code: '01', id: 'bio', label: '个人简介' },
      { code: '02', id: 'interests', label: '研究方向' },
      { code: '03', id: 'publications', label: '论文成果' },
      { code: '04', id: 'projects', label: '项目与专利' },
      { code: '05', id: 'honors', label: '荣誉与奖项' },
      { code: '06', id: 'exchange', label: '学术交流' },
      { code: '07', id: 'tools', label: '软件工具' },
    ] as SectionNavItem[],
  },
  en: {
    title: 'Yanze Wang',
    author: 'Yanze Wang',
    affLines: ['ECUST · 2027', 'ZJUT · 2023'],
    tagline: 'Personal academic homepage of Yanze Wang, incoming M.Eng. student at East China University of Science and Technology (2027).',
    dirCaption: 'DIRECTORY',
    menuOpen: 'Menu',
    menuClose: 'Close',
    themeDark: 'Dark',
    themeLight: 'Light',
    langSwitchLabel: '中文',
    sections: [
      { code: '01', id: 'bio', label: 'Biography' },
      { code: '02', id: 'interests', label: 'Research' },
      { code: '03', id: 'publications', label: 'Publications' },
      { code: '04', id: 'projects', label: 'Projects & Patent' },
      { code: '05', id: 'honors', label: 'Honors & Awards' },
      { code: '06', id: 'exchange', label: 'Exchange' },
      { code: '07', id: 'tools', label: 'Software' },
    ] as SectionNavItem[],
  },
};

export function getSwitchLangHref(currentPath: string, currentLang: Lang): string {
  const normalized = currentPath.endsWith('/') ? currentPath : `${currentPath}/`;
  if (currentLang === 'zh') {
    if (normalized.startsWith('/tools/')) {
      return `/en${normalized}`;
    }
    return '/en/';
  } else {
    if (normalized.startsWith('/en/tools/')) {
      return normalized.replace(/^\/en/, '');
    }
    return '/';
  }
}
