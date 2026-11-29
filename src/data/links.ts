export interface FriendLink {
  /** 展示名称 */
  name: string;
  /** 站点地址 */
  url: string;
  /** 一句话介绍 */
  description: string;
}

// 友链数据：直接在这里增删。暂不支持头像时展示名称首字母。
export const links: FriendLink[] = [
  {
    name: "Yukino",
    url: "https://iamyukino.cn/",
    description: "把日子过成编年史的开发者博客。",
  },
  {
    name: "Sat Naing",
    url: "https://satnaing.dev/",
    description: "AstroPaper 主题作者的个人博客。",
  },
];
