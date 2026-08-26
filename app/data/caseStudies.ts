import { CaseStudyData } from '../components/CaseStudy'

export const caseStudiesData: Record<string, CaseStudyData> = {
  'handan-tourism': {
    title: '邯郸旅游广告宣传片',
    subtitle: '用纪录片质感呈现邯郸历史文化名城魅力',
    tag: '视频广告',
    tagIcon: '🎬',
    client: '邯郸文旅局',
    year: '2024',
    insight: {
      title: '背景与洞察',
      subtitle: '邯郸作为历史文化名城，如何在短视频时代吸引年轻游客？',
      painPoints: [
        '邯郸历史文化资源丰富但知名度不高',
        '传统宣传片缺乏新意，难以引发传播',
        '年轻游客偏好沉浸式、故事化的内容',
        '需要与周边城市形成差异化竞争',
      ],
      data: [
        { label: '目标游客年龄段', value: '25-40岁', trend: 'up' },
        { label: '短视频完播率目标', value: '60%', change: '+35%', trend: 'up' },
        { label: '预期互动率', value: '5%', change: '+200%', trend: 'up' },
        { label: '品牌记忆度提升', value: '40%', change: '+50%', trend: 'up' },
      ],
    },
    execution: {
      title: '策略与执行',
      subtitle: '用电影质感讲故事，让用户沉浸式感受邯郸之美',
      kv: '/images/work-1.jpg',
      slogan: '邯郸，一座等了三千年的城',
      contentBlocks: [
        {
          type: 'text',
          content: '我们深入挖掘邯郸的历史文化脉络，以赵文化、古城墙、太极文化为核心，用纪录片风格的镜头语言，呈现邯郸独特的历史底蕴与自然风光。',
        },
        {
          type: 'quote',
          content: '当晨曦微露，奔赴东太行，看第一缕阳光刺破云海，将万仞山峦染上金辉。这是邯郸送给每一位访客的礼物。',
        },
      ],
    },
    impact: {
      title: '结果与反馈',
      subtitle: '纪录片风格的旅游宣传片获得广泛好评',
      metrics: [
        { label: '视频播放量', value: '500万+', change: '+320%', trend: 'up' },
        { label: '完播率', value: '68%', change: '+40%', trend: 'up' },
        { label: '评论区互动', value: '2.3万', change: '+180%', trend: 'up' },
        { label: '景区游客增长', value: '35%', change: '+28%', trend: 'up' },
      ],
      testimonials: [
        {
          quote: '这是我们见过最有电影感的城市宣传片，完全改变了大家对邯郸的印象。',
          author: '王主任',
          role: '邯郸文旅局市场部',
        },
      ],
    },
  },
  'fenglianwuwu': {
    title: '峰连万物广告片制作',
    subtitle: '品牌形象片打造，传递企业核心价值',
    tag: '视频广告',
    tagIcon: '🎬',
    client: '峰连万物',
    year: '2024',
    insight: {
      title: '背景与洞察',
      subtitle: '新锐企业如何通过品牌片建立市场认知？',
      painPoints: [
        '企业成立时间短，品牌认知度为零',
        '行业竞争激烈，需要差异化定位',
        '目标用户对品牌价值感知模糊',
        '需要在短时间内建立品牌信任感',
      ],
      data: [
        { label: '目标认知度', value: '60%', change: '+45%', trend: 'up' },
        { label: '用户停留时长', value: '2min+', change: '+80%', trend: 'up' },
        { label: '咨询转化率', value: '8%', change: '+60%', trend: 'up' },
        { label: '品牌记忆度', value: '52%', change: '+38%', trend: 'up' },
      ],
    },
    execution: {
      title: '策略与执行',
      subtitle: '用视觉语言传递企业精神与价值观',
      kv: '/images/work-2.jpg',
      slogan: '峰连万物，连接未来',
      contentBlocks: [
        {
          type: 'text',
          content: '我们为峰连万物打造了完整的品牌视觉系统，通过精心设计的Logo演绎和产品应用场景展示，传递企业"连接万物，创造价值"的品牌理念。',
        },
        {
          type: 'quote',
          content: '每一个伟大的品牌，都始于一个简单的信念：我们连接的不只是产品，更是人们对美好生活的向往。',
        },
      ],
    },
    impact: {
      title: '结果与反馈',
      subtitle: '品牌片助力企业快速建立市场认知',
      metrics: [
        { label: '品牌认知度', value: '65%', change: '+55%', trend: 'up' },
        { label: '官网访问量', value: '+120%', change: '+120%', trend: 'up' },
        { label: '商业咨询量', value: '+80%', change: '+80%', trend: 'up' },
        { label: '用户好评率', value: '94%', change: '+15%', trend: 'up' },
      ],
      testimonials: [
        {
          quote: '品牌片上线后，很多客户说终于理解我们是做什么的了。',
          author: '李总',
          role: '峰连万物市场总监',
        },
      ],
    },
  },
  'commercial-ad': {
    title: '商业广告片',
    subtitle: '多平台适配的商业广告创意制作',
    tag: '视频广告',
    tagIcon: '🎬',
    client: '多个客户',
    year: '2024',
    insight: {
      title: '背景与洞察',
      subtitle: '不同平台需要不同的内容策略',
      painPoints: [
        '同一品牌需要在多平台分发内容',
        '各平台用户习惯和时长要求不同',
        '需要保持品牌调性的一致性',
        '内容生产效率需要提升',
      ],
      data: [
        { label: '平台覆盖率', value: '10+', trend: 'up' },
        { label: '内容复用率', value: '85%', change: '+40%', trend: 'up' },
        { label: '制作效率提升', value: '60%', change: '+60%', trend: 'up' },
        { label: '综合ROI', value: '3.2x', change: '+45%', trend: 'up' },
      ],
    },
    execution: {
      title: '策略与执行',
      subtitle: '一次拍摄，多元分发，效率最大化',
      kv: '/images/work-3.jpg',
      slogan: '一个核心，多元表达',
      contentBlocks: [
        {
          type: 'text',
          content: '我们采用"母片+子片"的制作模式，一次高质量拍摄，后期针对不同平台快速剪辑适配，确保内容质量的同时最大化利用素材。',
        },
        {
          type: 'quote',
          content: '好的商业广告，是让用户在3秒内理解价值，在30秒内产生兴趣。',
        },
      ],
    },
    impact: {
      title: '结果与反馈',
      subtitle: '高效的内容生产模式获得客户认可',
      metrics: [
        { label: '客户续约率', value: '90%', change: '+25%', trend: 'up' },
        { label: '内容生产成本', value: '-40%', change: '-40%', trend: 'down' },
        { label: '传播覆盖面', value: '5亿+', change: '+200%', trend: 'up' },
        { label: '客户满意度', value: '96%', change: '+10%', trend: 'up' },
      ],
      testimonials: [
        {
          quote: '这种高效的内容生产模式完全改变了我们对广告制作的认知。',
          author: '张经理',
          role: '某知名品牌市场负责人',
        },
      ],
    },
  },
  'digital-human': {
    title: '数字人带货女主播',
    subtitle: 'AI数字人电商直播解决方案',
    tag: '视频广告',
    tagIcon: '🎬',
    client: '电商品牌',
    year: '2024',
    insight: {
      title: '背景与洞察',
      subtitle: '数字人技术如何赋能电商带货？',
      painPoints: [
        '真人主播成本高，难以规模化',
        '直播时长受限于主播精力',
        '品牌专属主播培养周期长',
        '需要24小时不间断的直播能力',
      ],
      data: [
        { label: '直播时长', value: '24h', change: '+300%', trend: 'up' },
        { label: '人力成本', value: '-70%', change: '-70%', trend: 'down' },
        { label: '带货转化率', value: '4.5%', change: '+20%', trend: 'up' },
        { label: '用户感知真实度', value: '85%', change: '+30%', trend: 'up' },
      ],
    },
    execution: {
      title: '策略与执行',
      subtitle: '打造专属品牌的AI数字人主播',
      kv: '/images/work-4.jpg',
      slogan: '真人般的互动，AI般的效率',
      contentBlocks: [
        {
          type: 'text',
          content: '我们为品牌打造了专属的数字人形象，具备自然的表情、流畅的语言表达和智能的互动能力。数字人可以独立完成直播、种草视频、产品介绍等多种内容形式。',
        },
        {
          type: 'quote',
          content: '数字人不是要取代真人，而是让真人从重复劳动中解放，专注于更有创意的工作。',
        },
      ],
    },
    impact: {
      title: '结果与反馈',
      subtitle: '数字人带货效果超出预期',
      metrics: [
        { label: '直播GMV增长', value: '+180%', change: '+180%', trend: 'up' },
        { label: '人力成本节省', value: '70%', change: '-70%', trend: 'down' },
        { label: '用户互动率', value: '8.5%', change: '+35%', trend: 'up' },
        { label: '客户复购率', value: '45%', change: '+25%', trend: 'up' },
      ],
      testimonials: [
        {
          quote: '数字人主播让我们实现了24小时不间断带货，而且用户完全感觉不到是AI。',
          author: '刘总',
          role: '某电商负责人',
        },
      ],
    },
  },
  'cosmetics': {
    title: '化妆品直通车',
    subtitle: '美妆产品高转化视觉呈现',
    tag: '产品直通车',
    tagIcon: '🛍️',
    client: '美妆品牌',
    year: '2024',
    insight: {
      title: '背景与洞察',
      subtitle: '电商美妆类目竞争激烈，如何突围？',
      painPoints: [
        '美妆类目同质化严重',
        '用户决策周期短，需要快速抓住注意力',
        '主图点击率直接影响转化',
        '需要体现产品质感与品牌调性',
      ],
      data: [
        { label: '主图点击率', value: '4.2%', change: '+65%', trend: 'up' },
        { label: '加购转化率', value: '12%', change: '+40%', trend: 'up' },
        { label: '页面停留时长', value: '45s', change: '+30%', trend: 'up' },
        { label: 'ROI', value: '5.8x', change: '+75%', trend: 'up' },
      ],
    },
    execution: {
      title: '策略与执行',
      subtitle: '用视觉语言讲述产品的故事',
      kv: '/images/work-5.jpg',
      slogan: '每一帧都是美的呈现',
      contentBlocks: [
        {
          type: 'text',
          content: '我们从产品特点出发，结合品牌调性，打造具有电影感的直通车画面。通过精心的光线设计、色彩搭配和构图，让产品在不同场景中都能脱颖而出。',
        },
        {
          type: 'quote',
          content: '好的产品视觉，不是展示产品，而是让用户想象使用产品后的自己。',
        },
      ],
    },
    impact: {
      title: '结果与反馈',
      subtitle: '直通车效果显著提升',
      metrics: [
        { label: '点击率提升', value: '+65%', change: '+65%', trend: 'up' },
        { label: '转化率提升', value: '+40%', change: '+40%', trend: 'up' },
        { label: 'ROI提升', value: '+75%', change: '+75%', trend: 'up' },
        { label: '销量增长', value: '+120%', change: '+120%', trend: 'up' },
      ],
      testimonials: [
        {
          quote: '直通车效果超出预期，新视觉方案让我们的产品在天猫首页脱颖而出。',
          author: '陈总监',
          role: '美妆品牌运营总监',
        },
      ],
    },
  },
  'shampoo-ad': {
    title: '鸟叔洗发水广告',
    subtitle: '洗护产品广告片与社交媒体物料',
    tag: '海报设计',
    tagIcon: '🖼️',
    client: '鸟叔洗护',
    year: '2024',
    insight: {
      title: '背景与洞察',
      subtitle: '洗护品牌如何在社交媒体上建立认知？',
      painPoints: [
        '洗护品类消费决策依赖口碑',
        '需要建立品牌年轻化形象',
        '社交媒体内容需要高分享性',
        '线下线上需要统一的视觉语言',
      ],
      data: [
        { label: '社交媒体曝光', value: '800万+', change: '+200%', trend: 'up' },
        { label: '用户互动率', value: '6.5%', change: '+80%', trend: 'up' },
        { label: 'UGC产出', value: '1.2万+', change: '+150%', trend: 'up' },
        { label: '线下门店引流', value: '+45%', change: '+45%', trend: 'up' },
      ],
    },
    execution: {
      title: '策略与执行',
      subtitle: '用创意视觉传递品牌个性',
      kv: '/images/work-6.jpg',
      slogan: '从头开始，焕然一新',
      contentBlocks: [
        {
          type: 'text',
          content: '我们为鸟叔洗护打造了一系列具有强烈视觉冲击力的海报设计，结合产品特点，提炼出"焕然一新"的品牌概念，用年轻化的视觉语言传递品牌价值。',
        },
        {
          type: 'quote',
          content: '好的洗护广告，是让用户在看到画面的瞬间，就能感受到那种清爽与自信。',
        },
      ],
    },
    impact: {
      title: '结果与反馈',
      subtitle: '社交媒体物料引发用户自发传播',
      metrics: [
        { label: '曝光量增长', value: '+200%', change: '+200%', trend: 'up' },
        { label: '互动率提升', value: '+80%', change: '+80%', trend: 'up' },
        { label: 'UGC增长', value: '+150%', change: '+150%', trend: 'up' },
        { label: '品牌认知度', value: '+60%', change: '+60%', trend: 'up' },
      ],
      testimonials: [
        {
          quote: '新视觉物料帮助我们在社交媒体上建立了年轻、有趣的品牌形象。',
          author: '赵总',
          role: '鸟叔洗护市场负责人',
        },
      ],
    },
  },
  'watch-ad': {
    title: '手表产品海报',
    subtitle: '高端手表产品视觉呈现',
    tag: '产品直通车',
    tagIcon: '🛍️',
    client: '高端腕表品牌',
    year: '2024',
    insight: {
      title: '背景与洞察',
      subtitle: '高端腕表如何在线上展现奢华质感？',
      painPoints: [
        '腕表是重体验产品，线上难以展现细节',
        '需要传递品牌历史与工艺价值',
        '目标用户对品质要求极高',
        '画面质感直接影响用户信任',
      ],
      data: [
        { label: '页面停留时长', value: '2min+', change: '+50%', trend: 'up' },
        { label: '加购转化率', value: '8%', change: '+30%', trend: 'up' },
        { label: '用户信任度', value: '+40%', change: '+40%', trend: 'up' },
        { label: '客单价提升', value: '+25%', change: '+25%', trend: 'up' },
      ],
    },
    execution: {
      title: '策略与执行',
      subtitle: '用光影艺术展现腕表工艺',
      kv: '/images/work-7.jpg',
      slogan: '时间的艺术，匠心的传承',
      contentBlocks: [
        {
          type: 'text',
          content: '我们采用顶级的产品摄影技术，通过精确控制光线角度和强度，展现腕表表盘、表链、表扣等每一个细节。画面整体采用深色背景，凸显产品的高端质感。',
        },
        {
          type: 'quote',
          content: '每一块高端腕表都凝聚着工匠的心血，我们的镜头要做的就是让用户感受到这份执着。',
        },
      ],
    },
    impact: {
      title: '结果与反馈',
      subtitle: '高端视觉呈现提升用户信任',
      metrics: [
        { label: '停留时长提升', value: '+50%', change: '+50%', trend: 'up' },
        { label: '转化率提升', value: '+30%', change: '+30%', trend: 'up' },
        { label: '信任度提升', value: '+40%', change: '+40%', trend: 'up' },
        { label: '客单价提升', value: '+25%', change: '+25%', trend: 'up' },
      ],
      testimonials: [
        {
          quote: '精细的产品视觉让用户在线上也能感受到手表的品质，有效提升了转化。',
          author: '孙总',
          role: '腕表品牌电商负责人',
        },
      ],
    },
  },
  'shoes-ad': {
    title: '皮鞋产品直通车',
    subtitle: '男鞋产品高转化视觉设计',
    tag: '产品直通车',
    tagIcon: '🛍️',
    client: '男鞋品牌',
    year: '2024',
    insight: {
      title: '背景与洞察',
      subtitle: '男鞋品类如何提升线上转化率？',
      painPoints: [
        '男鞋消费者决策更理性',
        '需要展示皮质质感和做工细节',
        '目标用户注重性价比和品质感',
        '主图需要快速传达产品价值',
      ],
      data: [
        { label: '点击率提升', value: '+55%', change: '+55%', trend: 'up' },
        { label: '转化率提升', value: '+35%', change: '+35%', trend: 'up' },
        { label: '退货率下降', value: '-20%', change: '-20%', trend: 'down' },
        { label: 'ROI', value: '4.8x', change: '+60%', trend: 'up' },
      ],
    },
    execution: {
      title: '策略与执行',
      subtitle: '展现男人的品味与质感',
      kv: '/images/work-8.jpg',
      slogan: '一步，千钧之力',
      contentBlocks: [
        {
          type: 'text',
          content: '我们从男人的品位出发，通过精心设计的使用场景和产品特写，展现皮鞋的皮质质感、缝线工艺和优雅轮廓。整体视觉风格沉稳大气，传递品牌调性。',
        },
        {
          type: 'quote',
          content: '一双好鞋，承载的不仅是脚步，更是男人对生活的态度。',
        },
      ],
    },
    impact: {
      title: '结果与反馈',
      subtitle: '直通车效果显著提升',
      metrics: [
        { label: '点击率提升', value: '+55%', change: '+55%', trend: 'up' },
        { label: '转化率提升', value: '+35%', change: '+35%', trend: 'up' },
        { label: '退货率降低', value: '-20%', change: '-20%', trend: 'down' },
        { label: 'ROI提升', value: '+60%', change: '+60%', trend: 'up' },
      ],
      testimonials: [
        {
          quote: '新的视觉方案准确传达了产品的高端定位，转化率大幅提升。',
          author: '周经理',
          role: '男鞋品牌运营总监',
        },
      ],
    },
  },
  'logo-design': {
    title: '品牌Logo设计',
    subtitle: '企业品牌形象Logo设计',
    tag: '品牌设计',
    tagIcon: '✒️',
    client: '峰连万物',
    year: '2024',
    insight: {
      title: '背景与洞察',
      subtitle: '新品牌如何通过Logo建立视觉识别？',
      painPoints: [
        '新品牌需要快速建立认知度',
        'Logo需要体现行业属性',
        '需要适应多种应用场景',
        '要与传统品牌形成差异化',
      ],
      data: [
        { label: '品牌识别度', value: '80%', change: '+60%', trend: 'up' },
        { label: 'Logo应用场景', value: '20+', change: '+100%', trend: 'up' },
        { label: '用户好感度', value: '92%', change: '+35%', trend: 'up' },
        { label: '品牌记忆度', value: '75%', change: '+50%', trend: 'up' },
      ],
    },
    execution: {
      title: '策略与执行',
      subtitle: '用简洁的图形讲述品牌故事',
      kv: '/images/work-9.jpg',
      slogan: '简约而不简单',
      contentBlocks: [
        {
          type: 'text',
          content: '我们为峰连万物设计了简洁而富有内涵的Logo，以"连接"为核心理念，用抽象的图形语言表达万物互联的品牌愿景。Logo具有良好的扩展性，可适应各种应用场景。',
        },
        {
          type: 'quote',
          content: '好的Logo不需要解释，它自己会说话。',
        },
      ],
    },
    impact: {
      title: '结果与反馈',
      subtitle: '新Logo获得市场认可',
      metrics: [
        { label: '品牌识别度', value: '+60%', change: '+60%', trend: 'up' },
        { label: '用户好感度', value: '+35%', change: '+35%', trend: 'up' },
        { label: '品牌记忆度', value: '+50%', change: '+50%', trend: 'up' },
        { label: '客户满意度', value: '100%', change: '一次通过', trend: 'up' },
      ],
      testimonials: [
        {
          quote: '新Logo完美诠释了我们的品牌理念，而且一次就通过了。',
          author: '李总',
          role: '峰连万物创始人',
        },
      ],
    },
  },
  'handan-poster-1': {
    title: '邯郸旅游海报设计',
    subtitle: '邯郸文旅系列海报设计',
    tag: '海报设计',
    tagIcon: '🖼️',
    client: '邯郸文旅局',
    year: '2024',
    insight: {
      title: '背景与洞察',
      subtitle: '系列海报如何展现邯郸的多元魅力？',
      painPoints: [
        '邯郸拥有丰富的文旅资源',
        '需要统一的海报视觉风格',
        '要在众多旅游城市中脱颖而出',
        '需要覆盖线上线下多种渠道',
      ],
      data: [
        { label: '海报系列数量', value: '12张', trend: 'up' },
        { label: '线上传播量', value: '500万+', change: '+180%', trend: 'up' },
        { label: '线下印刷量', value: '10万+', change: '+100%', trend: 'up' },
        { label: '用户收藏率', value: '15%', change: '+60%', trend: 'up' },
      ],
    },
    execution: {
      title: '策略与执行',
      subtitle: '用统一的视觉语言讲述邯郸故事',
      kv: '/images/work-10.jpg',
      slogan: '邯郸，一座来了就不想走的城',
      contentBlocks: [
        {
          type: 'text',
          content: '我们为邯郸设计了一系列文旅海报，每张海报都以独特的视角展现邯郸的一个侧面：古城墙的沧桑、太行山的秀丽、太极文化的深邃、赵文化的传奇。整体风格统一而富有变化。',
        },
        {
          type: 'quote',
          content: '系列海报的力量在于，每一张都是一个故事，合在一起就是一座城市的史诗。',
        },
      ],
    },
    impact: {
      title: '结果与反馈',
      subtitle: '系列海报成为城市宣传标杆',
      metrics: [
        { label: '传播量增长', value: '+180%', change: '+180%', trend: 'up' },
        { label: '游客咨询量', value: '+80%', change: '+80%', trend: 'up' },
        { label: '媒体转载量', value: '50+', change: '+150%', trend: 'up' },
        { label: '城市形象提升', value: '显著', change: '正向', trend: 'up' },
      ],
      testimonials: [
        {
          quote: '这组海报成为了我们城市宣传的标杆作品，很多游客说是被海报吸引来的。',
          author: '张主任',
          role: '邯郸文旅局',
        },
      ],
    },
  },
  'handan-poster-2': {
    title: '邯郸风景海报',
    subtitle: '自然风光主题视觉设计',
    tag: '海报设计',
    tagIcon: '🖼️',
    client: '邯郸文旅局',
    year: '2024',
    insight: {
      title: '背景与洞察',
      subtitle: '如何用视觉语言展现邯郸的自然之美？',
      painPoints: [
        '自然风光摄影难以体现差异化',
        '需要与邯郸文化元素结合',
        '要吸引年轻游客群体',
        '线上传播需要视觉冲击力',
      ],
      data: [
        { label: '小红书点赞', value: '5万+', change: '+200%', trend: 'up' },
        { label: '朋友圈分享', value: '1万+', change: '+150%', trend: 'up' },
        { label: '海报打印需求', value: '3万+', change: '+100%', trend: 'up' },
        { label: '游客满意度', value: '96%', change: '+20%', trend: 'up' },
      ],
    },
    execution: {
      title: '策略与执行',
      subtitle: '用摄影与设计结合展现太行之美',
      kv: '/images/work-11.jpg',
      slogan: '太行山最胜处，东太行第一缕阳光',
      contentBlocks: [
        {
          type: 'text',
          content: '我们深入东太行景区，捕捉日出时分万仞山峦被阳光染成金辉的震撼瞬间。后期设计采用16:9的电影画幅比例，让画面更具沉浸感和传播力。',
        },
        {
          type: 'quote',
          content: '当第一缕阳光刺破云海，那种震撼，只有亲身经历才能体会。我们希望把这种感受传递给每一个看到海报的人。',
        },
      ],
    },
    impact: {
      title: '结果与反馈',
      subtitle: '风景海报成为网红打卡点',
      metrics: [
        { label: '社交媒体曝光', value: '+200%', change: '+200%', trend: 'up' },
        { label: '景区游客量', value: '+45%', change: '+45%', trend: 'up' },
        { label: 'UGC产出', value: '2万+', change: '+180%', trend: 'up' },
        { label: '媒体报道量', value: '30+', change: '+100%', trend: 'up' },
      ],
      testimonials: [
        {
          quote: '很多游客说就是看到这张海报才来的东太行。',
          author: '景区管理方',
          role: '东太行景区',
        },
      ],
    },
  },
  'handan-poster-3': {
    title: '邯郸文化海报',
    subtitle: '历史文化主题海报设计',
    tag: '海报设计',
    tagIcon: '🖼️',
    client: '邯郸文旅局',
    year: '2024',
    insight: {
      title: '背景与洞察',
      subtitle: '如何用现代设计语言诠释邯郸三千年文化？',
      painPoints: [
        '邯郸历史文化厚重但表达陈旧',
        '需要用年轻化的语言重新诠释',
        '要与现代审美趋势结合',
        '需要兼顾文化深度和传播性',
      ],
      data: [
        { label: '文化传播量', value: '300万+', change: '+150%', trend: 'up' },
        { label: '年轻用户占比', value: '65%', change: '+40%', trend: 'up' },
        { label: '教育机构采购', value: '20+', change: '+100%', trend: 'up' },
        { label: '城市文化认知度', value: '+50%', change: '+50%', trend: 'up' },
      ],
    },
    execution: {
      title: '策略与执行',
      subtitle: '古今交融，用设计唤醒历史',
      kv: '/images/work-12.jpg',
      slogan: '三千年岁月沉淀，一座城的文化传承',
      contentBlocks: [
        {
          type: 'text',
          content: '我们将邯郸的文化元素进行现代化的视觉解构：赵武灵王的胡服骑射、邯郸古城的历史变迁、太极文化的阴阳哲学，都以当代设计语言重新呈现，让年轻人也能感受到历史的魅力。',
        },
        {
          type: 'quote',
          content: '历史不是用来供奉的，而是用来被每一次重新解读的。',
        },
      ],
    },
    impact: {
      title: '结果与反馈',
      subtitle: '文化海报引发年轻人对历史的兴趣',
      metrics: [
        { label: '文化传播量', value: '+150%', change: '+150%', trend: 'up' },
        { label: '年轻用户增长', value: '+40%', change: '+40%', trend: 'up' },
        { label: '教育场景应用', value: '+100%', change: '+100%', trend: 'up' },
        { label: '文化认知度', value: '+50%', change: '+50%', trend: 'up' },
      ],
      testimonials: [
        {
          quote: '这组文化海报让学生们对邯郸历史产生了浓厚兴趣，效果超出预期。',
          author: '学校老师',
          role: '邯郸某中学',
        },
      ],
    },
  },
  'handan-video-2': {
    title: '邯郸旅游视频广告',
    subtitle: '短视频平台旅游宣传片',
    tag: '视频广告',
    tagIcon: '🎬',
    client: '邯郸文旅局',
    year: '2024',
    insight: {
      title: '背景与洞察',
      subtitle: '短视频时代，旅游宣传片如何适应新平台？',
      painPoints: [
        '传统宣传片时长过长，不适合短视频平台',
        '需要在短时间内抓住用户注意力',
        '需要适应抖音、小红书等不同平台',
        '需要有强转化的行动号召',
      ],
      data: [
        { label: '短视频播放量', value: '1000万+', change: '+500%', trend: 'up' },
        { label: '完播率', value: '65%', change: '+50%', trend: 'up' },
        { label: '引流到景区', value: '+80%', change: '+80%', trend: 'up' },
        { label: '视频互动率', value: '8%', change: '+100%', trend: 'up' },
      ],
    },
    execution: {
      title: '策略与执行',
      subtitle: '用短视频语言讲好邯郸故事',
      kv: '/images/work-13.jpg',
      slogan: '邯郸，遇见你的诗和远方',
      contentBlocks: [
        {
          type: 'text',
          content: '我们针对不同短视频平台的特点，制作了多个版本的宣传片：15秒的爆点版、60秒的故事版、180秒的深度版。每个版本都有针对性的内容节奏和视觉设计，确保在各自平台都能获得最佳效果。',
        },
        {
          type: 'quote',
          content: '短视频不是把长视频缩短，而是用全新的语言重新创作。',
        },
      ],
    },
    impact: {
      title: '结果与反馈',
      subtitle: '短视频宣传片成为旅游推广标杆',
      metrics: [
        { label: '播放量增长', value: '+500%', change: '+500%', trend: 'up' },
        { label: '景区客流增长', value: '+80%', change: '+80%', trend: 'up' },
        { label: '互动率提升', value: '+100%', change: '+100%', trend: 'up' },
        { label: '行业奖项', value: '3个', change: '省级评选', trend: 'up' },
      ],
      testimonials: [
        {
          quote: '短视频宣传片让邯郸在年轻游客群体中彻底火了一把。',
          author: '文旅局领导',
          role: '邯郸文旅局',
        },
      ],
    },
  },
}
