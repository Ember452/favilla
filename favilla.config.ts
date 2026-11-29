import { defineFavillaConfig } from "./src/types/config";

export default defineFavillaConfig({
  site: {
    url: "https://favilla.pages.dev",
    title: "Favilla",
    description: "ZhenHao Jiao 的个人博客 · Small sparks, kept alive.",
    author: "ZhenHao Jiao",
    profile: "https://github.com/Ember452",
    ogImage: "default-og.jpg",
    lang: "zh",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  // 一级分类：在标签页置顶展示，文章使用这些标签即自动归类
  categories: ["技术", "开源", "随笔", "读书"],
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/Ember452/favilla/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [{ name: "github", url: "https://github.com/Ember452" }],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
