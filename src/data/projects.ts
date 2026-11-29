export interface Project {
  /** 项目名 */
  name: string;
  /** 仓库或主页地址 */
  url: string;
  /** 一句话介绍 */
  description: string;
  /** 主要语言 */
  language?: string;
  /** GitHub stars（写入时的快照） */
  stars?: number;
}

// 精选项目，数据来自 GitHub（github.com/Ember452），可随时增删。
export const projects: Project[] = [
  {
    name: "annona",
    url: "https://github.com/Ember452/annona",
    description:
      "年轮 · self-hosted study tracker + AI mock-interview loop：记录学习内容，生成问题并解释「为什么今天练这个」。BYOK，AGPL-3.0。",
    language: "Java",
    stars: 4,
  },
  {
    name: "questor",
    url: "https://github.com/Ember452/questor",
    description:
      "local-first 的自研 Agent Harness：8 层强制架构、事件溯源的可恢复状态、BYOM（LiteLLM），Tauri v2 桌面端 + CLI。",
    language: "Python",
    stars: 2,
  },
  {
    name: "baldric",
    url: "https://github.com/Ember452/baldric",
    description:
      "Pi 风格的 Python 编码 Agent：provider 无关流式、类型化工具与事件、JSONL 持久会话、Textual TUI。",
    language: "Python",
    stars: 2,
  },
  {
    name: "tutelary",
    url: "https://github.com/Ember452/tutelary",
    description:
      "可拆解的 Agent 基础设施：上下文治理、记忆、沙箱、策略与 LLM 适配器独立成包，由零依赖内核拼接。",
    language: "Python",
  },
  {
    name: "questor-achieved",
    url: "https://github.com/Ember452/questor-achieved",
    description:
      "可审计的 AI Agent 工作台：每一步可见、可审、可干预（Pre-alpha）。",
    language: "Python",
    stars: 1,
  },
  {
    name: "LeetcodeHot100",
    url: "https://github.com/Ember452/LeetcodeHot100",
    description: "道阻且长，行则将至——算法题解与笔记。",
    language: "Python",
  },
  {
    name: "favilla",
    url: "https://github.com/Ember452/favilla",
    description: "你正在看的这个博客，基于 AstroPaper 改造。",
    language: "Astro",
  },
];
