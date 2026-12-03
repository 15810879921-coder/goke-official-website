import type { CaseStudy, InsightArticle, Lang } from '../types'

export interface HeroSlide {
  id: string
  tabEn: string
  tabCn: string
  headlineEn: string
  headlineCn: string
  subEn: string
  subCn: string
  image: string
  statValue: string
  statLabelEn: string
  statLabelCn: string
  targetSlug: string
  targetCategory: string
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'robotics',
    tabEn: 'Autonomous Robotics',
    tabCn: '智能农牧机器人',
    headlineEn: 'Autonomous Robotics for High-Output Farms.',
    headlineCn: '以无人化重工装备，重塑规模牧场生产力。',
    subEn:
      'From RTK + 3D LiDAR feed-pushing robots to unmanned barn inspection and manure scraping fleets—engineered for 24/7 precision with zero exhaust inside the barn.',
    subCn:
      '集 RTK 与 3D 激光雷达融合导航于一体，打造推料、撒料、巡检、补饲与清粪全天候无人作业矩阵，零排放低应激守护高产牛群。',
    image: './media/hero/hero-robotics.jpg',
    statValue: '24/7',
    statLabelEn: 'Unmanned Barn Duty',
    statLabelCn: '全天候自动回充作业',
    targetSlug: 'goke-9ztl-pushing-robot',
    targetCategory: 'robots',
  },
  {
    id: 'tmr-kitchen',
    tabEn: 'TMR Central Kitchen',
    tabCn: 'TMR 中央厨房',
    headlineEn: 'Precision Feed Centers Built for 10,000-Head Scale.',
    headlineCn: '面向万头级牧场的 TMR 智能中央厨房。',
    subEn:
      'Awarded the 2024 Major Dairy Science & Technology Innovation Achievement. Centralized PLC + IoT ration preparation lifting efficiency by 50%+ while cutting mixing energy by over 20%.',
    subCn:
      '荣膺“2024 奶业重大科技创新成果”。以 PLC + IoT 中央集控重构日粮加工链路，加工效率提升 50% 以上，综合能耗降低 20% 以上，投料误差严控 1%–2%。',
    image: './media/hero/hero-tmr-kitchen.jpg',
    statValue: '+50%',
    statLabelEn: 'Feed Processing Efficiency',
    statLabelCn: '日粮加工效率提升',
    targetSlug: 'goke-tmr-kitchen',
    targetCategory: 'tmr',
  },
  {
    id: 'smart-aiot',
    tabEn: 'Smart Dairy & AIoT',
    tabCn: '智慧牧场与 AIoT',
    headlineEn: 'Connected Herds. Measurable Farm Returns.',
    headlineCn: '感知每一头牲畜，驱动全周期数智经营。',
    subEn:
      'Unifying automated milking parlors, computer-vision cattle behavior analytics, precision body-condition scoring, and sustainable waste-to-bedding engineering.',
    subCn:
      '贯通自动化挤奶大厅、AI+VI 牛只行为识别、体况评分称重分群与绿色粪污再生工程，构建从田间饲草到乳品源头的全周期数智闭环。',
    image: './media/hero/hero-smart-aiot.jpg',
    statValue: '1%–2%',
    statLabelEn: 'Ration Dosing Accuracy',
    statLabelCn: '日粮精准配方误差',
    targetSlug: 'goke-milking-machine-system',
    targetCategory: 'smart',
  },
]

export interface WorkflowStage {
  id: string
  step: string
  titleEn: string
  titleCn: string
  descEn: string
  descCn: string
  image: string
  kpis: { value: string; labelEn: string; labelCn: string }[]
  featuredSlugs: string[]
}

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: 'forage',
    step: '01',
    titleEn: 'Forage Harvesting & Silage Prep',
    titleCn: '优质饲草收割与青贮制备',
    descEn:
      'High-capacity silage facers, heavy-duty balers, and Storti self-propelled vertical mixers preserve fiber length and nutritional density from bunker to mixing hopper.',
    descCn:
      '覆盖高效率液压青贮取料、重型方捆打捆及意大利 Storti 自走式立式制备机，从青贮窖端开始守护日粮物理有效纤维与营养一致性。',
    image: './media/products/storti-dobermann-sw-gp_ai_4k_web.jpg',
    kpis: [
      { value: '~2 t/min', labelEn: 'Milling Intake Rate', labelCn: '高效铣削取料' },
      { value: '27–33 m³', labelEn: 'Flagship Hopper Volume', labelCn: '旗舰搅拌容积' },
      { value: '±1%', labelEn: 'Load Cell Precision', labelCn: '四点称重精度' },
    ],
    featuredSlugs: ['storti-dobermann-sw-gp', 'goke-9jgl-vertical-stationary-tmr'],
  },
  {
    id: 'kitchen',
    step: '02',
    titleEn: 'Centralized TMR Feed Kitchen',
    titleCn: 'TMR 中央厨房智能配制',
    descEn:
      'Automated concentrate silos, roughage conveyors, liquid dosing, and stationary twin-auger electric mixers orchestrated by one PLC + IoT command system.',
    descCn:
      '精料筒仓、粗料自动输送、液体精准添加与固定式电驱搅拌单元深度协同，一套 PLC+IoT 中央控制系统实现万头牧场工业化日粮生产。',
    image: './media/hero/hero-tmr-kitchen.jpg',
    kpis: [
      { value: '+50%', labelEn: 'Processing Efficiency', labelCn: '加工效率提升' },
      { value: '-20%', labelEn: 'Mixing Energy Savings', labelCn: '搅拌能耗降低' },
      { value: '+30%', labelEn: 'Labor Productivity', labelCn: '劳产率提升' },
    ],
    featuredSlugs: ['goke-tmr-kitchen', 'goke-feed-dispensing-robot'],
  },
  {
    id: 'robotics',
    step: '03',
    titleEn: '24/7 Autonomous Barn Feeding',
    titleCn: '24 小时无人化饲喂与巡检',
    descEn:
      'Electric feed-pushing, pellet-supplementing, and AI optical inspection robots keep fresh TMR within reach day and night—raising dry-matter intake without disturbing the herd.',
    descCn:
      '电动推料、精料补饲、撒推一体与双目视觉巡检机器人全天候定时巡航，高频保持料槽新鲜度，显著提升干物质采食量与泌乳表现。',
    image: './media/hero/hero-robotics.jpg',
    kpis: [
      { value: '48V 105Ah', labelEn: 'LiFePO4 Electric Drive', labelCn: '磷酸铁锂动力' },
      { value: 'RTK + 3D', labelEn: 'LiDAR Sensor Fusion', labelCn: '激光雷达融合导航' },
      { value: '0 g/km', labelEn: 'In-Barn Exhaust', labelCn: '牛舍零尾气排放' },
    ],
    featuredSlugs: ['goke-9ztl-pushing-robot', 'goke-inspection-robot'],
  },
  {
    id: 'milking-ai',
    step: '04',
    titleEn: 'Automated Milking & AIoT Intelligence',
    titleCn: '智能挤奶与 AIoT 牛群监测',
    descEn:
      'Commercial milking parlors, robotic milkers, AI+VI cattle behavior recognition, and iMonitoring estrus telemetry turn live herd biometrics into timely operational actions.',
    descCn:
      '规模化挤奶系统、全自动挤奶机器人叠加 AI+VI 牛只六维行为识别与 iMonitoring 发情健康监测，让每一头奶牛的健康与繁育状态实时可量化。',
    image: './media/hero/hero-smart-aiot.jpg',
    kpis: [
      { value: '6 Behaviors', labelEn: 'AI Vision Tracking', labelCn: 'AI 实时行为识别' },
      { value: 'Real-Time', labelEn: 'Estrus & Health Alerts', labelCn: '发情与异常预警' },
      { value: 'Cloud Sync', labelEn: 'BlueWay IoT Ready', labelCn: '兼容智牧云平台' },
    ],
    featuredSlugs: ['goke-milking-machine-system', 'imonitoring-iot-cow-health-estrus-system'],
  },
  {
    id: 'environment',
    step: '05',
    titleEn: 'Circular Manure & Bedding Engineering',
    titleCn: '粪污环保处理与垫料再生循环',
    descEn:
      'Autonomous manure scraping robots, SGJ-4 screw separators, containerized wastewater modules (50–1,000 t/day), and aerobic bedding regeneration close the sustainability loop.',
    descCn:
      '从无人推粪机器人、SGJ-4 固液分离，到日处理 50–1,000 吨集装箱式污水处理与牛床垫料高温好氧再生，把牧场环保成本转化为绿色循环资源。',
    image: './media/hero/hero-environment.jpg',
    kpis: [
      { value: '50–1,000 t', labelEn: 'Daily Modular Capacity', labelCn: '单系统日处理量' },
      { value: 'GB18596', labelEn: 'Discharge Compliance', labelCn: '高标准达标排放' },
      { value: 'Closed Loop', labelEn: 'Bedding Regeneration', labelCn: '垫料高值化再生' },
    ],
    featuredSlugs: ['goke-manure-scraping-robot', 'goke-containerized-sewage-system'],
  },
]

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'huaao-tmr-kitchen',
    year: '2024',
    locationEn: 'Dongying, Shandong · China',
    locationCn: '中国 · 山东东营',
    sectorEn: 'Mega-Dairy Feed Center',
    sectorCn: '万头牧场中央厨房',
    titleEn: 'Huaao Dadi 10,000-Head Automated TMR Central Kitchen',
    titleCn: '山东东营华澳大地万头牧场 TMR 中央厨房标杆工程',
    summaryEn:
      'Turnkey centralized ration preparation plant integrating multi-silo concentrate dosing, automated roughage feeding, liquid injection, and stationary high-volume TMR mixing.',
    summaryCn:
      '面向万头级现代化牧场打造的全自动日粮加工中心，集成多筒仓精料自动计量、粗饲料输送、液体添加与固定式电驱混合总成，实现高精度、低能耗连续供料。',
    challengeEn:
      'Multiple mobile diesel mixer wagons incurred rising fuel and maintenance costs, wide ingredient dosing variance across shifts, and high labor dependency during peak feeding windows.',
    challengeCn:
      '传统多台柴油搅拌车分散作业导致燃油与维保成本居高不下，不同班次人工装载误差大，高峰期日粮供应节拍难以稳定控制。',
    solutionEn:
      'Deployed GOKE’s 6-subsystem PLC + IoT TMR Central Kitchen with automated inventory low-level alerts, precision load-cell dosing, and rapid discharge transfer directly into barn delivery vehicles.',
    solutionCn:
      '整体部署国科六大子系统 PLC+IoT TMR 中央厨房，打通原料库存低位预警、电子称重闭环配料与成品快速装车流程，单中心高效覆盖万头奶牛日粮供应。',
    image: './media/products/0c973c746f39_orig_web.jpg',
    metrics: [
      { value: '+50%', labelEn: 'Feed Output Efficiency', labelCn: '加工效率提升' },
      { value: '-20%', labelEn: 'Energy Reduction', labelCn: '搅拌能耗降低' },
      { value: '1%–2%', labelEn: 'Ingredient Accuracy', labelCn: '配料精度误差' },
    ],
    equipmentSlugs: ['goke-tmr-kitchen', 'goke-9jgl-vertical-stationary-tmr'],
  },
  {
    id: 'daxin-smart-farm',
    year: '2024',
    locationEn: 'Chongzuo, Guangxi · China',
    locationCn: '中国 · 广西大新',
    sectorEn: 'Integrated Smart Livestock',
    sectorCn: '数智化规模牧场',
    titleEn: 'Zhonghe Hengrui Daxin Integrated Smart Feeding & Barn Automation',
    titleCn: '广西中禾恒瑞大新万头牧场智能饲喂与无人作业集成',
    summaryEn:
      'Combining centralized ration automation with 9ZTL autonomous electric pushing robots across high-density southern-climate barns to elevate dry-matter intake.',
    summaryCn:
      '针对南方高温高湿规模化牛舍工况，将中央日粮制备系统与 9ZTL 重载电动推料机器人集群深度结合，显著改善夜间及高频次饲喂响应。',
    challengeEn:
      'High ambient humidity and extended feeding alleys required frequent, quiet ration push-ups to prevent feed sorting and heat-stress drops in milk yield.',
    challengeCn:
      '南方湿热气候与超长饲喂通道需要高频、低扰动推料以防止挑食和热应激引起的采食量下滑，传统人工夜班推料难以持续执行。',
    solutionEn:
      'Implemented scheduled 24-hour autonomous cruise paths via RTK + 3D LiDAR pushing robots synced to the central TMR production timetable and automated charging docks.',
    solutionCn:
      '依托 RTK + 3D 激光雷达融合导航推料机器人与自动回充桩，构建 24 小时精准定时巡航体系，实现料槽全天候新鲜饱满并大幅减轻夜班人工负担。',
    image: './media/products/a5a4a647437c_orig_web.jpg',
    metrics: [
      { value: '24/7', labelEn: 'Autonomous Push Cycles', labelCn: '全天候无人巡航' },
      { value: '+30%', labelEn: 'Labor Productivity', labelCn: '劳产率提升' },
      { value: '48V 105Ah', labelEn: 'Clean Electric Fleet', labelCn: '纯电静音运行' },
    ],
    equipmentSlugs: ['goke-9ztl-pushing-robot', 'goke-feeding-pushing-robot', 'goke-inspection-robot'],
  },
  {
    id: 'jifeng-eco-dairy',
    year: '2023',
    locationEn: 'Qinhuangdao, Hebei · China',
    locationCn: '中国 · 河北秦皇岛',
    sectorEn: 'Modular Retrofit & Precision Dairy',
    sectorCn: '牧场模块化升级',
    titleEn: 'Jifeng Ecological Dairy Modular TMR & Precision Herd Upgrade',
    titleCn: '河北秦皇岛吉丰生态牧场 TMR 模块化升级与精准饲喂项目',
    summaryEn:
      'Phased brownfield modernization pairing modular central feed preparation with Storti heavy-duty vertical mixing and automated herd monitoring.',
    summaryCn:
      '面向存量规模牧场的不断产升级范本，通过模块化 TMR 中央配料单元结合 Storti 重载制备与智能健康监测，实现老旧牧场向智慧 4.0 平滑跃迁。',
    challengeEn:
      'Upgrading an actively operating dairy without interrupting daily milking and feeding schedules while fitting new automation into existing barn footprints.',
    challengeCn:
      '在保障日常挤奶与饲喂完全不断产的前提下，在既有牧场用地边界内完成老旧饲喂设施的自动化与数字化升级。',
    solutionEn:
      'Delivered pre-engineered modular feeding stations alongside automated weighing & herd estrus monitoring, achieving rapid commissioning and measurable feed-conversion gains.',
    solutionCn:
      '采用预制化、模块化工艺分步实施改造，并叠加自动称重分群与发情监测系统，实现快速投产并显著优化饲料转化率。',
    image: './media/hero/hero-smart-aiot.jpg',
    metrics: [
      { value: 'Zero', labelEn: 'Feeding Downtime', labelCn: '改造期零断供' },
      { value: 'Modular', labelEn: 'Phased Scalability', labelCn: '灵活模块化扩容' },
      { value: 'IoT 4.0', labelEn: 'Digital Ration Trace', labelCn: '全流程数据追溯' },
    ],
    equipmentSlugs: ['storti-dobermann-sw-gp', 'goke-milking-machine-system', 'imonitoring-iot-cow-health-estrus-system'],
  },
  {
    id: 'circular-environmental-eng',
    year: '2024',
    locationEn: 'Multi-Province Deployments · China',
    locationCn: '中国 · 多省规模化示范基地',
    sectorEn: 'Environmental Engineering',
    sectorCn: '绿色环保与循环工程',
    titleEn: 'Containerized Wastewater & Aerobic Bedding Regeneration Systems',
    titleCn: '规模化牧场集装箱式污水处理与牛床垫料再生工程',
    summaryEn:
      'Factory-integrated containerized biological wastewater plants (50–1,000 t/day) paired with aerobic bedding regeneration and autonomous scraping for zero-pollution farm stewardship.',
    summaryCn:
      '工厂预制集成的集装箱式污水处理单元（单系统 50–1,000 吨/日灵活组合），联动固液分离与牛床垫料高温好氧再生，助力大型牧场稳定达成环保合规与垫料自给。',
    challengeEn:
      'High-COD dairy effluent (up to 30,000 mg/L) and rising sand/bedding procurement costs create simultaneous environmental compliance and operating expense pressure.',
    challengeCn:
      '高浓度奶牛场粪水（COD 可达 30,000 mg/L）处理难度大，同时高标准牛床垫料外购成本持续攀升，形成环保与经营双重挑战。',
    solutionEn:
      'Engineered plug-and-play containerized treatment modules meeting GB18596-2001 livestock standards and Class 1-A targets, integrated with high-temperature aerobic bedding recycling.',
    solutionCn:
      '采用标准化集装箱模块快速部署，出水稳定满足《畜禽养殖业污染物排放标准》及城镇一级 A 工艺目标，同时将分离干物质转化为洁净舒适的再生牛床垫料。',
    image: './media/hero/hero-environment.jpg',
    metrics: [
      { value: '50–1,000 t/d', labelEn: 'Modular Flow Range', labelCn: '单日灵活处理量' },
      { value: '<50 mg/L', labelEn: 'Class 1-A COD Target', labelCn: '一级 A 出水指标' },
      { value: '500+ Head', labelEn: 'Scalable Farm Fit', labelCn: '覆盖中大型牧场' },
    ],
    equipmentSlugs: ['goke-containerized-sewage-system', 'bedding-material-aerobic-recycling-system', 'goke-manure-scraping-robot'],
  },
]

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'eurotier-2024-hannover',
    date: '2024-11-18',
    tagEn: 'Global Exhibition',
    tagCn: '国际展会',
    readTimeEn: '4 min read',
    readTimeCn: '阅读约 4 分钟',
    titleEn: 'GOKE at EuroTier Hannover: Showcasing Autonomous Feeding Robotics to Global Dairy Leaders',
    titleCn: '亮相德国汉诺威 EuroTier 国际畜牧展：向全球展示中国智能农牧机器人方案',
    excerptEn:
      'In Hannover, GOKE presented its electric 9ZTL autonomous pushing robot, modular TMR Central Kitchen engineering, and AIoT barn management stack to dairy delegates from Europe, the Middle East, and the Americas.',
    excerptCn:
      '在世界顶级畜牧业盛会德国汉诺威 EuroTier 现场，国科诚泰携 9ZTL 重载电动推料机器人、TMR 中央厨房系统及智慧牧场 AIoT 方案亮相，引发欧洲、中东及美洲牧场决策者高度关注。',
    image: './media/hero/hero-robotics.jpg',
    bodyEn: [
      'As global dairy and beef operations confront rising labor scarcity, stricter carbon accountability, and tighter feed-margin discipline, autonomous electric barn machinery has shifted from experimental showcase to commercial necessity.',
      'At EuroTier Hannover, GOKE’s engineering team demonstrated how multi-sensor navigation (RTK-GNSS + 3D LiDAR + 8-channel ultrasonic arrays) enables unmanned electric feed pushing and barn inspection robots to operate reliably inside complex free-stall layouts without magnetic floor strips.',
      'International visitors focused particularly on total cost of ownership: pairing stationary electric TMR Central Kitchens with autonomous in-barn distribution cuts diesel dependency, narrows ration dosing error to within 1%–2%, and delivers a clear payback timeline for herds above 1,000 to 10,000+ head.',
    ],
    bodyCn: [
      '面对全球畜牧业日益凸显的人工短缺、低碳减排要求与饲料成本压力，电动化、无人化农牧装备正从展会概念全面迈入规模化商业落地阶段。',
      '在德国汉诺威 EuroTier 国际畜牧展现场，国科诚泰工程团队重点展示了基于 RTK + 3D 激光雷达 + 8 路超声波融合导航的无人推料与巡检机器人集群——无需在牛舍地面预埋磁钉，即可在复杂自由散栏通道内自主建图、自适应调速与安全避障。',
      '来自欧洲、中东与南美的规模牧场管理者尤为关注全生命周期投资回报（TCO）：将固定式电驱 TMR 中央厨房与无人化舍内饲喂结合，可大幅降低柴油消耗与人工依赖，将日粮配方误差收敛至 1%–2%，为千头至万头级牧场带来清晰可量化的降本增效路径。',
    ],
    relatedSlug: 'goke-9ztl-pushing-robot',
  },
  {
    id: 'tmr-innovation-award-2024',
    date: '2024-07-12',
    tagEn: 'Technology Recognition',
    tagCn: '权威创新成果',
    readTimeEn: '5 min read',
    readTimeCn: '阅读约 5 分钟',
    titleEn: 'GOKE TMR Central Kitchen Named “2024 Major Dairy Science & Technology Innovation Achievement”',
    titleCn: '国科 TMR 中央厨房荣膺“2024 奶业重大科技创新成果”：万头牧场工业 4.0 实践',
    excerptEn:
      'Recognized at the China Dairy Conference for transforming fragmented tractor-and-wagon feed mixing into a precision PLC + IoT continuous production system.',
    excerptCn:
      '在中国奶业大会重磅评选中，国科诚泰自主集成的 TMR 中央厨房系统凭借显著的节能降耗与精准配方突破入选重大科技创新成果。',
    image: './media/hero/hero-tmr-kitchen.jpg',
    bodyEn: [
      'Feed accounts for over half of operating costs in modern dairy production. Even a 3%–5% dosing deviation across thousands of cows compounds into substantial annual nutritional loss and volatile milk fat/protein output.',
      'GOKE’s Automatic TMR Central Kitchen re-architects feed preparation into six tightly synchronized subsystems—central PLC+IoT control, concentrate silos, roughage conveyors, liquid additive dosing, stationary electric mixers, and automated loading discharge.',
      'Proven across 10,000-head commercial dairies in Shandong, Hebei, and Guangxi, the architecture improves processing efficiency by more than 50%, lifts labor productivity by over 30%, reduces mixing energy use by more than 20%, and keeps ingredient accuracy within 1%–2%.',
    ],
    bodyCn: [
      '在现代规模化奶牛养殖成本结构中，饲料支出占比超过 50%。在数千至上万头牧场规模下，即便是 3%–5% 的日粮配比波动，都会演变为巨大的年度营养损耗与乳脂乳蛋白稳定性风险。',
      '国科诚泰 TMR 中央厨房将传统离散式机械作业重构为六大协同子系统：中央 PLC+IoT 集成控制、精料筒仓计量、粗饲料自动输送、液体原料添加、固定式高效搅拌混合与成品自动出料系统，并可按需扩展自动化粉碎与除尘模块。',
      '经过山东东营华澳大地、河北秦皇岛吉丰生态、广西中禾恒瑞大新等大型牧场实产验证，该体系可实现饲料加工效率提升 50% 以上、劳产率提高 30% 以上、搅拌能耗降低 20% 以上，同时将原料投料误差严控在 1%–2% 以内。',
    ],
    relatedSlug: 'goke-tmr-kitchen',
  },
  {
    id: 'ai-vision-herd-health',
    date: '2025-03-06',
    tagEn: 'Engineering Whitepaper',
    tagCn: '技术洞察',
    readTimeEn: '4 min read',
    readTimeCn: '阅读约 4 分钟',
    titleEn: 'Non-Contact AI+VI Vision Analytics: Six Cattle Behaviors Driving Proactive Herd Health',
    titleCn: '非接触式 AI+VI 视觉识别：六维牛只行为监测如何赋能主动式牧场健康管理',
    excerptEn:
      'How overhead optical sensors and computer vision track lying, standing, walking, mounting, feeding, and drinking patterns continuously without stressing the animal.',
    excerptCn:
      '解析视觉 AI 算法如何无接触实时追踪奶牛躺卧、站立、行走、爬跨、采食与饮水六大关键行为，提升发情揭发率与早期疾病预警效率。',
    image: './media/hero/hero-smart-aiot.jpg',
    bodyEn: [
      'Continuous behavioral observation is the earliest indicator of estrus, lameness, rumination anomalies, and heat stress—yet manual visual inspection cannot scale across multi-thousand-head barns.',
      'GOKE’s AI+VI Cattle Behavior Recognition platform combines overhead barn cameras with deep-learning posture models to classify six high-value behaviors in real time: lying, standing, walking, mounting, feeding, and drinking.',
      'When integrated with automatic weighing & drafting gates and iMonitoring telemetry, farm managers receive actionable herd alerts directly on mobile or control-room dashboards, converting passive treatment into proactive precision care.',
    ],
    bodyCn: [
      '行为节律变化是奶牛发情、肢蹄异常、瘤胃健康与热应激最敏感的早期信号，但在数千头规模化牧场中，仅靠人工巡栏难以做到全天候精准覆盖。',
      '国科诚泰 AI+VI 牛只行为识别系统基于牛舍视觉采集终端与深度学习姿态算法，无接触、低应激地连续识别躺卧、站立、行走、爬跨、采食与饮水六类关键行为，大幅提高发情精准揭发率。',
      '进一步与自动称重分群通道及 iMonitoring 穿戴监测数据联动后，牧场管理者可在中控端与移动端实时获取异常预警，推动牛群健康管理从“事后干预”升级为“主动预防”。',
    ],
    relatedSlug: 'ai-vi-cattle-behavior-recognition',
  },
  {
    id: 'circular-farm-sustainability',
    date: '2025-05-20',
    tagEn: 'Sustainability',
    tagCn: '绿色循环',
    readTimeEn: '4 min read',
    readTimeCn: '阅读约 4 分钟',
    titleEn: 'Closing the Nutrient Loop: Containerized Wastewater & High-Temperature Bedding Recycling',
    titleCn: '打通牧场绿色闭环：集装箱式模块化污水与高温好氧垫料再生实践',
    excerptEn:
      'Turning high-load livestock manure from a compliance bottleneck into clean discharge water and hygienic regenerated cow bedding.',
    excerptCn:
      '如何通过工厂预制集装箱工艺与好氧发酵再生技术，将高浓度畜禽粪污转化为达标回用水与低成本洁净牛床垫料。',
    image: './media/hero/hero-environment.jpg',
    bodyEn: [
      'Modern livestock investments increasingly hinge on environmental permitting, water stewardship, and odor control. Traditional civil-built treatment lagoons require long construction cycles and struggle with cold-climate stability.',
      'GOKE’s Containerized Modular Sewage Treatment System delivers pre-assembled biological treatment units scaling flexibly from 50 to 1,000 tonnes/day, capable of reducing raw dairy COD from 30,000 mg/L down to compliant discharge levels.',
      'Coupled with SGJ-4 screw press separators and aerobic bedding recycling chambers, farms recover clean, pathogen-controlled organic bedding while sharply cutting external bedding procurement and transport emissions.',
    ],
    bodyCn: [
      '环保合规、水资源循环与碳足迹控制正成为全球现代牧场投资建设的核心门槛。传统土建式污水处理设施占地大、施工周期长，且在低温季节运行稳定性面临挑战。',
      '国科诚泰集装箱式模块化污水处理系统支持 50 至 1,000 吨/日灵活组合，可高效处理高达 30,000 mg/L COD 的奶牛场原水，大幅缩短现场安装周期并稳定达标。',
      '配合 SGJ-4 筛分螺旋挤压固液分离机与牛床垫料高温好氧再生系统，牧场可实现固液高值化分离与无害化洁净垫料自循环，显著降低外购垫料支出与环境排放。',
    ],
    relatedSlug: 'goke-containerized-sewage-system',
  },
]

export const PATENTS = [
  {
    code: 'CN114114984B',
    year: '2023',
    typeEn: 'Invention Patent (Granted)',
    typeCn: '发明专利（已授权）',
    titleEn: 'Autonomous Feed-Pushing Navigation & Multi-Sensor Control System',
    titleCn: '无人推料装备多传感器融合导航与自主路径控制系统',
    url: 'https://patents.google.com/patent/CN114114984B/en',
  },
  {
    code: 'CN114711159B',
    year: '2024',
    typeEn: 'Invention Patent (Granted)',
    typeCn: '发明专利（已授权）',
    titleEn: 'Automated TMR Ration Preparation & Centralized Dosing Architecture',
    titleCn: '自动化 TMR 日粮精准制备与中央计量投料方法及装置',
    url: 'https://patents.google.com/patent/CN114711159B/en',
  },
  {
    code: 'CN220925292U',
    year: '2024',
    typeEn: 'Utility Model Patent',
    typeCn: '实用新型专利',
    titleEn: 'Heavy-Duty Electric Pushing Blade & Remixing Structural Assembly',
    titleCn: '重载电动推料与二次混料一体化铲板结构总成',
    url: 'https://patents.google.com/patent/CN220925292U/en',
  },
  {
    code: 'CN222548296U',
    year: '2025',
    typeEn: 'Utility Model Patent',
    typeCn: '实用新型专利',
    titleEn: 'Smart Livestock Barn Autonomous Chassis & Self-Charging Interface',
    titleCn: '智慧畜牧无人作业底盘与自动回充对接机构',
    url: 'https://patents.google.com/patent/CN222548296U/en',
  },
]

export const MILESTONES = [
  {
    year: '2008',
    titleEn: 'Founded in Beijing',
    titleCn: '创立于北京',
    descEn:
      'Beijing Goke Agriculture Machinery Co., Ltd. established with a clear mission: Serving Agriculture, Serving Animal Husbandry, Serving Food.',
    descCn: '北京国科诚泰农牧设备有限公司正式成立，确立“为农业、为牧业、为食品”核心使命。',
  },
  {
    year: '2012',
    titleEn: 'Top 10 Livestock Machinery Enterprise',
    titleCn: '荣膺畜牧机械行业十强',
    descEn:
      'Recognized among China’s Top 10 Livestock Machinery Enterprises while forging deep international engineering partnerships including Storti.',
    descCn: '获评畜牧机械行业十强企业与最具创新力产品，深化与意大利 Storti 等国际一线农机装备合作。',
  },
  {
    year: '2018',
    titleEn: 'Nationwide 30-Province Service Network',
    titleCn: '覆盖全国 30+ 省市服务网络',
    descEn:
      'Expanded regional offices, OEM spare parts fulfillment, and engineering teams serving thousands of modern dairy, beef, and goat farms.',
    descCn: '全国多区域办事处与原厂配件配送体系成型，深度服务伊利、蒙牛、光明、现代牧业等数千家牧场。',
  },
  {
    year: '2023',
    titleEn: 'National “Little Giant” & Robotics Generation',
    titleCn: '国家级专精特新“小巨人”与机器人矩阵量产',
    descEn:
      'Awarded National Specialized & Sophisticated “Little Giant” Enterprise status; scaled autonomous electric pushing, inspection, and scraping robotics.',
    descCn: '获评国家级专精特新“小巨人”企业与国家高新技术企业，推动无人推料、巡检、清粪、补饲机器人规模化落地。',
  },
  {
    year: '2024–2026',
    titleEn: 'TMR Central Kitchen Award & Global Expansion',
    titleCn: 'TMR 中央厨房获重大科技成果 · 加速全球出海',
    descEn:
      'GOKE TMR Central Kitchen won the 2024 Major Dairy Science & Technology Innovation Achievement; expanded international showcase at EuroTier Hannover.',
    descCn: 'TMR 中央厨房荣获“2024 奶业重大科技创新成果”，携全系列电动智能装备亮相德国汉诺威 EuroTier，迈向全球化新阶段。',
  },
]

export const FAQS: { qEn: string; qCn: string; aEn: string; aCn: string }[] = [
  {
    qEn: 'What scale of dairy, beef, or goat farms does GOKE serve?',
    qCn: '国科诚泰的装备与方案主要适合多大养殖规模的牧场？',
    aEn: 'GOKE engineers both modular equipment for 300–1,000 head operations (trailed & stationary TMR mixers, calf feeders, scraping and pushing robots) and full turnkey TMR Central Kitchens, milking systems, and environmental engineering for 5,000–10,000+ head mega-farms.',
    aCn: '我们既提供适配 300–1,000 头牧场的单机与模块化装备（牵引/固定式 TMR、犊牛饲喂、无人推料/推粪机器人），也具备 5,000–10,000+ 头超大型牧场的 TMR 中央厨房、成套挤奶、AIoT 平台与环保工程交钥匙交付能力。',
  },
  {
    qEn: 'Can GOKE autonomous robots be retrofitted into existing barns?',
    qCn: '老旧存量牛舍能否直接部署国科无人推料与巡检机器人？',
    aEn: 'Yes. Because GOKE robots navigate with RTK-GNSS, 3D LiDAR, and 8-channel ultrasonic sensor fusion, they build maps autonomously without cutting concrete or embedding magnetic floor strips, enabling rapid brownfield commissioning.',
    aCn: '完全可以。国科机器人采用 RTK + 3D 激光雷达 + 8 路超声波融合导航，支持自主建图与无轨巡航，无需破坏地面开槽埋设磁钉，可在存量牛舍快速完成部署与自动充电桩对接。',
  },
  {
    qEn: 'Do you supply genuine OEM spare parts and overseas technical support?',
    qCn: '是否提供原厂备件保障以及海外项目的安装调试与售后支持？',
    aEn: 'Yes. Our catalog maintains 60+ standardized GOKE and Storti OEM spare parts (auger knives, load cells, hydraulic components, drivelines) backed by 7×24 remote diagnostics, commissioning engineers, and comprehensive technical documentation.',
    aCn: '提供完善保障。我们常备 60+ 类国科与 Storti 原厂标准核心备件（花刀、称重传感器、传动与液压总成等），并配备 7×24 小时远程诊断、工程师现场调试及完整双语技术资料。',
  },
  {
    qEn: 'How can we obtain detailed technical datasheets or a customized project quotation?',
    qCn: '如何获取具体机型的详细技术参数表或定制项目报价？',
    aEn: 'You can download our official Farm Integrated Solutions PDF brochure directly from any page, or click "Request Quotation" on a product to pre-fill your model selection and send herd size and barn specifications to our engineering team.',
    aCn: '您可直接在本站任意页面一键下载《国科农牧综合解决方案》官方画册 PDF，或在任意产品详情页点击“获取方案报价”，系统将自动关联所选机型直达工程顾问团队。',
  },
]

export const UI_COPY: Record<
  Lang,
  {
    nav: {
      home: string
      products: string
      projects: string
      insights: string
      about: string
      contact: string
      quote: string
      brochure: string
      allEquipment: string
      flagshipBadge: string
    }
    hero: {
      exploreCta: string
      brochureCta: string
      viewModel: string
      scrollHint: string
    }
    home: {
      proofHeading: string
      trustedBy: string
      flagshipTitle: string
      flagshipSub: string
      browseAll: string
      viewSpecs: string
      requestQuote: string
      workflowTitle: string
      workflowSub: string
      casesTitle: string
      casesSub: string
      allCases: string
      patentsTitle: string
      patentsSub: string
      insightsTitle: string
      insightsSub: string
      allInsights: string
      faqTitle: string
      faqSub: string
      ctaTitle: string
      ctaSub: string
      ctaPrimary: string
      ctaSecondary: string
    }
    products: {
      title: string
      subtitle: string
      searchPlaceholder: string
      allCategories: string
      flagshipOnly: string
      hideAccessories: string
      showingCount: (shown: number, total: number) => string
      loadMore: string
      emptyTitle: string
      emptyDesc: string
      resetFilters: string
      studioTag: string
      accessoryTag: string
    }
    detail: {
      backToProducts: string
      studioView: string
      fieldView: string
      requestQuote: string
      downloadBrochure: string
      overviewTitle: string
      specsTitle: string
      relatedTitle: string
      zoomHint: string
    }
    contact: {
      title: string
      subtitle: string
      formTitle: string
      formSub: string
      name: string
      email: string
      company: string
      phone: string
      country: string
      category: string
      productInterest: string
      herdSize: string
      message: string
      consent: string
      submit: string
      copyBrief: string
      copied: string
      openMail: string
      successTitle: string
      successDesc: string
      newInquiry: string
      directChannels: string
      hqLabel: string
      hotlineLabel: string
      intlLabel: string
      wechatLabel: string
    }
  }
> = {
  en: {
    nav: {
      home: 'Home',
      products: 'Products',
      projects: 'Projects',
      insights: 'Insights',
      about: 'About GOKE',
      contact: 'Contact',
      quote: 'Get a Quote',
      brochure: '2026 Brochure (PDF)',
      allEquipment: 'Browse All 189 Products',
      flagshipBadge: '4K Studio Flagships',
    },
    hero: {
      exploreCta: 'Explore Equipment',
      brochureCta: 'Download Brochure',
      viewModel: 'Inspect Flagship',
      scrollHint: 'Scroll to explore',
    },
    home: {
      proofHeading: 'Two decades of livestock engineering—proven across mega-farms.',
      trustedBy: 'Trusted by leading dairy & livestock groups',
      flagshipTitle: 'Flagship Equipment Showroom',
      flagshipSub:
        'Explore our studio-grade flagship lineup—spanning autonomous barn robotics, automated TMR central kitchens, and Storti heavy-duty self-propelled mixers.',
      browseAll: 'All 189 Products',
      viewSpecs: 'Full Specifications',
      requestQuote: 'Request Quotation',
      workflowTitle: 'Full-Cycle Smart Farm Architecture',
      workflowSub:
        'From forage intake to circular waste regeneration, every GOKE subsystem shares unified engineering standards and digital telemetry.',
      casesTitle: 'Proven Mega-Farm Deployments',
      casesSub:
        'Real-world installations across 5,000 to 10,000+ head commercial dairy and ecological livestock operations.',
      allCases: 'Explore All Projects',
      patentsTitle: 'Independent R&D & Verified Patents',
      patentsSub:
        'Recognized as a National Specialized & Sophisticated “Little Giant” Enterprise with granted invention and utility patents in autonomous navigation and automated TMR engineering.',
      insightsTitle: 'Global Exhibitions & Engineering Insights',
      insightsSub: 'Field reports from EuroTier Hannover, industry awards, and technical briefs from GOKE engineers.',
      allInsights: 'All Insights',
      faqTitle: 'Engineering & Procurement FAQ',
      faqSub: 'Key answers for farm owners, EPC contractors, and international distributors.',
      ctaTitle: 'Ready to Engineer Your Next-Generation Farm?',
      ctaSub:
        'Share your herd size, barn layout, or modernization target—our engineering team prepares tailored equipment matrices and ROI estimates.',
      ctaPrimary: 'Start a Project Consultation',
      ctaSecondary: 'Download Solutions Brochure (PDF)',
    },
    products: {
      title: 'Equipment & Solutions Catalog',
      subtitle:
        'Complete bilingual portfolio of 189 machines, AIoT systems, environmental modules, and genuine OEM spare parts.',
      searchPlaceholder: 'Search model, e.g. 9ZTL, TMR, Storti, Milking...',
      allCategories: 'All Categories',
      flagshipOnly: 'Flagship Studio Only',
      hideAccessories: 'Equipment & Systems Only',
      showingCount: (shown, total) => `Showing ${shown} of ${total} products`,
      loadMore: 'Load More Products',
      emptyTitle: 'No matching equipment found',
      emptyDesc: 'Try clearing filters or searching by model code such as 9ZTL, TMR, Storti, or Sewage.',
      resetFilters: 'Reset All Filters',
      studioTag: 'Flagship',
      accessoryTag: 'OEM Part',
    },
    detail: {
      backToProducts: 'Back to Product Catalog',
      studioView: 'Studio White',
      fieldView: 'Field View',
      requestQuote: 'Request Quotation for This Model',
      downloadBrochure: 'Download Official Brochure (PDF)',
      overviewTitle: 'Engineering Overview & Key Capabilities',
      specsTitle: 'Technical Specifications',
      relatedTitle: 'Related Equipment in This Category',
      zoomHint: 'Click image to inspect in full screen',
    },
    contact: {
      title: 'Speak With Our Livestock Engineering Team',
      subtitle:
        'Whether planning a 10,000-head TMR Central Kitchen, deploying autonomous pushing robots, or sourcing genuine OEM parts—get direct engineering support.',
      formTitle: 'Project & Equipment Enquiry',
      formSub:
        'Complete the technical brief below. Selecting a product from our catalog automatically populates your model selection.',
      name: 'Full Name',
      email: 'Work Email',
      company: 'Farm / Company Name',
      phone: 'Telephone / WhatsApp',
      country: 'Country / Region',
      category: 'Solution Category',
      productInterest: 'Specific Model / Equipment',
      herdSize: 'Estimated Herd Scale',
      message: 'Project Scope & Barn Requirements',
      consent: 'I agree to GOKE processing this business enquiry to provide technical proposals and quotations.',
      submit: 'Submit Project Enquiry',
      copyBrief: 'Copy Enquiry Brief',
      copied: 'Copied to Clipboard',
      openMail: 'Send via Email Client',
      successTitle: 'Engineering Brief Ready & Logged',
      successDesc:
        'Your structured technical brief has been compiled for GOKE’s engineering desk (info@gokeagri.com). You can dispatch it immediately via your email client or copy the formatted brief for WeChat / WhatsApp.',
      newInquiry: 'Create Another Enquiry',
      directChannels: 'Direct Engineering Channels',
      hqLabel: 'Beijing Headquarters',
      hotlineLabel: 'China Service Hotline',
      intlLabel: 'International Desk',
      wechatLabel: 'Official WeChat',
    },
  },
  cn: {
    nav: {
      home: '首页',
      products: '产品中心',
      projects: '标杆案例',
      insights: '洞察资讯',
      about: '关于国科',
      contact: '联系我们',
      quote: '获取方案报价',
      brochure: '2026 综合画册 (PDF)',
      allEquipment: '浏览全部 189 款产品',
      flagshipBadge: '4K 棚拍旗舰装备',
    },
    hero: {
      exploreCta: '探索核心装备',
      brochureCta: '下载综合画册',
      viewModel: '查看旗舰机型',
      scrollHint: '向下探索',
    },
    home: {
      proofHeading: '深耕农牧装备二十余载，历经万头级现代牧场实产验证。',
      trustedBy: '服务中国及全球头部乳业与农牧集团',
      flagshipTitle: '核心旗舰装备展台',
      flagshipSub:
        '近距离检阅国科诚泰商业棚拍级旗舰矩阵——覆盖无人作业机器人、TMR 智能中央厨房与意大利 Storti 重载自走式装备。',
      browseAll: '全部 189 款产品',
      viewSpecs: '查看完整参数',
      requestQuote: '立即获取报价',
      workflowTitle: '智慧牧场全周期闭环架构',
      workflowSub:
        '从饲草收储、中央日粮制备、24 小时无人饲喂到智能挤奶与粪污再生，每个环节均共享统一工程标准与数字底座。',
      casesTitle: '万头牧场标杆落地案例',
      casesSub: '精选近年在山东、广西、河北及全国多省投产的大型规模化牧场真实示范工程。',
      allCases: '查看全部标杆案例',
      patentsTitle: '自主研发与已授权核心专利',
      patentsSub:
        '国家级专精特新“小巨人”企业与国家高新技术企业，在无人导航与自动化 TMR 制备领域拥有多项可验证授权专利。',
      insightsTitle: '全球展会与前沿技术洞察',
      insightsSub: '涵盖德国汉诺威 EuroTier 国际畜牧展、中国奶业重大科技创新成果及一线工程技术白皮书。',
      allInsights: '全部洞察资讯',
      faqTitle: '选型与工程交付常见问题',
      faqSub: '为牧场投资方、EPC 总包商及海内外渠道伙伴解答关键技术与交付疑问。',
      ctaTitle: '开启您的下一代智慧牧场升级计划',
      ctaSub:
        '告知您的养殖规模、牛舍格局或改造目标，国科诚泰工程团队将为您定制整套装备选型矩阵与投资回报测算。',
      ctaPrimary: '预约专属工程咨询',
      ctaSecondary: '下载官方综合画册 (PDF)',
    },
    products: {
      title: '全系装备与解决方案中心',
      subtitle: '完整收录 189 款双语产品，涵盖智能机器人、TMR 饲喂、AIoT 智慧牧场、挤奶设施、环保工程与原厂精密备件。',
      searchPlaceholder: '搜索型号或关键词，如 9ZTL、TMR、中央厨房、推料...',
      allCategories: '全部分类',
      flagshipOnly: '仅看 4K 旗舰棚拍',
      hideAccessories: '仅看整机与系统',
      showingCount: (shown, total) => `当前显示 ${shown} / 共 ${total} 款产品`,
      loadMore: '加载更多产品',
      emptyTitle: '未找到匹配的产品',
      emptyDesc: '请尝试重置筛选条件，或输入 9ZTL、TMR、Storti、污水 等关键词重新检索。',
      resetFilters: '重置全部筛选',
      studioTag: '核心旗舰',
      accessoryTag: '原厂备件',
    },
    detail: {
      backToProducts: '返回产品中心',
      studioView: '棚拍白底图',
      fieldView: '牧场实景图',
      requestQuote: '获取该机型专属报价',
      downloadBrochure: '下载官方综合画册 (PDF)',
      overviewTitle: '核心优势与技术概述',
      specsTitle: '技术规格参数',
      relatedTitle: '同系列关联装备',
      zoomHint: '点击图片可全屏高清放大检视',
    },
    contact: {
      title: '对话国科诚泰农牧工程团队',
      subtitle:
        '无论规划万头级 TMR 中央厨房、引入无人推料机器人集群，还是采购原厂核心备件，均可直连我们的技术顾问。',
      formTitle: '项目咨询与设备询价单',
      formSub: '请填写下方需求信息；如您从产品详情页点击询价进入，系统已为您自动关联意向机型。',
      name: '您的姓名',
      email: '工作邮箱',
      company: '牧场 / 企业名称',
      phone: '联系电话 / 微信',
      country: '所在地区 / 国家',
      category: '意向解决方案类别',
      productInterest: '具体关注机型 / 系统',
      herdSize: '牧场存栏规模',
      message: '项目需求与牛舍工况说明',
      consent: '本人同意国科诚泰处理本次商务咨询信息，用于提供专属技术方案与报价服务。',
      submit: '提交工程咨询单',
      copyBrief: '一键复制询盘摘要',
      copied: '已复制到剪贴板',
      openMail: '使用邮件客户端发送',
      successTitle: '专属工程咨询单已生成',
      successDesc:
        '您的结构化技术需求已整理完成（对接邮箱 info@gokeagri.com）。您可立即通过邮件客户端一键发送，或复制摘要直接发给微信 / 电话工程顾问。',
      newInquiry: '填写新的咨询单',
      directChannels: '直连服务通道',
      hqLabel: '北京总部地址',
      hotlineLabel: '全国 400 服务热线',
      intlLabel: '国际业务总机',
      wechatLabel: '官方微信公众号',
    },
  },
}
