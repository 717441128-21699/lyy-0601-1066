import { useState } from 'react';
import {
  LayoutGrid,
  Clock,
  Building,
  MapPin,
  ChevronRight,
  MoreHorizontal,
  Calendar,
  User,
  TrendingUp,
  CheckCircle2,
  FileText,
  Handshake,
  Archive,
  GripVertical,
} from 'lucide-react';
import { useDemandStore } from '@/store/demandStore';
import StatusBadge from '@/components/StatusBadge';
import type { DemandStatus, Demand } from '@/types';

interface KanbanColumn {
  key: DemandStatus;
  title: string;
  icon: typeof Clock;
  color: string;
  bgColor: string;
  borderColor: string;
}

const columns: KanbanColumn[] = [
  {
    key: 'pending',
    title: '待确认',
    icon: Clock,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
  },
  {
    key: 'negotiating',
    title: '洽谈中',
    icon: Handshake,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
  },
  {
    key: 'signing',
    title: '待签约',
    icon: FileText,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
  },
  {
    key: 'delivered',
    title: '已交付',
    icon: CheckCircle2,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
  },
];

export default function KanbanPage() {
  const { demands, updateDemandStatus } = useDemandStore();
  const [draggedItem, setDraggedItem] = useState<Demand | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<DemandStatus | null>(null);

  const getDemandsByStatus = (status: DemandStatus) => {
    return demands.filter((d) => d.status === status);
  };

  const handleDragStart = (demand: Demand) => {
    setDraggedItem(demand);
  };

  const handleDragOver = (e: React.DragEvent, status: DemandStatus) => {
    e.preventDefault();
    setDragOverColumn(status);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = (status: DemandStatus) => {
    if (draggedItem && draggedItem.status !== status) {
      updateDemandStatus(draggedItem.id, status);
    }
    setDraggedItem(null);
    setDragOverColumn(null);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    setDragOverColumn(null);
  };

  const formatBudget = (budget: number) => {
    if (budget >= 10000) {
      return `¥${(budget / 10000).toFixed(0)}万`;
    }
    return `¥${budget.toLocaleString()}`;
  };

  const totalCount = demands.filter((d) => d.status !== 'closed').length;
  const deliveredCount = demands.filter((d) => d.status === 'delivered').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">进展看板</h1>
          <p className="text-slate-500 mt-1">追踪项目全生命周期，可视化管理进度</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-slate-200">
            <LayoutGrid className="w-5 h-5 text-cyan-500" />
            <span className="text-sm text-slate-600">看板视图</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between mb-3">
            <p className="text-cyan-100 text-sm">进行中项目</p>
            <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold">{totalCount}</p>
          <p className="text-xs text-cyan-100 mt-1">活跃需求总数</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-slate-500 text-sm">待确认</p>
            <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-500" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800">
            {getDemandsByStatus('pending').length}
          </p>
          <p className="text-xs text-amber-500 mt-1">等待撮合确认</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-slate-500 text-sm">洽谈中</p>
            <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
              <Handshake className="w-5 h-5 text-blue-500" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800">
            {getDemandsByStatus('negotiating').length}
          </p>
          <p className="text-xs text-blue-500 mt-1">双方沟通协商</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-slate-500 text-sm">已完成</p>
            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-800">{deliveredCount}</p>
          <p className="text-xs text-emerald-500 mt-1">
            完成率 {totalCount > 0 ? Math.round((deliveredCount / totalCount) * 100) : 0}%
          </p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-5">
        {columns.map((column) => {
          const columnDemands = getDemandsByStatus(column.key);
          const isDragOver = dragOverColumn === column.key;

          return (
            <div
              key={column.key}
              className={`rounded-xl border-2 transition-all ${
                isDragOver
                  ? `${column.borderColor} ${column.bgColor} border-dashed`
                  : 'border-slate-200 bg-slate-50/50'
              }`}
              onDragOver={(e) => handleDragOver(e, column.key)}
              onDragLeave={handleDragLeave}
              onDrop={() => handleDrop(column.key)}
            >
              <div className={`p-4 border-b ${column.borderColor} ${column.bgColor} rounded-t-xl`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <column.icon className={`w-5 h-5 ${column.color}`} />
                    <h3 className={`font-semibold ${column.color}`}>{column.title}</h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${column.bgColor} ${column.color}`}
                    >
                      {columnDemands.length}
                    </span>
                  </div>
                  <button className="p-1 rounded hover:bg-white/50 text-slate-400">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-3 space-y-3 min-h-[400px]">
                {columnDemands.map((demand) => (
                  <div
                    key={demand.id}
                    draggable
                    onDragStart={() => handleDragStart(demand)}
                    onDragEnd={handleDragEnd}
                    className={`bg-white rounded-xl border border-slate-200 p-4 cursor-grab active:cursor-grabbing hover:shadow-md hover:border-slate-300 transition-all ${
                      draggedItem?.id === demand.id ? 'opacity-50' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <GripVertical className="w-4 h-4 text-slate-300" />
                        <h4 className="font-medium text-slate-800 text-sm line-clamp-2 flex-1">
                          {demand.title}
                        </h4>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs flex items-center gap-1">
                        <Building className="w-3 h-3" />
                        {demand.industry}
                      </span>
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {demand.region}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                      <span className="text-sm font-semibold text-amber-600">
                        {formatBudget(demand.budget)}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        <Calendar className="w-3 h-3" />
                        {demand.frequency}
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
                          <User className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-xs text-slate-500">{demand.contactName}</span>
                      </div>
                      <button className="text-xs text-cyan-600 hover:text-cyan-700 flex items-center gap-0.5 font-medium">
                        详情
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}

                {columnDemands.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                    <Archive className="w-10 h-10 mb-2 opacity-50" />
                    <p className="text-sm">暂无需求</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-cyan-500" />
          数据概览
        </h3>
        <div className="grid grid-cols-6 gap-4">
          <div className="text-center p-4 bg-slate-50 rounded-xl">
            <p className="text-2xl font-bold text-slate-800">{demands.length}</p>
            <p className="text-xs text-slate-500 mt-1">全部需求</p>
          </div>
          <div className="text-center p-4 bg-amber-50 rounded-xl">
            <p className="text-2xl font-bold text-amber-600">
              {getDemandsByStatus('pending').length}
            </p>
            <p className="text-xs text-amber-600 mt-1">待确认</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-xl">
            <p className="text-2xl font-bold text-blue-600">
              {getDemandsByStatus('negotiating').length}
            </p>
            <p className="text-xs text-blue-600 mt-1">洽谈中</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-xl">
            <p className="text-2xl font-bold text-purple-600">
              {getDemandsByStatus('signing').length}
            </p>
            <p className="text-xs text-purple-600 mt-1">待签约</p>
          </div>
          <div className="text-center p-4 bg-emerald-50 rounded-xl">
            <p className="text-2xl font-bold text-emerald-600">
              {getDemandsByStatus('delivered').length}
            </p>
            <p className="text-xs text-emerald-600 mt-1">已交付</p>
          </div>
          <div className="text-center p-4 bg-slate-100 rounded-xl">
            <p className="text-2xl font-bold text-slate-600">
              {demands.filter((d) => d.status === 'closed').length}
            </p>
            <p className="text-xs text-slate-500 mt-1">已关闭</p>
          </div>
        </div>
      </div>
    </div>
  );
}
