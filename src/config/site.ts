export interface NavItem {
  code: string;
  label: string;
  labelEn: string;
  href: string;
}

export interface AnchorItem {
  id: string;
  label: string;
}

export const SITE = {
  title: '王彦泽 · Yanze Wang',
  author: '王彦泽',
  authorEn: 'Yanze Wang',
  tagline: '王彦泽个人主页，华东理工大学信息科学与工程学院控制科学与工程硕士研究生（2027 年入学）。',
  email: '19557120826@163.com',
  githubUsername: 'wyz0903',
  githubUrl: 'https://github.com/wyz0903',
  tangUrl: 'http://www.ytangecust.com/index.html',
  zhangUrl: 'https://homepage.zjut.edu.cn/danzhang',
  avatar: '/avatar.jpg',
  nav: [
    { code: '01', label: '个人主页', labelEn: 'Index', href: '/' },
    { code: '02', label: '论文成果', labelEn: 'Papers', href: '/publications/' },
    { code: '03', label: '科研与荣誉', labelEn: 'Archive', href: '/research/' },
    { code: '04', label: '软件工具', labelEn: 'Tools', href: '/tools/' },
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
};
