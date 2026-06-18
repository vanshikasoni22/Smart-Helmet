import React from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle, Eye, FileText, IndianRupee, TrendingUp,
  TrendingDown, Activity, ArrowUpRight, CheckCircle,
  AlertCircle, Zap
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, CartesianGrid
} from 'recharts';
import { CountUp } from '../components/CountUp';
import type { Violation, ActivityLog } from '../types';
import { DAILY_TRENDS, VIOLATION_TYPES_AGG } from '../data/mockData';

interface DashboardProps {
  violations: Violation[];
  logs: ActivityLog[];
  onNavigate: (page: string) => void;
}

const PIE_COLORS = ['#2563EB', '#16A34A', '#D97706', '#DC2626', '#7C3AED'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gov-border rounded-lg shadow-panel p-3 text-xs">
        <p className="font-semibold text-gov-text mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: <span className="font-bold">{p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const Dashboard: React.FC<DashboardProps> = ({ violations, logs, onNavigate }) => {
  const todayCount   = violations.length;
  const pendingCount = violations.filter(v => v.status === 'Pending').length;
  const collectedFines = violations.filter(v => v.status === 'Paid').reduce((s, v) => s + v.fineAmount, 0);
  const scansToday = 1248;

  const kpis = [
    {
      title: "Today's Violations",
      value: todayCount,
      delta: '+12.3%',
      up: true,
      icon: AlertTriangle,
      iconBg: 'bg-red-50',
      iconColor: 'text-gov-danger',
      borderColor: 'border-l-gov-danger',
    },
    {
      title: 'Vehicles Scanned',
      value: scansToday,
      delta: '+8.4%',
      up: true,
      icon: Eye,
      iconBg: 'bg-blue-50',
      iconColor: 'text-gov-accent',
      borderColor: 'border-l-gov-accent',
    },
    {
      title: 'Pending Challans',
      value: pendingCount,
      delta: '-4.2%',
      up: false,
      icon: FileText,
      iconBg: 'bg-orange-50',
      iconColor: 'text-gov-pending',
      borderColor: 'border-l-gov-pending',
    },
    {
      title: 'Fines Collected',
      value: collectedFines,
      prefix: '₹',
      delta: '+₹2,500 today',
      up: true,
      icon: IndianRupee,
      iconBg: 'bg-green-50',
      iconColor: 'text-gov-success',
      borderColor: 'border-l-gov-success',
    },
  ];

  const sortedLogs = [...logs].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const logIcon = (type: string) => {
    if (type === 'alert')   return <AlertCircle className="w-3.5 h-3.5 text-gov-danger" />;
    if (type === 'warning') return <AlertTriangle className="w-3.5 h-3.5 text-gov-warning" />;
    if (type === 'success') return <CheckCircle className="w-3.5 h-3.5 text-gov-success" />;
    return <Activity className="w-3.5 h-3.5 text-gov-accent" />;
  };

  return (
    <div className="p-6 space-y-5">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gov-primary">Command Dashboard</h1>
          <p className="text-sm text-gov-muted mt-0.5">
            Real-time overview — Zone 5 Traffic Management · NCR-DEL-04
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onNavigate('live-detection')}
            className="flex items-center gap-2 bg-gov-accent hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors"
          >
            <Zap className="w-4 h-4" />
            Launch Camera Feed
          </button>
          <button
            onClick={() => onNavigate('capture-violation')}
            className="flex items-center gap-2 bg-white hover:bg-gov-bg text-gov-text font-medium px-4 py-2 rounded-lg text-sm border border-gov-border transition-colors"
          >
            <FileText className="w-4 h-4 text-gov-accent" />
            Issue Challan
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className={`gov-card gov-card-hover p-5 border-l-4 ${kpi.borderColor}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-gov-muted">{kpi.title}</p>
                  <h3 className="text-2xl font-bold text-gov-primary mt-1.5 tabular-nums">
                    <CountUp end={kpi.value} prefix={kpi.prefix} />
                  </h3>
                </div>
                <div className={`p-2 rounded-lg ${kpi.iconBg}`}>
                  <Icon className={`w-5 h-5 ${kpi.iconColor}`} />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3">
                {kpi.up
                  ? <TrendingUp className="w-3.5 h-3.5 text-gov-success" />
                  : <TrendingDown className="w-3.5 h-3.5 text-gov-danger" />
                }
                <span className={`text-xs font-medium ${kpi.up ? 'text-gov-success' : 'text-gov-danger'}`}>
                  {kpi.delta}
                </span>
                <span className="text-xs text-gov-light">vs yesterday</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Bar Chart */}
        <div className="gov-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-gov-primary">Hourly Scan Activity</h2>
              <p className="text-xs text-gov-muted mt-0.5">Scans and violations recorded today</p>
            </div>
            <div className="flex gap-4 text-[11px] font-medium text-gov-muted">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-blue-200 inline-block" />Scans
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-gov-accent inline-block" />Violations
              </span>
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DAILY_TRENDS} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="Scans" fill="#BFDBFE" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Violations" fill="#2563EB" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="gov-card p-5">
          <h2 className="text-sm font-semibold text-gov-primary">Violation Breakdown</h2>
          <p className="text-xs text-gov-muted mt-0.5">Zone 5 offence distribution</p>
          <div className="h-44 mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={VIOLATION_TYPES_AGG} cx="50%" cy="50%" innerRadius={50} outerRadius={72} paddingAngle={3} dataKey="value">
                  {VIOLATION_TYPES_AGG.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {VIOLATION_TYPES_AGG.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-gov-muted">
                  <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                  {item.name}
                </span>
                <span className="font-semibold text-gov-text">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Activity Log */}
        <div className="gov-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-gov-primary">System Activity Log</h2>
              <p className="text-xs text-gov-muted">Helmet telemetry & detection events</p>
            </div>
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-gov-success bg-green-50 border border-green-200 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-gov-success animate-pulse" />
              Live
            </span>
          </div>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {sortedLogs.map(log => (
              <div key={log.id} className="flex items-start gap-3 p-3 rounded-lg bg-gov-bg border border-gov-border text-xs hover:border-blue-100 transition-colors">
                <div className="mt-0.5 flex-shrink-0">{logIcon(log.type)}</div>
                <p className="text-gov-text flex-1 leading-relaxed">{log.message}</p>
                <span className="text-gov-light whitespace-nowrap font-mono">
                  {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance stats */}
        <div className="gov-card p-5 space-y-4">
          <div>
            <h2 className="text-sm font-semibold text-gov-primary">Compliance Metrics</h2>
            <p className="text-xs text-gov-muted">Zone 5 performance indices</p>
          </div>
          <div className="space-y-4">
            {[
              { label: 'Helmet Compliance Rate', value: 86, color: 'bg-gov-accent' },
              { label: 'AI System Uptime', value: 99.8, color: 'bg-gov-success' },
              { label: 'Challan Delivery Rate', value: 94, color: 'bg-gov-warning' },
              { label: 'Court Escalation Rate', value: 12, color: 'bg-gov-danger' },
            ].map(m => (
              <div key={m.label}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-gov-muted">{m.label}</span>
                  <span className="font-semibold text-gov-text">{m.value}%</span>
                </div>
                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-full ${m.color} rounded-full`} style={{ width: `${m.value}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-gov-border text-[11px] text-gov-light flex justify-between">
            <span>Firmware v2.4.9-edge</span>
            <button
              onClick={() => onNavigate('ai-analytics')}
              className="text-gov-accent font-semibold flex items-center gap-1 hover:underline"
            >
              Full Report <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
