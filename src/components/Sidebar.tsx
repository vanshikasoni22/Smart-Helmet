import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Eye,
  Camera,
  Database,
  BarChart3,
  ShieldAlert,
  Settings as SettingsIcon,
  ChevronLeft,
  ChevronRight,
  Shield,
} from 'lucide-react';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  setActivePage,
  collapsed,
  setCollapsed,
}) => {
  const menuItems = [
    { id: 'dashboard',         name: 'Dashboard',         icon: LayoutDashboard },
    { id: 'live-detection',    name: 'Live Detection',    icon: Eye,     badge: 'LIVE' },
    { id: 'capture-violation', name: 'Capture Violation', icon: Camera },
    { id: 'vehicle-database',  name: 'Vehicle Database',  icon: Database },
    { id: 'ai-analytics',      name: 'AI Analytics',      icon: BarChart3 },
    { id: 'recent-violations', name: 'Recent Violations', icon: ShieldAlert },
    { id: 'settings',          name: 'Settings',          icon: SettingsIcon },
  ];

  return (
    <motion.div
      animate={{ width: collapsed ? 68 : 248 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="h-screen bg-white border-r border-gov-border flex flex-col z-30 select-none flex-shrink-0"
    >
      {/* Brand */}
      <div className="h-16 flex items-center px-4 border-b border-gov-border gap-3 overflow-hidden">
        <div className="w-9 h-9 rounded-lg bg-navy-900 flex items-center justify-center flex-shrink-0">
          <Shield className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="overflow-hidden"
          >
            <p className="text-xs font-black tracking-widest text-navy-900 leading-none">STEH SYSTEM</p>
            <p className="text-[9px] text-gov-muted font-medium tracking-wide mt-0.5">Smart Traffic Enforcement Helmet</p>
          </motion.div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-150 text-left group ${
                isActive
                  ? 'bg-navy-50 text-navy-900 font-semibold border border-navy-100'
                  : 'text-gov-muted hover:bg-gray-50 hover:text-gov-text border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4.5 h-4.5 flex-shrink-0 ${isActive ? 'text-gov-accent' : 'text-gov-light group-hover:text-gov-muted'}`} style={{ width: 18, height: 18 }} />
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm whitespace-nowrap"
                  >
                    {item.name}
                  </motion.span>
                )}
              </div>
              {!collapsed && item.badge && (
                <span className="text-[9px] font-bold bg-red-100 text-red-600 border border-red-200 px-1.5 py-0.5 rounded">
                  {item.badge}
                </span>
              )}
              {isActive && (
                <motion.div
                  layoutId="activeBar"
                  className="absolute left-0 top-1/4 bottom-1/4 w-[3px] bg-gov-accent rounded-r"
                  transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div className="p-3 border-t border-gov-border">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-gov-muted text-xs font-medium transition-colors border border-gov-border"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : (
            <>
              <ChevronLeft className="w-4 h-4" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};
