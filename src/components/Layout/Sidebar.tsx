import { NavLink } from 'react-router-dom';
import { FileText, ShoppingBag, Handshake, MessageSquare, LayoutGrid, Database, Settings, Bell } from 'lucide-react';

const navItems = [
  { path: '/', icon: FileText, label: '需求发布' },
  { path: '/products', icon: ShoppingBag, label: '产品橱窗' },
  { path: '/matching', icon: Handshake, label: '撮合工作台' },
  { path: '/messages', icon: MessageSquare, label: '沟通记录' },
  { path: '/kanban', icon: LayoutGrid, label: '进展看板' },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col h-screen fixed left-0 top-0 z-20">
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <Database className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-wide">数聚撮合</h1>
            <p className="text-xs text-slate-400">Data Exchange Platform</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-4 px-3">
        <p className="text-xs text-slate-500 uppercase tracking-wider px-3 mb-2">功能模块</p>
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/30 shadow-inner'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-700/50">
        <div className="flex items-center justify-between mb-4">
          <button className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
        <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-800/50">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-sm font-bold text-white">
            运
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">运营管理员</p>
            <p className="text-xs text-slate-400 truncate">admin@data.com</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
