import type { Conversation, Message } from '@/types';

export const mockConversations: Conversation[] = [
  {
    id: 'c001',
    demandId: 'd001',
    productId: 'p001',
    demandTitle: '金融行业用户画像数据需求',
    productName: '全国消费行为画像数据库',
    participants: ['张经理', '李商务'],
    lastMessage: '好的，我们可以先提供一份数据样例供贵司评估',
    lastMessageTime: '2024-01-20 14:30',
    unreadCount: 2,
    status: 'negotiating'
  },
  {
    id: 'c002',
    demandId: 'd003',
    productId: 'p003',
    demandTitle: '医疗健康数据采购需求',
    productName: '医疗健康脱敏数据集',
    participants: ['王主任', '赵研究员'],
    lastMessage: '合同已发送至您的邮箱，请查阅',
    lastMessageTime: '2024-01-19 10:15',
    unreadCount: 0,
    status: 'signing'
  },
  {
    id: 'c003',
    demandId: 'd004',
    productId: 'p004',
    demandTitle: '交通出行数据需求',
    productName: '城市公共交通出行数据',
    participants: ['陈工', '刘工程师'],
    lastMessage: '数据交付完成，感谢合作！',
    lastMessageTime: '2024-01-10 16:45',
    unreadCount: 0,
    status: 'delivered'
  },
  {
    id: 'c004',
    demandId: 'd006',
    productId: 'p006',
    demandTitle: '教育行业用户行为数据',
    productName: 'K12在线教育学习行为数据',
    participants: ['赵老师', '孙产品经理'],
    lastMessage: '请问数据样本量有多大？更新频率如何？',
    lastMessageTime: '2024-01-21 09:20',
    unreadCount: 1,
    status: 'negotiating'
  }
];

export const mockMessages: Record<string, Message[]> = {
  c001: [
    {
      id: 'm001',
      conversationId: 'c001',
      senderId: 'u001',
      senderName: '张经理',
      senderRole: 'demander',
      content: '您好，我们对贵司的消费行为画像数据库很感兴趣，想了解更多细节',
      type: 'text',
      timestamp: '2024-01-18 10:00'
    },
    {
      id: 'm002',
      conversationId: 'c001',
      senderId: 'u002',
      senderName: '李商务',
      senderRole: 'provider',
      content: '您好张经理，感谢您的关注！我们的数据库覆盖全国300+城市，包含2000+用户标签，支持多维度筛选和分析。请问您具体的使用场景是什么？',
      type: 'text',
      timestamp: '2024-01-18 10:15'
    },
    {
      id: 'm003',
      conversationId: 'c001',
      senderId: 'u001',
      senderName: '张经理',
      senderRole: 'demander',
      content: '我们是一家金融科技公司，主要用于用户分层和精准营销，重点关注消费能力、理财偏好、信贷风险等维度',
      type: 'text',
      timestamp: '2024-01-18 10:30'
    },
    {
      id: 'm004',
      conversationId: 'c001',
      senderId: 'u003',
      senderName: '平台运营-小王',
      senderRole: 'operator',
      content: '【平台撮合】双方需求初步匹配，建议安排线上会议深入沟通',
      type: 'text',
      timestamp: '2024-01-18 11:00'
    },
    {
      id: 'm005',
      conversationId: 'c001',
      senderId: 'u002',
      senderName: '李商务',
      senderRole: 'provider',
      content: '我们的金融行业标签体系很完善，完全可以满足您的需求。这是我们的产品介绍文档，请查收',
      type: 'file',
      files: [
        {
          id: 'f001',
          name: '消费画像数据库-金融行业解决方案.pdf',
          size: '2.5MB',
          type: 'pdf'
        }
      ],
      timestamp: '2024-01-18 14:20'
    },
    {
      id: 'm006',
      conversationId: 'c001',
      senderId: 'u001',
      senderName: '张经理',
      senderRole: 'demander',
      content: '文档已收到，内容很详细。我们想约个时间开个线上会，深入讨论一下数据接入方式和报价',
      type: 'text',
      timestamp: '2024-01-19 09:30'
    },
    {
      id: 'm007',
      conversationId: 'c001',
      senderId: 'u002',
      senderName: '李商务',
      senderRole: 'provider',
      content: '好的没问题！我们明天下午2点有时间，可以吗？',
      type: 'text',
      timestamp: '2024-01-19 10:00'
    },
    {
      id: 'm008',
      conversationId: 'c001',
      senderId: 'u001',
      senderName: '张经理',
      senderRole: 'demander',
      content: '可以的，会议链接麻烦发一下',
      type: 'text',
      timestamp: '2024-01-19 10:30'
    },
    {
      id: 'm009',
      conversationId: 'c001',
      senderId: 'u003',
      senderName: '平台运营-小王',
      senderRole: 'operator',
      content: '【会议纪要】2024-01-20 线上沟通会议\n\n参会方：需求方张经理团队、提供方李商务团队、平台运营小王\n\n主要议题：\n1. 数据覆盖范围和更新频率确认\n2. API接口对接方案讨论\n3. 报价方案初步沟通（年度订阅15万起）\n4. 数据安全合规要求确认\n\n下一步行动：\n- 提供方发送数据样例\n- 需求方内部评估后反馈\n- 预计下周确定合作意向',
      type: 'meeting',
      meetingMinutes: '2024-01-20 线上沟通会议纪要',
      timestamp: '2024-01-20 16:00'
    },
    {
      id: 'm010',
      conversationId: 'c001',
      senderId: 'u002',
      senderName: '李商务',
      senderRole: 'provider',
      content: '好的，我们可以先提供一份数据样例供贵司评估',
      type: 'text',
      timestamp: '2024-01-20 14:30'
    }
  ],
  c002: [
    {
      id: 'm101',
      conversationId: 'c002',
      senderId: 'u004',
      senderName: '王主任',
      senderRole: 'demander',
      content: '您好，我们医院需要采购一批医疗脱敏数据用于AI模型训练',
      type: 'text',
      timestamp: '2024-01-10 14:00'
    },
    {
      id: 'm102',
      conversationId: 'c002',
      senderId: 'u005',
      senderName: '赵研究员',
      senderRole: 'provider',
      content: '您好王主任，我们有完善的医疗脱敏数据集，请问您需要哪些科室和病种的数据？',
      type: 'text',
      timestamp: '2024-01-10 14:30'
    },
    {
      id: 'm103',
      conversationId: 'c002',
      senderId: 'u004',
      senderName: '王主任',
      senderRole: 'demander',
      content: '主要是心内科和内分泌科的数据，需要包含检验检查结果和用药信息',
      type: 'text',
      timestamp: '2024-01-11 09:00'
    },
    {
      id: 'm104',
      conversationId: 'c002',
      senderId: 'u005',
      senderName: '赵研究员',
      senderRole: 'provider',
      content: '完全可以满足。我们的数据都经过严格的脱敏处理，符合相关法规要求。报价是50万起，根据数据量和使用范围确定。',
      type: 'text',
      timestamp: '2024-01-11 10:30'
    },
    {
      id: 'm105',
      conversationId: 'c002',
      senderId: 'u004',
      senderName: '王主任',
      senderRole: 'demander',
      content: '好的，价格方面我们可以接受。麻烦走一下合作流程',
      type: 'text',
      timestamp: '2024-01-15 16:00'
    },
    {
      id: 'm106',
      conversationId: 'c002',
      senderId: 'u006',
      senderName: '平台运营-小周',
      senderRole: 'operator',
      content: '【平台通知】需求已进入待签约状态，请双方确认合同条款',
      type: 'text',
      timestamp: '2024-01-18 10:00'
    },
    {
      id: 'm107',
      conversationId: 'c002',
      senderId: 'u005',
      senderName: '赵研究员',
      senderRole: 'provider',
      content: '合同已发送至您的邮箱，请查阅',
      type: 'text',
      timestamp: '2024-01-19 10:15'
    }
  ],
  c003: [
    {
      id: 'm201',
      conversationId: 'c003',
      senderId: 'u007',
      senderName: '陈工',
      senderRole: 'demander',
      content: '您好，我们需要上海市的公共交通出行数据用于城市规划研究',
      type: 'text',
      timestamp: '2023-12-20 10:00'
    },
    {
      id: 'm202',
      conversationId: 'c003',
      senderId: 'u008',
      senderName: '刘工程师',
      senderRole: 'provider',
      content: '您好陈工，我们有上海地铁、公交、出租车的全量数据，支持API接口和离线数据包两种交付方式',
      type: 'text',
      timestamp: '2023-12-20 10:30'
    },
    {
      id: 'm203',
      conversationId: 'c003',
      senderId: 'u007',
      senderName: '陈工',
      senderRole: 'demander',
      content: '我们需要半年的历史数据做分析，用离线数据包的方式',
      type: 'text',
      timestamp: '2023-12-21 09:00'
    },
    {
      id: 'm204',
      conversationId: 'c003',
      senderId: 'u008',
      senderName: '刘工程师',
      senderRole: 'provider',
      content: '好的，半年数据包价格12万，包含地铁、公交、出租车三类数据',
      type: 'text',
      timestamp: '2023-12-21 10:00'
    },
    {
      id: 'm205',
      conversationId: 'c003',
      senderId: 'u007',
      senderName: '陈工',
      senderRole: 'demander',
      content: '可以，我们签合同吧',
      type: 'text',
      timestamp: '2023-12-25 14:00'
    },
    {
      id: 'm206',
      conversationId: 'c003',
      senderId: 'u008',
      senderName: '刘工程师',
      senderRole: 'provider',
      content: '数据交付完成，感谢合作！',
      type: 'text',
      timestamp: '2024-01-10 16:45'
    }
  ],
  c004: [
    {
      id: 'm301',
      conversationId: 'c004',
      senderId: 'u009',
      senderName: '赵老师',
      senderRole: 'demander',
      content: '您好，我们想了解一下你们的K12教育学习行为数据',
      type: 'text',
      timestamp: '2024-01-12 11:00'
    },
    {
      id: 'm302',
      conversationId: 'c004',
      senderId: 'u010',
      senderName: '孙产品经理',
      senderRole: 'provider',
      content: '您好赵老师，我们的数据覆盖K12全学段，包含学习时长、完成率、正确率等多维度指标',
      type: 'text',
      timestamp: '2024-01-12 11:30'
    },
    {
      id: 'm303',
      conversationId: 'c004',
      senderId: 'u009',
      senderName: '赵老师',
      senderRole: 'demander',
      content: '请问数据样本量有多大？更新频率如何？',
      type: 'text',
      timestamp: '2024-01-21 09:20'
    }
  ]
};
