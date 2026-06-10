## 1. 架构设计

```mermaid
graph TD
    A["前端层 (React + Vite)"] --> B["状态管理层 (Zustand)"]
    A --> C["路由层 (React Router)"]
    A --> D["组件层 (UI Components)"]
    B --> E["数据层 (Mock Data)"]
    D --> E
    F["样式层 (Tailwind CSS)"] --> D
    G["图标库 (Lucide React)"] --> D
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript@5 + Vite@5
- **初始化工具**：vite-init
- **样式方案**：Tailwind CSS@3 + CSS Variables
- **状态管理**：Zustand@4
- **路由管理**：react-router-dom@6
- **图标库**：lucide-react
- **后端**：无（纯前端 Mock 数据）
- **数据存储**：LocalStorage + 内存 Mock 数据

## 3. 路由定义

| 路由 | 页面 | 说明 |
|------|------|------|
| / | 需求发布 | 首页，需求发布与需求列表 |
| /products | 产品橱窗 | 数据产品展示与筛选 |
| /matching | 撮合工作台 | 智能匹配与撮合操作 |
| /messages | 沟通记录 | 消息列表与会话详情 |
| /kanban | 进展看板 | 状态流转看板 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    DEMAND ||--o{ MESSAGE : has
    PRODUCT ||--o{ MESSAGE : has
    DEMAND ||--o{ MATCHING : matched
    PRODUCT ||--o{ MATCHING : matched
    DEMAND {
        string id
        string title
        string dataScope
        string purpose
        string frequency
        number budget
        string industry
        string region
        string status
        date createdAt
    }
    PRODUCT {
        string id
        string name
        string provider
        string description
        array sampleFields
        array deliveryForms
        string restrictions
        string price
        string industry
        string region
    }
    MESSAGE {
        string id
        string conversationId
        string sender
        string content
        string type
        array files
        date timestamp
    }
    MATCHING {
        string id
        string demandId
        string productId
        number matchScore
        string status
    }
```

### 4.2 TypeScript 类型定义

```typescript
// 需求状态
type DemandStatus = 'pending' | 'negotiating' | 'signing' | 'delivered' | 'closed';

// 需求
interface Demand {
  id: string;
  title: string;
  dataScope: string;
  purpose: string;
  frequency: string;
  budget: number;
  industry: string;
  region: string;
  status: DemandStatus;
  contactName: string;
  contactPhone: string;
  createdAt: string;
  isFavorite: boolean;
}

// 数据产品
interface Product {
  id: string;
  name: string;
  provider: string;
  description: string;
  sampleFields: Field[];
  deliveryForms: string[];
  restrictions: string;
  price: string;
  priceType: 'once' | 'subscription' | 'usage';
  industry: string;
  region: string;
  timeliness: string;
  isFavorite: boolean;
  createdAt: string;
}

// 字段
interface Field {
  name: string;
  type: string;
  description: string;
}

// 撮合记录
interface Matching {
  id: string;
  demandId: string;
  productId: string;
  matchScore: number;
  status: 'pending' | 'matched' | 'rejected';
  matchedAt: string;
}

// 消息
interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: 'demander' | 'provider' | 'operator';
  content: string;
  type: 'text' | 'file' | 'meeting';
  files?: FileItem[];
  meetingMinutes?: string;
  timestamp: string;
}

// 会话
interface Conversation {
  id: string;
  demandId: string;
  productId: string;
  demandTitle: string;
  productName: string;
  participants: string[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}
```

## 5. 项目结构

```
src/
├── components/          # 通用组件
│   ├── Layout/         # 布局组件
│   ├── Card/           # 卡片组件
│   ├── Filter/         # 筛选组件
│   ├── Modal/          # 弹窗组件
│   └── StatusBadge/    # 状态标签组件
├── pages/              # 页面组件
│   ├── DemandPage/     # 需求发布页
│   ├── ProductsPage/   # 产品橱窗页
│   ├── MatchingPage/   # 撮合工作台页
│   ├── MessagesPage/   # 沟通记录页
│   └── KanbanPage/     # 进展看板页
├── store/              # 状态管理
│   ├── demandStore.ts
│   ├── productStore.ts
│   ├── messageStore.ts
│   └── matchingStore.ts
├── data/               # Mock 数据
│   ├── demands.ts
│   ├── products.ts
│   └── messages.ts
├── types/              # 类型定义
│   └── index.ts
├── utils/              # 工具函数
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 6. 核心功能实现方案

### 6.1 撮合匹配算法

基于多维度加权评分计算匹配度：
- 行业匹配：权重 30%
- 地域匹配：权重 20%
- 价格区间匹配：权重 25%
- 时效匹配：权重 15%
- 数据类型匹配：权重 10%

### 6.2 看板状态流转

支持拖拽操作实现状态流转：
- 待确认 → 洽谈中：确认撮合
- 洽谈中 → 待签约：达成意向
- 待签约 → 已交付：完成交付
- 任意状态 → 已关闭：关闭需求

### 6.3 收藏与比较

- 支持需求/产品收藏，收藏数据持久化到 LocalStorage
- 支持最多 3 个产品同时比较，对比维度展示
