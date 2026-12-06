export type TrackLineId = 'service' | 'research' | 'desktop';

export interface TrackLine {
  id: string;
  code: string;
  name: string;
  nameEn: string;
  color: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  shortName: string;
  titleZh: string;
  track: TrackLineId;
  category: string;
  language: string;
  version?: string;
  description: string;
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  releaseUrl?: string;
  specs: string[];
  plate: 'sentinel' | 'leafpair' | 'antigravity' | 'codex' | 'halobattery' | 'dualclock' | 'formulasnap';
  featured?: boolean;
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  external?: boolean;
}

export interface NowItem {
  tag: string;
  title: string;
  detail: string;
  href?: string;
  external?: boolean;
}

export const SITE = {
  domain: 'fanghaiz.top',
  title: 'FangHai · 不满是向上的车轮',
  sloganZh: '不满是向上的车轮。',
  sloganEn: 'Discontent is the wheel that turns us upward.',
  author: 'Root1 · DrFanghaiz',
  bio: '围绕学术写作、AI 编码观测与 Windows 原生桌面体验打磨本地优先的小工具，并在此汇总自建子域名状态与技术笔记。',
  githubUrl: 'https://github.com/DrFanghaiz',
  statusUrl: 'https://status.fanghaiz.top/',
  timezone: 'Asia/Shanghai',
  timezoneLabel: 'UTC+08:00',
  /**
   * 可选个人外链：留空则页面自动隐藏，随时填上即显示
   * 例如：email: 'hello@fanghaiz.top', scholarUrl: 'https://scholar.google.com/...'
   */
  email: '',
  scholarUrl: '',
  orcidUrl: '',
  xUrl: ''
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    handle: '@DrFanghaiz',
    href: SITE.githubUrl,
    external: true
  },
  {
    label: 'Live Status',
    handle: 'status.fanghaiz.top',
    href: SITE.statusUrl,
    external: true
  },
  ...(SITE.email
    ? [{ label: 'Email', handle: SITE.email, href: `mailto:${SITE.email}`, external: false }]
    : []),
  ...(SITE.scholarUrl
    ? [{ label: 'Google Scholar', handle: 'Publications', href: SITE.scholarUrl, external: true }]
    : []),
  ...(SITE.orcidUrl
    ? [{ label: 'ORCID', handle: 'Profile', href: SITE.orcidUrl, external: true }]
    : []),
  ...(SITE.xUrl
    ? [{ label: 'X', handle: 'Updates', href: SITE.xUrl, external: true }]
    : [])
];

export const ABOUT = {
  heading: '关于与近况',
  summary:
    '偏好本地优先、零多余依赖、信息层级克制的工具设计：能放进系统托盘或编辑器侧栏顺手解决的小问题，就不做臃肿的套壳客户端。',
  principles: [
    '本地只读与隐私边界优先（API Key 与数据默认留在本机）',
    '数值、单位与状态层次清晰，保持克制而耐看的阅读与操作节奏',
    '主站纯静态部署，动态与监控服务按子域名隔离托管'
  ],
  nowUpdated: '2026-12-06',
  nowItems: [
    {
      tag: 'INFRA',
      title: '搭建 fanghaiz.top 主站与多子域名体系',
      detail: '已完成 Sentinel 迁移至 status.fanghaiz.top、DNSSEC / HSTS / 动态 CSP 安全加固，正在完善个人主页与后续状态子域规划。',
      href: '/posts/fanghaiz-top-architecture',
      external: false
    },
    {
      tag: 'AI × LATEX',
      title: '迭代 LeafPair 与 AI 编码额度观测工具',
      detail: '持续维护 Overleaf 审阅优先插件 LeafPair，以及面向 Antigravity 2.0 与 Codex 桌面端的本机用量分析工具。',
      href: 'https://drfanghaiz.github.io/leafpair-site/install.html',
      external: true
    },
    {
      tag: 'DESKTOP',
      title: '打磨 Windows 原生轻量化桌面小工具',
      detail: '维护 NativeDualClock、HaloBattery 与 FormulaSnap，在零依赖、离线识别与高分屏原生融合上持续收口。',
      href: '#lines',
      external: false
    }
  ] as NowItem[]
};

export const TRACK_LINES: Array<{
  id: TrackLineId;
  code: string;
  name: string;
  nameEn: string;
  color: string;
  description: string;
}> = [
  {
    id: 'service',
    code: 'LINE S',
    name: '在线服务',
    nameEn: 'Live Subdomains',
    color: '#34D399',
    description: '独立子域名承载的实时状态与基础设施'
  },
  {
    id: 'research',
    code: 'LINE R',
    name: '学术与 AI 工具',
    nameEn: 'Research & AI',
    color: '#D9684B',
    description: '围绕论文写作、公式识别与 AI 额度观测的效率工具'
  },
  {
    id: 'desktop',
    code: 'LINE D',
    name: '桌面原生工程',
    nameEn: 'Desktop Craft',
    color: '#7DA2B8',
    description: '安静、低占用、原生融入 Windows 任务栏与托盘的小工具'
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sentinel',
    name: 'Sentinel / Monitor',
    shortName: 'Sentinel',
    titleZh: '共享服务器实时状态监测',
    track: 'service',
    category: 'status.fanghaiz.top',
    language: 'C# · Tunnel',
    version: 'v4.41',
    description:
      '公用主机时间管理与远控占用监测系统，实时汇总远控会话、计算任务、Conda 环境与整机资源，通过本机回环监听 + Cloudflare Tunnel + 动态 CSP nonce 对外只读发布。',
    repoUrl: 'https://github.com/DrFanghaiz/Monitor',
    liveUrl: 'https://status.fanghaiz.top/',
    liveLabel: '访问实时状态页',
    specs: ['Cloudflare Tunnel', 'DNSSEC', 'CSP Nonce', '127.0.0.1:8080'],
    plate: 'sentinel',
    featured: true
  },
  {
    id: 'leafpair',
    name: 'LeafPair for Overleaf',
    shortName: 'LeafPair',
    titleZh: 'Overleaf 审阅优先 AI 写作工作台',
    track: 'research',
    category: 'Overleaf · LaTeX',
    language: 'Win x64',
    version: 'v0.3.6',
    description:
      '内嵌于国际版与国内版 Overleaf 的审阅优先 AI 写作助手：CodeMirror 6 行内 diff 原位审阅、一键编译排错与引用核验；免费 BYOK，支持 Codex/Claude CLI、云端 API 与本地 Ollama。',
    repoUrl: 'https://github.com/DrFanghaiz/leafpair-site',
    liveUrl: 'https://drfanghaiz.github.io/leafpair-site/install.html',
    liveLabel: '安装与文档',
    releaseUrl: 'https://github.com/DrFanghaiz/leafpair-site/releases/tag/v0.3.6',
    specs: ['免费 BYOK', '行内 Diff', '6 项学术技能'],
    plate: 'leafpair'
  },
  {
    id: 'antigravity-usage-bar',
    name: 'antigravity-usage-bar',
    shortName: 'Usage Bar',
    titleZh: 'Antigravity 2.0 额度监控与自校准',
    track: 'research',
    category: 'Antigravity Plugin',
    language: 'TypeScript',
    description:
      'Windows 版 Google Antigravity 2.0 原生级额度监控插件：侧栏 32 周热力图、顶栏实时胶囊与单轮底栏 5h/周 占比估算，结合 ModelDial 基准自校准，全程本地只读、零正文落盘。',
    repoUrl: 'https://github.com/DrFanghaiz/antigravity-usage-bar',
    releaseUrl: 'https://github.com/DrFanghaiz/antigravity-usage-bar/releases',
    specs: ['5h / 周自校准', '32 周热力图', '本地只读'],
    plate: 'antigravity'
  },
  {
    id: 'codex-usage-card',
    name: 'codex-usage-card',
    shortName: 'Codex Card',
    titleZh: 'Codex 桌面端用量卡片与 Skill',
    track: 'research',
    category: 'Codex · Skill',
    language: 'PowerShell',
    version: 'v3.2.5',
    description:
      '在 Codex 桌面端官方额度图标上方提供本机用量分析入口，支持今日/本周/任意秒级区间查询、Credits 与 API 等值折算、跨周期周额度采样合计与每日堆叠柱状图。',
    repoUrl: 'https://github.com/DrFanghaiz/codex-usage-card',
    releaseUrl: 'https://github.com/DrFanghaiz/codex-usage-card/releases/tag/v3.2.5',
    specs: ['Credits 等值', '跨周期采样', '一键校验安装'],
    plate: 'codex'
  },
  {
    id: 'formulasnap',
    name: 'FormulaSnap',
    shortName: 'FormulaSnap',
    titleZh: 'Windows 公式框选识别与转换',
    track: 'research',
    category: 'Formula OCR',
    language: 'Tauri · Python',
    version: 'v2.0',
    description:
      '按下 Alt+Q 框选屏幕公式，一键输出可继续编辑的 Word 公式、LaTeX、MathML、MathType 或混排 DOCX；支持 SimpleTex、本地离线 ONNX 模型与本机 Xiaomi-OCR-0 服务。',
    repoUrl: 'https://github.com/DrFanghaiz/FormulaSnap',
    releaseUrl: 'https://github.com/DrFanghaiz/FormulaSnap/releases',
    specs: ['Alt+Q 截图', '离线 ONNX', '可编辑 Word 公式'],
    plate: 'formulasnap'
  },
  {
    id: 'halobattery',
    name: 'HaloBattery',
    shortName: 'HaloBattery',
    titleZh: '多外设统一电量系统托盘',
    track: 'desktop',
    category: 'Windows Tray',
    language: 'Python',
    description:
      '在 Windows 托盘用清晰环形图标集中展示 2.4GHz 鼠标、无线键盘、耳机、手柄与蓝牙外设电量，覆盖 30+ 品牌、彻底告别臃肿厂商驱动，支持充电呼吸与全屏游戏免打扰。',
    repoUrl: 'https://github.com/DrFanghaiz/HaloBattery',
    releaseUrl: 'https://github.com/DrFanghaiz/HaloBattery/releases',
    specs: ['30+ 外设品牌', '无厂商驱动', '游戏免打扰'],
    plate: 'halobattery'
  },
  {
    id: 'nativedualclock',
    name: 'NativeDualClock',
    shortName: 'DualClock',
    titleZh: '零依赖双时区原生任务栏时钟',
    track: 'desktop',
    category: 'Native Taskbar',
    language: 'C++23 · 1.5 MB',
    description:
      '1.5 MB 单文件绿色便携双时区时钟，运行时动态解析 PE64 导入表，自动适配 Win11 原生 XAML 任务栏、StartAllBack 3.x 与 Win10 经典栏；零托盘图标，Shift + 右键随时控制。',
    repoUrl: 'https://github.com/DrFanghaiz/NativeDualClock',
    releaseUrl: 'https://github.com/DrFanghaiz/NativeDualClock/releases',
    specs: ['PE64 挂钩', 'Win11 + SAB', '1.5 MB 单文件'],
    plate: 'dualclock'
  }
];
