import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, Legend
} from 'recharts';
import { TrendingUp, TrendingDown, BarChart3, Brain, Target, Zap } from 'lucide-react';
import { DAILY_TRENDS, VIOLATION_TYPES_AGG, MONTHLY_STATS, ZONE_STATS } from '../data/mockData';

const PIE_COLORS = ['#2563EB', '#16A34A', '#D97706', '#DC2626', '#7C3AED'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gov-border rounded-lg shadow-panel p-3 text-xs">
        <p className="font-semibold text-gov-text mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }} className="mt-0.5">
            {p.name}: <span className="font-bold">{p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const AIAnalytics: React.FC = () => {
  const insightCards = [
    {
      label: 'Peak Violation Hour',
      value: '08:30 – 09:30',
      sub: 'Morning rush (Mon–Fri)',
      icon: Target, iconBg: 'bg-blue-50', iconColor: 'text-gov-accent',
      border: 'border-l-gov-accent',
    },
    {
      label: 'Top Offence',
      value: 'No Helmet',
      sub: '38% of total challans',
      icon: BarChart3, iconBg: 'bg-orange-50', iconColor: 'text-gov-warning',
      border: 'border-l-gov-warning',
    },
    {
      label: 'AI Accuracy',
      value: '97.4%',
      sub: '+1.2% from last month',
      icon: Brain, iconBg: 'bg-green-50', iconColor: 'text-gov-success',
      border: 'border-l-gov-success',
    },
    {
      label: 'Avg Fine Realisation',
      value: '₹812',
      sub: 'Per challan — FY 2025–26',
      icon: Zap, iconBg: 'bg-red-50', iconColor: 'text-gov-danger',
      border: 'border-l-gov-danger',
    },
  ];

  return (
    <div className="p-6 space-y-5 overflow-y-auto h-[calc(100vh-64px)]">
      {/* Page header */}
      <div>
        <h1 className="text-xl font-bold text-gov-primary">AI Analytics & Insights</h1>
        <p className="text-sm text-gov-muted mt-0.5">
          Machine-learning performance metrics — Zone 5 Traffic Management
        </p>
      </div>

      {/* Insight KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {insightCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className={`gov-card p-5 border-l-4 ${card.border}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-gov-muted font-medium">{card.label}</p>
                  <p className="text-lg font-bold text-gov-primary mt-1">{card.value}</p>
                  <p className="text-xs text-gov-light mt-0.5">{card.sub}</p>
                </div>
                <div className={`p-2 rounded-lg ${card.iconBg}`}>
                  <Icon className={`w-5 h-5 ${card.iconColor}`} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Monthly trend */}
        <div className="gov-card p-5 lg:col-span-2">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-gov-primary">Monthly Violation Trend</h2>
            <p className="text-xs text-gov-muted">Challans issued vs. fines collected (FY 2025–26)</p>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_STATS}>
                <defs>
                  <linearGradient id="challanGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563EB" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="finesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#16A34A" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#16A34A" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  iconSize={10}
                  wrapperStyle={{ fontSize: 11, color: '#64748B' }}
                />
                <Area type="monotone" dataKey="Challans" stroke="#2563EB" strokeWidth={2} fill="url(#challanGrad)" dot={{ r: 3, fill: '#2563EB' }} />
                <Area type="monotone" dataKey="Fines" stroke="#16A34A" strokeWidth={2} fill="url(#finesGrad)" dot={{ r: 3, fill: '#16A34A' }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Violation pie */}
        <div className="gov-card p-5">
          <h2 className="text-sm font-semibold text-gov-primary mb-1">Offence Category Split</h2>
          <p className="text-xs text-gov-muted mb-3">Based on last 30 days</p>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={VIOLATION_TYPES_AGG} cx="50%" cy="50%" innerRadius={44} outerRadius={68} paddingAngle={3} dataKey="value">
                  {VIOLATION_TYPES_AGG.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 space-y-1.5">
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

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Hourly bar */}
        <div className="gov-card p-5">
          <h2 className="text-sm font-semibold text-gov-primary mb-1">Hourly Detection Volume</h2>
          <p className="text-xs text-gov-muted mb-4">Average scans per hour — weekday composite</p>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DAILY_TRENDS}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="Scans" fill="#BFDBFE" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Violations" fill="#2563EB" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Zone performance table */}
        <div className="gov-card p-5">
          <h2 className="text-sm font-semibold text-gov-primary mb-1">Zone-wise Performance</h2>
          <p className="text-xs text-gov-muted mb-4">Challans issued this month by zone</p>
          <div className="space-y-3">
            {ZONE_STATS.map((zone, i) => {
              const pct = Math.round((zone.challans / Math.max(...ZONE_STATS.map(z => z.challans))) * 100);
              return (
                <div key={zone.zone}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-gov-text">{zone.zone}</span>
                    <div className="flex items-center gap-2 text-gov-muted">
                      <span className="font-semibold text-gov-text">{zone.challans} challans</span>
                      {zone.trend > 0
                        ? <span className="flex items-center gap-0.5 text-gov-danger"><TrendingUp className="w-3 h-3" />+{zone.trend}%</span>
                        : <span className="flex items-center gap-0.5 text-gov-success"><TrendingDown className="w-3 h-3" />{zone.trend}%</span>}
                    </div>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: i * 0.1, duration: 0.8, ease: 'easeOut' }}
                      className="h-full bg-gov-accent rounded-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-gov-light mt-4 border-t border-gov-border pt-3">
            Source: STEH telemetry aggregation · Updated every 15 min
          </p>
        </div>
      </div>
    </div>
  );
};
