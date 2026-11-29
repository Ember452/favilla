# Favilla

> Small sparks, kept alive. 余烬生光

**Favilla** 是 [ZhenHao Jiao](https://github.com/Ember452) 的个人博客，基于开源主题 [AstroPaper](https://github.com/satnaing/astro-paper)（MIT License）改造，使用 [Astro](https://astro.build/) 构建的纯静态站点。

## 技术栈

- [Astro](https://astro.build/) — 静态站点框架
- [Tailwind CSS](https://tailwindcss.com/) v4 — 样式
- [Pagefind](https://pagefind.app/) — 静态搜索
- [Satori](https://github.com/vercel/satori) — 动态 OG 图生成

## 常用命令

| 命令           | 说明                                |
| -------------- | ----------------------------------- |
| `pnpm install` | 安装依赖                            |
| `pnpm dev`     | 本地开发（<http://localhost:4321>） |
| `pnpm build`   | 类型检查 + 构建 + 生成搜索索引      |
| `pnpm preview` | 预览构建产物                        |
| `pnpm format`  | Prettier 格式化                     |
| `pnpm lint`    | ESLint 检查                         |

## 写作与发布

1. 在 `src/content/posts/` 下新建 `.md` 文件，填好 frontmatter（VS Code 片段见 `.vscode/favilla.code-snippets`）；
2. 提交并推送：
   ```bash
   git add . && git commit -m "post: 文章标题" && git push
   ```
3. Cloudflare Pages 自动构建部署（构建命令 `pnpm build`，输出目录 `dist`）。

## 站点配置

标题、作者、社交链接、功能开关等集中在根目录的 `favilla.config.ts`。

## License

基于 [AstroPaper](https://github.com/satnaing/astro-paper)（MIT License，Copyright (c) 2023 Sat Naing）改造，本项目同样以 MIT 协议开源，详见 [LICENSE](./LICENSE)。
