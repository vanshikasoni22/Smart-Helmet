import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search, Download, CheckCircle,
  Clock, AlertTriangle, Eye, ChevronDown, X, FileText
} from 'lucide-react';
import type { Violation } from '../types';

interface RecentViolationsProps {
  violations: Violation[];
}

const STATUS_STYLES: Record<string, string> = {
  Paid:       'bg-green-50 text-green-700 border-green-200',
  Pending:    'bg-orange-50 text-orange-700 border-orange-200',
  Escalated:  'bg-red-50 text-red-700 border-red-200',
};

const STATUS_ICON: Record<string, React.ReactNode> = {
  Paid:      <CheckCircle className="w-3 h-3" />,
  Pending:   <Clock className="w-3 h-3" />,
  Escalated: <AlertTriangle className="w-3 h-3" />,
};

export const RecentViolations: React.FC<RecentViolationsProps> = ({ violations }) => {
  const [search, setSearch]     = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState<Violation | null>(null);
  const [sortField, setSortField] = useState<'timestamp' | 'fineAmount'>('timestamp');
  const [sortAsc, setSortAsc]   = useState(false);

  const toggleSort = (field: 'timestamp' | 'fineAmount') => {
    if (sortField === field) setSortAsc(!sortAsc);
    else { setSortField(field); setSortAsc(false); }
  };

  const filtered = violations
    .filter(v => {
      const q = search.toLowerCase();
      const matchQ = !q ||
        v.plateNumber.toLowerCase().includes(q) ||
        v.ownerName.toLowerCase().includes(q) ||
        v.challanNumber?.toLowerCase().includes(q) ||
        v.violationType.toLowerCase().includes(q);
      const matchS = statusFilter === 'All' || v.status === statusFilter;
      return matchQ && matchS;
    })
    .sort((a, b) => {
      if (sortField === 'fineAmount') {
        return sortAsc ? a.fineAmount - b.fineAmount : b.fineAmount - a.fineAmount;
      }
      return sortAsc
        ? new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        : new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    });

  const SortIcon = ({ field }: { field: string }) =>
    sortField === field ? (
      <ChevronDown className={`w-3 h-3 ml-1 inline transition-transform ${sortAsc ? 'rotate-180' : ''}`} />
    ) : (
      <ChevronDown className="w-3 h-3 ml-1 inline opacity-30" />
    );

  return (
    <div className="p-6 flex gap-5 h-[calc(100vh-64px)] overflow-hidden">
      {/* Main table panel */}
      <div className="flex-1 flex flex-col gap-4 min-w-0">
        {/* Header */}
        <div className="flex items-center justify-between flex-shrink-0">
          <div>
            <h1 className="text-xl font-bold text-gov-primary">Violation Register</h1>
            <p className="text-sm text-gov-muted mt-0.5">All issued challans — Zone 5 NCR-DEL-04</p>
          </div>
          <button className="flex items-center gap-2 bg-white hover:bg-gov-bg border border-gov-border text-gov-muted text-sm font-medium px-3.5 py-2 rounded-lg transition-colors">
            <Download className="w-4 h-4 text-gov-accent" />
            Export CSV
          </button>
        </div>

        {/* Search + filters */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gov-light absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search challan no., plate, owner, violation…"
              className="w-full bg-white border border-gov-border rounded-lg pl-9 pr-4 py-2.5 text-sm focus:outline-none focus:border-gov-accent focus:ring-1 focus:ring-blue-100 transition-all"
            />
          </div>
          <div className="flex gap-2">
            {['All', 'Pending', 'Paid', 'Escalated'].map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all ${
                  statusFilter === s
                    ? s === 'All'       ? 'bg-gov-primary border-gov-primary text-white' :
                      s === 'Pending'   ? 'bg-orange-500 border-orange-500 text-white' :
                      s === 'Paid'      ? 'bg-green-600 border-green-600 text-white' :
                                          'bg-red-600 border-red-600 text-white'
                    : 'bg-white border-gov-border text-gov-muted hover:border-blue-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Summary strip */}
        <div className="flex gap-3 flex-shrink-0">
          {[
            { label: 'Total',     val: violations.length,                                         color: 'text-gov-primary' },
            { label: 'Pending',   val: violations.filter(v => v.status === 'Pending').length,     color: 'text-gov-warning' },
            { label: 'Paid',      val: violations.filter(v => v.status === 'Paid').length,        color: 'text-gov-success' },
            { label: 'Escalated', val: violations.filter(v => v.status === 'Escalated').length,   color: 'text-gov-danger' },
            { label: 'Fines (₹)', val: `₹${violations.filter(v => v.status === 'Paid').reduce((s, v) => s + v.fineAmount, 0).toLocaleString('en-IN')}`, color: 'text-gov-success' },
          ].map(s => (
            <div key={s.label} className="gov-card px-4 py-2.5 flex items-center gap-2 flex-shrink-0">
              <span className="text-xs text-gov-muted">{s.label}</span>
              <span className={`text-sm font-bold ${s.color}`}>{s.val}</span>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="gov-card overflow-hidden flex-1 min-h-0 flex flex-col">
          <div className="overflow-y-auto flex-1">
            <table className="w-full gov-table text-sm">
              <thead>
                <tr className="border-b border-gov-border">
                  <th className="text-left text-[11px] font-semibold text-gov-muted px-4 py-3 bg-gov-bg uppercase tracking-wide">Challan No.</th>
                  <th className="text-left text-[11px] font-semibold text-gov-muted px-4 py-3 bg-gov-bg uppercase tracking-wide">Plate / Owner</th>
                  <th className="text-left text-[11px] font-semibold text-gov-muted px-4 py-3 bg-gov-bg uppercase tracking-wide">Violation</th>
                  <th
                    className="text-left text-[11px] font-semibold text-gov-muted px-4 py-3 bg-gov-bg uppercase tracking-wide cursor-pointer select-none hover:text-gov-accent"
                    onClick={() => toggleSort('fineAmount')}
                  >
                    Fine <SortIcon field="fineAmount" />
                  </th>
                  <th className="text-left text-[11px] font-semibold text-gov-muted px-4 py-3 bg-gov-bg uppercase tracking-wide">Status</th>
                  <th
                    className="text-left text-[11px] font-semibold text-gov-muted px-4 py-3 bg-gov-bg uppercase tracking-wide cursor-pointer select-none hover:text-gov-accent"
                    onClick={() => toggleSort('timestamp')}
                  >
                    Date/Time <SortIcon field="timestamp" />
                  </th>
                  <th className="text-left text-[11px] font-semibold text-gov-muted px-4 py-3 bg-gov-bg uppercase tracking-wide">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((v, i) => (
                  <motion.tr
                    key={v.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.02 }}
                    onClick={() => setSelected(v)}
                    className={`border-b border-gov-border cursor-pointer transition-colors ${
                      selected?.id === v.id ? 'bg-blue-50' : ''
                    }`}
                  >
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-gov-accent">{v.challanNumber || `CHN-${v.id}`}</td>
                    <td className="px-4 py-3">
                      <p className="font-mono font-semibold text-gov-primary text-xs">{v.plateNumber}</p>
                      <p className="text-xs text-gov-muted mt-0.5">{v.ownerName}</p>
                    </td>
                    <td className="px-4 py-3 text-xs text-gov-text">{v.violationType}</td>
                    <td className="px-4 py-3 font-semibold text-gov-danger text-xs font-mono">
                      ₹{v.fineAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded border ${STATUS_STYLES[v.status]}`}>
                        {STATUS_ICON[v.status]}
                        {v.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-gov-muted font-mono">
                      {new Date(v.timestamp).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}{' '}
                      {new Date(v.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={e => { e.stopPropagation(); setSelected(v); }}
                        className="text-gov-accent text-xs font-semibold hover:underline flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" /> View
                      </button>
                    </td>
                  </motion.tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center text-gov-muted text-sm py-16">
                      No violations match your search criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-2.5 border-t border-gov-border bg-gov-bg flex justify-between items-center text-xs text-gov-muted flex-shrink-0">
            <span>Showing {filtered.length} of {violations.length} records</span>
            <span>Zone 5 · NCR-DEL-04 · e-Challan System</span>
          </div>
        </div>
      </div>

      {/* Detail pane */}
      {selected && (
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-80 flex-shrink-0 gov-card p-5 flex flex-col gap-4 overflow-y-auto"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-gov-primary">Challan Details</h2>
              <p className="text-[11px] text-gov-muted mt-0.5 font-mono">{selected.challanNumber || `CHN-${selected.id}`}</p>
            </div>
            <button onClick={() => setSelected(null)} className="p-1.5 rounded hover:bg-gov-bg text-gov-light hover:text-gov-muted transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Status banner */}
          <div className={`flex items-center gap-2 p-3 rounded-lg border text-sm font-semibold ${STATUS_STYLES[selected.status]}`}>
            {STATUS_ICON[selected.status]}
            {selected.status}
            {selected.status === 'Pending' && <span className="ml-auto text-xs font-normal">Due in 30 days</span>}
          </div>

          {/* Plate display */}
          <div className="bg-navy-900 rounded-lg p-4 text-center">
            <p className="text-[10px] text-blue-300 mb-1">VEHICLE PLATE</p>
            <p className="font-black font-mono text-xl text-white tracking-widest">{selected.plateNumber}</p>
            <p className="text-blue-300 text-xs mt-1">{selected.ownerName}</p>
          </div>

          {/* Fields */}
          <div className="space-y-0">
            {[
              { label: 'Violation', value: selected.violationType },
              { label: 'Fine', value: `₹${selected.fineAmount.toLocaleString('en-IN')}`, danger: true },
              { label: 'Speed', value: selected.speed ? `${selected.speed} km/h` : '—' },
              { label: 'Location', value: selected.location },
              { label: 'Officer ID', value: selected.officerId },
              { label: 'Date', value: new Date(selected.timestamp).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) },
            ].map(row => (
              <div key={row.label} className="flex justify-between items-start py-2.5 border-b border-gov-border last:border-b-0">
                <span className="text-xs text-gov-muted">{row.label}</span>
                <span className={`text-xs font-semibold max-w-[55%] text-right ${row.danger ? 'text-gov-danger text-sm' : 'text-gov-text'}`}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>

          {selected.notes && (
            <div className="p-3 bg-gov-bg border border-gov-border rounded-lg text-xs text-gov-muted">
              <p className="font-semibold text-gov-text mb-1">Field Notes</p>
              {selected.notes}
            </div>
          )}

          {/* Actions */}
          <div className="space-y-2 pt-2 border-t border-gov-border">
            {selected.status === 'Pending' && (
              <button className="w-full py-2.5 bg-gov-success text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Mark as Paid
              </button>
            )}
            <button className="w-full py-2 border border-gov-border rounded-lg text-sm text-gov-muted hover:bg-gov-bg transition-colors flex items-center justify-center gap-2">
              <FileText className="w-4 h-4" />
              Download e-Challan PDF
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
