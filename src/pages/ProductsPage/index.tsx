import { useState } from 'react';
import {
  Search,
  Star,
  Building,
  MapPin,
  Clock,
  Tag,
  X,
  Heart,
  GitCompare,
  FileText,
  Download,
  ShieldAlert,
  Zap,
  ChevronRight,
  Filter,
  ChevronDown,
} from 'lucide-react';
import { useProductStore } from '@/store/productStore';
import type { Product } from '@/types';

const industries = ['全部', '金融', '电商', '医疗', '交通', '房地产', '教育'];
const regions = ['全部', '全国', '北京', '上海', '广东', '华东', '华南'];
const timelinessOptions = ['全部', '实时更新', 'T+1更新', '日度更新', '周度更新', '月度更新', '季度更新'];

export default function ProductsPage() {
  const { filteredProducts, toggleFavorite, toggleCompare, compareList, clearCompare, setFilters, filters, setCurrentProduct, currentProduct } =
    useProductStore();
  const [showCompare, setShowCompare] = useState(false);
  const [showDetail, setShowDetail] = useState(false);
  const [showFilters, setShowFilters] = useState(true);

  const handleViewDetail = (product: Product) => {
    setCurrentProduct(product);
    setShowDetail(true);
  };

  const handleIndustryChange = (value: string) => {
    setFilters({ ...filters, industry: value });
  };

  const handleRegionChange = (value: string) => {
    setFilters({ ...filters, region: value });
  };

  const handleTimelinessChange = (value: string) => {
    setFilters({ ...filters, timeliness: value });
  };

  const handleSearchChange = (value: string) => {
    setFilters({ ...filters, search: value });
  };

  const isInCompare = (productId: string) => {
    return compareList.some((p) => p.id === productId);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">产品橱窗</h1>
          <p className="text-slate-500 mt-1">浏览优质数据产品，找到最适合您的数据服务</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowCompare(true)}
            disabled={compareList.length === 0}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border font-medium transition-all ${
              compareList.length > 0
                ? 'border-cyan-500 bg-cyan-50 text-cyan-700 hover:bg-cyan-100'
                : 'border-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <GitCompare className="w-5 h-5" />
            比较 ({compareList.length}/3)
          </button>
        </div>
      </div>

      <div className="flex gap-6">
        {showFilters && (
          <aside className="w-60 flex-shrink-0">
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm sticky top-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                  <Filter className="w-5 h-5 text-cyan-500" />
                  筛选条件
                </h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">行业领域</label>
                  <div className="space-y-1">
                    {industries.map((ind) => (
                      <button
                        key={ind}
                        onClick={() => handleIndustryChange(ind)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          (filters.industry || '全部') === ind
                            ? 'bg-cyan-50 text-cyan-700 font-medium'
                            : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {ind}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <label className="text-sm font-medium text-slate-700 mb-2 block">地域范围</label>
                  <div className="space-y-1">
                    {regions.map((r) => (
                      <button
                        key={r}
                        onClick={() => handleRegionChange(r)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          (filters.region || '全部') === r
                            ? 'bg-cyan-50 text-cyan-700 font-medium'
                            : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <label className="text-sm font-medium text-slate-700 mb-2 block">时效要求</label>
                  <div className="space-y-1">
                    {timelinessOptions.map((t) => (
                      <button
                        key={t}
                        onClick={() => handleTimelinessChange(t)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          (filters.timeliness || '全部') === t
                            ? 'bg-cyan-50 text-cyan-700 font-medium'
                            : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>
        )}

        <div className="flex-1 min-w-0">
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm mb-6">
            <div className="flex items-center gap-4">
              {!showFilters && (
                <button
                  onClick={() => setShowFilters(true)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-slate-600 hover:border-slate-300 transition-colors"
                >
                  <Filter className="w-5 h-5" />
                  筛选
                </button>
              )}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="搜索产品名称、服务商、关键词..."
                  value={filters.search || ''}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                />
              </div>
            </div>
          </div>

          <div className="text-sm text-slate-500 mb-4">
            共 <span className="font-semibold text-slate-700">{filteredProducts.length}</span> 个产品
          </div>

          <div className="grid grid-cols-2 gap-5">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-500/5 transition-all duration-300 group cursor-pointer"
                onClick={() => handleViewDetail(product)}
              >
                <div className="h-32 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 p-5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/20 via-transparent to-transparent"></div>
                  <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-cyan-500/10 blur-2xl"></div>
                  <div className="relative">
                    <div className="flex items-center gap-2 mb-2">
                      {product.tags.slice(0, 2).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 bg-white/10 backdrop-blur-sm rounded-md text-xs text-cyan-200 border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-200 transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">{product.provider}</p>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-sm text-slate-500 line-clamp-2 mb-4 h-10">
                    {product.description}
                  </p>

                  <div className="flex flex-wrap gap-3 text-sm text-slate-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Building className="w-4 h-4 text-slate-400" />
                      {product.industry}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      {product.region}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-slate-400" />
                      {product.timeliness}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="text-lg font-bold text-amber-600">
                      {product.price}
                      <span className="text-xs font-normal text-slate-400 ml-1">
                        {product.priceType === 'subscription' && '/年'}
                        {product.priceType === 'usage' && '/次'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(product.id);
                        }}
                        className={`p-2 rounded-lg transition-all ${
                          product.isFavorite
                            ? 'text-amber-500 bg-amber-50'
                            : 'text-slate-400 hover:text-amber-500 hover:bg-amber-50'
                        }`}
                      >
                        <Heart className={`w-5 h-5 ${product.isFavorite ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCompare(product);
                        }}
                        className={`p-2 rounded-lg transition-all ${
                          isInCompare(product.id)
                            ? 'text-cyan-600 bg-cyan-50'
                            : 'text-slate-400 hover:text-cyan-600 hover:bg-cyan-50'
                        }`}
                      >
                        <GitCompare className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showDetail && currentProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden shadow-2xl">
            <div className="h-40 bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 p-6 relative">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/30 via-transparent to-transparent"></div>
              <button
                onClick={() => setShowDetail(false)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="relative">
                <div className="flex gap-2 mb-3">
                  {currentProduct.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs text-cyan-200 border border-white/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-2xl font-bold text-white">{currentProduct.name}</h2>
                <p className="text-slate-300 mt-1">提供商：{currentProduct.provider}</p>
              </div>
            </div>

            <div className="p-6 overflow-y-auto max-h-[calc(90vh-160px)] space-y-6">
              <div>
                <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-cyan-500" />
                  产品说明
                </h3>
                <p className="text-slate-600 leading-relaxed">{currentProduct.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                    <Tag className="w-5 h-5 text-cyan-500" />
                    基本信息
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">行业领域</span>
                      <span className="text-slate-700 font-medium">{currentProduct.industry}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">覆盖地域</span>
                      <span className="text-slate-700 font-medium">{currentProduct.region}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">更新时效</span>
                      <span className="text-slate-700 font-medium">{currentProduct.timeliness}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">产品价格</span>
                      <span className="text-amber-600 font-bold">{currentProduct.price}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                    <Download className="w-5 h-5 text-cyan-500" />
                    交付形式
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {currentProduct.deliveryForms.map((form, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1.5 bg-cyan-50 text-cyan-700 rounded-lg text-sm font-medium border border-cyan-200"
                      >
                        {form}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-cyan-500" />
                  样例字段
                </h3>
                <div className="bg-slate-50 rounded-xl overflow-hidden border border-slate-200">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-100">
                        <th className="text-left px-4 py-3 font-medium text-slate-600">字段名</th>
                        <th className="text-left px-4 py-3 font-medium text-slate-600">类型</th>
                        <th className="text-left px-4 py-3 font-medium text-slate-600">说明</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentProduct.sampleFields.map((field, idx) => (
                        <tr key={idx} className="border-t border-slate-100">
                          <td className="px-4 py-3 font-mono text-cyan-600">{field.name}</td>
                          <td className="px-4 py-3 text-slate-500">{field.type}</td>
                          <td className="px-4 py-3 text-slate-600">{field.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-amber-500" />
                  使用限制
                </h3>
                <div className="p-4 bg-amber-50 rounded-xl border border-amber-200">
                  <p className="text-sm text-amber-800">{currentProduct.restrictions}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleFavorite(currentProduct.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border font-medium transition-all ${
                      currentProduct.isFavorite
                        ? 'border-amber-300 bg-amber-50 text-amber-700'
                        : 'border-slate-200 text-slate-600 hover:border-amber-300 hover:text-amber-600 hover:bg-amber-50'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${currentProduct.isFavorite ? 'fill-current' : ''}`} />
                    {currentProduct.isFavorite ? '已收藏' : '收藏'}
                  </button>
                  <button
                    onClick={() => {
                      toggleCompare(currentProduct);
                    }}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border font-medium transition-all ${
                      isInCompare(currentProduct.id)
                        ? 'border-cyan-300 bg-cyan-50 text-cyan-700'
                        : 'border-slate-200 text-slate-600 hover:border-cyan-300 hover:text-cyan-600 hover:bg-cyan-50'
                    }`}
                  >
                    <GitCompare className="w-5 h-5" />
                    {isInCompare(currentProduct.id) ? '已加入比较' : '加入比较'}
                  </button>
                </div>
                <button className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-medium hover:from-cyan-600 hover:to-blue-700 transition-all shadow-lg shadow-cyan-500/25">
                  发起意向
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showCompare && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <GitCompare className="w-6 h-6 text-cyan-500" />
                产品比较
              </h2>
              <div className="flex items-center gap-3">
                <button
                  onClick={clearCompare}
                  className="text-sm text-slate-500 hover:text-slate-700"
                >
                  清空全部
                </button>
                <button
                  onClick={() => setShowCompare(false)}
                  className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 overflow-x-auto">
              {compareList.length === 0 ? (
                <div className="text-center py-16 text-slate-400">
                  <GitCompare className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p>暂无比较的产品</p>
                  <p className="text-sm mt-1">请从产品橱窗添加产品进行比较</p>
                </div>
              ) : (
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200">
                      <th className="text-left py-4 px-4 font-medium text-slate-500 w-32">对比项</th>
                      {compareList.map((product) => (
                        <th key={product.id} className="text-left py-4 px-4 min-w-[200px]">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-semibold text-slate-800">{product.name}</p>
                              <p className="text-xs text-slate-500 mt-0.5">{product.provider}</p>
                            </div>
                            <button
                              onClick={() => toggleCompare(product)}
                              className="text-slate-400 hover:text-red-500"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-100">
                      <td className="py-3 px-4 text-slate-500">产品价格</td>
                      {compareList.map((product) => (
                        <td key={product.id} className="py-3 px-4 text-amber-600 font-bold">
                          {product.price}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-3 px-4 text-slate-500">行业领域</td>
                      {compareList.map((product) => (
                        <td key={product.id} className="py-3 px-4 text-slate-700">
                          {product.industry}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-3 px-4 text-slate-500">覆盖地域</td>
                      {compareList.map((product) => (
                        <td key={product.id} className="py-3 px-4 text-slate-700">
                          {product.region}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-3 px-4 text-slate-500">更新时效</td>
                      {compareList.map((product) => (
                        <td key={product.id} className="py-3 px-4 text-slate-700">
                          {product.timeliness}
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-3 px-4 text-slate-500">样例字段数</td>
                      {compareList.map((product) => (
                        <td key={product.id} className="py-3 px-4 text-slate-700">
                          {product.sampleFields.length} 个
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="py-3 px-4 text-slate-500">交付形式</td>
                      {compareList.map((product) => (
                        <td key={product.id} className="py-3 px-4">
                          <div className="flex flex-wrap gap-1">
                            {product.deliveryForms.map((form, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 bg-slate-100 rounded text-xs text-slate-600"
                              >
                                {form}
                              </span>
                            ))}
                          </div>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-slate-500">标签</td>
                      {compareList.map((product) => (
                        <td key={product.id} className="py-3 px-4">
                          <div className="flex flex-wrap gap-1">
                            {product.tags.map((tag, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 bg-cyan-50 text-cyan-600 rounded text-xs"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
