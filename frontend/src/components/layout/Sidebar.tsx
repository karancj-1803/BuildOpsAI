import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { useAuth } from '../../hooks/useAuth';
import { useTasks } from '../../hooks/useTasks';
import { useSafety } from '../../hooks/useSafety';
import { useProjectContext } from '../../contexts/ProjectContext';
import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  DollarSign,
  ShoppingCart,
  ShieldCheck,
  FileText,
  Sparkles,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

interface NavItem {
  name: string;
  path: string;
  icon: React.ElementType;
  badge?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggleCollapse }) => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { selectedProjectId, projects } = useProjectContext();
  const { tasks } = useTasks(selectedProjectId || undefined, projects);
  const { safetyReports } = useSafety(selectedProjectId || undefined);

  const openIncidents = safetyReports.filter(
    (s) => s.status !== 'Resolved' && s.status !== ('RESOLVED' as any)
  ).length;

  const navItems: NavItem[] = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Projects', path: '/projects', icon: FolderKanban },
    { name: 'Tasks', path: '/tasks', icon: CheckSquare, badge: tasks.length > 0 ? tasks.length.toString() : '0' },
    { name: 'Budget', path: '/budget', icon: DollarSign },
    { name: 'Procurement', path: '/procurement', icon: ShoppingCart },
    { name: 'Safety', path: '/safety', icon: ShieldCheck, badge: openIncidents > 0 ? openIncidents.toString() : undefined },
    { name: 'Documents', path: '/documents', icon: FileText },
    { name: 'AI Insights', path: '/ai-insights', icon: Sparkles, badge: 'AI' },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside
      className={cn(
        'relative z-20 flex flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all duration-300 select-none shrink-0 min-h-[calc(100vh-4rem)]',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Navigation list */}
      <div className="flex-1 py-4 px-2 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-medium transition-all duration-150 group relative',
                  isActive
                    ? 'bg-brand text-white font-semibold shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <IconComponent
                    className={cn(
                      'w-4 h-4 shrink-0 transition-transform group-hover:scale-110',
                      isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400 group-hover:text-brand'
                    )}
                  />
                  {!collapsed && (
                    <span className="truncate flex-1">{item.name}</span>
                  )}
                  {!collapsed && item.badge && (
                    <span
                      className={cn(
                        'px-1.5 py-0.5 text-[10px] font-bold rounded-full',
                        isActive
                          ? 'bg-white/20 text-white'
                          : item.badge === 'AI'
                          ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                  {/* Tooltip on collapsed state */}
                  {collapsed && (
                    <div className="absolute left-full ml-2 px-2.5 py-1 bg-slate-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-md">
                      {item.name}
                    </div>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Collapse Toggle & Logout section */}
      <div className="p-2 border-t border-slate-200 dark:border-slate-800 space-y-1">
        <button
          onClick={onToggleCollapse}
          className="w-full flex items-center justify-center p-2 rounded-md text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 w-full px-1"><ChevronLeft className="w-4 h-4" /><span>Collapse Sidebar</span></div>}
        </button>

        <button
          onClick={async () => {
            await logout();
            navigate('/login');
          }}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2 rounded-md text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors group relative'
          )}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Logout</span>}
          {collapsed && (
            <div className="absolute left-full ml-2 px-2.5 py-1 bg-red-900 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
              Logout
            </div>
          )}
        </button>
      </div>
    </aside>
  );
};
