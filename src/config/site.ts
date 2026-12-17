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
  tagline: '王彦泽个人主页，华东理工大学硕士研究生（2027 年入学），研究方向为无人系统安全、异常检测与自主智能系统，亦维护 Master 系列科研工具。',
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
    { id: 'bio', label: '简介' },
    { id: 'interests', label: '方向' },
    { id: 'publications', label: '论文' },
    { id: 'projects', label: '项目与专利' },
    { id: 'honors', label: '荣誉与交流' },
    { id: 'tools', label: 'Master 工具' },
  ] as AnchorItem[],
};
