import { create } from 'zustand';
import type { Matching, Demand, Product } from '@/types';

interface MatchingState {
  matchings: Matching[];
  selectedDemandId: string | null;
  matchedProducts: Array<{ product: Product; score: number; reasons: string[] }>;
  setSelectedDemand: (id: string | null) => void;
  calculateMatchScore: (demand: Demand, product: Product) => { score: number; reasons: string[] };
  findMatchingProducts: (demand: Demand, products: Product[]) => void;
  confirmMatching: (demandId: string, productId: string) => void;
  generateReport: (demandId: string) => string;
}

export const useMatchingStore = create<MatchingState>((set, get) => ({
  matchings: [],
  selectedDemandId: null,
  matchedProducts: [],

  setSelectedDemand: (id) => set({ selectedDemandId: id }),

  calculateMatchScore: (demand, product) => {
    let score = 0;
    const reasons: string[] = [];

    if (demand.industry === product.industry) {
      score += 30;
      reasons.push('行业匹配度高');
    } else {
      score += 10;
    }

    if (demand.region === product.region || product.region === '全国') {
      score += 20;
      reasons.push('地域范围匹配');
    } else {
      score += 5;
    }

    const budgetNum = demand.budget;
    const priceMatch = product.price.includes('万') ? parseInt(product.price) * 10000 : 0;
    if (priceMatch > 0 && budgetNum >= priceMatch * 0.8 && budgetNum <= priceMatch * 1.5) {
      score += 25;
      reasons.push('预算范围匹配');
    } else if (priceMatch > 0 && budgetNum >= priceMatch) {
      score += 15;
    } else {
      score += 5;
    }

    const timelinessKeywords = ['实时', 'T+1', '日度', '周度', '月度', '季度'];
    const demandIdx = timelinessKeywords.findIndex((k) => demand.frequency.includes(k));
    const productIdx = timelinessKeywords.findIndex((k) => product.timeliness.includes(k));
    if (demandIdx !== -1 && productIdx !== -1 && Math.abs(demandIdx - productIdx) <= 1) {
      score += 15;
      reasons.push('时效要求匹配');
    } else {
      score += 5;
    }

    if (product.tags.some((tag) => demand.purpose.includes(tag) || demand.dataScope.includes(tag))) {
      score += 10;
      reasons.push('数据类型相关');
    } else {
      score += 3;
    }

    return { score: Math.min(score, 100), reasons };
  },

  findMatchingProducts: (demand, products) => {
    const results = products
      .map((product) => {
        const { score, reasons } = get().calculateMatchScore(demand, product);
        return { product, score, reasons };
      })
      .sort((a, b) => b.score - a.score);

    set({ matchedProducts: results });
  },

  confirmMatching: (demandId, productId) => {
    const newMatching: Matching = {
      id: `match_${Date.now()}`,
      demandId,
      productId,
      matchScore: 85,
      status: 'matched',
      matchedAt: new Date().toISOString().split('T')[0],
      matchReasons: ['行业匹配', '地域匹配', '价格匹配'],
    };

    set((state) => ({
      matchings: [...state.matchings, newMatching],
    }));
  },

  generateReport: (demandId) => {
    return `撮合报告
需求ID: ${demandId}
生成时间: ${new Date().toLocaleString('zh-CN')}

一、需求概览
（此处展示需求基本信息）

二、匹配结果
共匹配到 X 个数据产品

三、推荐方案
按匹配度排序推荐

四、建议与说明
...`;
  },
}));
