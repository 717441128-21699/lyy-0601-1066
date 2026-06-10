import { useState, useEffect } from 'react';
import {
  Handshake,
  Search,
  TrendingUp,
  Target,
  MapPin,
  Clock,
  Building,
  FileText,
  Download,
  ChevronRight,
  Sparkles,
  BarChart3,
  CheckCircle2,
  XCircle,
  Filter,
} from 'lucide-react';
import { useDemandStore } from '@/store/demandStore';
import { useProductStore } from '@/store/productStore';
import { useMatchingStore } from '@/store/matchingStore';
import StatusBadge from '@/components/StatusBadge';
import type { Demand } from '@/types';

export default function MatchingPage() {
  const { demands } = useDemandStore();
  const { products } = useProductStore();
  const { matchedProducts, selectedDemandId, setSelectedDemand, findMatchingProducts, confirmMatching, generateReport } =
    useMatchingStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [showReport, setShowReport] = useState(false);
  const [reportContent, setReportContent] = useState('');

  const selectedDemand = demands.find((d) => d.id === selectedDemandId);

  useEffect(() => {
    if (selectedDemandId) {
      const demand = demands.find((d) => d.id === selectedDemandId);
      if (demand) {
        findMatchingProducts(demand, products);
      }
    }
  }, [selectedDemandId, demands, products, findMatchingProducts]);

  const handleSelectDemand = (demand: Demand) => {
    setSelectedDemand(demand.id);
  };

  const handleGenerateReport = () => {
    if (selectedDemandId) {
      const report = generateReport(selectedDemandId);
      setReportContent(report);
      setShowReport(true);
    }
  };

  const filteredDemands = demands.filter(
    (d) => d.status !== 'closed' && d.status !== 'delivered' && 
    (searchTerm === '' || d.title.includes(searchTerm) || d.industry.includes(searchTerm))
  );

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 60) return 'text-amber-600';
    return 'text-slate-500';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'from-emerald-500 to-teal-500';
    if (score >= 60) return 'from-amber-500 to-orange-500';
    return 'from-slate-400 to-slate-500';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">撮合工作台</h1>
          <p className="text-slate-500 mt-1">智能匹配供需，高效撮合数据交易</p>
        </div>
        <button
          onClick={handleGenerateReport}
          disabled={!selectedDemandId}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all ${
            selectedDemandId
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-600 hover:to-blue-700 shadow-lg shadow-cyan-500/25'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          <FileText className="w-5 h-5" />
          生成撮合报告
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-slate-500">待撮合需求</p>
            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-500" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800">
            {demands.filter((d) => d.status === 'pending').length}
          </p>
          <p className="text-xs text-slate-400 mt-1">等待平台撮合</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-slate-500">洽谈中项目</p>
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
              <Handshake className="w-5 h-5 text-blue-500" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800">
            {demands.filter((d) => d.status === 'negotiating').length}
          </p>
          <p className="text-xs text-slate-400 mt-1">双方沟通中</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-slate-500">匹配成功率</p>
            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800">87%</p>
          <p className="text-xs text-emerald-500 mt-1">↑ 较上月提升 12%</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-slate-500">可匹配产品</p>
            <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
              <Target className="w-5 h-5 text-purple-500" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800">{products.length}</p>
          <p className="text-xs text-slate-400 mt-1">家优质服务商</p>
        </div>
      </div>

      <div className="flex gap-6">
        <div className="w-96 flex-shrink-0">
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100">
              <h3 className="font-semibold text-slate-800 mb-3">需求列表</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="搜索需求..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
            <div className="max-h-[600px] overflow-y-auto">
              {filteredDemands.map((demand) => (
                <div
                  key={demand.id}
                  onClick={() => handleSelectDemand(demand)}
                  className={`p-4 border-b border-slate-50 cursor-pointer transition-all ${
                    selectedDemandId === demand.id
                      ? 'bg-gradient-to-r from-cyan-50 to-blue-50 border-l-4 border-l-cyan-500'
                      : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-slate-800 text-sm line-clamp-1 mb-1">
                        {demand.title}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <Building className="w-3 h-3" />
                          {demand.industry}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {demand.region}
                        </span>
                      </div>
                    </div>
                    <StatusBadge status={demand.status} size="sm" />
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm font-semibold text-amber-600">
                      ¥{(demand.budget / 10000).toFixed(0)}万
                    </span>
                    <span className="text-xs text-slate-400">{demand.frequency}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          {selectedDemand ? (
            <div className="space-y-5">
              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-xl font-bold text-slate-800">{selectedDemand.title}</h2>
                      <StatusBadge status={selectedDemand.status} />
                    </div>
                    <p className="text-slate-500 text-sm">{selectedDemand.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-500">预算金额</p>
                    <p className="text-2xl font-bold text-amber-600">
                      ¥{(selectedDemand.budget / 10000).toFixed(0)}万
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4 pt-4 border-t border-slate-100">
                  <div className="text-center p-3 bg-slate-50 rounded-lg">
                    <Building className="w-5 h-5 text-cyan-500 mx-auto mb-1" />
                    <p className="text-xs text-slate-500">行业</p>
                    <p className="text-sm font-medium text-slate-700">{selectedDemand.industry}</p>
                  </div>
                  <div className="text-center p-3 bg-slate-50 rounded-lg">
                    <MapPin className="w-5 h-5 text-cyan-500 mx-auto mb-1" />
                    <p className="text-xs text-slate-500">地域</p>
                    <p className="text-sm font-medium text-slate-700">{selectedDemand.region}</p>
                  </div>
                  <div className="text-center p-3 bg-slate-50 rounded-lg">
                    <Clock className="w-5 h-5 text-cyan-500 mx-auto mb-1" />
                    <p className="text-xs text-slate-500">频率</p>
                    <p className="text-sm font-medium text-slate-700">{selectedDemand.frequency}</p>
                  </div>
                  <div className="text-center p-3 bg-slate-50 rounded-lg">
                    <Sparkles className="w-5 h-5 text-cyan-500 mx-auto mb-1" />
                    <p className="text-xs text-slate-500">匹配产品</p>
                    <p className="text-sm font-medium text-slate-700">{matchedProducts.length} 个</p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-cyan-500" />
                    智能匹配结果
                    <span className="text-sm font-normal text-slate-500">
                      （按匹配度排序）
                    </span>
                  </h3>
                </div>

                <div className="space-y-4">
                  {matchedProducts.map((item, index) => (
                    <div
                      key={item.product.id}
                      className="bg-white rounded-xl border border-slate-200 p-5 hover:border-cyan-300 hover:shadow-lg transition-all"
                    >
                      <div className="flex items-start gap-5">
                        <div
                          className={`w-16 h-16 rounded-xl bg-gradient-to-br ${getScoreBg(
                            item.score
                          )} flex items-center justify-center flex-shrink-0 shadow-lg`}
                        >
                          <span className="text-white text-xl font-bold">{item.score}</span>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <div className="flex items-center gap-3 mb-1">
                                <h4 className="font-semibold text-slate-800">
                                  {item.product.name}
                                </h4>
                                {index < 3 && (
                                  <span className="px-2 py-0.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-medium rounded-full">
                                    Top {index + 1}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-slate-500">
                                提供商：{item.product.provider}
                              </p>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <p className="text-lg font-bold text-amber-600">
                                {item.product.price}
                              </p>
                              <p className="text-xs text-slate-400">
                                {item.product.timeliness}
                              </p>
                            </div>
                          </div>

                          <p className="text-sm text-slate-600 mt-2 line-clamp-2">
                            {item.product.description}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.reasons.map((reason, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded-md text-xs font-medium flex items-center gap-1"
                              >
                                <CheckCircle2 className="w-3 h-3" />
                                {reason}
                              </span>
                            ))}
                          </div>

                          <div className="mt-4 flex items-center justify-between pt-4 border-t border-slate-100">
                            <div className="flex items-center gap-4 text-sm text-slate-500">
                              <span className="flex items-center gap-1">
                                <Building className="w-4 h-4" />
                                {item.product.industry}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {item.product.region}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <button className="px-4 py-2 text-sm text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                                查看详情
                              </button>
                              <button
                                onClick={() =>
                                  confirmMatching(selectedDemand.id, item.product.id)
                                }
                                className="px-4 py-2 text-sm text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all font-medium flex items-center gap-1"
                              >
                                <Handshake className="w-4 h-4" />
                                确认撮合
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-200 h-[600px] flex items-center justify-center">
              <div className="text-center text-slate-400">
                <Filter className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">请选择一个需求</p>
                <p className="text-sm mt-1">从左侧列表选择需求，查看智能匹配结果</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {showReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <FileText className="w-6 h-6 text-cyan-500" />
                撮合报告
              </h2>
              <button
                onClick={() => setShowReport(false)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
              <pre className="whitespace-pre-wrap text-sm text-slate-600 font-mono bg-slate-50 p-4 rounded-xl">
                {reportContent}
              </pre>
              <div className="mt-6 flex justify-end gap-3">
                <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 text-slate-700 rounded-lg font-medium hover:bg-slate-200 transition-colors">
                  <Download className="w-5 h-5" />
                  下载报告
                </button>
                <button
                  onClick={() => setShowReport(false)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-medium hover:from-cyan-600 hover:to-blue-700 transition-all"
                >
                  关闭
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
