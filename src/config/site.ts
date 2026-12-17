export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export const SITE = {
  title: '王彦泽 (Yanze Wang) · 个人学术主页',
  brand: '王彦泽 · Yanze Wang',
  shortBrand: 'WYZ',
  author: '王彦泽',
  authorEn: 'Yanze Wang',
  tagline: '王彦泽个人学术主页 · 华东理工大学 2027 级硕士研究生（师从唐漾教授）· 无人系统安全与科研软件工具。',
  email: '19557120826@163.com',
  githubUsername: 'wyz0903',
  githubUrl: 'https://github.com/wyz0903',
  advisorUrl: 'http://www.ytangecust.com/index.html',
  avatar: '', // 如需显示个人照片，可将图片放入 public/avatar.jpg 并填写 '/avatar.jpg'
  nav: [
    { label: '个人主页', href: '/' },
    { label: '论文成果', href: '/publications/' },
    { label: '科研与荣誉', href: '/research/' },
    { label: '软件工具', href: '/tools/' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/wyz0903', external: true },
    { label: 'Email', href: 'mailto:19557120826@163.com', external: false },
    { label: '导师主页', href: 'http://www.ytangecust.com/index.html', external: true },
  ] as SocialLink[],
};
