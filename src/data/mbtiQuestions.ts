export interface MBTIQuestion {
  id: number;
  question: string;
  options: {
    text: string;
    value: number;
    dimension: 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
  }[];
}

export const mbtiQuestions: MBTIQuestion[] = [
  {
    id: 1,
    question: "在聚会中，我更愿意：",
    options: [
      { text: "主动与很多人交谈", value: 2, dimension: 'E' },
      { text: "与少数几个熟悉的人深入交流", value: 2, dimension: 'I' },
      { text: "偶尔参与讨论", value: 1, dimension: 'E' },
      { text: "安静地观察他人", value: 1, dimension: 'I' }
    ]
  },
  {
    id: 2,
    question: "我更喜欢通过以下方式获取信息：",
    options: [
      { text: "关注具体的细节和事实", value: 2, dimension: 'S' },
      { text: "思考事物的可能性和意义", value: 2, dimension: 'N' },
      { text: "结合具体和抽象", value: 1, dimension: 'S' },
      { text: "关注整体概念", value: 1, dimension: 'N' }
    ]
  },
  {
    id: 3,
    question: "做决定时，我更倾向于：",
    options: [
      { text: "客观分析利弊", value: 2, dimension: 'T' },
      { text: "考虑对人的影响", value: 2, dimension: 'F' },
      { text: "平衡逻辑和情感", value: 1, dimension: 'T' },
      { text: "重视和谐关系", value: 1, dimension: 'F' }
    ]
  },
  {
    id: 4,
    question: "我的生活方式更倾向于：",
    options: [
      { text: "有计划、有条理", value: 2, dimension: 'J' },
      { text: "灵活、自发", value: 2, dimension: 'P' },
      { text: "有时计划，有时随性", value: 1, dimension: 'J' },
      { text: "保持选择的开放性", value: 1, dimension: 'P' }
    ]
  },
  {
    id: 5,
    question: "在工作中，我更喜欢：",
    options: [
      { text: "与团队成员密切合作", value: 2, dimension: 'E' },
      { text: "独立完成任务", value: 2, dimension: 'I' },
      { text: "平衡团队合作和独立工作", value: 1, dimension: 'E' },
      { text: "在安静环境中思考", value: 1, dimension: 'I' }
    ]
  },
  {
    id: 6,
    question: "学习新事物时，我更关注：",
    options: [
      { text: "具体的步骤和操作", value: 2, dimension: 'S' },
      { text: "理论概念和可能性", value: 2, dimension: 'N' },
      { text: "实践应用", value: 1, dimension: 'S' },
      { text: "创新想法", value: 1, dimension: 'N' }
    ]
  },
  {
    id: 7,
    question: "处理冲突时，我更倾向于：",
    options: [
      { text: "直接讨论问题", value: 2, dimension: 'T' },
      { text: "寻求和谐解决方案", value: 2, dimension: 'F' },
      { text: "客观分析情况", value: 1, dimension: 'T' },
      { text: "考虑他人感受", value: 1, dimension: 'F' }
    ]
  },
  {
    id: 8,
    question: "我更喜欢：",
    options: [
      { text: "提前安排好时间", value: 2, dimension: 'J' },
      { text: "根据情况灵活安排", value: 2, dimension: 'P' },
      { text: "有大致计划", value: 1, dimension: 'J' },
      { text: "保持选择的自由", value: 1, dimension: 'P' }
    ]
  },
  {
    id: 9,
    question: "在社交场合中，我通常：",
    options: [
      { text: "主动发起对话", value: 2, dimension: 'E' },
      { text: "等待他人来交流", value: 2, dimension: 'I' },
      { text: "适度参与", value: 1, dimension: 'E' },
      { text: "观察周围环境", value: 1, dimension: 'I' }
    ]
  },
  {
    id: 10,
    question: "我更容易注意到：",
    options: [
      { text: "具体的事实和数据", value: 2, dimension: 'S' },
      { text: "模式和可能性", value: 2, dimension: 'N' },
      { text: "当前的实际情况", value: 1, dimension: 'S' },
      { text: "未来的发展潜力", value: 1, dimension: 'N' }
    ]
  },
  {
    id: 11,
    question: "做重要决定时，我主要考虑：",
    options: [
      { text: "逻辑分析", value: 2, dimension: 'T' },
      { text: "价值观和感受", value: 2, dimension: 'F' },
      { text: "客观因素", value: 1, dimension: 'T' },
      { text: "对相关人员的影响", value: 1, dimension: 'F' }
    ]
  },
  {
    id: 12,
    question: "我更喜欢的生活节奏是：",
    options: [
      { text: "稳定可预测", value: 2, dimension: 'J' },
      { text: "灵活多变", value: 2, dimension: 'P' },
      { text: "有规律但允许变化", value: 1, dimension: 'J' },
      { text: "保持选择开放", value: 1, dimension: 'P' }
    ]
  },
  {
    id: 13,
    question: "我更愿意在以下环境中工作：",
    options: [
      { text: "开放协作的空间", value: 2, dimension: 'E' },
      { text: "安静独立的空间", value: 2, dimension: 'I' },
      { text: "可以自由选择", value: 1, dimension: 'E' },
      { text: "相对私密的环境", value: 1, dimension: 'I' }
    ]
  },
  {
    id: 14,
    question: "我更容易被以下内容吸引：",
    options: [
      { text: "实用的技能和方法", value: 2, dimension: 'S' },
      { text: "创新的理论和概念", value: 2, dimension: 'N' },
      { text: "具体的应用案例", value: 1, dimension: 'S' },
      { text: "抽象的思维模式", value: 1, dimension: 'N' }
    ]
  },
  {
    id: 15,
    question: "我更重视：",
    options: [
      { text: "公平和一致性", value: 2, dimension: 'T' },
      { text: "和谐与理解", value: 2, dimension: 'F' },
      { text: "客观标准", value: 1, dimension: 'T' },
      { text: "人际关系的质量", value: 1, dimension: 'F' }
    ]
  },
  {
    id: 16,
    question: "我的工作风格更倾向于：",
    options: [
      { text: "制定计划并执行", value: 2, dimension: 'J' },
      { text: "适应变化和机会", value: 2, dimension: 'P' },
      { text: "有明确目标", value: 1, dimension: 'J' },
      { text: "保持灵活性", value: 1, dimension: 'P' }
    ]
  },
  {
    id: 17,
    question: "我更喜欢：",
    options: [
      { text: "参加各种社交活动", value: 2, dimension: 'E' },
      { text: "享受独处时光", value: 2, dimension: 'I' },
      { text: "偶尔的社交互动", value: 1, dimension: 'E' },
      { text: "与亲密朋友深度交流", value: 1, dimension: 'I' }
    ]
  },
  {
    id: 18,
    question: "我更容易记住：",
    options: [
      { text: "具体的事实细节", value: 2, dimension: 'S' },
      { text: "整体的印象和联想", value: 2, dimension: 'N' },
      { text: "亲身经历的具体内容", value: 1, dimension: 'S' },
      { text: "概念间的联系", value: 1, dimension: 'N' }
    ]
  },
  {
    id: 19,
    question: "在团队中，我更倾向于：",
    options: [
      { text: "分析问题和提出解决方案", value: 2, dimension: 'T' },
      { text: "关注团队氛围和成员感受", value: 2, dimension: 'F' },
      { text: "客观评估情况", value: 1, dimension: 'T' },
      { text: "促进团队和谐", value: 1, dimension: 'F' }
    ]
  },
  {
    id: 20,
    question: "我更喜欢：",
    options: [
      { text: "按部就班完成任务", value: 2, dimension: 'J' },
      { text: "根据兴趣灵活调整", value: 2, dimension: 'P' },
      { text: "有明确的时间框架", value: 1, dimension: 'J' },
      { text: "保持选择的开放性", value: 1, dimension: 'P' }
    ]
  },
  {
    id: 21,
    question: "我在压力下会：",
    options: [
      { text: "寻求他人的支持和建议", value: 2, dimension: 'E' },
      { text: "独自处理和反思", value: 2, dimension: 'I' },
      { text: "与信任的人分享", value: 1, dimension: 'E' },
      { text: "需要独处时间", value: 1, dimension: 'I' }
    ]
  },
  {
    id: 22,
    question: "我更关注：",
    options: [
      { text: "当前的实际需要", value: 2, dimension: 'S' },
      { text: "未来的可能性", value: 2, dimension: 'N' },
      { text: "具体可操作的事项", value: 1, dimension: 'S' },
      { text: "创新的解决方案", value: 1, dimension: 'N' }
    ]
  },
  {
    id: 23,
    question: "我更容易被以下说服：",
    options: [
      { text: "逻辑论证和事实", value: 2, dimension: 'T' },
      { text: "情感共鸣和价值观", value: 2, dimension: 'F' },
      { text: "客观的分析", value: 1, dimension: 'T' },
      { text: "对人际关系的考虑", value: 1, dimension: 'F' }
    ]
  },
  {
    id: 24,
    question: "我的决策风格是：",
    options: [
      { text: "快速决定并执行", value: 2, dimension: 'J' },
      { text: "保持选择直到最后", value: 2, dimension: 'P' },
      { text: "在截止时间前决定", value: 1, dimension: 'J' },
      { text: "根据新信息调整", value: 1, dimension: 'P' }
    ]
  },
  {
    id: 25,
    question: "我更愿意通过以下方式表达自己：",
    options: [
      { text: "与他人面对面交流", value: 2, dimension: 'E' },
      { text: "写作或艺术创作", value: 2, dimension: 'I' },
      { text: "小组讨论", value: 1, dimension: 'E' },
      { text: "个人反思", value: 1, dimension: 'I' }
    ]
  },
  {
    id: 26,
    question: "我更容易学习：",
    options: [
      { text: "通过实际操作和练习", value: 2, dimension: 'S' },
      { text: "通过理论思考和讨论", value: 2, dimension: 'N' },
      { text: "通过具体案例", value: 1, dimension: 'S' },
      { text: "通过概念联系", value: 1, dimension: 'N' }
    ]
  },
  {
    id: 27,
    question: "在评价他人时，我更看重：",
    options: [
      { text: "能力和成就", value: 2, dimension: 'T' },
      { text: "品格和动机", value: 2, dimension: 'F' },
      { text: "客观的表现", value: 1, dimension: 'T' },
      { text: "善良和真诚", value: 1, dimension: 'F' }
    ]
  },
  {
    id: 28,
    question: "我更喜欢：",
    options: [
      { text: "确定的项目和目标", value: 2, dimension: 'J' },
      { text: "开放性的探索", value: 2, dimension: 'P' },
      { text: "有明确方向但允许调整", value: 1, dimension: 'J' },
      { text: "保持多种可能性", value: 1, dimension: 'P' }
    ]
  },
  {
    id: 29,
    question: "我更容易在以下环境中充电：",
    options: [
      { text: "与朋友聚会或活动", value: 2, dimension: 'E' },
      { text: "独自阅读或思考", value: 2, dimension: 'I' },
      { text: "小规模的社交", value: 1, dimension: 'E' },
      { text: "安静的个人空间", value: 1, dimension: 'I' }
    ]
  },
  {
    id: 30,
    question: "我更容易注意到：",
    options: [
      { text: "环境中的具体变化", value: 2, dimension: 'S' },
      { text: "事物之间的内在联系", value: 2, dimension: 'N' },
      { text: "当前的实际情况", value: 1, dimension: 'S' },
      { text: "潜在的发展趋势", value: 1, dimension: 'N' }
    ]
  },
  {
    id: 31,
    question: "我更倾向于：",
    options: [
      { text: "直接表达意见", value: 2, dimension: 'T' },
      { text: "考虑他人的感受", value: 2, dimension: 'F' },
      { text: "客观陈述事实", value: 1, dimension: 'T' },
      { text: "维护和谐氛围", value: 1, dimension: 'F' }
    ]
  },
  {
    id: 32,
    question: "我的时间管理风格是：",
    options: [
      { text: "提前规划并严格执行", value: 2, dimension: 'J' },
      { text: "根据情况灵活调整", value: 2, dimension: 'P' },
      { text: "制定详细时间表", value: 1, dimension: 'J' },
      { text: "保持选择的自由", value: 1, dimension: 'P' }
    ]
  },
  {
    id: 33,
    question: "在讨论中，我更愿意：",
    options: [
      { text: "主动参与并分享想法", value: 2, dimension: 'E' },
      { text: "仔细倾听并深思熟虑", value: 2, dimension: 'I' },
      { text: "适度参与讨论", value: 1, dimension: 'E' },
      { text: "在有见解时发言", value: 1, dimension: 'I' }
    ]
  },
  {
    id: 34,
    question: "我更容易被以下内容激发兴趣：",
    options: [
      { text: "实用的技能和工具", value: 2, dimension: 'S' },
      { text: "创新的理念和可能性", value: 2, dimension: 'N' },
      { text: "具体可操作的方法", value: 1, dimension: 'S' },
      { text: "抽象的概念和理论", value: 1, dimension: 'N' }
    ]
  },
  {
    id: 35,
    question: "在处理问题时，我更倾向于：",
    options: [
      { text: "分析原因并制定计划", value: 2, dimension: 'T' },
      { text: "考虑对人的影响", value: 2, dimension: 'F' },
      { text: "客观评估情况", value: 1, dimension: 'T' },
      { text: "寻求共识和理解", value: 1, dimension: 'F' }
    ]
  },
  {
    id: 36,
    question: "我更喜欢：",
    options: [
      { text: "明确的期望和规则", value: 2, dimension: 'J' },
      { text: "灵活的环境和选择", value: 2, dimension: 'P' },
      { text: "有结构但允许创新", value: 1, dimension: 'J' },
      { text: "保持开放的选择", value: 1, dimension: 'P' }
    ]
  },
  {
    id: 37,
    question: "我更愿意在以下时间学习：",
    options: [
      { text: "与他人一起讨论", value: 2, dimension: 'E' },
      { text: "独自深入思考", value: 2, dimension: 'I' },
      { text: "小组学习", value: 1, dimension: 'E' },
      { text: "个人研究", value: 1, dimension: 'I' }
    ]
  },
  {
    id: 38,
    question: "我更容易记住：",
    options: [
      { text: "亲身经历的具体细节", value: 2, dimension: 'S' },
      { text: "概念间的关联和模式", value: 2, dimension: 'N' },
      { text: "实际应用的方法", value: 1, dimension: 'S' },
      { text: "抽象的理论框架", value: 1, dimension: 'N' }
    ]
  },
  {
    id: 39,
    question: "我更重视：",
    options: [
      { text: "效率和逻辑", value: 2, dimension: 'T' },
      { text: "和谐与理解", value: 2, dimension: 'F' },
      { text: "客观的公正", value: 1, dimension: 'T' },
      { text: "人际关系的质量", value: 1, dimension: 'F' }
    ]
  },
  {
    id: 40,
    question: "我的工作方式更倾向于：",
    options: [
      { text: "按计划逐步推进", value: 2, dimension: 'J' },
      { text: "根据灵感灵活调整", value: 2, dimension: 'P' },
      { text: "有明确目标但允许变化", value: 1, dimension: 'J' },
      { text: "保持选择的开放性", value: 1, dimension: 'P' }
    ]
  },
  {
    id: 41,
    question: "我更容易在以下情况中感到舒适：",
    options: [
      { text: "热闹的社交环境", value: 2, dimension: 'E' },
      { text: "安静的私人空间", value: 2, dimension: 'I' },
      { text: "适度的社交互动", value: 1, dimension: 'E' },
      { text: "深度的一对一交流", value: 1, dimension: 'I' }
    ]
  },
  {
    id: 42,
    question: "我更容易被以下内容吸引：",
    options: [
      { text: "具体的事实和数据", value: 2, dimension: 'S' },
      { text: "创新的理念和可能性", value: 2, dimension: 'N' },
      { text: "实际可用的信息", value: 1, dimension: 'S' },
      { text: "抽象的概念和理论", value: 1, dimension: 'N' }
    ]
  },
  {
    id: 43,
    question: "在评价想法时，我更倾向于：",
    options: [
      { text: "分析逻辑和可行性", value: 2, dimension: 'T' },
      { text: "考虑对人的积极影响", value: 2, dimension: 'F' },
      { text: "客观评估优缺点", value: 1, dimension: 'T' },
      { text: "关注价值观和意义", value: 1, dimension: 'F' }
    ]
  },
  {
    id: 44,
    question: "我更喜欢：",
    options: [
      { text: "确定的时间安排", value: 2, dimension: 'J' },
      { text: "灵活的时间安排", value: 2, dimension: 'P' },
      { text: "有大致框架", value: 1, dimension: 'J' },
      { text: "保持选择的自由", value: 1, dimension: 'P' }
    ]
  },
  {
    id: 45,
    question: "我更愿意通过以下方式获取能量：",
    options: [
      { text: "与他人交流互动", value: 2, dimension: 'E' },
      { text: "独处反思充电", value: 2, dimension: 'I' },
      { text: "与志同道合的人交流", value: 1, dimension: 'E' },
      { text: "安静的思考时间", value: 1, dimension: 'I' }
    ]
  },
  {
    id: 46,
    question: "我更容易关注：",
    options: [
      { text: "当前的实际需要", value: 2, dimension: 'S' },
      { text: "未来的发展潜力", value: 2, dimension: 'N' },
      { text: "具体可操作的事项", value: 1, dimension: 'S' },
      { text: "创新的可能性", value: 1, dimension: 'N' }
    ]
  },
  {
    id: 47,
    question: "我更倾向于：",
    options: [
      { text: "客观分析问题", value: 2, dimension: 'T' },
      { text: "考虑情感因素", value: 2, dimension: 'F' },
      { text: "基于事实做决定", value: 1, dimension: 'T' },
      { text: "考虑他人的感受", value: 1, dimension: 'F' }
    ]
  },
  {
    id: 48,
    question: "我的生活节奏更倾向于：",
    options: [
      { text: "稳定有序", value: 2, dimension: 'J' },
      { text: "灵活多变", value: 2, dimension: 'P' },
      { text: "有规律但允许变化", value: 1, dimension: 'J' },
      { text: "保持选择的开放性", value: 1, dimension: 'P' }
    ]
  },
  {
    id: 49,
    question: "在团队合作中，我更愿意：",
    options: [
      { text: "主动分享想法和建议", value: 2, dimension: 'E' },
      { text: "提供深思熟虑的意见", value: 2, dimension: 'I' },
      { text: "适度参与讨论", value: 1, dimension: 'E' },
      { text: "在关键时刻发声", value: 1, dimension: 'I' }
    ]
  },
  {
    id: 50,
    question: "我更容易学习通过：",
    options: [
      { text: "实践操作和体验", value: 2, dimension: 'S' },
      { text: "理论思考和想象", value: 2, dimension: 'N' },
      { text: "具体的案例分析", value: 1, dimension: 'S' },
      { text: "概念间的联想", value: 1, dimension: 'N' }
    ]
  },
  {
    id: 51,
    question: "在冲突中，我更倾向于：",
    options: [
      { text: "理性分析并寻求解决方案", value: 2, dimension: 'T' },
      { text: "理解各方感受并寻求和解", value: 2, dimension: 'F' },
      { text: "客观评估情况", value: 1, dimension: 'T' },
      { text: "维护和谐关系", value: 1, dimension: 'F' }
    ]
  },
  {
    id: 52,
    question: "我更喜欢：",
    options: [
      { text: "明确的计划和目标", value: 2, dimension: 'J' },
      { text: "灵活的机会和选择", value: 2, dimension: 'P' },
      { text: "有方向但允许调整", value: 1, dimension: 'J' },
      { text: "保持选择的开放性", value: 1, dimension: 'P' }
    ]
  },
  {
    id: 53,
    question: "我更容易在以下环境中感到舒适：",
    options: [
      { text: "多人参与的讨论", value: 2, dimension: 'E' },
      { text: "安静的个人空间", value: 2, dimension: 'I' },
      { text: "小规模的小组", value: 1, dimension: 'E' },
      { text: "一对一的深度交流", value: 1, dimension: 'I' }
    ]
  },
  {
    id: 54,
    question: "我更容易注意到：",
    options: [
      { text: "环境中的具体细节", value: 2, dimension: 'S' },
      { text: "事物之间的模式和联系", value: 2, dimension: 'N' },
      { text: "当前的实际情况", value: 1, dimension: 'S' },
      { text: "潜在的可能性", value: 1, dimension: 'N' }
    ]
  },
  {
    id: 55,
    question: "我更重视：",
    options: [
      { text: "准确性和一致性", value: 2, dimension: 'T' },
      { text: "理解和同情", value: 2, dimension: 'F' },
      { text: "客观的标准", value: 1, dimension: 'T' },
      { text: "人际关系的和谐", value: 1, dimension: 'F' }
    ]
  },
  {
    id: 56,
    question: "我的决策过程更倾向于：",
    options: [
      { text: "快速决定并行动", value: 2, dimension: 'J' },
      { text: "保持选择直到最后", value: 2, dimension: 'P' },
      { text: "在截止时间前决定", value: 1, dimension: 'J' },
      { text: "根据新信息灵活调整", value: 1, dimension: 'P' }
    ]
  },
  {
    id: 57,
    question: "我更愿意通过以下方式表达自己：",
    options: [
      { text: "口头交流和讨论", value: 2, dimension: 'E' },
      { text: "书面表达和创作", value: 2, dimension: 'I' },
      { text: "小组分享", value: 1, dimension: 'E' },
      { text: "个人反思和记录", value: 1, dimension: 'I' }
    ]
  },
  {
    id: 58,
    question: "我更容易被以下内容激发兴趣：",
    options: [
      { text: "实用的技能和方法", value: 2, dimension: 'S' },
      { text: "创新的理论和概念", value: 2, dimension: 'N' },
      { text: "具体的应用案例", value: 1, dimension: 'S' },
      { text: "抽象的思维模式", value: 1, dimension: 'N' }
    ]
  },
  {
    id: 59,
    question: "在评价他人时，我更看重：",
    options: [
      { text: "能力和成就", value: 2, dimension: 'T' },
      { text: "品格和动机", value: 2, dimension: 'F' },
      { text: "客观的表现", value: 1, dimension: 'T' },
      { text: "善良和真诚", value: 1, dimension: 'F' }
    ]
  },
  {
    id: 60,
    question: "我更喜欢：",
    options: [
      { text: "确定的项目和目标", value: 2, dimension: 'J' },
      { text: "开放性的探索", value: 2, dimension: 'P' },
      { text: "有明确方向但允许调整", value: 1, dimension: 'J' },
      { text: "保持多种可能性", value: 1, dimension: 'P' }
    ]
  }
];