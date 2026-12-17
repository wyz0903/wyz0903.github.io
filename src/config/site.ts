export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export const SITE = {
  title: 'wyz0903 · 个人主页与软件工具集',
  brand: 'wyz0903',
  author: 'wyz0903',
  tagline: '专注打磨轻量、好用、解决实际问题的效率软件与小工具。',
  heroEyebrow: '个人主页 · 软件发布站',
  heroTitle: '用简洁的工具，解决日常工作里的繁琐问题。',
  heroDescription:
    '你好，我是 wyz0903。这里汇总了我开发和维护的桌面端、命令行与科研辅助软件，提供清晰的说明文档、版本更新记录与直接下载入口。',
  email: '19557120826@163.com',
  githubUsername: 'wyz0903',
  githubUrl: 'https://github.com/wyz0903',
  location: 'China',
  skills: ['桌面软件开发', '自动化工具', '算法与工程实践', '效率工作流'],
  nav: [
    { label: '首页', href: '/' },
    { label: '软件工具', href: '/tools/' },
    { label: '关于', href: '/about/' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/wyz0903', external: true },
    { label: 'Email', href: 'mailto:19557120826@163.com', external: false },
  ] as SocialLink[],
};
