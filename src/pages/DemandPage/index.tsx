import { useState } from 'react';
import { Plus, Search, Filter, Star, Clock, MapPin, Building, X, ChevronDown, Edit, Trash2, Eye } from 'lucide-react';
import { useDemandStore } from '@/store/demandStore';
import StatusBadge from '@/components/StatusBadge';
import type { DemandStatus } from '@/types';

const industries = ['全部', '金融', '电商', '医疗', '交通', '房地产', '教育'];
const statuses: { value: DemandStatus | 'all'; label: string }[] = [
  { value: 'all', label: '全部状态' },
  { value: 'pending', label: '待确认' },
  { value: 'negotiating', label: '洽谈中' },
  { value: 'signing', label: '待签约' },
  { value: 'delivered', label: '已交付' },
  { value: 'closed', label: '已关闭' },
];
const frequencies = ['实时更新', '每日更新', '周度更新', '月度更新', '季度更新', '年度更新'];
const regions = ['全国', '北京', '上海', '广东', '华东', '华南', '华北', '西南'];

export default function DemandPage() {
  const { demands, addDemand, toggleFavorite, closeDemand } = useDemandStore();
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterIndustry, setFilterIndustry] = useState('全部');
  const [filterStatus, setFilterStatus] = useState<DemandStatus | 'all'>('all');
  const [showFilters, setShowFilters] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    dataScope: '',
    purpose: '',
    frequency: '月度更新',
    budget: 100000,
    industry: '金融',
    region: '全国',
    contactName: '',
    contactPhone: '',
    description: '',
  });

  const filteredDemands = demands.filter((d) => {
    if (searchTerm && !d.title.includes(searchTerm) && !d.dataScope.includes(searchTerm)) return false;
    if (filterIndustry !== '全部' && d.industry !== filterIndustry) return false;
    if (filterStatus !== 'all' && d.status !== filterStatus) return false;
    return true;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addDemand({
      ...formData,
      status: 'pending',
    });
    setShowForm(false);
    setFormData({
      title: '',
      dataScope: '',
      purpose: '',
      frequency: '月度更新',
      budget: 100000,
      industry: '金融',
      region: '全国',
      contactName: '',
      contactPhone: '',
      description: '',
    });
  };

  const formatBudget = (budget: number) => {
    if (budget >= 10000) {
      return `¥${(budget / 10000).toFixed(0)}万`;
    }
    return `¥${budget.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">需求发布</h1>
          <p className="text-slate-500 mt-1">管理和发布数据需求，寻找合适的数据供应商</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-medium hover:from-cyan-600 hover:to-blue-700 transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40"
        >
          <Plus className="w-5 h-5" />
          发布需求
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="搜索需求标题、数据范围..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-all ${
              showFilters
                ? 'border-cyan-500 bg-cyan-50 text-cyan-700'
                : 'border-slate-200 hover:border-slate-300 text-slate-600'
            }`}
          >
            <Filter className="w-5 h-5" />
            筛选
            <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-4 gap-4">
            <div>
              <label className="text-sm text-slate-500 mb-1.5 block">行业领域</label>
              <select
                value={filterIndustry}
                onChange={(e) => setFilterIndustry(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-cyan-500"
              >
                {industries.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm text-slate-500 mb-1.5 block">需求状态</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as DemandStatus | 'all')}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-cyan-500"
              >
                {statuses.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="text-sm text-slate-500">
          共 <span className="font-semibold text-slate-700">{filteredDemands.length}</span> 条需求
        </div>

        {filteredDemands.map((demand) => (
          <div
            key={demand.id}
            className="bg-white rounded-xl border border-slate-200 p-5 hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-500/5 transition-all duration-300 group"
          >
            <div className="flex items-start justify-between gap-6">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-slate-800 group-hover:text-cyan-600 transition-colors truncate">
                    {demand.title}
                  </h3>
                  <StatusBadge status={demand.status} size="sm" />
                </div>
                <p className="text-slate-500 text-sm mb-3 line-clamp-2">{demand.description || demand.dataScope}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-slate-400" />
                    {demand.industry}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    {demand.region}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-slate-400" />
                    {demand.frequency}
                  </span>
                  <span className="font-semibold text-amber-600">{formatBudget(demand.budget)}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleFavorite(demand.id)}
                  className={`p-2 rounded-lg transition-all ${
                    demand.isFavorite
                      ? 'text-amber-500 bg-amber-50'
                      : 'text-slate-400 hover:text-amber-500 hover:bg-amber-50'
                  }`}
                >
                  <Star className={`w-5 h-5 ${demand.isFavorite ? 'fill-current' : ''}`} />
                </button>
                <button className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all">
                  <Eye className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
                  <Edit className="w-5 h-5" />
                </button>
                {demand.status !== 'closed' && (
                  <button
                    onClick={() => closeDemand(demand.id)}
                    className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
              <span className="text-slate-400">发布于 {demand.createdAt}</span>
              <span className="text-slate-400">联系人：{demand.contactName}</span>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-800">发布数据需求</h2>
              <button
                onClick={() => setShowForm(false)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-80px)] space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">需求标题 *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="请输入需求标题，例如：金融行业用户画像数据采购"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">行业领域 *</label>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    {industries.slice(1).map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">地域范围 *</label>
                  <select
                    value={formData.region}
                    onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    {regions.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">数据范围 *</label>
                <textarea
                  required
                  rows={3}
                  value={formData.dataScope}
                  onChange={(e) => setFormData({ ...formData, dataScope: e.target.value })}
                  placeholder="请详细描述所需数据的范围、字段、维度等"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">使用目的 *</label>
                <textarea
                  required
                  rows={2}
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                  placeholder="请描述数据的使用场景和目的"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">更新频率 *</label>
                  <select
                    value={formData.frequency}
                    onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-cyan-500"
                  >
                    {frequencies.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    预算金额：<span className="text-cyan-600 font-semibold">{formatBudget(formData.budget)}</span>
                  </label>
                  <input
                    type="range"
                    min="10000"
                    max="1000000"
                    step="10000"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: Number(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-cyan-500 mt-2"
                  />
                  <div className="flex justify-between text-xs text-slate-400 mt-1">
                    <span>¥1万</span>
                    <span>¥100万</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">联系人 *</label>
                  <input
                    type="text"
                    required
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    placeholder="请输入联系人姓名"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-medium text-slate-700 mb-1.5">联系电话 *</label>
                  <input
                    type="tel"
                    required
                    value={formData.contactPhone}
                    onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                    placeholder="请输入联系电话"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-5 py-2.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-medium hover:from-cyan-600 hover:to-blue-700 transition-all shadow-lg shadow-cyan-500/25"
                >
                  发布需求
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
