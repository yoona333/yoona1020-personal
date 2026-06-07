export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  problem: string;
  role: string[];
  stack: string[];
  highlights: string[];
  status: string;
  accent: "violet" | "teal" | "amber" | "rose" | "sky" | "emerald";
  links: {
    demo?: string;
    github?: string;
    blog?: string;
    video?: string;
  };
  assetNote: string;
};

export const navItems = [
  { label: "首页", href: "/" },
  { label: "关于", href: "/about" },
  { label: "项目", href: "/projects" },
  { label: "博客", href: "/blog" },
  { label: "服务", href: "/services" },
  { label: "联系", href: "/contact" },
];

export const profile = {
  name: "Yoona",
  chineseName: "张欢",
  hometown: "江西九江",
  role: "AI × Web3 Builder",
  headline: "做 Web3 定制化开发的 AI × Web3 女生",
  intro:
    "我写智能合约，也做区块链前端。现在正在把 AI 工具、智能体和自动化开发流程融入 Web3 项目开发、学习记录和真实交付里。",
  belief:
    "我不是一开始就知道自己要做什么，但我一直在把眼前的项目做好。",
  location: "江西软件职业技术大学 · 区块链技术专业",
};

export const heroTags = [
  "Solidity",
  "Next.js",
  "DApp Frontend",
  "FHEVM",
  "EIP-7702",
  "Chainlink VRF",
  "AI Agent",
  "Web3 Notes",
];

export const stats = [
  { value: "6+", label: "首批项目方向" },
  { value: "2022", label: "开始区块链学习" },
  { value: "AI × Web3", label: "长期方向" },
  { value: "中英双语", label: "未来内容结构" },
];

export const socialLinks = [
  {
    label: "GitHub",
    handle: "yoona333",
    href: "https://github.com/yoona333",
    kind: "github",
    note: "代码与项目仓库",
  },
  {
    label: "CSDN",
    handle: "yoona333",
    href: "https://blog.csdn.net/yoona333",
    kind: "external",
    note: "技术文章沉淀",
  },
  {
    label: "Twitter / X",
    handle: "zhovyx",
    href: "https://x.com/zhovyx",
    kind: "external",
    note: "AI × Web3 动态",
  },
  {
    label: "Telegram",
    handle: "yoona1020",
    href: "https://t.me/yoona1020",
    kind: "telegram",
    note: "项目沟通",
  },
  {
    label: "Email",
    handle: "待补充",
    href: "",
    kind: "mail",
    note: "合作与招聘联系",
  },
  {
    label: "WeChat",
    handle: "待补充二维码",
    href: "",
    kind: "wechat",
    note: "学习社群与咨询",
  },
];

export const projects: Project[] = [
  {
    slug: "zama-fhe-blind-auction",
    name: "ZAMA FHE 盲拍系统",
    category: "隐私拍卖 / FHE / DApp",
    summary:
      "一个基于 ZAMA FHEVM 的隐私盲拍系统，用加密数据保护用户出价过程，只在必要阶段公开结果。",
    problem:
      "普通链上拍卖会暴露出价信息，盲拍场景需要在可验证和隐私保护之间找到更好的平衡。",
    role: ["合约逻辑设计", "前端交互页面", "钱包连接", "拍卖流程实现", "项目部署和演示"],
    stack: ["Solidity", "ZAMA FHEVM", "ERC7984", "Next.js", "TypeScript", "Wagmi"],
    highlights: ["隐私出价", "加密金额", "盲拍流程", "前沿 Web3 隐私计算探索"],
    status: "精选项目第一位",
    accent: "violet",
    links: {},
    assetNote: "需要补充系统截图、演示视频和仓库链接。",
  },
  {
    slug: "eip-7702-batch-sponsor",
    name: "EIP-7702 批量代付",
    category: "账户抽象 / Gas 代付 / Web3 基础设施",
    summary:
      "一个基于 EIP-7702 的批量代付实践，用来探索用户无 Gas 时如何通过 Sponsor 完成链上操作。",
    problem:
      "很多新用户第一次上链就卡在 Gas，项目方需要更顺滑的 Sponsor 和批量操作流程。",
    role: ["合约开发", "批量代付流程设计", "测试网部署", "脚本编写", "技术文章总结"],
    stack: ["Solidity", "EIP-7702", "Hardhat", "Ethers", "Node.js"],
    highlights: ["Gas Sponsor", "批量授权", "脚本自动化", "用户体验基础设施"],
    status: "首页精选",
    accent: "teal",
    links: {},
    assetNote: "需要补充流程图、测试网记录、代码仓库和博客链接。",
  },
  {
    slug: "chainlink-vrf-randomness",
    name: "Chainlink VRF 2.5 获取真实随机数",
    category: "链上随机数 / 链上游戏 / NFT 抽奖",
    summary:
      "一个使用 Chainlink VRF 2.5 获取链上真实随机数的实践，适用于抽奖、盲盒、链游和 NFT 随机奖励场景。",
    problem:
      "链上业务不能直接依赖可预测随机数，抽奖、盲盒和游戏需要可验证的随机来源。",
    role: ["VRF 订阅配置", "请求与回调流程实现", "合约测试", "业务场景整理"],
    stack: ["Solidity", "Chainlink VRF 2.5", "Hardhat", "OpenZeppelin"],
    highlights: ["真实随机数", "订阅流程", "回调处理", "抽奖/NFT 场景"],
    status: "项目页与博客重点",
    accent: "amber",
    links: {},
    assetNote: "需要补充请求记录、合约截图和技术文章链接。",
  },
  {
    slug: "uniswap-v2-mvp",
    name: "Uniswap V2 MVP 跑通",
    category: "DEX / AMM / DeFi",
    summary:
      "一个从合约部署到前端交互跑通的 Uniswap V2 MVP，用来理解 DEX、AMM、流动性和 Swap 的完整流程。",
    problem:
      "DEX 学习不能只停在公式和概念，需要实际跑通 Factory、Router、WETH 和前端交互。",
    role: ["合约部署", "流动性流程", "Swap 调用", "前端交互验证", "学习复盘"],
    stack: ["Solidity", "Uniswap V2", "WETH", "React", "Ethers"],
    highlights: ["Factory / Router", "添加流动性", "Swap", "AMM 机制理解"],
    status: "DeFi 工程实践",
    accent: "sky",
    links: {},
    assetNote: "需要补充部署地址、交互截图和复盘文章。",
  },
  {
    slug: "nft-marketplace",
    name: "NFT 二手交易市场",
    category: "NFT / Marketplace / DApp",
    summary:
      "一个 NFT 二手交易市场项目，支持 NFT 铸造、展示、交易等基础流程，是我早期 Web3 项目实践之一。",
    problem:
      "NFT 交易项目能集中训练合约、前端展示、钱包交互和交易状态管理。",
    role: ["NFT 铸造流程", "交易市场页面", "钱包交互", "基础交易流程"],
    stack: ["Solidity", "ERC721", "OpenZeppelin", "React", "Wagmi"],
    highlights: ["NFT 铸造", "二级市场", "列表展示", "早期 Web3 实践"],
    status: "待整理后展示",
    accent: "rose",
    links: {},
    assetNote: "上线前需要整理 README、截图，并检查仓库敏感信息。",
  },
  {
    slug: "ai-web3-school",
    name: "AI × Web3 School 学习记录",
    category: "学习记录 / AI × Web3 / 内容资产",
    summary:
      "系统记录我学习 AI × Web3 的过程，包含 AI Agent、Tool Use、Workflow、Guardrails、链上自动化等方向。",
    problem:
      "AI × Web3 还很新，持续学习和清晰表达本身就是长期能力的一部分。",
    role: ["学习路线整理", "项目拆解", "口播与博客选题", "工具工作流实践"],
    stack: ["AI Agent", "Tool Use", "Workflow", "Guardrails", "Web3 Automation"],
    highlights: ["持续学习", "内容输出", "AI 辅助开发", "链上自动化观察"],
    status: "内容资产",
    accent: "emerald",
    links: {},
    assetNote: "需要补充学习记录入口、文章列表和视频链接。",
  },
];

export const timeline = [
  {
    year: "2022",
    title: "进入区块链技术专业",
    text: "来到江西软件职业技术大学，一开始并不确定专业会带我去哪，但选择先把眼前的课程和班级工作做好。",
  },
  {
    year: "大一",
    title: "班长与心理委员",
    text: "处理通知、统计、沟通和协调。事情不大，却让我更早理解责任感、执行力和稳定交付。",
  },
  {
    year: "大学期间",
    title: "专业学习与证书积累",
    text: "获得奖学金、三好学生、优秀共青团干部、软件设计师、计算机二级、英语四级、英语六级、1+X 智能合约开发证书等。",
  },
  {
    year: "大二暑假",
    title: "进入企业实习",
    text: "接触真实开发任务，做过 Node.js、文件处理插件、DOCX 转 PDF 等工作，意识到技术要能解决真实问题。",
  },
  {
    year: "现在",
    title: "从 Web3 走向 AI × Web3",
    text: "继续做智能合约、DApp 前端、隐私计算、账户抽象、VRF、DEX，也把 AI 工具融入学习和交付流程。",
  },
];

export const services = [
  {
    title: "Web3 DApp 定制开发",
    text: "把合约能力做成用户能真实操作的前端页面，适合项目原型、Demo、课程作品和小型业务验证。",
    items: ["钱包连接", "合约读写", "交易状态", "测试网部署"],
  },
  {
    title: "智能合约开发与调试",
    text: "围绕 NFT、拍卖、抽奖、代付、DEX 等场景设计合约逻辑，并配合测试和部署脚本。",
    items: ["Solidity", "Hardhat", "OpenZeppelin", "部署脚本"],
  },
  {
    title: "区块链前端开发",
    text: "使用 Next.js、React、TypeScript、Wagmi、Ethers / Viem，把链上流程做成清晰可用的界面。",
    items: ["Next.js", "TypeScript", "Wagmi", "Ethers / Viem"],
  },
  {
    title: "AI × Web3 项目原型",
    text: "探索 AI Agent、自动化工作流、链上工具调用和 Web3 产品 Demo 的早期设计与实现。",
    items: ["AI Agent", "Tool Use", "Workflow", "Demo 设计"],
  },
  {
    title: "技术文章 / 项目文档",
    text: "把复杂的技术流程整理成文章、README、演示脚本和学习笔记，让项目更容易被理解。",
    items: ["项目复盘", "README", "技术博客", "口播脚本"],
  },
  {
    title: "学习陪跑 / 社群咨询",
    text: "面向想入门 Web3 或 AI 的学生，提供更真实、更贴近普通学习者的路线和项目拆解。",
    items: ["Web3 入门", "AI 工具", "项目拆解", "学习社群"],
  },
];

export const blogCategories = [
  {
    title: "Web3 项目复盘",
    text: "记录项目从需求、合约、前端到部署的完整过程。",
    examples: ["ZAMA FHE 盲拍系统复盘", "EIP-7702 批量代付流程整理"],
  },
  {
    title: "智能合约学习",
    text: "拆解 Solidity、测试、部署和常见业务合约。",
    examples: ["Chainlink VRF 2.5 请求与回调", "NFT Marketplace 基础流程"],
  },
  {
    title: "AI × Web3 观察",
    text: "记录 AI Agent、链上自动化和 Web3 产品 Demo 的学习。",
    examples: ["AI Agent 能为 Web3 开发做什么", "Tool Use 和链上交互"],
  },
  {
    title: "AI 工具使用",
    text: "把 AI 工具放进真实学习、写作和开发流程里。",
    examples: ["用 AI 辅助整理 README", "从口播到博客的工作流"],
  },
  {
    title: "小白科普",
    text: "把 Web3 和 AI 讲得更像一个真实的人可以听懂。",
    examples: ["什么是智能合约", "为什么链上随机数不能随便写"],
  },
  {
    title: "个人成长",
    text: "记录从不确定到慢慢找到方向的过程。",
    examples: ["我为什么从区块链走向 AI × Web3", "一个普通学生怎么开始做项目"],
  },
];

export const awards = [
  "奖学金",
  "三好学生",
  "优秀共青团干部",
  "软件设计师",
  "计算机二级",
  "英语四级",
  "英语六级",
  "1+X 智能合约开发证书",
];

export const ctas = {
  consult: { label: "预约合作咨询", href: "/contact" },
  projects: { label: "查看我的项目", href: "/projects" },
  community: { label: "加入学习社群", href: "/contact" },
  blog: { label: "阅读技术博客", href: "/blog" },
};
