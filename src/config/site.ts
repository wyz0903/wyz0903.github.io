export type Lang = 'zh' | 'en';

export interface NavItem {
  code: string;
  label: string;
  href: string;
}

export interface AnchorItem {
  id: string;
  label: string;
}

export const SITE = {
  email: '19557120826@163.com',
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
    shortTag: '华东理工大学 · 2027 级',
    tagline: '王彦泽个人主页，华东理工大学信息科学与工程学院控制科学与工程硕士研究生（2027 年入学）。',
    dirCaption: '栏目目录',
    menuOpen: '目录',
    menuClose: '收起',
    themeDark: '深色',
    themeLight: '浅色',
    langSwitchLabel: 'English',
    nav: [
      { code: '01', label: '个人主页', href: '/' },
      { code: '02', label: '论文成果', href: '/publications/' },
      { code: '03', label: '科研与荣誉', href: '/research/' },
      { code: '04', label: '软件工具', href: '/tools/' },
    ] as NavItem[],
    homeAnchors: [
      { id: 'bio', label: '个人简介' },
      { id: 'interests', label: '研究方向' },
      { id: 'publications', label: '论文成果' },
      { id: 'projects', label: '项目与专利' },
      { id: 'honors', label: '荣誉与奖项' },
      { id: 'exchange', label: '学术交流' },
      { id: 'tools', label: '软件工具' },
    ] as AnchorItem[],
  },
  en: {
    title: 'Yanze Wang',
    author: 'Yanze Wang',
    shortTag: "ECUST '27 · ZJUT '23",
    tagline: 'Personal academic homepage of Yanze Wang, incoming M.Eng. student at East China University of Science and Technology (2027).',
    dirCaption: 'DIRECTORY',
    menuOpen: 'Menu',
    menuClose: 'Close',
    themeDark: 'Dark',
    themeLight: 'Light',
    langSwitchLabel: '中文',
    nav: [
      { code: '01', label: 'Home', href: '/en/' },
      { code: '02', label: 'Publications', href: '/en/publications/' },
      { code: '03', label: 'Archive', href: '/en/research/' },
      { code: '04', label: 'Software', href: '/en/tools/' },
    ] as NavItem[],
    homeAnchors: [
      { id: 'bio', label: 'Biography' },
      { id: 'interests', label: 'Research' },
      { id: 'publications', label: 'Publications' },
      { id: 'projects', label: 'Projects & Patent' },
      { id: 'honors', label: 'Honors & Awards' },
      { id: 'exchange', label: 'Exchange' },
      { id: 'tools', label: 'Software' },
    ] as AnchorItem[],
  },
};

export function getSwitchLangHref(currentPath: string, currentLang: Lang): string {
  const normalized = currentPath.endsWith('/') ? currentPath : `${currentPath}/`;
  if (currentLang === 'zh') {
    if (normalized.startsWith('/tools/') && normalized !== '/tools/') {
      return '/en/tools/';
    }
    if (normalized === '/about/') {
      return '/en/';
    }
    return `/en${normalized === '/' ? '/' : normalized}`;
  } else {
    const stripped = normalized.replace(/^\/en/, '') || '/';
    return stripped;
  }
}
